import React from 'react';

interface SchemaMarkupProps {
  type: 'Organization' | 'LocalBusiness' | 'BreadcrumbList' | 'FAQPage';
  data: Record<string, any>;
}

export const SchemaMarkup: React.FC<SchemaMarkupProps> = ({ type, data }) => {
  const getSchema = () => {
    switch (type) {
      case 'Organization':
        return {
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'BYZAS',
          url: 'https://byzas.co',
          logo: 'https://byzas.co/byzas-logo-white.svg',
          description: data.description || 'Premium luxury chauffeur and VIP transportation services',
          sameAs: [
            'https://www.instagram.com/byzas_istanbul',
            'https://www.linkedin.com/company/byzas',
            'https://twitter.com/byzas_istanbul',
          ],
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'Customer Service',
            telephone: '+90-543-480-8877',
            email: 'info@byzas.co',
          },
        };

      case 'LocalBusiness':
        return {
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'BYZAS',
          image: data.image || 'https://byzas.co/hagia_sophia-blog-hero.webp',
          description: data.description || 'VIP Transportation Services',
          address: {
            '@type': 'PostalAddress',
            streetAddress: data.streetAddress || 'Istanbul',
            addressLocality: 'Istanbul',
            postalCode: data.postalCode || '34000',
            addressCountry: 'TR',
          },
          telephone: '+90-543-480-8877',
          url: 'https://byzas.co',
          priceRange: '$$$$',
          areaServed: ['Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bodrum'],
        };

      case 'BreadcrumbList':
        return {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: data.breadcrumbs.map((crumb: any, index: number) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: crumb.name,
            item: crumb.url,
          })),
        };

      case 'FAQPage':
        return {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: data.faqs.map((faq: any) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        };

      default:
        return {};
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(getSchema()) }}
    />
  );
};

export default SchemaMarkup;
