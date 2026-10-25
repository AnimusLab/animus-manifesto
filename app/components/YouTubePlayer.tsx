'use client';

import React, { useState } from 'react';

interface Props {
  url?: string;
  videoId?: string;
  channel?: string;
  title?: string;
  notes?: string;
}

export default function YouTubePlayer({ url, videoId, channel, title, notes }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);

  // If YouTube video, we have a video ID
  if (videoId) {
    const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

    if (isPlaying) {
      return (
        <div className="relative aspect-video w-full animate-fadeIn overflow-hidden border border-line bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title || "YouTube video player"}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute left-0 top-0 h-full w-full"
          ></iframe>
        </div>
      );
    }

    return (
      <div
        onClick={() => setIsPlaying(true)}
        className="group relative flex aspect-video w-full cursor-pointer flex-col justify-end overflow-hidden border border-line bg-ink"
      >
        {/* Thumbnail background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnailUrl}
          alt={title || "Video Briefing Thumbnail"}
          className="absolute inset-0 h-full w-full object-cover brightness-[0.22] contrast-[1.1] transition-all duration-700 group-hover:scale-[1.02] group-hover:brightness-[0.3]"
          onError={(e) => {
            e.currentTarget.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
          }}
        />

        {/* Gradient overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-5">
          {/* Top row */}
          <div className="flex items-start justify-between">
            {channel && (
              <span className="border border-line-strong bg-ink/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-bone-dim">
                {channel}
              </span>
            )}
            <span className="border border-line-strong bg-ink/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
              YouTube
            </span>
          </div>

          {/* Play button */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-ink/90 transition-all duration-300 group-hover:scale-105 group-hover:border-brass-400 group-hover:bg-brass-500/10">
              <svg
                className="ml-0.5 h-5 w-5 text-bone-dim transition-colors group-hover:text-brass-300"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>

          {/* Bottom row */}
          <div className="mt-auto space-y-1.5 text-left">
            <h4 className="text-sm font-medium leading-snug tracking-tight text-bone transition-colors duration-300 group-hover:text-brass-200">
              {title || "Play Video Briefing"}
            </h4>
            {notes && (
              <p className="line-clamp-2 text-[11.5px] font-light leading-relaxed text-muted">
                {notes}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // External video link (e.g. CNBC, WSJ)
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex aspect-video w-full cursor-pointer flex-col justify-between overflow-hidden border border-line bg-ink-2/50 p-5 transition-colors hover:border-line-strong"
    >
      {/* Top row */}
      <div className="flex w-full items-start justify-between">
        {channel && (
          <span className="border border-line-strong bg-ink/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-bone-dim">
            {channel}
          </span>
        )}
        <span className="flex items-center gap-1 border border-line-strong bg-ink/70 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
          External ↗
        </span>
      </div>

      {/* Center link icon */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full border border-line-strong bg-ink/90 transition-all duration-300 group-hover:scale-105 group-hover:border-brass-400 group-hover:bg-brass-500/10">
          <svg
            className="h-5 w-5 text-bone-dim transition-colors group-hover:text-brass-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </div>
      </div>

      {/* Bottom row */}
      <div className="mt-auto space-y-1.5 text-left">
        <h4 className="text-sm font-medium leading-snug tracking-tight text-bone transition-colors duration-300 group-hover:text-brass-200">
          {title || "Open External Video"}
        </h4>
        {notes && (
          <p className="line-clamp-2 text-[11.5px] font-light leading-relaxed text-muted">
            {notes}
          </p>
        )}
      </div>
    </a>
  );
}
