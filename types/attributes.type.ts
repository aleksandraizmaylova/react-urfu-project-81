export type Attributes = {
  [key: string]: string | number | undefined | Attributes;
  label?: string;
  labelHtml?: Attributes;
  as?: string;
};
