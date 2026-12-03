import React from "react";

interface GoogleOfficialIconProps {
  className?: string;
}

/**
 * Official 4-color Google "G" brand emblem SVG.
 */
export function GoogleOfficialIcon({ className = "w-4 h-4" }: GoogleOfficialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.105-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.225 1.18-3.25 0-6.005-2.19-6.99-5.14H1.01v3.14C3.025 21.17 7.19 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.01 14.03A7.185 7.185 0 0 1 4.62 12c0-.7.13-1.39.39-2.03V6.83H1.01A11.978 11.978 0 0 0 0 12c0 1.94.46 3.77 1.01 5.17l4-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.79 0 3.4.62 4.67 1.83l3.5-3.5C18.07 1.19 15.3 0 12 0 7.19 0 3.025 2.83 1.01 6.83l4 3.14c.985-2.95 3.74-5.22 6.99-5.22Z"
      />
    </svg>
  );
}
