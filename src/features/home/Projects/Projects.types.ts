import type { StaticImageData } from 'next/image';

export type TypeTagType = 'web' | 'web3' | 'design' | 'app' | 'pwa' | 'backend' | 'infra' | 'open' | 'wordpress';

export type TypeTag = {
  type: TypeTagType;
  title: string;
};

export type TypeProject = {
  image: StaticImageData;
  title: string;
  url: string;
  description: string;
  tags: TypeTag[];
};

export type TypeProjectCardProps = TypeProject & {
  isExtra?: boolean;
};
