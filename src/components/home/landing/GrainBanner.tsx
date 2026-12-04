/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from 'react';
import { GlitchFloraScene } from '@/components/ui/GlitchFloraScene';
import s from './landing.module.css';
import FloraDataLayer from './FloraDataLayer';

export type GrainPalette = { image: string; fallback: string };

export const PALETTES = {
  ember: {
    image: '/landing/flora/banner-cervo-bloom.webp?v=3',
    fallback: 'linear-gradient(100deg, #6f9996 0%, #b8947d 45%, #df7848 78%, #d23b18 100%)',
  },
  iris: {
    image: '/landing/flora/banner-workspace-bloom.webp?v=3',
    fallback: 'linear-gradient(104deg, #6f86e0 0%, #9aa8ec 35%, #b468d4 70%, #8636bf 100%)',
  },
} satisfies Record<string, GrainPalette>;

export default function GrainBanner({ palette, lockup, lockupWidth, lockupRatio, copy, staticOnly = false }: {
  palette: GrainPalette;
  lockup: string;
  /** lockup width in % of the banner */
  lockupWidth: number;
  /** lockup intrinsic width / height */
  lockupRatio: number;
  copy: ReactNode;
  staticOnly?: boolean;
}) {
  return (
    <div
      className={s.gb}
      style={{
        backgroundImage: `url(${palette.image}), ${palette.fallback}`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {!staticOnly && (
        <GlitchFloraScene
          imageSrc={palette.image}
          className="absolute inset-0 z-0 h-full w-full"
        />
      )}
      <FloraDataLayer src={palette.image} from={0.885} seed={palette === PALETTES.iris ? 5 : 2} className="absolute inset-0 z-[1] h-full w-full" />
      <img
        className={`${s.gbLockup} z-10`}
        src={lockup}
        alt=""
        style={{ width: `${lockupWidth}%`, aspectRatio: lockupRatio }}
      />
      <p className={`${s.gbCopy} z-10`}>{copy}</p>
    </div>
  );
}
