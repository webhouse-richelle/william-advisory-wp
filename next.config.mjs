import createMDX from "@next/mdx"

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  async redirects() {
    return [
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/insights",
        destination: "/blog",
        permanent: true,
      },
      {
        source: "/insights/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      {
        source: "/insights/author/:slug",
        destination: "/blog/author/:slug",
        permanent: true,
      },
      {
        source: "/courses",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/courses/:slug",
        destination: "/:slug",
        permanent: true,
      },
      {
        source: "/services/growth-strategy-consulting",
        destination: "/growth-and-strategy-consulting",
        permanent: true,
      },
      {
        source: "/services/outsourced-cfo",
        destination: "/outsourced-cfo",
        permanent: true,
      },
      {
        source: "/services/business-valuations",
        destination: "/business-valuations",
        permanent: true,
      },
      {
        source: "/services/turnaround-management",
        destination: "/turnaround-management",
        permanent: true,
      },
      {
        source: "/book-free-consultation",
        destination: "/free-consultation",
        permanent: true,
      },
      {
        source: "/blog/author/william-advisory",
        destination: "/blog/author/jake-elliott",
        permanent: true,
      },
      {
        source: "/blog/category/:slug/",
        destination: "/blog/category/:slug",
        permanent: true,
      },
      {
        source: "/industries/building-construction",
        destination: "/industries/building-and-construction",
        permanent: true,
      },
      {
        source: "/industries/retail-2",
        destination: "/industries/retail",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow",
          },
        ],
      },
    ]
  },
}

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
})

export default withMDX(nextConfig)
