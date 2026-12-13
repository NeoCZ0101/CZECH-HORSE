import { Headphones, Podcast, BookOpen, Gamepad2 } from "lucide-react";

const icons = [Headphones, Podcast, BookOpen, Gamepad2];
const notes = {
  cs: [
    ["Hudba", "Kterou skladbu si pustíš znovu?"],
    ["Podcasty", "Co ti po poslechu zůstalo v hlavě?"],
    ["Čtení", "Věta, ke které se chceš vrátit."],
    ["Hry", "Ke které hře se rád vracíš?"],
  ],
  en: [
    ["Music", "Which song would you play again?"],
    ["Podcasts", "What stayed with you after listening?"],
    ["Reading", "A line worth coming back to."],
    ["Games", "Which game do you keep coming back to?"],
  ],
};

export function MindNotes({ language }: { language: "cs" | "en" }) {
  return (
    <div className="grid gap-3">
      {notes[language].map(([label, title], i) => {
        const Icon = icons[i];
        return (
          <div key={label} className="flex min-h-[4.5rem] items-center gap-3 rounded-[6px] border border-amber/35 bg-surface p-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-amber/10 text-[#775a21]"><Icon size={18} aria-hidden /></span>
            <span className="min-w-0"><strong className="block text-sm">{label}</strong><span className="mt-1 block text-xs text-muted">{title}</span></span>
          </div>
        );
      })}
    </div>
  );
}
