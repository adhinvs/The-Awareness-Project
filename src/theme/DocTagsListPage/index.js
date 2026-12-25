import React from 'react';
import Head from '@docusaurus/Head';
import DocTagsListPage from '@theme-original/DocTagsListPage';

// Tag pages only list links, so search engines are asked to index the guides instead.
// The sitemap leaves out any page marked noindex.
export default function DocTagsListPageWrapper(props) {
  return (
    <>
      <DocTagsListPage {...props} />
      <Head><meta name="robots" content="noindex, follow" /></Head>
    </>
  );
}
