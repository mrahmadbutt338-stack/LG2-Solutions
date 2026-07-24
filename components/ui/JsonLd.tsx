export default function JsonLd({ data }: { data: any }) {
  if (!data) return null;
  
  // If data is a function, call it to get the object
  const schema = typeof data === 'function' ? data() : data;
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
