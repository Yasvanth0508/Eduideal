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
    <div id="still" hidden style="font:16px system-ui;text-align:center;padding:24px"><img src="/kinetics/${slug}.webp" alt="Lab preview" style="width:100%;max-width:480px"><p>This interactive lab needs WebGL 2. You can still review the lesson in the Learning Hub.</p></div>
    <script type="module">
      const fallback=()=>{document.getElementById('root').hidden=true;document.getElementById('still').hidden=false};
      const gl=document.createElement('canvas').getContext('webgl2');
      if(!gl) fallback();
      else {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        document.addEventListener('webglcontextlost',fallback,true);
        import('/kinetics/${slug}.js').catch(()=>{
          fallback();
          document.querySelector('#still p').textContent='Lab unavailable. Reload the page to try again.';
        });
      }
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
