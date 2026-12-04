import { useId, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { PRINX_VIDEO_DESCRIPTION, PRINX_VIDEO_ID, PRINX_VIDEO_TITLE, PRINX_VIDEO_URL } from '../lib/prinxVideo';

export default function PrinxVideo({ staticOnly = false }: { staticOnly?: boolean }) {
  const id = useId();
  const [loaded, setLoaded] = useState(false);
  const playerArea = useRef<HTMLDivElement>(null);

  return (
    <section id="video-pneus-prinx" aria-labelledby={id} className="mx-auto my-8 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm sm:p-6">
      <p className="text-sm font-bold text-slate-700">Vídeo · Suprema Vídeos</p>
      <h2 id={id} className="mt-1 text-xl font-bold sm:text-2xl">{PRINX_VIDEO_TITLE}</h2>
      <p className="my-3 text-base leading-relaxed text-slate-700">{PRINX_VIDEO_DESCRIPTION}</p>
      {!staticOnly && (
        <div ref={playerArea} tabIndex={-1} aria-label="Área do player do YouTube" className="mb-3">
          {loaded ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${PRINX_VIDEO_ID}?playsinline=1`}
              title={PRINX_VIDEO_TITLE}
              className="mx-auto block aspect-[9/16] w-full max-w-72 rounded-xl bg-slate-950"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-left font-bold text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              onClick={() => {
                setLoaded(true);
                playerArea.current?.focus();
              }}
            >
              <Play size={18} aria-hidden="true" /> Carregar vídeo
            </button>
          )}
        </div>
      )}
      <a href={PRINX_VIDEO_URL} target="_blank" rel="noopener noreferrer" className="inline-block py-2 font-bold text-slate-800 underline underline-offset-4">
        Assistir ao vídeo no YouTube (nova aba)
      </a>
    </section>
  );
}
