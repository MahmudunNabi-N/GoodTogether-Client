import type { Metadata } from "next";
import { requireSession } from "@/lib/require-session";
import { ProfileForm } from "@/components/profile-form";

export const metadata: Metadata = { title: "My profile" };

export default async function ProfilePage() {
  const session = await requireSession("/profile");
  return <div className="[width:min(1160px,_calc(100%_-_64px))] [margin:0_auto] max-[760px]:[width:min(100%_-_36px,_620px)] [max-width:880px] [padding-top:70px] [padding-bottom:110px] max-[760px]:[padding-top:55px] max-[760px]:[padding-bottom:80px]"><div className="[max-width:680px] [margin-bottom:52px] [&_h1]:[margin-top:15px] [&_h1]:[font-size:clamp(44px,_6vw,_67px)] [&_h1]:[letter-spacing:-.08em] [&_h1_em]:[color:#789b42] [&_>_p]:[max-width:560px] [&_>_p]:[margin-top:15px] [&_>_p]:[color:var(--muted)] [&_>_p]:[font-size:14px] [&_>_p]:[line-height:1.85] max-[760px]:[margin-bottom:36px] max-[760px]:[&_h1]:[font-size:49px] [margin-bottom:35px] [&_h1]:[font-size:clamp(40px,_5vw,_56px)]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">A FACE BEHIND THE GOOD</span><h1>Your profile.</h1><p>Update how you appear to other people in the community.</p></div><ProfileForm name={session.user.name || ""} email={session.user.email} image={session.user.image} /></div>;
}
