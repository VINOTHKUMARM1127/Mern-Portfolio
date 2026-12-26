import { createClient } from "@sanity/client";
import { sanityConfig, sanityConfigured } from "./config";

const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || "2024-05-01";

/**
 * In dev, route API calls through Vite proxy (/sanity → apicdn) to avoid CORS.
 * For production, add your site URL in Sanity: Manage → API → CORS origins.
 */
const useDevProxy = import.meta.env.DEV && !import.meta.env.SSR && sanityConfigured;

export const sanityClient = createClient({
  ...sanityConfig,
  apiVersion,
  useCdn: true,
  perspective: "published",
  timeout: 10000,
  maxRetries: 1,
  ...(useDevProxy && {
    useProjectHostname: false,
    apiHost: `${window.location.origin}/sanity`,
  }),
});
