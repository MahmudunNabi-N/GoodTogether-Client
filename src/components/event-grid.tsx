"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import type { ApiResponse, CommunityEvent } from "@/lib/types";
import { EventCard } from "./event-card";
import { EventSkeleton } from "./event-skeleton";
import { CalendarDays } from "lucide-react";

type Props = { endpoint: string; authenticated?: boolean; limit?: number; emptyTitle?: string; emptyText?: string };

export function EventGrid({ endpoint, authenticated = false, limit = 3, emptyTitle = "Nothing on the calendar yet", emptyText = "New community events will show up here as soon as someone creates one." }: Props) {
  const requestKey = JSON.stringify([endpoint, authenticated]);
  const [result, setResult] = useState<{ key: string; events: CommunityEvent[]; error: string }>({ key: "", events: [], error: "" });

  useEffect(() => {
    let active = true;
    apiRequest<ApiResponse<CommunityEvent[]>>(endpoint, { authenticated })
      .then((response) => { if (active) setResult({ key: requestKey, events: response.data, error: "" }); })
      .catch((reason: unknown) => { if (active) setResult({ key: requestKey, events: [], error: reason instanceof Error ? reason.message : "Could not load events." }); });
    return () => { active = false; };
  }, [endpoint, authenticated, requestKey]);

  if (result.key !== requestKey) return <EventSkeleton count={limit} />;
  if (result.error) return <div className="[display:flex] [align-items:center] [gap:8px] [padding:14px_16px] [border-radius:12px] [font-size:12px] [border:1px_solid_#e9c5bd] [background:#fff0eb] [color:#8a3f34]">{result.error}</div>;
  if (!result.events.length) return <div className="[display:flex] [min-height:260px] [flex-direction:column] [align-items:center] [justify-content:center] [padding:45px_20px] [border:1px_dashed_var(--line)] [border-radius:17px] [text-align:center] [&_h3]:[font-size:21px] [&_h2]:[font-size:21px] [&_p]:[max-width:410px] [&_p]:[margin:8px_0_19px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px] [&_p]:[line-height:1.8]"><span className="[display:grid] [width:48px] [height:48px] [place-items:center] [margin-bottom:14px] [border-radius:15px] [background:var(--paper-2)] [color:#81945f]"><CalendarDays size={23} /></span><h3>{emptyTitle}</h3><p>{emptyText}</p></div>;
  return <div className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:25px] max-[760px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[760px]:[gap:15px] max-[480px]:[grid-template-columns:1fr]">{result.events.map((event) => <EventCard key={event._id} event={event} />)}</div>;
}
