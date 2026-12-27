import { startTransition, useCallback, useEffect, useRef, useState } from "react";
import { sanityConfigured } from "../sanity/config";
import { mapPortfolioData } from "../utils/mapSanityData";


export default function usePortfolioContent(initialContent) {
  const [data, setData] = useState(() => initialContent ?? mapPortfolioData());
  const [error, setError] = useState(null);
  const lastResponse = useRef(null);

  const load = useCallback(async (force) => {
    if (!sanityConfigured) return;
    try {
      // The snapshot can hydrate without waiting for the Sanity client.
      const { readPortfolio } = await import("../utils/portfolioResource");
      const raw = await readPortfolio({ force });
      // Even a fast response can arrive while a lazy section is still hydrating.
      startTransition(() => setError(null));
      // Focus and visibility events can both return the same cached response.
      if (lastResponse.current === raw) return;
      const next = mapPortfolioData(raw);
      lastResponse.current = raw;
      startTransition(() => {
        setData(previous => JSON.stringify(previous) === JSON.stringify(next) ? previous : next);
      });
    } catch {
      startTransition(() => {
        setError("Live content is temporarily unavailable. Saved portfolio content is shown.");
      });
    }
  }, []);

  const refetch = useCallback(() => load(true), [load]);

  useEffect(() => {
    if (!sanityConfigured) return;
    const refresh = () => {
      if (!document.hidden) load(false);
    };
    const poll = setInterval(refresh, 30000);
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(poll);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load]);

  return { ...data, loading: false, error, refetch, sanityConfigured };
}
