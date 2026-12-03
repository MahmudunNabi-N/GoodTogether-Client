"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, UserRound, Image as ImageIcon, Chrome } from "lucide-react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { isValidImageUrl } from "@/lib/utils";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedNext = searchParams.get("next");
  const nextPath = requestedNext?.startsWith("/") && !requestedNext.startsWith("//") ? requestedNext : "/";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  function validatePassword(value: string) {
    if (value.length < 6) return "Password must be at least 6 characters long.";
    if (!/[A-Z]/.test(value)) return "Add at least one uppercase letter to your password.";
    if (!/[a-z]/.test(value)) return "Add at least one lowercase letter to your password.";
    return "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return toast.error("Please enter your email address.");
    if (isRegister && !name.trim()) return toast.error("Please enter your name.");
    if (isRegister && !isValidImageUrl(image)) return toast.error("Please enter a valid photo URL.");
    const passwordError = validatePassword(password);
    if (passwordError) return toast.error(passwordError);

    setLoading(true);
    try {
      if (isRegister) {
        const { error } = await authClient.signUp.email({
          name: name.trim(), email: email.trim(), password,
          ...(image.trim() ? { image: image.trim() } : {}),
          callbackURL: "/",
        });
        if (error) throw new Error(error.message || "We could not create your account.");
        toast.success("Welcome to GoodTogether. Your account is ready!");
      } else {
        const { error } = await authClient.signIn.email({ email: email.trim(), password, callbackURL: nextPath });
        if (error) throw new Error(error.message || "Your email or password did not match.");
        toast.success("Welcome back. Good to have you here!");
      }
      router.push(isRegister ? "/" : nextPath);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setGoogleLoading(true);
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: nextPath });
    if (error) {
      toast.error(error.message || "Google sign-in is not configured yet.");
      setGoogleLoading(false);
    }
  }

  return (
    <div className="[width:100%] [max-width:450px] max-[760px]:[max-width:none]">
      <div className="[margin-bottom:24px] [&_h1]:[margin-top:11px] [&_h1]:[font-size:37px] [&_h1]:[letter-spacing:-.07em] [&_p]:[margin-top:9px] [&_p]:[color:var(--muted)] [&_p]:[font-size:11px] [&_p]:[line-height:1.8] max-[480px]:[&_h1]:[font-size:32px]"><span className="[display:inline-flex] [align-items:center] [gap:8px] [color:var(--muted)] [font-size:10px] [font-weight:800] [letter-spacing:.16em] [line-height:1.4]">{isRegister ? "YOUR NEXT GOOD THING" : "GOOD TO SEE YOU AGAIN"}</span><h1>{isRegister ? "Make room for good." : "Welcome back."}</h1><p>{isRegister ? "Create an account and find the people already making a difference nearby." : "Pick up where you left off and find a way to show up."}</p></div>
      <Button variant="outline" className="w-full min-h-[46px]" type="button" onClick={handleGoogle} disabled={googleLoading}><Chrome size={17} /> {googleLoading ? "Connecting…" : "Continue with Google"}</Button>
      <div className="[display:flex] [align-items:center] [gap:12px] [margin:20px_0] [color:var(--muted)] [font-size:9px] [&::before]:[content:''] [&::before]:[height:1px] [&::before]:[flex:1] [&::before]:[background:var(--line)] [&::after]:[content:''] [&::after]:[height:1px] [&::after]:[flex:1] [&::after]:[background:var(--line)]"><span>or use your email</span></div>
      <form className="[&_.field]:[margin-bottom:15px] [&_.field_>_span:first-child]:[margin-bottom:6px] [&_.field_input]:[min-height:44px]" onSubmit={handleSubmit}>
        {isRegister && <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]"><span>Your name</span><span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]"><UserRound size={17} /><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="How should we call you?" required /></span></label>}
        <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]"><span>Email address</span><span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]"><Mail size={17} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" required /></span></label>
        {isRegister && <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]"><span>Profile photo URL <small className="[display:inline] [margin-left:5px] [color:var(--muted)] [font-size:9px] [font-weight:500]">optional</small></span><span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]"><ImageIcon size={17} /><input type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://…" required /></span></label>}
        <label className="[display:block] [min-width:0] [margin-bottom:21px] [&_>_span:first-child]:[display:block] [&_>_span:first-child]:[margin-bottom:8px] [&_>_span:first-child]:[color:var(--ink)] [&_>_span:first-child]:[font-size:11px] [&_>_span:first-child]:[font-weight:800] [&_input]:[width:100%] [&_input]:[min-height:48px] [&_input]:[padding:12px_14px] [&_input]:[border:1px_solid_var(--line)] [&_input]:[border-radius:10px] [&_input]:[outline:none] [&_input]:[background:var(--paper)] [&_input]:[color:var(--ink)] [&_input]:[font-size:12px] [&_input]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_textarea]:[width:100%] [&_textarea]:[min-height:48px] [&_textarea]:[padding:12px_14px] [&_textarea]:[border:1px_solid_var(--line)] [&_textarea]:[border-radius:10px] [&_textarea]:[outline:none] [&_textarea]:[background:var(--paper)] [&_textarea]:[color:var(--ink)] [&_textarea]:[font-size:12px] [&_textarea]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_select]:[width:100%] [&_select]:[min-height:48px] [&_select]:[padding:12px_14px] [&_select]:[border:1px_solid_var(--line)] [&_select]:[border-radius:10px] [&_select]:[outline:none] [&_select]:[background:var(--paper)] [&_select]:[color:var(--ink)] [&_select]:[font-size:12px] [&_select]:[transition:border-color_.2s_ease,_box-shadow_.2s_ease] [&_input:focus]:[border-color:#8eaa60] [&_input:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_textarea:focus]:[border-color:#8eaa60] [&_textarea:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_select:focus]:[border-color:#8eaa60] [&_select:focus]:[box-shadow:0_0_0_3px_rgba(142,_170,_96,_.13)] [&_input:disabled]:[opacity:.65] [&_input:disabled]:[cursor:not-allowed] [&_textarea]:[min-height:140px] [&_textarea]:[resize:vertical] [&_textarea]:[line-height:1.7] [&_small]:[display:block] [&_small]:[margin-top:6px] [&_small]:[color:var(--muted)] [&_small]:[font-size:9px]"><span>Password</span><span className="[position:relative] [display:flex] [align-items:center] [&_>_svg]:[position:absolute] [&_>_svg]:[left:14px] [&_>_svg]:[z-index:1] [&_>_svg]:[color:#8a987e] [&_input]:[padding-left:42px] [&_select]:[padding-left:42px] [&_.input-action]:[position:absolute] [&_.input-action]:[right:10px] [&_.input-action]:[display:grid] [&_.input-action]:[width:30px] [&_.input-action]:[height:30px] [&_.input-action]:[place-items:center] [&_.input-action]:[border:0] [&_.input-action]:[background:transparent] [&_.input-action]:[color:var(--muted)]"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={isRegister ? "new-password" : "current-password"} minLength={6} placeholder="At least 6 characters" required /><button className="absolute right-2.5 grid h-[30px] w-[30px] place-items-center border-0 bg-transparent text-muted" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span>{isRegister && <small>Use at least 6 characters, including one uppercase and one lowercase letter.</small>}</label>
        <Button type="submit" disabled={loading} className="mt-2 w-full">{loading ? "Please wait…" : isRegister ? "Create my account" : "Log in to GoodTogether"} <ArrowRight size={16} /></Button>
      </form>
      <p className="[margin-top:21px] [color:var(--muted)] [font-size:10px] [text-align:center] [&_a]:[color:var(--forest)] [&_a]:[font-weight:800] [&_a]:[text-decoration:underline] [&_a]:[text-underline-offset:3px] dark:[&_a]:[color:var(--lime)]">{isRegister ? "Already part of the community?" : "New around here?"} <Link href={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link></p>
    </div>
  );
}
