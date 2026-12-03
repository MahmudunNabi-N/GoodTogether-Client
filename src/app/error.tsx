"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("GoodTogether page error:", error);
  }, [error]);

  return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)]"><div className="[display:flex] [min-height:260px] [flex-direction:column] [align-items:center] [justify-content:center] [padding:45px_20px] [border:1px_dashed_var(--line)] [border-radius:17px] [text-align:center] [&_h3]:[font-size:21px] [&_h2]:[font-size:21px] [&_p]:[max-width:410px] [&_p]:[margin:8px_0_19px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px] [&_p]:[line-height:1.8] not-found-state"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">A LITTLE TECHNICAL PAUSE</span><h1>That didn't go to plan.</h1><p>Something interrupted this page. Try once more, or head back and keep exploring.</p><button className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)]" type="button" onClick={reset}><RefreshCw size={16} /> Try again</button><Link className="[display:inline-flex] [align-items:center] [gap:7px] [color:var(--forest)] [font-size:12px] [font-weight:800] [white-space:nowrap] dark:[color:var(--lime)] [&_svg]:[transition:transform_.2s_ease] [&:hover_svg]:[transform:translate(3px,_-3px)]" href="/">Return home</Link></div></div>;
}
