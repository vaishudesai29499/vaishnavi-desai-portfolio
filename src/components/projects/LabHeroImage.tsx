import { useState } from 'react'

const SRC = '/images/interviewforge-ai.png'

/** 16:9 hero image for the AI Agent Engineering Lab. Falls back to a clean placeholder UI if the file is missing. */
export default function LabHeroImage({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`group aspect-video w-full overflow-hidden rounded-2xl border border-ice/20 bg-[#101418] shadow-[0_20px_50px_rgba(0,0,0,.5)] sm:rounded-3xl ${className}`}>
      {failed ? (
        <div
          role="img"
          aria-label="AI interview platform preview placeholder"
          className="flex h-full w-full flex-col gap-3 p-4 transition-transform duration-500 group-hover:scale-[1.03] sm:p-5"
          style={{ background: 'linear-gradient(145deg, hsl(190 60% 10%), hsl(230 70% 24%))' }}
        >
          <div className="flex items-center gap-1.5">
            <i className="h-2 w-2 rounded-full bg-white/30" />
            <i className="h-2 w-2 rounded-full bg-white/30" />
            <i className="h-2 w-2 rounded-full bg-white/30" />
            <span className="ml-3 font-mono text-[11px] text-white/60">InterviewForge AI </span>
          </div>
          <div className="flex flex-1 gap-3">
            <div className="flex flex-1 flex-col justify-center gap-2">
              <div className="w-4/5 rounded-xl rounded-bl-sm bg-white/10 p-2.5"><i className="block h-1.5 w-full rounded bg-white/40" /></div>
              <div className="ml-auto w-3/5 rounded-xl rounded-br-sm bg-[#7621B0]/70 p-2.5"><i className="block h-1.5 w-full rounded bg-white/60" /></div>
              <div className="w-2/3 rounded-xl rounded-bl-sm bg-white/10 p-2.5"><i className="block h-1.5 w-full rounded bg-white/40" /></div>
            </div>
            <div className="hidden w-2/5 flex-col justify-center gap-2.5 sm:flex">
              {[80, 60, 90].map((w) => (
                <div key={w} className="h-2 rounded-full bg-white/10"><i className="block h-full rounded-full bg-[#BE4C00]" style={{ width: `${w}%` }} /></div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <img
          src={SRC}
          alt="AI interview platform dashboard preview"
          width={1024}
          height={576}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-[center_30%] transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}
    </figure>
  )
}
