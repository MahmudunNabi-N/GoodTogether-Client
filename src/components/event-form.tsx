"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, ImagePlus, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { apiRequest } from "@/lib/api";
import { EVENT_TYPES, type ApiResponse, type CommunityEvent, type EventType } from "@/lib/types";
import { isValidImageUrl } from "@/lib/utils";

const emptyForm = {
  title: "",
  description: "",
  eventType: "Cleanup" as EventType,
  imageUrl: "",
  location: "",
  eventDate: "",
};

export function EventForm({ eventId }: { eventId?: string }) {
  const router = useRouter();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(Boolean(eventId));
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    if (!eventId) return;

    let active = true;

    apiRequest<ApiResponse<CommunityEvent>>(`/events/${eventId}`)
      .then(({ data }) => {
        if (!active) return;

        setForm({
          title: data.title,
          description: data.description,
          eventType: data.eventType,
          imageUrl: data.imageUrl,
          location: data.location,
          eventDate: data.eventDate.slice(0, 10),
        });
      })
      .catch((error: unknown) =>
        setLoadError(
          error instanceof Error ? error.message : "Could not load this event."
        )
      )
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [eventId]);

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const minDate = new Date(
    tomorrow.getTime() - tomorrow.getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 10);

  function updateField<K extends keyof typeof emptyForm>(
    key: K,
    value: (typeof emptyForm)[K]
  ) {
    if (key === "imageUrl") {
      setPreviewError(false);
    }

    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.title.trim().length < 5) {
      return toast.error(
        "Give your event a clear title (at least 5 characters)."
      );
    }

    if (form.description.trim().length < 20) {
      return toast.error(
        "Add a little more detail so people know what to expect."
      );
    }

    if (!form.location.trim()) {
      return toast.error("Please add where the event will take place.");
    }

    if (!isValidImageUrl(form.imageUrl)) {
      return toast.error(
        "Please enter a valid image URL starting with http or https."
      );
    }

    if (
      !form.eventDate ||
      new Date(`${form.eventDate}T00:00:00`).getTime() <= Date.now()
    ) {
      return toast.error("Choose a future date for your event.");
    }

    setSaving(true);

    try {
      const response = await apiRequest<ApiResponse<CommunityEvent>>(
        eventId ? `/events/${eventId}` : "/events",
        {
          method: eventId ? "PATCH" : "POST",
          authenticated: true,
          body: JSON.stringify({
            ...form,
            title: form.title.trim(),
            description: form.description.trim(),
            location: form.location.trim(),
          }),
        }
      );

      toast.success(
        response.message || (eventId ? "Event updated." : "Event created.")
      );

      router.push(eventId ? "/manage-events" : "/events");
      router.refresh();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "We could not save your event."
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="[padding:35px] [border:1px_solid_var(--line)] [border-radius:20px] [background:var(--surface)] [box-shadow:var(--shadow)] max-[760px]:[padding:24px_20px]">
        <div className="[position:relative] [overflow:hidden] [background:var(--paper-2)] [border-radius:8px] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[transform:translateX(-100%)] [&::after]:[background:linear-gradient(90deg,_transparent,_rgba(255,255,255,.45),_transparent)] animate-pulse [height:11px] [margin-top:15px] [width:75%] [&.short]:[width:38%] [&.short]:[margin-top:0] [&.title-line]:[width:90%] [&.title-line]:[height:19px] [&.bottom-line]:[width:55%] [&.bottom-line]:[margin-top:24px] title-line" />
        <div className="[position:relative] [overflow:hidden] [background:var(--paper-2)] [border-radius:8px] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[transform:translateX(-100%)] [&::after]:[background:linear-gradient(90deg,_transparent,_rgba(255,255,255,.45),_transparent)] animate-pulse [height:11px] [margin-top:15px] [width:75%] [&.short]:[width:38%] [&.short]:[margin-top:0] [&.title-line]:[width:90%] [&.title-line]:[height:19px] [&.bottom-line]:[width:55%] [&.bottom-line]:[margin-top:24px]" />
        <div className="[position:relative] [overflow:hidden] [background:var(--paper-2)] [border-radius:8px] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[transform:translateX(-100%)] [&::after]:[background:linear-gradient(90deg,_transparent,_rgba(255,255,255,.45),_transparent)] animate-pulse [height:220px] [border-radius:0] [height:160px] [margin-top:18px]" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="[display:flex] [align-items:center] [gap:8px] [padding:14px_16px] [border-radius:12px] [font-size:12px] [border:1px_solid_#e9c5bd] [background:#fff0eb] [color:#8a3f34]">
        {loadError}
      </div>
    );
  }

  return (
    <form
      className="[padding:35px] [border:1px_solid_var(--line)] [border-radius:20px] [background:var(--surface)] [box-shadow:var(--shadow)] max-[760px]:[padding:24px_20px] event-form"
      onSubmit={handleSubmit}
    >
      <div className="[margin-bottom:28px] [padding-bottom:22px] [border-bottom:1px_solid_var(--line)] [&_h2]:[margin-top:8px] [&_h2]:[font-size:25px] [&_p]:[margin-top:7px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px]">
        <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
          THE DETAILS
        </span>
        <h2>{eventId ? "Give your event an update" : "Start with the essentials"}</h2>
        <p>Clear details help the right people find you and show up.</p>
      </div>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
        <span>Event title</span>
        <input
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          minLength={5}
          maxLength={100}
          placeholder="e.g. A warmer winter for Mirpur"
          required
        />
      </label>

      <div className="[display:grid] [grid-template-columns:1fr_1fr] [gap:18px] max-[480px]:[grid-template-columns:1fr] max-[480px]:[gap:0]">
        <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
          <span>Event type</span>
          <select
            value={form.eventType}
            onChange={(e) => updateField("eventType", e.target.value as EventType)}
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
          <span>Event date</span>
          <span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]">
            <CalendarDays size={17} />
            <input
              type="date"
              min={minDate}
              value={form.eventDate}
              onChange={(e) => updateField("eventDate", e.target.value)}
              required
            />
          </span>
        </label>
      </div>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
        <span>Location</span>
        <span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]">
          <MapPin size={17} />
          <input
            value={form.location}
            onChange={(e) => updateField("location", e.target.value)}
            maxLength={160}
            placeholder="Neighbourhood, city"
            required
          />
        </span>
      </label>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
        <span>Cover image URL</span>
        <span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]">
          <ImagePlus size={17} />
          <input
            type="url"
            value={form.imageUrl}
            onChange={(e) => updateField("imageUrl", e.target.value)}
            placeholder="https://your-image-link.com/photo.jpg"
            required
          />
        </span>

        <small>Use a public image URL. A wide landscape image works best.</small>

        {form.imageUrl.trim() && isValidImageUrl(form.imageUrl) && (
          <div className="[margin-top:14px]">
            <p className="[margin-bottom:8px] [font-size:10px] [font-weight:700] [color:var(--muted)]">
              Image preview
            </p>

            {previewError ? (
              <div className="[display:flex] [min-height:120px] [align-items:center] [justify-content:center] [border:1px_dashed_var(--line)] [border-radius:12px] [background:var(--paper-2)] [color:var(--muted)] [font-size:11px]">
                Unable to load this image. Check the URL.
              </div>
            ) : (
              <img
                src={form.imageUrl}
                alt="Event cover preview"
                onError={() => setPreviewError(true)}
                className="[width:100%] [height:220px] [object-fit:cover] [border-radius:12px] [border:1px_solid_var(--line)]"
              />
            )}
          </div>
        )}
      </label>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
        <span>Tell people what you are planning</span>
        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          minLength={20}
          maxLength={1500}
          rows={6}
          placeholder="Share the purpose, what volunteers will do, and anything they should bring…"
          required
        />
        <small>{form.description.length}/1500 characters</small>
      </label>

      <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:20px] [margin-top:9px] [padding-top:21px] [border-top:1px_solid_var(--line)] [&_p]:[max-width:330px] [&_p]:[color:var(--muted)] [&_p]:[font-size:10px] max-[480px]:[align-items:stretch] max-[480px]:[flex-direction:column] max-[480px]:[&_.button]:[width:100%]">
        <p>Your event will be visible to everyone once published.</p>
        <button
          className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)]"
          type="submit"
          disabled={saving}
        >
          {saving ? "Saving…" : eventId ? "Save changes" : "Publish event"}
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}
