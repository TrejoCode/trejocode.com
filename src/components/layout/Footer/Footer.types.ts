export type TypeFooterLink = {
  id: number;
  label: string;
  url: string;
  external?: boolean;
};

export type TypeFooterGroup = {
  id: number;
  title: string;
  links: TypeFooterLink[];
};
