import { createMDX } from 'fumadocs-mdx/next';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/docs/solidx',
        destination: '/docs/solidx/quick-start',
        permanent: false,
      },
      {
        source: '/docs/test-hub',
        destination: '/docs/test-hub/getting-started/quickstart',
        permanent: false,
      },
      {
        source: '/docs/product-modules',
        destination: '/docs/test-hub/getting-started/quickstart',
        permanent: true,
      },
      ...['/docs/product-modules/test-hub', '/docs/solidx/product-modules/test-hub'].flatMap((source) => [
        {
          source,
          destination: '/docs/test-hub/getting-started/quickstart',
          permanent: true,
        },
        {
          source: `${source}/:path*`,
          destination: '/docs/test-hub/getting-started/quickstart',
          permanent: true,
        },
      ]),
      ...['quick-start', 'developer-docs', 'recipes', 'tutorial', 'admin-docs'].flatMap((section) => [
        {
          source: `/docs/${section}`,
          destination: `/docs/solidx/${section}`,
          permanent: true,
        },
        {
          source: `/docs/${section}/:path*`,
          destination: `/docs/solidx/${section}/:path*`,
          permanent: true,
        },
      ]),
    ];
  },
};

const withMDX = createMDX();

export default withMDX(config);
