import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Heart,
  Leaf,
  MapPin,
  MoveUpRight,
  Users,
  HandHeart,
  Sparkles,
} from "lucide-react";
import { EventGrid } from "@/components/event-grid";
import { SectionHeading } from "@/components/section-heading";

const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=900&q=85",
    label: "A day of giving",
    place: "Community kitchen",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=85",
    label: "Greener streets",
    place: "Neighbourhood clean-up",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=85",
    label: "Hands that help",
    place: "Volunteer meet-up",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=85",
    label: "Learning together",
    place: "Community classroom",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="[position:relative] [overflow:hidden] [background:var(--hero-bg)] [color:#f7f7ee]">
        <div className="[width:min(1240px,_calc(100%_-_64px))] [min-height:590px] [margin:0_auto] [display:grid] [grid-template-columns:1.02fr_.98fr] [align-items:center] [gap:60px] [padding:72px_0_82px] max-[980px]:[gap:25px] max-[980px]:[min-height:540px] max-[760px]:[width:min(100%_-_36px,_620px)] max-[760px]:[display:flex] max-[760px]:[flex-direction:column] max-[760px]:[align-items:stretch] max-[760px]:[gap:25px] max-[760px]:[padding:62px_0_40px]">
          <div className="[position:relative] [z-index:2] [max-width:570px] [&_h1]:[margin-top:22px] [&_h1]:[color:#f7f7ee] [&_h1]:[font-size:clamp(48px,_6.2vw,_77px)] [&_h1]:[letter-spacing:-.075em] [&_h1]:[line-height:1.04] [&_h1_em]:[color:var(--lime)] [&_>_p]:[max-width:475px] [&_>_p]:[margin-top:22px] [&_>_p]:[color:#c8d0c8] [&_>_p]:[font-size:15px] [&_>_p]:[line-height:1.85] max-[760px]:[max-width:100%] max-[760px]:[&_h1]:[font-size:clamp(47px,_10vw,_66px)] max-[760px]:[&_>_p]:[max-width:520px] max-[480px]:[&_h1]:[font-size:46px]">
            <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4] [color:#c6d4be]">
              <span className="[width:7px] [height:7px] [background:var(--lime)] [border-radius:50%] [box-shadow:0_0_0_4px_rgba(212,_240,_120,_.15)]" />
              GOOD THINGS HAPPEN LOCALLY
            </span>

            <h1>
              Make your corner
              <br />
              of the world <em>kinder.</em>
            </h1>

            <p>
              Real people. Nearby places. Small acts that add up to something
              bigger. Find a local event and be part of the good.
            </p>

            <div className="[display:flex] [align-items:center] [gap:24px] [margin-top:31px] max-[480px]:[align-items:flex-start] max-[480px]:[flex-direction:column] max-[480px]:[gap:15px]">
              <Link
                className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--lime)] [color:#1c3225] hover:[background:var(--lime-deep)]"
                href="/events"
              >
                Find your next good thing <ArrowUpRight size={17} />
              </Link>

              <Link
                className="[display:inline-flex] [align-items:center] [gap:7px] [color:#edf2e9] [font-size:12px] [font-weight:700]"
                href="/create-event"
              >
                I want to organise <ArrowDownRight size={16} />
              </Link>
            </div>

            <div className="[display:flex] [align-items:center] [gap:14px] [margin-top:60px] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[color:#f1f4e9] [&_strong]:[font-size:11px] [&_small]:[margin-top:2px] [&_small]:[color:#acbbae] [&_small]:[font-size:10px] max-[760px]:[margin-top:34px]">
              <div className="[display:flex] [padding-left:4px] [&_span]:[width:29px] [&_span]:[height:29px] [&_span]:[margin-left:-4px] [&_span]:[display:grid] [&_span]:[place-items:center] [&_span]:[border:2px_solid_var(--hero-bg)] [&_span]:[border-radius:50%] [&_span]:[background:#d2ab91] [&_span]:[color:#253b2d] [&_span]:[font-size:9px] [&_span]:[font-weight:800] [&_span:nth-child(2)]:[background:#c7d58b] [&_span:nth-child(3)]:[background:#d68e77] [&_span:nth-child(4)]:[background:var(--lime)]">
                <span>R</span>
                <span>M</span>
                <span>A</span>
                <span>+</span>
              </div>
              <span>
                <strong>Good grows when we grow together.</strong>
                <small>Join your local do-gooders.</small>
              </span>
            </div>
          </div>

          {/* Hero Images */}
          <div className="[height:430px] [position:relative] max-[980px]:[height:390px] max-[760px]:[height:350px] max-[760px]:[margin:5px_10px_0] max-[480px]:[height:290px]">
            <div className="[position:absolute] [right:6%] [top:10px] [width:70%] [height:375px] [overflow:hidden] [border-radius:46%_46%_13px_13px] [transform:rotate(2deg)] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [&_img]:[filter:saturate(.82)] max-[980px]:[height:330px] max-[980px]:[width:74%] max-[760px]:[right:7%] max-[760px]:[width:68%] max-[760px]:[height:300px] max-[480px]:[height:260px]">
              <img
                src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=90"
                alt="Volunteers working together at a community event"
              />
            </div>

            <div className="[&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [position:absolute] [left:0] [bottom:10px] [width:43%] [height:190px] [overflow:hidden] [border:7px_solid_var(--hero-bg)] [border-radius:14px] [transform:rotate(-5deg)] max-[980px]:[height:155px] max-[760px]:[width:39%] max-[760px]:[height:135px] max-[760px]:[bottom:10px] max-[480px]:[height:108px] max-[480px]:[border-width:5px]">
              <img
                src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=650&q=85"
                alt="People helping with a community clean-up"
              />
            </div>

            <div className="[position:absolute] [right:0] [bottom:34px] [display:flex] [align-items:center] [gap:10px] [padding:13px_16px] [border-radius:12px] [background:#f7f7ee] [color:#1d3529] [box-shadow:0_14px_35px_rgba(0,_0,_0,_.18)] [&_strong]:[display:block] [&_small]:[display:block] [&_strong]:[font-size:11px] [&_small]:[color:#7b8579] [&_small]:[font-size:9px] max-[980px]:[right:-5px] max-[980px]:[bottom:25px] max-[760px]:[right:0] max-[760px]:[bottom:13px] max-[480px]:[padding:9px_11px] max-[480px]:[&_strong]:[font-size:9px] max-[480px]:[&_small]:[font-size:8px]">
              <span className="[display:grid] [width:34px] [height:34px] [place-items:center] [background:var(--lime)] [border-radius:50%] [color:#27412f] max-[480px]:[width:28px] max-[480px]:[height:28px]">
                <Heart size={17} fill="currentColor" />
              </span>
              <span>
                <strong>It starts with showing up.</strong>
                <small>One neighbourhood at a time.</small>
              </span>
            </div>

            <span className="[position:absolute] [border:1px_solid_rgba(212,_240,_120,_.24)] [border-radius:50%] [pointer-events:none] [width:470px] [height:470px] [right:-80px] [top:-24px] max-[760px]:[width:390px] max-[760px]:[height:390px] max-[760px]:[right:-45px] max-[760px]:[top:-20px]" />

            <span className="[position:absolute] [border:1px_solid_rgba(212,_240,_120,_.24)] [border-radius:50%] [pointer-events:none] [width:530px] [height:530px] [right:-110px] [top:-54px] max-[760px]:[width:440px] max-[760px]:[height:440px] max-[760px]:[right:-75px] max-[760px]:[top:-45px]" />
          </div>
        </div>

        <div className="[display:flex] [justify-content:space-between] [width:min(1240px,_calc(100%_-_64px))] [margin:0_auto] [padding:17px_0] [border-top:1px_solid_rgba(255,_255,_255,_.15)] [color:#9fb3a0] [font-size:8px] [font-weight:700] [letter-spacing:.16em] [&_span:last-child]:[display:inline-flex] [&_span:last-child]:[align-items:center] [&_span:last-child]:[gap:7px] max-[760px]:[width:min(100%_-_36px,_620px)] max-[760px]:[font-size:7px] max-[760px]:[&_span:nth-child(2)]:[display:none]">
          <span>01 / PEOPLE POWERED</span>
          <span>MADE FOR THE PLACES WE CALL HOME</span>
          <span>
            SCROLL TO EXPLORE <MoveUpRight size={13} />
          </span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="[background:var(--lime)] [color:#22372a] [&_.eyebrow]:[color:#536b38] [&_.eyebrow]:[flex:0_0_auto] [&_p]:[font-family:var(--font-manrope)] [&_p]:[font-size:clamp(16px,_2vw,_21px)] [&_p]:[font-weight:500] [&_p]:[letter-spacing:-.035em] [&_p_strong]:[font-weight:800] max-[760px]:[&_p]:[font-size:16px] max-[760px]:[&_p]:[line-height:1.5]">
        <div className="[width:min(1240px,_calc(100%_-_64px))] [min-height:108px] [margin:0_auto] [display:flex] [align-items:center] [gap:45px] max-[760px]:[width:min(100%_-_36px,_620px)] max-[760px]:[min-height:104px] max-[760px]:[gap:16px] max-[760px]:[&_.eyebrow]:[max-width:85px] max-[760px]:[&_.eyebrow]:[font-size:8px]">
          <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
            A GOOD PLACE TO START
          </span>
          <p>
            You don&apos;t need to change the whole world today.{" "}
            <strong>Just make a difference somewhere close.</strong>
          </p>
          <span className="[margin-left:auto] [opacity:.7] max-[760px]:[display:none]">
            <Sparkles size={22} />
          </span>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="[padding:104px_0] max-[760px]:[padding:75px_0] home-events-section">
        <div className="[width:min(1240px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)]">
          <SectionHeading
            eyebrow="UP NEXT IN YOUR NEIGHBOURHOOD"
            title="Good things are on the calendar."
            text="Find a cause that feels close to your heart — and close to home."
            link="/events"
          />
          <EventGrid
            endpoint="/events?limit=6"
            limit={6}
            emptyTitle="The next good thing starts with you."
            emptyText="No upcoming events just yet. Be the first to bring your community together."
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="[padding:104px_0] [background:var(--paper-2)] max-[760px]:[padding:75px_0]">
        <div className="[width:min(1240px,_calc(100%_-_64px))] [margin:0_auto] [display:grid] [grid-template-columns:.82fr_1.18fr] [gap:100px] max-[980px]:[gap:55px] max-[760px]:[width:min(100%_-_36px,_620px)] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:38px]">
          <div className="[&_h2]:[margin-top:16px] [&_h2]:[font-size:clamp(38px,_4.8vw,_56px)] [&_h2]:[letter-spacing:-.075em] [&_h2_em]:[color:#789b42] [&_p]:[max-width:390px] [&_p]:[margin:20px_0_25px] [&_p]:[color:var(--muted)] [&_p]:[font-size:13px] [&_p]:[line-height:1.9] max-[760px]:[&_h2]:[font-size:44px]">
            <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
              THE GOODTOGETHER WAY
            </span>
            <h2>
              Less scrolling.
              <br />
              <em>More showing up.</em>
            </h2>
            <p>
              We make it easier for neighbours to find each other, rally around
              a cause, and turn good intentions into shared action.
            </p>
            <Link
              className="[display:inline-flex] [align-items:center] [gap:7px] [color:var(--forest)] [font-size:12px] [font-weight:800] [white-space:nowrap] dark:[color:var(--lime)] [&_svg]:[transition:transform_.2s_ease] [&:hover_svg]:[transform:translate(3px,_-3px)]"
              href="/events"
            >
              See how you can help <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="[border-top:1px_solid_var(--line)]">
            {[
              {
                number: "01",
                icon: <MapPin size={21} />,
                title: "Find your people",
                description:
                  "Discover local clean-ups, donation drives, planting days and other community-led events.",
              },
              {
                number: "02",
                icon: <HandHeart size={21} />,
                title: "Show up with heart",
                description:
                  "Join an event, meet your neighbours and make a real contribution together.",
              },
              {
                number: "03",
                icon: <Leaf size={21} />,
                title: "Watch good grow",
                description:
                  "Track the events you&apos;ve joined and keep building a habit of doing good locally.",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="[display:grid] [grid-template-columns:40px_48px_1fr] [gap:18px] [padding:24px_0] [border-bottom:1px_solid_var(--line)] [align-items:start] [&_h3]:[margin-top:1px] [&_h3]:[font-size:17px] [&_p]:[max-width:420px] [&_p]:[margin-top:7px] [&_p]:[color:var(--muted)] [&_p]:[font-size:12px] [&_p]:[line-height:1.8]"
              >
                <span className="[color:#91a084] [font-family:var(--font-manrope)] [font-size:11px] [font-weight:800]">
                  {item.number}
                </span>
                <span className="[display:grid] [width:42px] [height:42px] [place-items:center] [border-radius:13px] [background:var(--surface)] [color:#789b42]">
                  {item.icon}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Community Gallery */}
      <section className="[padding:104px_0] max-[760px]:[padding:75px_0] [padding-bottom:115px]">
        <div className="[width:min(1240px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)]">
          <SectionHeading
            eyebrow="LITTLE MOMENTS, BIG MEANING"
            title="A community in action."
            text="A glimpse of what happens when people decide to do something good."
          />

          <div className="[display:grid] [grid-template-columns:1.15fr_.85fr_.85fr] [grid-template-rows:215px_215px] [gap:14px] max-[760px]:[grid-template-columns:1fr_1fr] max-[760px]:[grid-template-rows:220px_160px_160px] max-[480px]:[grid-template-rows:180px_145px_145px] max-[480px]:[gap:9px]">
            {gallery.map((item, index) => (
              <article
                className={`[position:relative] [min-width:0] [overflow:hidden] [border-radius:15px] [background:var(--paper-2)] [&_img]:[width:100%] [&_img]:[height:100%] [&_img]:[object-fit:cover] [&_img]:[transition:transform_.6s_ease] [&:hover_img]:[transform:scale(1.05)] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:35%_0_0] [&::after]:[background:linear-gradient(transparent,_rgba(7,_24,_15,_.7))] ${
                  index === 0
                    ? "row-span-2"
                    : index === 3
                      ? "col-span-2"
                      : ""
                }`}
                key={item.label}
              >
                <img src={item.image} alt={item.label} loading="lazy" />
                <div className="[position:absolute] [z-index:1] [left:19px] [right:19px] [bottom:17px] [color:white] [&_span]:[display:block] [&_strong]:[display:block] [&_span]:[color:rgba(255,255,255,.75)] [&_span]:[font-size:9px] [&_span]:[letter-spacing:.1em] [&_span]:[text-transform:uppercase] [&_strong]:[margin-top:3px] [&_strong]:[font-family:var(--font-manrope)] [&_strong]:[font-size:18px] [&_strong]:[letter-spacing:-.04em] max-[760px]:[&_strong]:[font-size:15px] max-[480px]:[left:12px] max-[480px]:[bottom:12px] max-[480px]:[&_span]:[font-size:7px] max-[480px]:[&_strong]:[font-size:13px]">
                  <span>{item.place}</span>
                  <strong>{item.label}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        className="[padding:82px_0] [overflow:hidden] [background:#e9eddb] [color:#1b3528] dark:[background:#26392d] dark:[color:#edf2e9] [&_.eyebrow]:[color:#72825b] dark:[&_.eyebrow]:[color:#c0d39a] [&_h2]:[margin-top:12px] [&_h2]:[color:#1b3528] [&_h2]:[font-size:clamp(40px,_5vw,_55px)] [&_h2]:[letter-spacing:-.075em] dark:[&_h2]:[color:#edf2e9] [&_h2_em]:[color:#789b42] [&_p]:[max-width:400px] [&_p]:[margin-top:14px] [&_p]:[color:#687760] [&_p]:[font-size:12px] [&_p]:[line-height:1.85] dark:[&_p]:[color:#b9c6b5] max-[760px]:[padding:70px_0] max-[760px]:[&_h2]:[font-size:45px]"
        id="newsletter"
      >
        <div className="[position:relative] [width:min(1000px,_calc(100%_-_64px))] [margin:0_auto] [display:grid] [grid-template-columns:1fr_.8fr] [align-items:center] [gap:90px] max-[760px]:[width:min(100%_-_36px,_620px)] max-[760px]:[grid-template-columns:1fr] max-[760px]:[gap:30px]">
          <div>
            <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
              A LITTLE GOOD IN YOUR INBOX
            </span>
            <h2>
              Stay close to
              <br />
              <em>what matters.</em>
            </h2>
            <p>
              New events, community stories and simple ways to lend a hand — no
              noise, just the good stuff.
            </p>
          </div>

          <div className="[position:relative] [z-index:1] [&_label]:[display:block] [&_label]:[margin-bottom:9px] [&_label]:[font-size:11px] [&_label]:[font-weight:800] [&_>_small]:[display:block] [&_>_small]:[margin-top:9px] [&_>_small]:[color:#7b8870] [&_>_small]:[font-size:9px]">
            <label htmlFor="newsletter-email">Your email address</label>

            <div className="[display:flex] [padding:5px] [border:1px_solid_#cdd6bd] [border-radius:999px] [background:#f8faef] dark:[border-color:#536e4f] dark:[background:#18281f] [&_input]:[min-width:0] [&_input]:[flex:1] [&_input]:[padding:0_14px] [&_input]:[border:0] [&_input]:[outline:none] [&_input]:[background:transparent] [&_input]:[color:#20382a] [&_input]:[font-size:12px] dark:[&_input]:[color:#edf2e9] [&_button]:[width:42px] [&_button]:[height:42px] [&_button]:[display:grid] [&_button]:[place-items:center] [&_button]:[border:0] [&_button]:[border-radius:50%] [&_button]:[background:var(--forest)] [&_button]:[color:#f5f7eb]">
              <input
                id="newsletter-email"
                type="email"
                placeholder="you@example.com"
                required
              />
              <button
                type="button"
                aria-label="Subscribe to newsletter"
              >
                <ArrowUpRight size={19} />
              </button>
            </div>

            <small>
              Newsletter design preview. Subscription is not connected yet.
            </small>
          </div>

          <span className="[position:absolute] [right:-105px] [bottom:-110px] [color:rgba(120,_155,_66,_.12)] [transform:rotate(-15deg)]">
            <Users size={64} />
          </span>
        </div>
      </section>

      {/* Final CTA */}
      <section className="[padding:105px_0_110px] [background:var(--hero-bg)] [color:#f7f7ee] [text-align:center] [&_.eyebrow]:[color:#c6d4be] [&_h2]:[margin-top:15px] [&_h2]:[color:#f7f7ee] [&_h2]:[font-size:clamp(42px,_6vw,_65px)] [&_h2]:[letter-spacing:-.075em] [&_h2_em]:[color:var(--lime)] [&_p]:[margin:16px_0_25px] [&_p]:[color:#b9c9b8] [&_p]:[font-size:13px] max-[760px]:[padding:80px_0]">
        <div className="[width:min(1240px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)]">
          <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
            YOUR NEIGHBOURHOOD IS WAITING
          </span>
          <h2>
            One good day can
            <br />
            <em>start a ripple.</em>
          </h2>
          <p>Bring an idea. Bring a friend. Bring yourself.</p>
          <Link
            className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--lime)] [color:#1c3225] hover:[background:var(--lime-deep)]"
            href="/create-event"
          >
            Start something good <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
