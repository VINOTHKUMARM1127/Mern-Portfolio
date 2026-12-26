import { useEffect, useState } from "react";

export function useScrolledPast(threshold) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let previous;
    function update() {
      const next = window.scrollY > threshold;
      if (next === previous) return;
      previous = next;
      setPast(next);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return past;
}
