import BlurFade from "@/components/magicui/blur-fade";
import { siteTheme } from "@/lib/site-theme";
import { cn } from "@/lib/utils";
import Image from "next/image";

const now = [
  {
    name: "Genesis",
    role: "Personal assistant",
    image: "/genesis.jpg",
    frame: "object-[center_72%]",
    line: "Genesis is the assistant I am building for my own work. A request is routed to code, to research, or to a conversation. It asks before it writes or runs anything, and it keeps a record of what it did.",
  },
  {
    name: "Genesis Clinical",
    role: "Decision support",
    image: "/genesis-clinical.png",
    frame: "object-top",
    line: "Genesis Clinical stands beside the clerkship. The doctor writes the note. It searches the library first, names a medicine only when the clinic has it, and writes a brief the doctor can open and correct. The decision stays with the doctor. The patient’s name stays on that computer.",
  },
] as const;

export default function NowSection() {
  return (
    <section id="now" className="scroll-mt-4">
      <BlurFade delay={0.18}>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-lg sm:text-xl font-bold text-foreground">Now</h2>
          <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">In progress</p>
        </div>
      </BlurFade>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {now.map((item, index) => (
          <BlurFade key={item.name} delay={0.22 + index * 0.05}>
            <article className={cn("h-full overflow-hidden rounded-2xl", siteTheme.panel)}>
              <Image
                src={item.image}
                alt=""
                width={960}
                height={540}
                className={cn("h-40 w-full object-cover", item.frame)}
              />
              <div className="p-4 sm:p-5">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#6e655c] uppercase dark:text-stone-400">
                {item.role}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-foreground">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.line}</p>
              </div>
            </article>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
