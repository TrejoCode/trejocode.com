type TypeJsonLdProps = {
  data: Record<string, unknown>;
};

const JsonLd = ({ data }: TypeJsonLdProps) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);

export default JsonLd;
