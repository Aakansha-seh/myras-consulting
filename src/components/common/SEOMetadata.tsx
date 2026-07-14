import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOMetadataProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
}

export const SEOMetadata: React.FC<SEOMetadataProps> = ({
  title,
  description,
  keywords = 'financial consulting, CFO services, business accounting, tax audits, wealth advisory, IPO readiness',
  canonicalUrl
}) => {
  const location = useLocation();

  useEffect(() => {
    // 1. Title Tag
    document.title = `${title} | Myras Consulting`;

    // 2. Meta Description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);

    // 3. Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', keywords);

    // 4. Canonical URL Link
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    const href = canonicalUrl || `https://myrasconsulting.com${location.pathname}`;
    linkCanonical.setAttribute('href', href);

    // 5. Open Graph Meta Tags
    const updateOGTag = (property: string, content: string) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateOGTag('og:title', `${title} | Myras Consulting`);
    updateOGTag('og:description', description);
    updateOGTag('og:url', href);
    updateOGTag('og:type', 'website');
    updateOGTag('og:image', 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop');

    // 6. Twitter Card Tags
    const updateTwitterTag = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    updateTwitterTag('twitter:card', 'summary_large_image');
    updateTwitterTag('twitter:title', `${title} | Myras Consulting`);
    updateTwitterTag('twitter:description', description);
  }, [title, description, keywords, canonicalUrl, location.pathname]);

  return null;
};
