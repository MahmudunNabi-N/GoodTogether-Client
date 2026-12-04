
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";
import type { CommunityEvent } from "@/lib/types";
import { formatEventDate } from "@/lib/utils";

const typeTone: Record<string, string> = {
  Cleanup: "bg-[rgba(221,241,207,0.94)] text-[#2c593b]",
  Plantation: "bg-[rgba(226,239,174,0.94)] text-[#52692b]",
  Donation: "bg-[rgba(255,229,206,0.95)] text-[#945c30]",
  "Food Drive": "bg-[rgba(251,241,190,0.95)] text-[#82691c]",
  Education: "bg-[rgba(219,235,244,0.95)] text-[#3d647d]",
  "Animal Welfare": "bg-[rgba(248,220,218,0.95)] text-[#92514a]",
  Other: "bg-[rgba(239,239,229,0.95)] text-[#5e665b]",
};

export function EventCard({ event }: { event: CommunityEvent }) {
  const participantText =
    event.participantCount === 1
      ? "1 person joined"
      : `${event.participantCount} people joined`;

  return (
    <article className="[overflow:hidden] [border:1px_solid_var(--line)] [border-radius:17px] [background:var(--surface)] [transition:transform_.25s_ease,_box-shadow_.25s_ease] hover:[transform:translateY(-5px)] hover:[box-shadow:var(--shadow)] [&_h3]:[margin-top:11px] [&_h3]:[font-size:19px] [&_h3]:[line-height:1.35] [&_h3]:[letter-spacing:-.045em] [&_h3_a:hover]:[color:#789b42] [&_.text-link]:[font-size:10px] max-[760px]:[&_h3]:[font-size:16px] group">
      <Link
        className="block"
        href={`/events/${event._id}`}
        aria-label={`View ${event.title}`}
      >
        <div className="[position:relative] [height:220px] [overflow:hidden] [background:var(--paper-2)] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [&_img]:[transition:transform_.45s_ease] max-[760px]:[height:170px] max-[480px]:[height:210px]">
          <img
            className="transition-transform duration-500 group-hover:scale-[1.04]"
            src={event.imageUrl}
            alt={event.title}
            loading="lazy"
          />

          <span
            className={`[position:absolute] [left:16px] [top:16px] [display:inline-flex] [align-items:center] [min-height:26px] [padding:0_10px] [border:1px_solid_rgba(255,255,255,.35)] [border-radius:999px] [font-size:9px] [font-weight:800] [letter-spacing:.03em] [backdrop-filter:blur(10px)]${typeTone[event.eventType] || typeTone.Other}`}
          >
            {event.eventType}
          </span>
        </div>
      </Link>

      <div className="[padding:20px_20px_17px] max-[760px]:[padding:15px]">
        <div className="[display:flex] [align-items:center] [gap:6px] [color:#859083] [font-size:10px] [font-weight:700] [&_svg]:[color:#8c9a68]">
          <CalendarDays size={14} />
          <time dateTime={event.eventDate}>
            {formatEventDate(event.eventDate)}
          </time>
        </div>

        <h3>
          <Link href={`/events/${event._id}`}>{event.title}</Link>
        </h3>

        <p className="[display:flex] [align-items:flex-start] [gap:6px] [margin-top:9px] [color:var(--muted)] [font-size:11px] [&_svg]:[flex:0_0_auto] [&_svg]:[margin-top:2px]">
          <MapPin size={15} />
          <span>{event.location}</span>
        </p>

        <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:12px] [margin-top:22px] [padding-top:13px] [border-top:1px_solid_var(--line)] max-[760px]:[align-items:flex-start] max-[760px]:[flex-direction:column] max-[760px]:[gap:10px] max-[760px]:[margin-top:15px] max-[480px]:[align-items:center] max-[480px]:[flex-direction:row]">
          <span
            className="[display:inline-flex] [align-items:center] [gap:6px] [color:var(--muted)] [font-size:10px] [font-weight:600]"
            aria-label={participantText}
          >
            <Users size={15} />
            {participantText}
          </span>

          <Link
            className="[display:inline-flex] [align-items:center] [gap:7px] [color:var(--forest)] [font-size:10px] [font-weight:800] [white-space:nowrap] dark:[color:var(--lime)] [&_svg]:[transition:transform_.2s_ease] [&:hover_svg]:[transform:translate(3px,_-3px)]"
            href={`/events/${event._id}`}
          >
            View event <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
