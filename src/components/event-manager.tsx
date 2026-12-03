"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Edit3, MapPin, Plus, Trash2, Users } from "lucide-react";
import toast from "react-hot-toast";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, CommunityEvent } from "@/lib/types";
import { formatEventDate } from "@/lib/utils";
import { EventSkeleton } from "./event-skeleton";

export function EventManager() {
  const [events, setEvents] = useState<CommunityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadEvents() {
      try {
        const response = await apiRequest<ApiResponse<CommunityEvent[]>>("/events/mine", { authenticated: true });
        if (!cancelled) setEvents(response.data);
      } catch (reason) {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Could not load your events.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadEvents();
    return () => { cancelled = true; };
  }, []);

  async function deleteEvent(id: string) {
    try {
      const response = await apiRequest<{ message: string }>(`/events/${id}`, { method: "DELETE", authenticated: true });
      setEvents((current) => current.filter((event) => event._id !== id));
      setDeleting(null);
      toast.success(response.message);
    } catch (reason) {
      toast.error(reason instanceof Error ? reason.message : "Could not delete this event.");
    }
  }

  if (loading) return <EventSkeleton count={3} />;
  if (error) return <div className="[display:flex] [align-items:center] [gap:8px] [padding:14px_16px] [border-radius:12px] [font-size:12px] [border:1px_solid_#e9c5bd] [background:#fff0eb] [color:#8a3f34]">{error}</div>;
  if (!events.length) return <div className="[display:flex] [min-height:260px] [flex-direction:column] [align-items:center] [justify-content:center] [padding:45px_20px] [border:1px_dashed_var(--line)] [border-radius:17px] [text-align:center] [&_h3]:[font-size:21px] [&_h2]:[font-size:21px] [&_p]:[max-width:410px] [&_p]:[margin:8px_0_19px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px] [&_p]:[line-height:1.8]"><span className="[display:grid] [width:48px] [height:48px] [place-items:center] [margin-bottom:14px] [border-radius:15px] [background:var(--paper-2)] [color:#81945f]"><CalendarDays size={23} /></span><h3>Your event story starts here.</h3><p>You haven&apos;t created an event yet. Start with one small idea for your neighbourhood.</p><Link className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)]" href="/create-event">Create your first event <Plus size={16} /></Link></div>;

  return <div className="[display:grid] [gap:14px]">{events.map((event) => <article className="[display:flex] [align-items:center] [gap:20px] [padding:14px] [border:1px_solid_var(--line)] [border-radius:16px] [background:var(--surface)] [&_>_img]:[width:150px] [&_>_img]:[height:115px] [&_>_img]:[flex:0_0_auto] [&_>_img]:[object-fit:cover] [&_>_img]:[border-radius:10px] max-[760px]:[align-items:flex-start] max-[760px]:[flex-wrap:wrap] max-[760px]:[&_>_img]:[width:115px] max-[760px]:[&_>_img]:[height:100px] max-[480px]:[&_>_img]:[width:100%] max-[480px]:[&_>_img]:[height:170px]" key={event._id}><img src={event.imageUrl} alt="" /><div className="[flex:1] [min-width:0] [&_.eyebrow]:[font-size:8px] [&_h3]:[overflow:hidden] [&_h3]:[margin-top:4px] [&_h3]:[font-size:18px] [&_h3]:[text-overflow:ellipsis] [&_h3]:[white-space:nowrap] [&_p]:[display:flex] [&_p]:[align-items:center] [&_p]:[flex-wrap:wrap] [&_p]:[gap:5px] [&_p]:[margin-top:7px] [&_p]:[color:var(--muted)] [&_p]:[font-size:10px] [&_>_small]:[display:flex] [&_>_small]:[align-items:center] [&_>_small]:[flex-wrap:wrap] [&_>_small]:[gap:5px] [&_>_small]:[margin-top:7px] [&_>_small]:[color:var(--muted)] [&_>_small]:[font-size:10px] [&_>_small]:[color:#81945f] max-[760px]:[flex:1] max-[760px]:[min-width:180px] max-[480px]:[&_h3]:[white-space:normal]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">{event.eventType}</span><h3>{event.title}</h3><p><CalendarDays size={14} /> {formatEventDate(event.eventDate)} <span>·</span> <MapPin size={14} /> {event.location}</p><small><Users size={14} /> {event.participantCount} people joined</small></div><div className="[display:flex] [align-items:center] [gap:7px] [flex-wrap:wrap] [justify-content:flex-end] max-[760px]:[width:100%] max-[760px]:[justify-content:flex-start] max-[760px]:[padding-top:10px] max-[760px]:[border-top:1px_solid_var(--line)] max-[480px]:[gap:5px]">{deleting === event._id ? <><span className="[display:block] [width:100%] [color:#a83f34] [font-size:10px] [font-weight:700] [text-align:right]">Delete this event?</span><button className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [min-height:35px] [padding:0_12px] [border:0] [border-radius:999px] [background:#a83f34] [color:white] [font-size:12px] [font-weight:700]" onClick={() => deleteEvent(event._id)}>Confirm</button><button className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [border:0] [background:transparent] [color:var(--muted)] hover:[background:var(--paper-2)] hover:[color:var(--ink)]" onClick={() => setDeleting(null)}>Cancel</button></> : <><Link className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [border-color:var(--line)] [background:transparent] [color:var(--ink)] hover:[border-color:var(--forest)] hover:[background:var(--paper-2)] [min-height:38px] [padding:0_13px] [font-size:12px]" href={`/manage-events/${event._id}`}><Edit3 size={14} /> Edit</Link><button className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [border:0] [background:transparent] [color:var(--muted)] hover:[background:var(--paper-2)] hover:[color:var(--ink)] [min-height:38px] [padding:0_13px] [font-size:12px]" onClick={() => setDeleting(event._id)}><Trash2 size={14} /> Delete</button><Link className="[display:grid] [width:35px] [height:35px] [place-items:center] [border:1px_solid_var(--line)] [border-radius:50%] [color:var(--muted)] hover:[color:var(--forest)] hover:[border-color:var(--forest)]" href={`/events/${event._id}`} aria-label="View event"><ArrowUpRight size={17} /></Link></>}</div></article>)}</div>;
}
