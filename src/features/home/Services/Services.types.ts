import type { StaticImageData } from 'next/image';

export type TypeTech = {
  icon: StaticImageData;
  alt: string;

  invertOnDark?: boolean;
};

export type TypeServiceTone = 'accent' | 'info' | 'foreground' | 'muted';

export type TypeService = {
  id: number;
  icon: StaticImageData;
  title: string;
  description: string;
  btnLabel: string;
  techs: TypeTech[];
  tone: TypeServiceTone;
  video: string;
};
