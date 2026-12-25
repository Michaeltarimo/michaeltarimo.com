"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { cn } from "@/lib/utils";
import { ArrowUpRight, MapPin, Smartphone, Server } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const MOBILE_SHOTS = [
  { src: "/apiva/mobile1.jpg", alt: "Apiva patient app" },
  { src: "/apiva/mobile2.jpg", alt: "Apiva patient app" },
  { src: "/apiva/mobile3.jpg", alt: "Apiva patient app" },
] as const;

const SURFACES = [
  {
    label: "Marketing site",
    title: "apiva.org",
    line: "Public site for patients, clinics, and partners.",
    href: "https://apiva.org",
    image: "/apiva/site-marketing-hero.png",
    frame: "object-[center_35%]",
  },
  {
    label: "Clinic software",
    title: "Clinic dashboard",
    line: "Day view, arrivals, follow-up, and messaging.",
    href: "https://clinic.apiva.org",
    image: "/apiva/site-clinic-welcome.png",
    frame: "object-top",
  },
] as const;

export default function ApivaShowcase() {
  const [mobileIdx, setMobileIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMobileIdx((i) => (i + 1) % MOBILE_SHOTS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="apiva" className="scroll-mt-4">
      <BlurFade delay={0.12}>
        <article
          className={cn(
            "relative overflow-hidden rounded-3xl border border-sky-200/80 dark:border-sky-900/60",
            "bg-gradient-to-br from-[#E7F2FC] via-[#f4f9ff] to-[#dceefb] dark:from-[#0c1929] dark:via-[#0f1f33] dark:to-[#081018]",
            "shadow-[0_24px_80px_-24px_rgba(14,116,186,0.35)]"
          )}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.35), transparent 45%), radial-gradient(circle at 80% 0%, rgba(14, 165, 233, 0.25), transparent 40%)",
            }}
          />
          <div className="relative p-5 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Image src="/apiva/mark.png" alt="" width={40} height={40} className="size-10 rounded-xl shadow-sm" />
                  <span className="rounded-full border border-sky-300/70 bg-white/70 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-sky-900 uppercase dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-100">
                    Founder · Tanzania
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-sky-800/90 dark:text-sky-200">Main product I am building</p>
                  <h2 className="mt-1 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0b3050] dark:text-sky-50">
                    Apiva
                  </h2>
                  <p className="mt-2 text-lg font-medium text-sky-900/90 dark:text-sky-100/90">
                    Care started and finished, at a known price.
                  </p>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-sky-950/75 dark:text-sky-100/75">
                  I founded Apiva, a Tanzanian dental company in Dar es Salaam. I also designed and built the stack: Expo patient app, Next.js clinic desk, marketing site, and Turso-backed APIs on Vercel. I put it here as proof of the kind of full stack health product I work on. Apiva itself is the company; this page is about me.
                </p>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-sky-800/80 uppercase dark:text-sky-300/80">
                  How it is built
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-900/80 dark:text-sky-200/80">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 dark:bg-white/5">
                    <Smartphone className="size-3.5" aria-hidden />
                    Expo · React Native
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 dark:bg-white/5">
                    <Server className="size-3.5" aria-hidden />
                    Next.js · Turso · Vercel
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 dark:bg-white/5">
                    <MapPin className="size-3.5" aria-hidden />
                    Dar es Salaam
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <Link
                    href="https://apiva.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#0b3050] px-5 text-sm font-semibold text-sky-50 shadow-md transition hover:bg-[#0b3050]/90 active:scale-[0.98]"
                  >
                    Visit apiva.org
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <Link
                    href="#projects"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-sky-300/80 bg-white/50 px-5 text-sm font-semibold text-[#0b3050] transition hover:bg-white/80 dark:border-sky-800 dark:bg-white/5 dark:text-sky-50 dark:hover:bg-white/10"
                  >
                    More projects
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[280px] flex-shrink-0 lg:mx-0 lg:mt-2">
                <article className="relative aspect-[9/19] w-full overflow-hidden rounded-[2rem] border-[6px] border-[#0b3050]/90 bg-[#0b3050] shadow-2xl ring-1 ring-sky-400/30">
                  {MOBILE_SHOTS.map((shot, idx) => (
                    <Image
                      key={shot.src}
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="280px"
                      className={cn(
                        "object-cover object-top transition-opacity duration-700",
                        idx === mobileIdx ? "opacity-100" : "opacity-0"
                      )}
                      priority={idx === 0}
                    />
                  ))}
                  <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                    {MOBILE_SHOTS.map((_, idx) => (
                      <span
                        key={idx}
                        className={cn(
                          "h-1.5 rounded-full transition-all",
                          idx === mobileIdx ? "w-5 bg-white" : "w-1.5 bg-white/40"
                        )}
                      />
                    ))}
                  </div>
                </article>
                <p className="mt-3 text-center text-xs text-sky-900/70 dark:text-sky-200/70">Patient app</p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {SURFACES.map((surface, index) => (
                <BlurFade key={surface.title} delay={0.18 + index * 0.04}>
                  <Link
                    href={surface.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/60 bg-white/55 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-sky-900/50 dark:bg-sky-950/40"
                  >
                    <div className="relative h-36 w-full overflow-hidden">
                      <Image
                        src={surface.image}
                        alt=""
                        fill
                        className={cn("object-cover transition duration-500 group-hover:scale-[1.03]", surface.frame)}
                        sizes="(max-width: 640px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b3050]/70 via-transparent to-transparent" />
                      <p className="absolute bottom-2 left-3 text-[10px] font-semibold tracking-[0.14em] text-sky-100 uppercase">
                        {surface.label}
                      </p>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-bold text-[#0b3050] dark:text-sky-50">{surface.title}</h3>
                      <p className="mt-1 flex-1 text-xs leading-relaxed text-sky-950/70 dark:text-sky-100/70">{surface.line}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-sky-700 group-hover:underline dark:text-sky-300">
                        Open
                        <ArrowUpRight className="size-3" />
                      </span>
                    </div>
                  </Link>
                </BlurFade>
              ))}
            </div>
          </div>
        </article>
      </BlurFade>
    </section>
  );
}