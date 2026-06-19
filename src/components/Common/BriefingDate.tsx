"use client";

import { useEffect, useState } from "react";

/**
 * Renders the visitor's current date (e.g. "Mon Jun 9, 2026") for the
 * product-mockup briefing headers.
 *
 * The marketing pages are statically prerendered, so the date is filled in
 * on the client after mount. The initial render is an empty (non-breaking
 * space) placeholder so the server and first client render match — this
 * avoids any hydration mismatch.
 */
const BriefingDate = ({ className = "" }: { className?: string }) => {
  const [label, setLabel] = useState("");

  useEffect(() => {
    setLabel(
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    );
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {label || " "}
    </span>
  );
};

export default BriefingDate;
