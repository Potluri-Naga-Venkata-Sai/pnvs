import { motion } from "framer-motion";
import { Award, Code, ExternalLink, Github, Trophy } from "lucide-react";
import SiLeetcode from "./icons/SiLeetcode";
import SiKaggle from "./icons/SiKaggle";

const highlights = [
  {
    value: "500+",
    label: "DSA Solved",
    detail: "LeetCode · GFG · HackerRank",
    icon: Code,
  },
  {
    value: "3 Gold",
    label: "HackerRank Badges",
    detail: "Python · Problem Solving · C++",
    icon: Trophy,
  },
  {
    value: "5★ C++",
    label: "Language Ratings",
    detail: "4★ Python & 4★ C",
    icon: Award,
  },
];

const profiles = [
  {
    name: "LeetCode",
    handle: "@Naga_Venkata_Sai",
    note: "DSA & Problem Solving",
    href: "https://leetcode.com/u/Naga_Venkata_Sai/",
    icon: SiLeetcode,
  },
  {
    name: "GitHub",
    handle: "@Potluri-Naga-Venkata-Sai",
    note: "13+ Featured Repos",
    href: "https://github.com/Potluri-Naga-Venkata-Sai",
    icon: Github,
  },
  {
    name: "HackerRank",
    handle: "@nagavenkatasaip1",
    note: "Gold Badges · 5★ C++",
    href: "https://www.hackerrank.com/profile/nagavenkatasaip1",
    icon: Code,
  },
  {
    name: "Kaggle",
    handle: "@potlurisai",
    note: "AI / ML & Notebooks",
    href: "https://www.kaggle.com/potlurisai",
    icon: SiKaggle,
  },
];

const ActivitySection = () => {
  return (
    <section id="activity" className="py-12 px-6 scroll-mt-12">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <h2 className="text-2xl font-bold">
            <span className="text-primary mr-2">●</span> Developer Activity
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Consistent problem-solving and open-source work across coding platforms.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-4 sm:p-5 shadow-lg space-y-4"
        >
          {/* Verified DSA & Achievement Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border/70 bg-secondary/35 p-3 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-lg font-bold font-mono text-primary leading-none">
                    {item.value}
                  </span>
                  <item.icon size={15} className="text-primary/80 shrink-0" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">
                  {item.label}
                </p>
                <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Coding Profiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 border-t border-border/60">
            {profiles.map((profile) => {
              const Icon = profile.icon;
              return (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-border bg-card/60 hover:border-primary/45 hover:bg-card p-3 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg border border-border/70 bg-secondary/50 group-hover:border-primary/35 group-hover:bg-primary/10 flex items-center justify-center shrink-0 transition-colors">
                      <Icon
                        size={17}
                        className="text-muted-foreground group-hover:text-primary transition-colors"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                        {profile.name}
                      </p>
                      <p className="text-[11px] font-mono text-muted-foreground truncate mt-0.5">
                        {profile.handle}
                      </p>
                      <p className="text-[10px] text-muted-foreground/80 leading-tight mt-0.5">
                        {profile.note}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-muted-foreground/70 group-hover:text-primary transition-colors shrink-0"
                  />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ActivitySection;
