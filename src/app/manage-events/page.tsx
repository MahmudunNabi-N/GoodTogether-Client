import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireSession } from "@/lib/require-session";
import { EventManager } from "@/components/event-manager";

export const metadata: Metadata = { title: "Manage events" };

export default async function ManageEventsPage() {
  await requireSession("/manage-events");
  return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)] [padding-top:75px] [padding-bottom:110px] max-[760px]:[padding-top:55px] max-[760px]:[padding-bottom:80px]"><div className="[display:flex] [align-items:flex-end] [justify-content:space-between] [gap:25px] [margin-bottom:40px] [&_h1]:[margin-top:13px] [&_h1]:[font-size:clamp(42px,_5vw,_60px)] [&_h1_em]:[color:#789b42] [&_p]:[margin-top:11px] [&_p]:[color:var(--muted)] [&_p]:[font-size:13px] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column]"><div><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">YOUR COMMUNITY PROJECTS</span><h1>Things you&apos;ve<br /><em>set in motion.</em></h1><p>Keep your events up to date and see who&apos;s joining you.</p></div><Link className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)]" href="/create-event">Create an event <Plus size={16} /></Link></div><EventManager /></div>;
}
