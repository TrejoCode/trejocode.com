import type { StaticImageData } from 'next/image';

export type TypePartner = {
  id: number;
  name: string;
  url: string;
  image: StaticImageData;
  width: number;
  height?: number;
};
