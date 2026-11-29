"use client";

import React from "react";

/**
 * Shared top and bottom organic #FFFCF5 SVG wave overlays for scroll curtain interludes.
 * Replaces straight horizontal edges between stacked #FFFCF5 sections and fixed media portals.
 */
export function CurtainWaveEdges() {
  return (
    <>
      {/* Top Wave Transition from Preceding #FFFCF5 Section (-top-[3px] seals mobile subpixel seams) */}
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="absolute -top-[3px] left-0 w-full h-10 sm:h-14 md:h-20 pointer-events-none block"
      >
        <path
          d="M0,0 L1440,0 L1440,22 C1180,56 910,8 610,38 C350,62 155,16 0,34 Z"
          fill="#FFFCF5"
        />
        <path
          d="M0,34 C155,16 350,62 610,38 C910,8 1180,56 1440,22"
          fill="none"
          stroke="#E9E0D2"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Bottom Wave Transition into Following #FFFCF5 Section (-bottom-[3px] seals mobile subpixel seams) */}
      <svg
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="absolute -bottom-[3px] left-0 w-full h-10 sm:h-14 md:h-20 pointer-events-none block"
      >
        <path
          d="M0,64 L1440,64 L1440,28 C1200,8 950,54 650,24 C370,-2 175,48 0,20 Z"
          fill="#FFFCF5"
        />
        <path
          d="M0,20 C175,48 370,-2 650,24 C950,54 1200,8 1440,28"
          fill="none"
          stroke="#E9E0D2"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </>
  );
}
