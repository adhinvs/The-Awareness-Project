import React from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDoc} from '@docusaurus/plugin-content-docs/client';

// Search title, share image and structured data for each guide.
// `seo_title` in a page's front matter is what search engines show; `title` stays the name on the site.
export default function DocItemMetadata() {
  const {siteConfig} = useDocusaurusContext();
  const {metadata, frontMatter, assets} = useDoc();
  const title = frontMatter.seo_title ?? metadata.title;
  const image = assets.image ?? frontMatter.image;
  const organization = {'@type': 'Organization', '@id': `${siteConfig.url}/#organization`, name: 'The Blue Signal', url: 'https://thebluesignal.com'};
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    alternativeHeadline: metadata.title,
    description: metadata.description,
    url: siteConfig.url + metadata.permalink,
    image: image && new URL(image, siteConfig.url).href,
    dateModified: metadata.lastUpdatedAt ? new Date(metadata.lastUpdatedAt).toISOString() : undefined,
    keywords: metadata.tags.map(tag => tag.label.replace(/-/g, ' ')).join(', '),
    inLanguage: 'en',
    isAccessibleForFree: true,
    isPartOf: {'@type': 'WebSite', '@id': `${siteConfig.url}/#website`, name: siteConfig.title, url: `${siteConfig.url}/`},
    author: organization,
    publisher: organization,
  };
  return (
    <>
      <PageMetadata title={title} description={metadata.description} keywords={frontMatter.keywords} image={image} />
      <Head>
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(article)}</script>
      </Head>
    </>
  );
}
