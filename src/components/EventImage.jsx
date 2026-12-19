import { useState } from "react";

/**
 * Decorative event photo. Renders nothing if the source is missing or fails to load,
 * so the parent's fallback artwork shows instead of a broken-image icon.
 */
export default function EventImage({ src, className = "", ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
