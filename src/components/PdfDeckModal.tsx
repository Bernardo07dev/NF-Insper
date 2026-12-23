"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import type { EquityProject } from "@/data/projetos-anteriores";

interface PdfDeckModalProps {
  project: EquityProject;
  onClose: () => void;
}

export function PdfDeckModal({ project, onClose }: PdfDeckModalProps) {
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [totalPages, setTotalPages] = useState<number>(project.pages);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isLoadingDoc, setIsLoadingDoc] = useState<boolean>(true);
  const [isRenderingPage, setIsRenderingPage] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [containerSize, setContainerSize] = useState<{
    width: number;
    height: number;
  }>({ width: 0, height: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    setCurrentPage((p) => Math.max(1, p - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentPage((p) => Math.min(totalPages, p + 1));
  }, [totalPages]);

  // Lock body scroll while modal is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, goPrev, goNext]);

  // Track stage container size for crisp responsive fit
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      setContainerSize({
        width: el.clientWidth,
        height: el.clientHeight,
      });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Load PDF document via pdfjs-dist (client-side only)
  useEffect(() => {
    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void> } | null = null;

    async function loadPdf() {
      setIsLoadingDoc(true);
      setError(null);
      setCurrentPage(1);

      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const task = pdfjsLib.getDocument({ url: project.pdfUrl });
        loadingTask = task;
        const doc = await task.promise;

        if (cancelled) {
          await task.destroy();
          return;
        }

        setPdfDoc(doc);
        setTotalPages(doc.numPages);
      } catch (err) {
        if (!cancelled) {
          console.error("Erro ao carregar PDF:", err);
          setError(
            `Não foi possível carregar o arquivo PDF (${project.pdfUrl}). Verifique se o arquivo foi adicionado em public${project.pdfUrl}.`
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoadingDoc(false);
        }
      }
    }

    loadPdf();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
  }, [project.pdfUrl]);

  // Render active page onto HiDPI canvas
  useEffect(() => {
    if (
      !pdfDoc ||
      !canvasRef.current ||
      containerSize.width === 0 ||
      containerSize.height === 0
    ) {
      return;
    }

    let cancelled = false;

    async function renderPage() {
      if (!pdfDoc || !canvasRef.current) return;

      setIsRenderingPage(true);

      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }

      try {
        const page = await pdfDoc.getPage(currentPage);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const horizontalPadding = containerSize.width < 640 ? 12 : 48;
        const verticalPadding = 12;
        const availWidth = Math.max(240, containerSize.width - horizontalPadding);
        const availHeight = Math.max(180, containerSize.height - verticalPadding);

        const scale = Math.min(
          availWidth / baseViewport.width,
          availHeight / baseViewport.height
        );

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const displayViewport = page.getViewport({ scale });
        const renderViewport = page.getViewport({ scale: scale * dpr });

        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (!context) return;

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${Math.floor(displayViewport.width)}px`;
        canvas.style.height = `${Math.floor(displayViewport.height)}px`;

        const renderTask = page.render({
          canvasContext: context,
          viewport: renderViewport,
          canvas,
        });
        renderTaskRef.current = renderTask;

        await renderTask.promise;
      } catch (err) {
        if (
          err &&
          typeof err === "object" &&
          "name" in err &&
          err.name === "RenderingCancelledException"
        ) {
          return;
        }
        if (!cancelled) {
          console.error("Erro ao renderizar página do PDF:", err);
        }
      } finally {
        if (!cancelled) {
          setIsRenderingPage(false);
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTaskRef.current) {
        renderTaskRef.current.cancel();
        renderTaskRef.current = null;
      }
    };
  }, [pdfDoc, currentPage, containerSize]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Apresentação ${project.company} (${project.ticker})`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex flex-col w-full max-w-[920px] h-[76vh] animate-pdf-open">
        {/* Top Bar with Close X */}
        <header className="flex items-center justify-end gap-2 pb-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualizador"
            className="inline-flex items-center justify-center w-9 h-9 bg-white/95 text-[#0a0a0b] border border-[#0a0a0b]/10 shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-[#0a0a0b] hover:text-[#f5f4f0] rounded-full transition-all cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </header>

        {/* Main Slide Stage */}
        <div
          ref={stageRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="relative flex-1 min-h-0 flex items-center justify-center"
        >
          {/* Previous Arrow (Desktop) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            disabled={currentPage <= 1 || !!error}
            aria-label="Slide anterior"
            className="hidden sm:inline-flex items-center justify-center absolute left-2 z-10 w-10 h-10 rounded-full bg-white/95 text-[#0a0a0b] border border-[#0a0a0b]/10 shadow-[0_6px_20px_rgba(0,0,0,0.14)] hover:bg-white hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-default transition-all cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Canvas / Loading / Error */}
          {error ? (
            <div className="max-w-[520px] border border-[#0a0a0b]/10 bg-white p-8 rounded-xl shadow-[0_24px_64px_rgba(0,0,0,0.22)] text-center text-[#0a0a0b]">
              <p className="font-serif-editorial text-[22px]">
                PDF ainda não disponível
              </p>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#0a0a0b]/65">
                {error}
              </p>
            </div>
          ) : (
            <div className="relative flex items-center justify-center">
              {isLoadingDoc && (
                <div className="flex flex-col items-center gap-3 bg-white/95 text-[#0a0a0b] border border-[#0a0a0b]/10 shadow-[0_16px_40px_rgba(0,0,0,0.16)] px-6 py-4 rounded-xl">
                  <div className="w-5 h-5 border-2 border-[#0a0a0b]/15 border-t-[#0a0a0b] rounded-full animate-spin" />
                  <span className="text-[13px]">Carregando apresentação...</span>
                </div>
              )}

              <canvas
                ref={canvasRef}
                className={`shadow-[0_28px_80px_rgba(0,0,0,0.42),0_10px_28px_rgba(0,0,0,0.22)] rounded-[6px] bg-white transition-opacity duration-150 ${
                  isLoadingDoc
                    ? "hidden"
                    : isRenderingPage
                      ? "opacity-75"
                      : "opacity-100"
                }`}
              />
            </div>
          )}

          {/* Next Arrow (Desktop) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            disabled={currentPage >= totalPages || !!error}
            aria-label="Próximo slide"
            className="hidden sm:inline-flex items-center justify-center absolute right-2 z-10 w-10 h-10 rounded-full bg-white/95 text-[#0a0a0b] border border-[#0a0a0b]/10 shadow-[0_6px_20px_rgba(0,0,0,0.14)] hover:bg-white hover:scale-105 disabled:opacity-30 disabled:hover:scale-100 disabled:cursor-default transition-all cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Bottom Slide Selector */}
        {!error && totalPages > 0 && (
          <footer className="pt-4 flex items-center justify-center">
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 overflow-x-auto max-w-full p-1 bg-white/95 border border-[#0a0a0b]/10 shadow-[0_6px_20px_rgba(0,0,0,0.14)] rounded-full"
              aria-label="Navegação por slide"
            >
              {Array.from({ length: totalPages }, (_, idx) => {
                const pageNum = idx + 1;
                const isActive = pageNum === currentPage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setCurrentPage(pageNum)}
                    aria-label={`Ir para slide ${pageNum}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`min-w-[30px] h-7 px-2 text-[12px] tabular-nums rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#0a0a0b] text-[#f5f4f0] font-medium"
                        : "text-[#0a0a0b]/60 hover:text-[#0a0a0b] hover:bg-[#0a0a0b]/8"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
          </footer>
        )}
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
