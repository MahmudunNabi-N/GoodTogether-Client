import type { Metadata } from "next";
import { requireSession } from "@/lib/require-session";
import { EventGrid } from "@/components/event-grid";

export const metadata: Metadata = { title: "Joined events" };

export default async function JoinedEventsPage() {
  await requireSession("/joined-events");
  return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)] [padding-top:75px] [padding-bottom:110px] max-[760px]:[padding-top:55px] max-[760px]:[padding-bottom:80px]"><div className="[max-width:680px] [margin-bottom:52px] [&_h1]:[margin-top:15px] [&_h1]:[font-size:clamp(44px,_6vw,_67px)] [&_h1]:[letter-spacing:-.08em] [&_h1_em]:[color:#789b42] [&_>_p]:[max-width:560px] [&_>_p]:[margin-top:15px] [&_>_p]:[color:var(--muted)] [&_>_p]:[font-size:14px] [&_>_p]:[line-height:1.85] max-[760px]:[margin-bottom:36px] max-[760px]:[&_h1]:[font-size:49px]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">YOUR GOOD-TO-DO LIST</span><h1>Where you&apos;ll<br /><em>make a difference.</em></h1><p>All the community events you&apos;ve joined, sorted by date so you know what&apos;s coming up.</p></div><EventGrid endpoint="/events/joined" authenticated limit={6} emptyTitle="Your calendar is waiting for a little good." emptyText="Join an upcoming event and it will appear here." /></div>;
}
