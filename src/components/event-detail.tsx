"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, CheckCircle2, MapPin, Users } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, CommunityEvent } from "@/lib/types";
import { formatEventDate } from "@/lib/utils";

export function EventDetail({ eventId }: { eventId: string }) {
  const router = useRouter();
  const { data: session, isPending: sessionPending } = authClient.useSession();
  const [event, setEvent] = useState<CommunityEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState("");
  const [currentTime] = useState(() => Date.now());

  useEffect(() => {
    let active = true;
    apiRequest<ApiResponse<CommunityEvent>>(`/events/${eventId}`)
      .then((response) => { if (active) setEvent(response.data); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : "This event could not be found."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [eventId]);

  async function joinEvent() {
    if (!session) {
      router.push(`/login?next=${encodeURIComponent(`/events/${eventId}`)}`);
      return;
    }
    setJoining(true);
    try {
      const response = await apiRequest<{ success: boolean; message: string }>(`/events/${eventId}/join`, { method: "POST", authenticated: true });
      toast.success(response.message);
      setEvent((current) => current ? { ...current, participantCount: current.participantCount + 1 } : current);
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : "Could not join this event.");
    } finally {
      setJoining(false);
    }
  }

  if (loading) return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:45px_auto_100px] [&_.skeleton-image]:[height:380px] [&_.skeleton-image]:[margin-bottom:22px]"><div className="[position:relative] [overflow:hidden] [background:var(--paper-2)] [border-radius:8px] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[transform:translateX(-100%)] [&::after]:[background:linear-gradient(90deg,_transparent,_rgba(255,255,255,.45),_transparent)] animate-pulse [height:220px] [border-radius:0]" /><div className="[position:relative] [overflow:hidden] [background:var(--paper-2)] [border-radius:8px] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[transform:translateX(-100%)] [&::after]:[background:linear-gradient(90deg,_transparent,_rgba(255,255,255,.45),_transparent)] animate-pulse [height:11px] [margin-top:15px] [width:75%] [&.short]:[width:38%] [&.short]:[margin-top:0] [&.title-line]:[width:90%] [&.title-line]:[height:19px] [&.bottom-line]:[width:55%] [&.bottom-line]:[margin-top:24px] title-line" /><div className="[position:relative] [overflow:hidden] [background:var(--paper-2)] [border-radius:8px] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[transform:translateX(-100%)] [&::after]:[background:linear-gradient(90deg,_transparent,_rgba(255,255,255,.45),_transparent)] animate-pulse [height:11px] [margin-top:15px] [width:75%] [&.short]:[width:38%] [&.short]:[margin-top:0] [&.title-line]:[width:90%] [&.title-line]:[height:19px] [&.bottom-line]:[width:55%] [&.bottom-line]:[margin-top:24px]" /></div>;
  if (error || !event) return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)]"><div className="[display:flex] [min-height:260px] [flex-direction:column] [align-items:center] [justify-content:center] [padding:45px_20px] [border:1px_dashed_var(--line)] [border-radius:17px] [text-align:center] [&_h3]:[font-size:21px] [&_h2]:[font-size:21px] [&_p]:[max-width:410px] [&_p]:[margin:8px_0_19px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px] [&_p]:[line-height:1.8]"><h2>We couldn&apos;t find that event.</h2><p>{error || "The event may have been removed."}</p><Link className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)]" href="/events">Back to events</Link></div></div>;

  return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)] [padding-top:35px] [padding-bottom:100px] max-[760px]:[padding-bottom:75px]">
    <Link className="[display:inline-flex] [align-items:center] [gap:7px] [margin-bottom:25px] [color:var(--muted)] [font-size:11px] [font-weight:700] hover:[color:var(--ink)]" href="/events"><ArrowLeft size={16} /> All upcoming events</Link>
    <div className="[display:grid] [grid-template-columns:1.6fr_.75fr] [gap:48px] [align-items:start] max-[980px]:[gap:28px] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:10px]">
      <div className="min-w-0"><div className="[height:430px] [overflow:hidden] [border-radius:19px] [background:var(--paper-2)] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] max-[760px]:[height:330px] max-[480px]:[height:250px]"><img src={event.imageUrl} alt={event.title} /></div><div className="[padding:31px_5px] [&_h1]:[margin-top:12px] [&_h1]:[font-size:clamp(36px,_4.6vw,_54px)] [&_h1]:[letter-spacing:-.075em] max-[760px]:[padding:25px_3px]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">{event.eventType} · COMMUNITY EVENT</span><h1>{event.title}</h1><p className="[margin-top:20px] [color:var(--muted)] [font-size:14px] [line-height:1.95] [white-space:pre-wrap]">{event.description}</p><div className="[display:flex] [align-items:center] [gap:11px] [margin-top:30px] [padding-top:19px] [border-top:1px_solid_var(--line)] [&_small]:[display:block] [&_strong]:[display:block] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px] [&_strong]:[font-size:12px]"><span className="[display:grid] [width:40px] [height:40px] [place-items:center] [overflow:hidden] [border-radius:50%] [background:var(--lime)] [color:#24402d] [font-size:14px] [font-weight:800] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover]">{event.createdByImage ? <img src={event.createdByImage} alt="" /> : event.createdByName.slice(0, 1).toUpperCase()}</span><span><small>Organised by</small><strong>{event.createdByName}</strong></span></div></div></div>
      <aside className="[position:sticky] [top:110px] [padding:27px] [border:1px_solid_var(--line)] [border-radius:18px] [background:var(--surface)] [box-shadow:var(--shadow)] [&_h2]:[margin-top:9px] [&_h2]:[font-size:28px] [&_>_p]:[margin-top:9px] [&_>_p]:[color:var(--muted)] [&_>_p]:[font-size:11px] [&_>_p]:[line-height:1.8] max-[980px]:[padding:22px] max-[760px]:[position:static]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">MAKE A LITTLE DIFFERENCE</span><h2>Save your spot.</h2><p>Bring your time, your energy, and a willingness to help. The rest is better together.</p><div className="[display:flex] [align-items:flex-start] [gap:13px] [padding:16px_0] [border-bottom:1px_solid_var(--line)] [color:#80935d] [&_span_small]:[display:block] [&_span_strong]:[display:block] [&_span_small]:[color:var(--muted)] [&_span_small]:[font-size:9px] [&_span_strong]:[margin-top:2px] [&_span_strong]:[color:var(--ink)] [&_span_strong]:[font-size:11px]"><CalendarDays size={18} /><span><small>When</small><strong>{formatEventDate(event.eventDate)}</strong></span></div><div className="[display:flex] [align-items:flex-start] [gap:13px] [padding:16px_0] [border-bottom:1px_solid_var(--line)] [color:#80935d] [&_span_small]:[display:block] [&_span_strong]:[display:block] [&_span_small]:[color:var(--muted)] [&_span_small]:[font-size:9px] [&_span_strong]:[margin-top:2px] [&_span_strong]:[color:var(--ink)] [&_span_strong]:[font-size:11px]"><MapPin size={18} /><span><small>Where</small><strong>{event.location}</strong></span></div><div className="[display:flex] [align-items:flex-start] [gap:13px] [padding:16px_0] [border-bottom:1px_solid_var(--line)] [color:#80935d] [&_span_small]:[display:block] [&_span_strong]:[display:block] [&_span_small]:[color:var(--muted)] [&_span_small]:[font-size:9px] [&_span_strong]:[margin-top:2px] [&_span_strong]:[color:var(--ink)] [&_span_strong]:[font-size:11px]"><Users size={18} /><span><small>People showing up</small><strong>{event.participantCount} joined</strong></span></div>
        {currentTime === null || new Date(event.eventDate).getTime() > currentTime ? <button className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)] [width:100%] [margin-top:20px]" type="button" onClick={joinEvent} disabled={joining || sessionPending}>{joining ? "Joining…" : session ? "Join this event" : "Log in to join"} <ArrowUpRight size={16} /></button> : <div className="[display:flex] [align-items:center] [gap:8px] [padding:14px_16px] [border-radius:12px] [font-size:12px] [background:var(--paper-2)] [color:var(--muted)]"><CheckCircle2 size={17} /> This event has already taken place.</div>}
        <p className="[text-align:center] [font-size:9px]">No fees, no pressure. Just people doing something good.</p></aside>
    </div>
  </div>;
}
