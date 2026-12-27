import { useRef, useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyButton({ value, label }) {
  const [message, setMessage] = useState("");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Copy unavailable. Select the text manually.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 4000);
  }

  const copied = message === "Copied";
  const Icon = copied ? Check : Copy;
  return (
    <div className="copy-control">
      <button
        type="button"
        title={copied ? "Copied" : `Copy ${label}`}
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="copy-button"
        data-copied={copied}
      >
        <Icon size={16} aria-hidden="true" />
      </button>
      <span role="status" className={message && !copied ? "copy-error" : "sr-only"}>{message}</span>
    </div>
  );
}
