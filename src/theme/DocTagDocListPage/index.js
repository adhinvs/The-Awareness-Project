import React from 'react';
import Head from '@docusaurus/Head';
import DocTagDocListPage from '@theme-original/DocTagDocListPage';

// Tag pages only list links, so search engines are asked to index the guides instead.
// The sitemap leaves out any page marked noindex.
export default function DocTagDocListPageWrapper(props) {
  return (
    <>
      <DocTagDocListPage {...props} />
      <Head><meta name="robots" content="noindex, follow" /></Head>
    </>
  );
}
