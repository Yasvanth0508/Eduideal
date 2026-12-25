"use client";

import React from "react";

export function GlassRodWoolDiagram() {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 460 150"
        className="mx-auto block h-auto w-full max-w-[460px]"
        role="img"
        aria-label="Glass rod losing electrons to woollen cloth"
      >
        <defs>
          <marker
            id="arrow-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C0222E" />
          </marker>
        </defs>
        <rect
          x="25"
          y="78"
          width="140"
          height="32"
          rx="6"
          fill="#fafafa"
          stroke="#171717"
          strokeWidth="2"
        />
        <text
          x="95"
          y="99"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#171717"
        >
          Glass rod (+)
        </text>
        <rect
          x="295"
          y="74"
          width="140"
          height="40"
          rx="8"
          fill="#fafafa"
          stroke="#171717"
          strokeWidth="2"
        />
        <text
          x="365"
          y="99"
          textAnchor="middle"
          fontSize="14"
          fontWeight="600"
          fill="#171717"
        >
          Woollen cloth (−)
        </text>
        <path
          d="M 125 72 Q 230 16 335 70"
          fill="none"
          stroke="#C0222E"
          strokeWidth="2"
          markerEnd="url(#arrow-red)"
        />
        <text
          x="230"
          y="30"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#C0222E"
        >
          e⁻ (electron)
        </text>
      </svg>
    </figure>
  );
}

export function CoulombSeparationDiagram() {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 420 100"
        className="mx-auto block h-auto w-full max-w-[420px]"
        role="img"
        aria-label="Charges q1 and q2 separated by distance r"
      >
        <line
          x1="75"
          y1="45"
          x2="345"
          y2="45"
          stroke="#525252"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <circle cx="75" cy="45" r="14" fill="#171717" />
        <text
          x="75"
          y="50"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#ffffff"
        >
          q₁
        </text>
        <circle cx="345" cy="45" r="14" fill="#C0222E" />
        <text
          x="345"
          y="50"
          textAnchor="middle"
          fontSize="13"
          fontWeight="700"
          fill="#ffffff"
        >
          q₂
        </text>
        <text
          x="210"
          y="32"
          textAnchor="middle"
          fontSize="15"
          fontWeight="600"
          fill="#171717"
        >
          r
        </text>
      </svg>
    </figure>
  );
}

export function CoulombVectorDiagram() {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 500 220"
        className="mx-auto block h-auto w-full max-w-[500px]"
        role="img"
        aria-label="Coulomb law in vector form showing position vectors r1 and r2 and forces F12 and F21"
      >
        <defs>
          <marker
            id="vec-black"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#171717" />
          </marker>
          <marker
            id="vec-red"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C0222E" />
          </marker>
        </defs>
        {/* Origin O */}
        <circle cx="55" cy="185" r="4" fill="#171717" />
        <text x="40" y="200" fontSize="14" fontWeight="700" fill="#171717">
          O
        </text>
        {/* r1 */}
        <line
          x1="55"
          y1="185"
          x2="168"
          y2="82"
          stroke="#171717"
          strokeWidth="2"
          markerEnd="url(#vec-black)"
        />
        <text x="102" y="122" fontSize="14" fontWeight="600" fill="#171717">
          r⃗₁
        </text>
        {/* r2 */}
        <line
          x1="55"
          y1="185"
          x2="335"
          y2="132"
          stroke="#171717"
          strokeWidth="2"
          markerEnd="url(#vec-black)"
        />
        <text x="205" y="176" fontSize="14" fontWeight="600" fill="#171717">
          r⃗₂
        </text>
        {/* Line joining q1 and q2 */}
        <line
          x1="175"
          y1="76"
          x2="342"
          y2="130"
          stroke="#737373"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
        <text x="264" y="92" fontSize="13.5" fontWeight="600" fill="#525252">
          r⃗₁₂ / r⃗₂₁
        </text>
        {/* Forces */}
        <line
          x1="175"
          y1="76"
          x2="105"
          y2="52"
          stroke="#C0222E"
          strokeWidth="2.5"
          markerEnd="url(#vec-red)"
        />
        <text x="88" y="44" fontSize="14" fontWeight="700" fill="#C0222E">
          F⃗₁₂
        </text>
        <line
          x1="342"
          y1="130"
          x2="418"
          y2="155"
          stroke="#C0222E"
          strokeWidth="2.5"
          markerEnd="url(#vec-red)"
        />
        <text x="424" y="162" fontSize="14" fontWeight="700" fill="#C0222E">
          F⃗₂₁
        </text>
        {/* Charges */}
        <circle cx="175" cy="76" r="11" fill="#171717" />
        <text
          x="175"
          y="80"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          q₁
        </text>
        <circle cx="342" cy="130" r="11" fill="#171717" />
        <text
          x="342"
          y="134"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          q₂
        </text>
      </svg>
    </figure>
  );
}

export function DipoleAxisDiagram() {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 560 130"
        className="mx-auto block h-auto w-full max-w-[560px]"
        role="img"
        aria-label="Electric field on the axis of a dipole"
      >
        <defs>
          <marker
            id="dip-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C0222E" />
          </marker>
        </defs>
        <line
          x1="40"
          y1="65"
          x2="520"
          y2="65"
          stroke="#d4d4d4"
          strokeWidth="1.5"
        />
        <circle cx="70" cy="65" r="12" fill="#171717" />
        <text
          x="70"
          y="69"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          −q
        </text>
        <circle cx="150" cy="65" r="3.5" fill="#525252" />
        <text x="150" y="88" textAnchor="middle" fontSize="13" fill="#525252">
          O
        </text>
        <circle cx="230" cy="65" r="12" fill="#C0222E" />
        <text
          x="230"
          y="69"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          +q
        </text>
        <text x="110" y="54" textAnchor="middle" fontSize="13" fill="#525252">
          l
        </text>
        <text x="190" y="54" textAnchor="middle" fontSize="13" fill="#525252">
          l
        </text>
        {/* Point A */}
        <circle cx="400" cy="65" r="4.5" fill="#171717" />
        <text
          x="400"
          y="88"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#171717"
        >
          A
        </text>
        <text x="275" y="112" textAnchor="middle" fontSize="13" fill="#525252">
          x (from O to A)
        </text>
        {/* E1 left, E2 right */}
        <line
          x1="400"
          y1="65"
          x2="335"
          y2="65"
          stroke="#171717"
          strokeWidth="2"
        />
        <text
          x="330"
          y="53"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="600"
          fill="#171717"
        >
          E₁
        </text>
        <line
          x1="400"
          y1="65"
          x2="495"
          y2="65"
          stroke="#C0222E"
          strokeWidth="2.5"
          markerEnd="url(#dip-arrow)"
        />
        <text
          x="485"
          y="53"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="700"
          fill="#C0222E"
        >
          E₂
        </text>
      </svg>
    </figure>
  );
}

export function DipoleTorqueDiagram() {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 480 200"
        className="mx-auto block h-auto w-full max-w-[480px]"
        role="img"
        aria-label="Electric dipole inclined at angle theta in a uniform electric field E"
      >
        <defs>
          <marker
            id="field-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a3a3a3" />
          </marker>
        </defs>
        {[40, 100, 160].map((y) => (
          <line
            key={y}
            x1="30"
            y1={y}
            x2="440"
            y2={y}
            stroke="#d4d4d4"
            strokeWidth="1.8"
            markerEnd="url(#field-arrow)"
          />
        ))}
        <text x="448" y="105" fontSize="15" fontWeight="700" fill="#525252">
          E⃗
        </text>
        {/* Dipole rod */}
        <line
          x1="150"
          y1="145"
          x2="310"
          y2="55"
          stroke="#171717"
          strokeWidth="3"
        />
        {/* Vertical 2a sin theta */}
        <line
          x1="310"
          y1="55"
          x2="310"
          y2="145"
          stroke="#C0222E"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <line
          x1="150"
          y1="145"
          x2="310"
          y2="145"
          stroke="#737373"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="320" y="104" fontSize="13.5" fontWeight="600" fill="#C0222E">
          2a sinθ
        </text>
        <text x="200" y="138" fontSize="13.5" fontWeight="600" fill="#525252">
          θ
        </text>
        <circle cx="150" cy="145" r="12" fill="#171717" />
        <text
          x="150"
          y="149"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          −q
        </text>
        <circle cx="310" cy="55" r="12" fill="#C0222E" />
        <text
          x="310"
          y="59"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#fff"
        >
          +q
        </text>
      </svg>
    </figure>
  );
}

export function GaussSphereDiagram() {
  return (
    <figure className="my-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white p-4">
      <svg
        viewBox="0 0 340 220"
        className="mx-auto block h-auto w-full max-w-[340px]"
        role="img"
        aria-label="Spherical Gaussian surface around point charge q"
      >
        <defs>
          <marker
            id="gauss-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#C0222E" />
          </marker>
        </defs>
        <circle
          cx="150"
          cy="115"
          r="75"
          fill="#fafafa"
          stroke="#525252"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <circle cx="150" cy="115" r="8" fill="#C0222E" />
        <text x="135" y="136" fontSize="14" fontWeight="700" fill="#171717">
          +q
        </text>
        <line
          x1="150"
          y1="115"
          x2="215"
          y2="78"
          stroke="#525252"
          strokeWidth="1.5"
        />
        <text x="182" y="90" fontSize="13.5" fontWeight="600" fill="#525252">
          r
        </text>
        <line
          x1="215"
          y1="78"
          x2="275"
          y2="44"
          stroke="#C0222E"
          strokeWidth="2.5"
          markerEnd="url(#gauss-arrow)"
        />
        <text x="275" y="38" fontSize="14" fontWeight="700" fill="#C0222E">
          E⃗, dS⃗
        </text>
        <text x="88" y="54" fontSize="13.5" fontWeight="600" fill="#525252">
          S
        </text>
      </svg>
    </figure>
  );
}
