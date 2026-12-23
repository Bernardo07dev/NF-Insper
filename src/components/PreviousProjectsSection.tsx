"use client";

import { useEffect, useRef, useState } from "react";
import type { EquityProject } from "@/data/projetos-anteriores";
import { PdfDeckModal } from "@/components/PdfDeckModal";

interface PreviousProjectsSectionProps {
  projects: EquityProject[];
}

function PdfCoverPreview({
  pdfUrl,
  alt,
}: {
  pdfUrl: string;
  alt: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: { destroy: () => Promise<void> } | null = null;

    async function renderCover() {
      try {
        const pdfjsLib = await import("pdfjs-dist");
        pdfjsLib.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        const task = pdfjsLib.getDocument({ url: pdfUrl });
        loadingTask = task;
        const doc = await task.promise;
        if (cancelled) {
          await task.destroy();
          return;
        }

        const page = await doc.getPage(1);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 720;
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        await page.render({
          canvasContext: ctx,
          viewport,
          canvas,
        }).promise;

        if (!cancelled) {
          setLoaded(true);
        }
      } catch {
        // Fallback dark surface remains visible if PDF fails to load
      }
    }

    renderCover();

    return () => {
      cancelled = true;
      if (loadingTask) {
        void loadingTask.destroy();
      }
    };
  }, [pdfUrl]);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0a0a0b]">
      <canvas
        ref={canvasRef}
        aria-label={alt}
        className={`block h-full w-full object-cover transition-[transform,opacity] duration-300 ease-out group-hover:scale-[1.015] ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#111113]">
          <div className="h-4 w-4 rounded-full border border-[#f5f4f0]/20 border-t-[#f5f4f0]/70 animate-spin" />
        </div>
      )}
    </div>
  );
}

export function PreviousProjectsSection({
  projects,
}: PreviousProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<EquityProject | null>(
    null
  );

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h3 className="font-serif-editorial font-light text-[30px] md:text-[36px] leading-[1.1] text-[#0a0a0b]">
            Projetos Anteriores
          </h3>
          <p className="mt-2 text-[14px] text-[#0a0a0b]/60">
            Selecione um projeto para navegar pela apresentação completa
          </p>
        </div>
        <p className="text-[13px] text-[#0a0a0b]/45 tabular-nums">
          {projects.length}{" "}
          {projects.length === 1 ? "projeto publicado" : "projetos publicados"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-[2px] border border-[#0a0a0b]/10 bg-[#f5f4f0] transition-colors duration-200 hover:border-[#0a0a0b]/30"
          >
            {/* Cover Slide Preview */}
            <button
              type="button"
              onClick={() => setActiveProject(project)}
              aria-label={`Abrir apresentação ${project.company}`}
              className="block w-full border-b border-[#0a0a0b]/10 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0b]/40"
            >
              <PdfCoverPreview
                pdfUrl={project.pdfUrl}
                alt={`Capa da apresentação ${project.company}`}
              />
            </button>

            {/* Editorial Footer */}
            <div className="flex items-center justify-between gap-4 px-6 py-5">
              <div className="min-w-0">
                <h4 className="font-serif-editorial font-normal text-[24px] leading-[1.15] tracking-[-0.01em] text-[#0a0a0b]">
                  {project.company}
                </h4>
                <p className="mt-1.5 text-[13px] leading-[1.4] text-[#0a0a0b]/60">
                  {project.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="inline-flex items-center gap-2 shrink-0 rounded-[2px] border border-[#0a0a0b]/20 bg-white px-4 py-2 text-[12px] font-medium text-[#0a0a0b] transition-colors duration-200 hover:border-[#0a0a0b] hover:bg-[#0a0a0b] hover:text-[#f5f4f0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0b]/40"
              >
                Abrir PDF
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {activeProject && (
        <PdfDeckModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}
