import createMDX from "@next/mdx";
import createNextIntlPlugin from "next-intl/plugin";

const withIntl = createNextIntlPlugin();
export default withIntl(
  createMDX()({
    devIndicators: false,
    agentRules: false,
    experimental: { agentUpgrade: false },
    async redirects() {
      return [{ source: "/", destination: "/fr", permanent: false }];
    },
  }),
);
