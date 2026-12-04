
"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { apiRequest } from "@/lib/api";
import type { ApiResponse, CommunityEvent } from "@/lib/types";
import { EventCard } from "./event-card";
import { EventSkeleton } from "./event-skeleton";

type Props = {
  endpoint: string;
  authenticated?: boolean;
  limit?: number;
  emptyTitle?: string;
  emptyText?: string;
};

export function EventGrid({
  endpoint,
  authenticated = false,
  limit = 3,
  emptyTitle = "Nothing on the calendar yet",
  emptyText = "New community events will show up here as soon as someone creates one.",
}: Props) {
  const requestKey = JSON.stringify([endpoint, authenticated]);

  const [result, setResult] = useState<{
    key: string;
    events: CommunityEvent[];
    error: string;
  }>({
    key: "",
    events: [],
    error: "",
  });

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      try {
        const response = await apiRequest<ApiResponse<CommunityEvent[]>>(
          endpoint,
          { authenticated }
        );

        if (active) {
          setResult({
            key: requestKey,
            events: response.data,
            error: "",
          });
        }
      } catch (reason: unknown) {
        if (active) {
          setResult({
            key: requestKey,
            events: [],
            error:
              reason instanceof Error
                ? reason.message
                : "Could not load events. Please try again.",
          });
        }
      }
    }

    loadEvents();

    return () => {
      active = false;
    };
  }, [endpoint, authenticated, requestKey, retryCount]);

  function handleRetry() {
    setResult({
      key: "",
      events: [],
      error: "",
    });

    setRetryCount((current) => current + 1);
  }

  if (result.key !== requestKey) {
    return <EventSkeleton count={limit} />;
  }

  if (result.error) {
    return (
      <div className="[display:flex] [min-height:220px] [flex-direction:column] [align-items:center] [justify-content:center] [gap:12px] [padding:30px_20px] [border:1px_solid_#e9c5bd] [border-radius:14px] [background:#fff0eb] [color:#8a3f34] [text-align:center]">
        <span className="[display:grid] [width:44px] [height:44px] [place-items:center] [border-radius:50%] [background:#fbded5]">
          <AlertCircle size={22} />
        </span>

        <h3 className="[font-size:15px] [font-weight:800]">
          Could not load events
        </h3>

        <p className="[max-width:420px] [font-size:11px] [line-height:1.7]">
          {result.error}
        </p>

        <button
          type="button"
          onClick={handleRetry}
          className="[display:inline-flex] [min-height:40px] [align-items:center] [justify-content:center] [gap:8px] [padding:0_17px] [border:0] [border-radius:999px] [background:#254b36] [color:white] [font-size:11px] [font-weight:700] [cursor:pointer] [transition:background_.2s_ease,_transform_.2s_ease] hover:[background:#183b29] hover:[transform:translateY(-1px)]"
        >
          <RefreshCw size={14} />
          Try again
        </button>
      </div>
    );
  }

  if (!result.events.length) {
    return (
      <div className="[display:flex] [min-height:260px] [flex-direction:column] [align-items:center] [justify-content:center] [padding:45px_20px] [border:1px_dashed_var(--line)] [border-radius:17px] [text-align:center] [&_h3]:[font-size:21px] [&_h2]:[font-size:21px] [&_p]:[max-width:410px] [&_p]:[margin:8px_0_19px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px] [&_p]:[line-height:1.8]"
      >
        <span className="[display:grid] [width:48px] [height:48px] [place-items:center] [margin-bottom:14px] [border-radius:15px] [background:var(--paper-2)] [color:#81945f]">
          <CalendarDays size={23} />
        </span>

        <h3>{emptyTitle}</h3>

        <p>{emptyText}</p>

        <button
          type="button"
          onClick={handleRetry}
          className="[display:inline-flex] [min-height:40px] [align-items:center] [justify-content:center] [gap:8px] [padding:0_17px] [border:1px_solid_var(--line)] [border-radius:999px] [background:var(--surface)] [color:var(--ink)] [font-size:11px] [font-weight:700] [cursor:pointer] [transition:background_.2s_ease,_transform_.2s_ease] hover:[background:var(--paper-2)] hover:[transform:translateY(-1px)]"
        >
          <RefreshCw size={14} />
          Refresh events
        </button>
      </div>
    );
  }

  return (
    <div className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:25px] max-[760px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[760px]:[gap:15px] max-[480px]:[grid-template-columns:1fr]">
      {result.events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}
