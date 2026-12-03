import type { Metadata } from "next";
import { requireSession } from "@/lib/require-session";
import { EventForm } from "@/components/event-form";

export const metadata: Metadata = { title: "Edit event" };

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requireSession(`/manage-events/${id}`);
  return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)] [max-width:880px] [padding-top:70px] [padding-bottom:110px] max-[760px]:[padding-top:55px] max-[760px]:[padding-bottom:80px]"><div className="[max-width:680px] [margin-bottom:52px] [&_h1]:[margin-top:15px] [&_h1]:[font-size:clamp(44px,_6vw,_67px)] [&_h1]:[letter-spacing:-.08em] [&_h1_em]:[color:#789b42] [&_>_p]:[max-width:560px] [&_>_p]:[margin-top:15px] [&_>_p]:[color:var(--muted)] [&_>_p]:[font-size:14px] [&_>_p]:[line-height:1.85] max-[760px]:[margin-bottom:36px] max-[760px]:[&_h1]:[font-size:49px] [margin-bottom:35px] [&_h1]:[font-size:clamp(40px,_5vw,_56px)]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">KEEP YOUR PLANS FRESH</span><h1>Make an update.</h1><p>Changes are saved to your event. Only the original organiser can edit it.</p></div><EventForm eventId={id} /></div>;
}
