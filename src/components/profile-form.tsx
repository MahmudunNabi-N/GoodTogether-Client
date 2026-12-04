
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Camera, Mail, UserRound } from "lucide-react";
import toast from "react-hot-toast";

import { authClient } from "@/lib/auth-client";
import { isValidImageUrl } from "@/lib/utils";

export function ProfileForm({
  name,
  email,
  image,
}: {
  name: string;
  email: string;
  image?: string | null;
}) {
  const router = useRouter();

  const [displayName, setDisplayName] = useState(name);
  const [photoUrl, setPhotoUrl] = useState(image || "");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (saving) return;

    if (displayName.trim().length < 2) {
      toast.error("Your name should be at least 2 characters long.");
      return;
    }

    if (photoUrl.trim() && !isValidImageUrl(photoUrl)) {
      toast.error("Please enter a valid image URL.");
      return;
    }

    setSaving(true);

    try {
      const { error } = await authClient.updateUser({
        name: displayName.trim(),
        image: photoUrl.trim() || null,
      });

      if (error) {
        toast.error(error.message || "Could not update your profile.");
        return;
      }

      toast.success("Your profile has been updated.");
      router.refresh();
    } catch (reason: unknown) {
      const message =
        reason instanceof Error
          ? reason.message
          : "Something went wrong while updating your profile.";

      toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      className="[padding:35px] [border:1px_solid_var(--line)] [border-radius:20px] [background:var(--surface)] [box-shadow:var(--shadow)] max-[760px]:[padding:24px_20px]"
      onSubmit={submit}
    >
      <div className="[margin-bottom:28px] [padding-bottom:22px] [border-bottom:1px_solid_var(--line)] [&_h2]:[margin-top:8px] [&_h2]:[font-size:25px] [&_p]:[margin-top:7px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px]">
        <span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">
          YOUR COMMUNITY ID
        </span>
        <h2>A little about you.</h2>
        <p>
          Keep your details up to date so event organisers know who&apos;s
          joining them.
        </p>
      </div>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
        <span>Display name</span>
        <span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px]">
          <UserRound size={17} />
          <input
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            minLength={2}
            maxLength={80}
            required
          />
        </span>
      </label>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]">
        <span>Email address</span>
        <span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px]">
          <Mail size={17} />
          <input value={email} disabled />
        </span>
        <small>Your sign-in email cannot be changed here.</small>
      </label>

      <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)]">
        <span>Profile photo URL</span>
        <span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px]">
          <Camera size={17} />
          <input
            type="url"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
            placeholder="https://your-photo-link.com/avatar.jpg"
          />
        </span>
      </label>

      <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:20px] [margin-top:9px] [padding-top:21px] [border-top:1px_solid_var(--line)] [&_p]:[max-width:330px] [&_p]:[color:var(--muted)] [&_p]:[font-size:10px] max-[480px]:[align-items:stretch] max-[480px]:[flex-direction:column] max-[480px]:[&_.button]:[width:100%]">
        <p>Your public event activity will use this profile name.</p>

        <button
          className="[min-height:48px] [display:inline-flex] [align-items:center] [justify-content:center] [gap:12px] [padding:0_20px] [border:1px_solid_transparent] [border-radius:999px] [font-size:13px] [font-weight:700] [transition:transform_.2s_ease,_background_.2s_ease,_border-color_.2s_ease] [cursor:pointer] [white-space:nowrap] hover:[transform:translateY(-2px)] disabled:[opacity:.58] disabled:[cursor:not-allowed] disabled:[transform:none] [background:var(--forest)] [color:#f7f8ef] dark:[color:#17291d] hover:[background:var(--forest-2)]"
          type="submit"
          disabled={saving}
        >
          {saving ? "Saving…" : "Save profile"}
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}
