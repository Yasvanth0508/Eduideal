"use client";
import React from "react";
import { useSearchParams } from "next/navigation";

// Each uploaded application owns its document, stylesheet and React 18 renderer.
export function uploadedLab(slug: string, title: string, modes: string[]) {
  return function UploadedLab() {
    const params = useSearchParams();
    const step = Math.max(0, modes.indexOf(params.get("mode") ?? ""));
    const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/kinetics/math.css"></head>
    <body data-step="${step}"><div id="root"></div>
    <script type="module">
      import('/kinetics/${slug}.js').catch(error=>{
        console.error(error);
        document.getElementById('root').textContent='Lab unavailable. Reload the page to try again.';
      });
    </script></body></html>`;
    return (
      <iframe
        title={title}
        sandbox="allow-scripts"
        allow="fullscreen"
        className="w-full rounded-xl border border-neutral-200 bg-white h-[85dvh] min-h-[560px]"
        srcDoc={html}
      />
    );
  };
}
