"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, HeartHandshake, LogOut, Menu, UserRound } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { getInitials } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const publicLinks = [{ href: "/events", label: "Upcoming events" }];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = session?.user;

  async function handleSignOut() {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error(error.message || "Could not sign out. Please try again.");
      return;
    }
    toast.success("You have signed out safely.");
    router.push("/");
    router.refresh();
  }

  function closeMobile() { setMobileOpen(false); }

  return (
    <header className="[height:82px] [display:flex] [align-items:center] [background:var(--paper)] [border-bottom:1px_solid_var(--line)] [position:sticky] [top:0] [z-index:50] max-[760px]:[height:72px] sticky top-0 z-50">
      <div className="[width:min(1240px,_calc(100%_-_64px))] [height:100%] [margin:0_auto] [display:flex] [align-items:center] [justify-content:space-between] [gap:30px] max-[760px]:[width:min(100%_-_36px,_620px)]">
        <Link className="[display:inline-flex] [align-items:center] [gap:10px] [font-family:var(--font-manrope)] [font-weight:800] [font-size:20px] [line-height:1] [letter-spacing:-.075em] [white-space:nowrap] [&_>_span:last-child_>_span]:[color:#789b42] [&_small]:[display:block] [&_small]:[margin-top:5px] [&_small]:[color:var(--muted)] [&_small]:[font-family:var(--font-dm-sans)] [&_small]:[font-size:8px] [&_small]:[letter-spacing:.18em] [&_small]:[font-weight:700] max-[480px]:[font-size:18px]" href="/" aria-label="GoodTogether home" onClick={closeMobile}>
          <span className="[width:38px] [height:38px] [display:grid] [place-items:center] [border-radius:12px_12px_12px_4px] [background:var(--forest)] [color:var(--lime)] dark:[background:var(--lime)] dark:[color:#173d31] max-[480px]:[width:35px] max-[480px]:[height:35px]"><HeartHandshake size={21} strokeWidth={2.2} /></span>
          <span>good<span>together</span><small>LOCAL GOOD, TOGETHER.</small></span>
        </Link>

        <nav className={`[display:flex] [align-items:center] [gap:34px] [margin-left:auto] max-[760px]:[display:none] max-[760px]:[position:absolute] max-[760px]:[top:71px] max-[760px]:[left:0] max-[760px]:[right:0] max-[760px]:[align-items:stretch] max-[760px]:[gap:0] max-[760px]:[padding:12px_18px_19px] max-[760px]:[border-bottom:1px_solid_var(--line)] max-[760px]:[background:var(--paper)] max-[760px]:[box-shadow:var(--shadow)] max-[760px]:[&.is-open]:[display:flex] max-[760px]:[&.is-open]:[flex-direction:column] max-[760px]:[&>a]:[padding:12px_5px] max-[760px]:[&>a]:[border-bottom:1px_solid_var(--line)]${mobileOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {publicLinks.map((link) => (
            <Link key={link.href} className={`[color:var(--muted)] [font-size:13px] [font-weight:600] hover:[color:var(--ink)] ${pathname === link.href ? "[color:var(--ink)]" : ""}`} href={link.href} onClick={closeMobile}>{link.label}</Link>
          ))}
          {user && <Link className="[color:var(--muted)] [font-size:13px] [font-weight:600] [transition:color_.2s_ease] hover:[color:var(--ink)] [&.active]:[color:var(--ink)] [display:none] max-[760px]:[display:block] hidden" href="/create-event" onClick={closeMobile}>Create an event</Link>}
          {user && <Link className="[color:var(--muted)] [font-size:13px] [font-weight:600] [transition:color_.2s_ease] hover:[color:var(--ink)] [&.active]:[color:var(--ink)] [display:none] max-[760px]:[display:block] hidden" href="/joined-events" onClick={closeMobile}>Joined events</Link>}
        </nav>

        <div className="[display:flex] [align-items:center] [gap:14px] max-[760px]:[gap:9px]">
          <ThemeToggle />
          {!isPending && (user ? (
            <div className="[position:relative] group">
              <button className="[display:flex] [align-items:center] [gap:6px] [border:0] [background:transparent] [color:var(--ink)] [padding:3px] [&_>_img]:[height:36px] [&_>_img]:[width:36px] [&_>_img]:[border-radius:50%] [&_>_img]:[object-fit:cover] [&_>_img]:[display:grid] [&_>_img]:[place-items:center] [&_>_img]:[background:var(--lime)] [&_>_img]:[color:#213a2c] [&_>_img]:[font-size:12px] [&_>_img]:[font-weight:800] [&_>_span]:[height:36px] [&_>_span]:[width:36px] [&_>_span]:[border-radius:50%] [&_>_span]:[object-fit:cover] [&_>_span]:[display:grid] [&_>_span]:[place-items:center] [&_>_span]:[background:var(--lime)] [&_>_span]:[color:#213a2c] [&_>_span]:[font-size:12px] [&_>_span]:[font-weight:800]" type="button" title={user.name || user.email} aria-label={`Open menu for ${user.name || user.email}`}>
                {user.image ? <img src={user.image} alt="" /> : <span>{getInitials(user.name)}</span>}
                <ChevronDown size={14} />
              </button>
              <div className="[display:none] group-hover:block group-focus-within:block [position:absolute] [top:calc(100%_+_12px)] [right:0] [min-width:225px] [padding:9px] [border:1px_solid_var(--line)] [border-radius:16px] [background:var(--surface)] [box-shadow:var(--shadow)] [z-index:80] [&_a]:[display:flex] [&_a]:[width:100%] [&_a]:[align-items:center] [&_a]:[justify-content:space-between] [&_a]:[border:0] [&_a]:[border-radius:9px] [&_a]:[background:transparent] [&_a]:[padding:10px_11px] [&_a]:[color:var(--ink)] [&_a]:[font-size:12px] [&_a]:[text-align:left] [&_button]:[display:flex] [&_button]:[width:100%] [&_button]:[align-items:center] [&_button]:[justify-content:space-between] [&_button]:[border:0] [&_button]:[border-radius:9px] [&_button]:[background:transparent] [&_button]:[padding:10px_11px] [&_button]:[color:var(--ink)] [&_button]:[font-size:12px] [&_button]:[text-align:left] [&_a:hover]:[background:var(--paper-2)] [&_button:hover]:[background:var(--paper-2)] max-[760px]:[right:-6px]">
                <div className="[padding:10px_11px_12px] [border-bottom:1px_solid_var(--line)] [margin-bottom:5px] [&_strong]:[display:block] [&_strong]:[overflow:hidden] [&_strong]:[text-overflow:ellipsis] [&_strong]:[white-space:nowrap] [&_span]:[display:block] [&_span]:[overflow:hidden] [&_span]:[text-overflow:ellipsis] [&_span]:[white-space:nowrap] [&_strong]:[font-size:13px] [&_span]:[font-size:11px] [&_span]:[color:var(--muted)]"><strong>{user.name || "Community member"}</strong><span>{user.email}</span></div>
                <Link href="/create-event"><span>Create event</span><ArrowUpRight size={15} /></Link>
                <Link href="/manage-events"><span>Manage events</span><ArrowUpRight size={15} /></Link>
                <Link href="/joined-events"><span>Joined events</span><ArrowUpRight size={15} /></Link>
                <Link href="/profile"><span>My profile</span><UserRound size={15} /></Link>
                <button type="button" onClick={handleSignOut}><span>Log out</span><LogOut size={15} /></button>
              </div>
            </div>
          ) : (
            <Link className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)] max-[760px]:[min-height:39px] max-[760px]:[padding:0_15px] max-[760px]:[font-size:11px] max-[480px]:[min-height:36px] max-[480px]:[padding:0_12px] max-[480px]:[gap:6px]" href="/login">Log in <ArrowUpRight size={15} /></Link>
          ))}
          <button className="[border:1px_solid_var(--line)] [background:var(--surface)] [color:var(--ink)] [width:40px] [height:40px] [display:inline-grid] [place-items:center] [border-radius:50%] [transition:.2s_ease] hover:[border-color:var(--forest)] hover:[transform:translateY(-1px)] [display:none] max-[760px]:[display:inline-grid] hidden" type="button" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle navigation">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
