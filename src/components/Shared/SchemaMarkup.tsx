import React from 'react';

interface SchemaMarkupProps {
  schema: Record<string, any>;
}

export const SchemaMarkup: React.FC<SchemaMarkupProps> = ({ schema }) => {
  const schemaType = schema?.['@type'];
  
  // ❌ Product/Offer schema'larını BLOKLAYIYORUZ - index.html'de yeterli
  if (
    schemaType === 'Product' ||
    schemaType === 'Offer' ||
    schemaType === 'OfferCatalog'
  ) {
    console.warn(`⚠️ Product/Offer schema blocked: ${schemaType}`);
    return null;
  }

  // ✅ Diğer tüm schema'lar güvenli - render et
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};

export default SchemaMarkup;
