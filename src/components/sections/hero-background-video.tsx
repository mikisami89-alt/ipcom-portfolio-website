'use client';

import { motion } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';

type ServiceKey =
  | 'default'
  | 'data-center'
  | 'security'
  | 'video-conferencing'
  | 'smart-classrooms'
  | 'operation-monitoring';

interface VideoSpec {
  key: ServiceKey;
  src: string;
}

export default function HeroBackgroundVideo({ active }: { active: ServiceKey }) {
  const videos: VideoSpec[] = useMemo(
    () => [
      { key: 'default', src: 'https://videos.pexels.com/video-files/17330206/17330206-uhd_2560_1440_30fps.mp4' },
      { key: 'data-center', src: 'https://videos.pexels.com/video-files/14374859/14374859-uhd_2560_1440_24fps.mp4' },
      { key: 'security', src: 'https://videos.pexels.com/video-files/5740632/5740632-uhd_2560_1440_25fps.mp4' },
      { key: 'video-conferencing', src: 'https://videos.pexels.com/video-files/2779073/2779073-uhd_2560_1440_25fps.mp4' },
      { key: 'smart-classrooms', src: 'https://videos.pexels.com/video-files/7009840/7009840-uhd_2560_1440_25fps.mp4' },
      { key: 'operation-monitoring', src: 'https://videos.pexels.com/video-files/4700601/4700601-uhd_2560_1440_25fps.mp4' },
    ],
    []
  );

  const refs = useRef<Record<ServiceKey, HTMLVideoElement | null>>({
    default: null,
    'data-center': null,
    security: null,
    'video-conferencing': null,
    'smart-classrooms': null,
    'operation-monitoring': null,
  });

  useEffect(() => {
    const current = refs.current[active];
    // Pause others
    Object.entries(refs.current).forEach(([key, el]) => {
      if (!el) return;
      if (key === active) {
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    });
  }, [active]);

  return (
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-black" />
      {videos.map((v) => {
        const visible = v.key === active;
        return (
          <motion.video
            key={v.key}
            ref={(el) => {
              refs.current[v.key] = el;
            }}
            autoPlay={v.key === 'default'}
            muted
            loop
            playsInline
            preload={v.key === 'default' ? 'auto' : 'metadata'}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ willChange: 'opacity, transform' }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: visible ? 1 : 0, scale: visible ? 1.05 : 1 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            src={v.src}
          />
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40 pointer-events-none" />
    </div>
  );
}
