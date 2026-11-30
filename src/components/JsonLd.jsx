import React from 'react';
import { CONTENT } from '../data/hotelManagement.content';

export default function JsonLd() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'ASET College of Science & Technology',
    department: {
      '@type': 'EducationalOrganization',
      name: 'Department of Hotel Management & Culinary Arts'
    },
    url: 'https://www.asetcollege.ac.in/hotel-management',
    logo: 'https://www.asetcollege.ac.in/assets/img/brand-logo.webp',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'No: 28, Irulapalayam, Kuthambakkam',
        addressLocality: 'Chennai',
        postalCode: '600124',
        addressCountry: 'IN'
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'Varathaiyangar Palayam, Saravanampatti',
        addressLocality: 'Coimbatore',
        postalCode: '641110',
        addressCountry: 'IN'
      }
    ],
    telephone: ['+919159499973', '+919159499975'],
    email: 'contact@asetsafety.ac.in'
  };

  const courseSchemas = CONTENT.programmes.items.map((prog) => ({
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: prog.title,
    description: prog.facts.join('; '),
    provider: {
      '@type': 'CollegeOrUniversity',
      name: 'ASET College - Department of Hotel Management & Culinary Arts',
      sameAs: 'https://www.asetcollege.ac.in'
    },
    timeRequired: prog.duration,
    educationalCredentialAwarded: prog.title
  }));

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CONTENT.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      {courseSchemas.map((cs, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(cs) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
