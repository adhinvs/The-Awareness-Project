// @ts-check
import {execSync} from 'node:child_process';
import {imageSizeFromFile} from 'image-size/fromFile';
import {themes as prismThemes} from 'prism-react-renderer';

// Each guide's “Last updated” date, also used in the sitemap, comes from git.
// A shallow clone (Vercel's default) would give wrong dates, so dates are left out there
// unless VERCEL_DEEP_CLONE=true is set in the Vercel project.
function hasFullHistory() {
  try {
    return execSync('git rev-parse --is-shallow-repository', {stdio: ['ignore', 'pipe', 'ignore']}).toString().trim() === 'false';
  } catch {
    return false;
  }
}

// Small or tall pictures look poor when a page is shared, so those pages use the site's own card.
async function suitsSharing(picture) {
  try {
    const {width, height} = await imageSizeFromFile(`static${picture}`);
    return width >= 600 && height >= 315 && width > height;
  } catch {
    return false;
  }
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'The Awareness Project',
  tagline: 'Be Aware. Think Deeper. Decide Smarter',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  url: 'https://theawarenessproject.in',
  baseUrl: '/',
  organizationName: 'TheBlueSignal',
  projectName: 'the-awareness-project',
  onBrokenLinks: 'throw',
  markdown: {
    // A guide's first picture becomes its share image if it suits, unless its front matter sets `image`.
    parseFrontMatter: async params => {
      const result = await params.defaultParseFrontMatter(params);
      const picture = result.content.match(/["'(](\/img\/[^"')]+\.(?:webp|png|jpe?g))["')]/)?.[1];
      if (picture && !result.frontMatter.image && await suitsSharing(picture)) result.frontMatter.image = picture;
      return result;
    },
  },
  i18n: {defaultLocale: 'en', locales: ['en']},
  plugins: ['./plugins/awareness-search'],
  presets: [
    ['classic', {
      docs: {sidebarPath: './sidebars.js', showLastUpdateTime: hasFullHistory()},
      blog: false,
      sitemap: {lastmod: hasFullHistory() ? 'date' : null, changefreq: null, priority: null},
      theme: {customCss: './src/css/custom.css'},
    }],
  ],
  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    metadata: [{property: 'og:site_name', content: 'The Awareness Project'}],
    colorMode: {defaultMode: 'light', disableSwitch: false, respectPrefersColorScheme: false},
    navbar: {
      title: 'The Awareness Project',
      logo: {alt: 'The Awareness Project logo', src: 'img/logo.svg', srcDark: 'img/logodark.svg'},
      items: [
        {
          href: 'https://whatsapp.com/channel/0029Vb7GLFI3AzNVHlcg903x',
          label: 'Get Daily Insights on WhatsApp',
          position: 'left',
          className: 'nav-whatsapp-link',
        },
        {
          href: 'https://thebluesignal.com',
          label: 'The Blue Signal',
          position: 'right',
          className: 'nav-company-link',
        },
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'right',
          label: 'Explore Modules',
          className: 'nav-explore-link',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'The Awareness Project',
          items: [{html: 'A free digital safety education platform by The Blue Signal.'}],
        },
        {
          title: 'Explore',
          items: [
            {label: 'Explore Modules', to: '/docs/intro'},
            {label: 'Get Help in Your Country', to: '/docs/get-help-in-your-country'},
            {label: 'Get Daily Byte-Sized Insights', href: 'https://whatsapp.com/channel/0029Vb7GLFI3AzNVHlcg903x'},
          ],
        },
        {
          title: 'The Blue Signal',
          items: [
            {label: 'About The Blue Signal', href: 'https://thebluesignal.com'},
            {label: 'About Founder', href: 'https://adhinvs.com'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'Contact Us', href: 'mailto:thebluesignalofficial@gmail.com'},
            {label: 'Become a contributor', href: 'mailto:thebluesignalofficial@gmail.com'},
            {label: 'Report an Issue', href: 'mailto:thebluesignalofficial@gmail.com'},
          ],
        },
      ],
      copyright: '<div style="margin-top: 1.5rem;">An Initiative by The Blue Signal © 2026.</div>',
    },
    prism: {theme: prismThemes.github, darkTheme: prismThemes.dracula},
  },
};

export default config;
