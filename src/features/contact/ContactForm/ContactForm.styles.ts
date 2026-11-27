const field =
  'w-full rounded-(--field-radius) border border-field-border bg-field-background px-4 text-body-lg text-field-foreground outline-offset-2 placeholder:text-field-placeholder hover:border-foreground focus-visible:outline-2 focus-visible:outline-focus';

export const contactFormStyles = {
  form: 'mt-6 flex w-full flex-col gap-6',
  label: 'flex w-full flex-col gap-2 text-foreground',
  labelText: 'text-body font-medium',
  input: `h-12 ${field}`,
  textarea: `min-h-32 resize-none py-3 ${field}`,
  actions: 'mt-2',
} as const;
