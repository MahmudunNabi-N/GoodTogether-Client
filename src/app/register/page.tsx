
import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = { title: "Create an account" };

export default function RegisterPage() {
  return (
    <div className="[min-height:690px] [display:grid] [grid-template-columns:.9fr_1fr] [align-items:center] [gap:75px] [width:min(1050px,_calc(100%_-_64px))] [margin:0_auto] [padding:70px_0_90px] max-[980px]:[gap:40px] max-[760px]:[width:min(100%_-_36px,_520px)] max-[760px]:[min-height:auto] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:25px] max-[760px]:[padding:40px_0_70px]"
    >
      <div className="[position:relative] [min-height:470px] [display:flex] [flex-direction:column] [justify-content:center] [padding:48px] [overflow:hidden] [border-radius:22px] [background:var(--hero-bg)] [color:#f3f4e9] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[width:360px] [&::after]:[height:360px] [&::after]:[right:-130px] [&::after]:[bottom:-150px] [&::after]:[border:1px_solid_rgba(212,240,120,.25)] [&::after]:[border-radius:50%] [&::after]:[box-shadow:0_0_0_35px_rgba(212,240,120,.04),_0_0_0_70px_rgba(212,240,120,.035)] [&_h2]:[position:relative] [&_h2]:[z-index:1] [&_h2]:[margin-top:17px] [&_h2]:[color:#f4f6eb] [&_h2]:[font-size:clamp(42px,_5vw,_60px)] [&_h2]:[letter-spacing:-.08em] [&_h2_em]:[color:var(--lime)] [&_p]:[position:relative] [&_p]:[z-index:1] [&_p]:[max-width:340px] [&_p]:[margin-top:17px] [&_p]:[color:#bdcbbc] [&_p]:[font-size:12px] [&_p]:[line-height:1.9] max-[760px]:[min-height:250px] max-[760px]:[padding:30px] max-[760px]:[&_h2]:[font-size:40px]"
      >
        <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:#bfd0b9] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
          THERE&apos;S ROOM FOR YOU HERE
        </span>

        <h2>
          Make a little
          <br />
          <em>good happen.</em>
        </h2>

        <p>
          Meet your neighbours, find a cause, and make showing up part of your
          story.
        </p>

        <span className="[position:absolute] [left:48px] [bottom:35px] [color:#91aa95] [font-size:8px] [font-weight:800] [letter-spacing:.17em] max-[760px]:[left:30px] max-[760px]:[bottom:20px]">
          GOODTOGETHER / COMMUNITY FIRST
        </span>
      </div>

      <Suspense
        fallback={
          <div
            className="[width:100%] [max-width:450px] max-[760px]:[max-width:none]"
            aria-label="Loading registration form"
          />
        }
      >
        <AuthForm mode="register" />
      </Suspense>
    </div>
  );
}
