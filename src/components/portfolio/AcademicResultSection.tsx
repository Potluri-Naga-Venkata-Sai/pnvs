import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const results = [
  {
    label: "CGPA",
    value: 8.02,
    suffix: " / 10",
    decimals: 2,
    degree: "B.Tech",
    institution: "Lovely Professional University",
    location: "Jalandhar, Punjab, India",
    years: "2023 – Present",
  },
  {
    label: "Class 12",
    value: 78.4,
    suffix: "%",
    decimals: 1,
    degree: "Higher Secondary",
    institution: "Sarada Educational Institutions",
    location: "Vijayawada, Andhra Pradesh",
    years: "2021 – 2023",
  },
  {
    label: "Class 10",
    value: 99.9,
    suffix: "%",
    decimals: 1,
    degree: "Secondary",
    institution: "Sri Chaitanya Educational Institutions",
    location: "Vijayawada, Andhra Pradesh",
    years: "2020 – 2021",
  },
];

const CountUp = ({
  target,
  decimals,
  suffix,
  start,
}: {
  target: number;
  decimals: number;
  suffix: string;
  start: boolean;
}) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!start) return;
    let frame: number;
    const duration = 1500;
    const startTime = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(eased * target);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);

  return (
    <span>
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const AcademicResultSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="academics" className="py-12 px-6 scroll-mt-12" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold mb-8"
        >
          <span className="text-primary mr-2">●</span> Academic Result
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {results.map((r, i) => (
            <motion.div
              key={r.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
              className="group relative rounded-xl border border-border bg-card overflow-hidden hover:border-primary/40 hover:shadow-[0_0_15px_hsl(var(--primary)/0.15)] transition-all duration-300 flex flex-col p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <p className="text-xs font-mono text-primary tracking-wider uppercase bg-primary/10 px-2 py-1 rounded">
                  {r.degree}
                </p>
                <p className="text-xs font-mono text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                  {r.years}
                </p>
              </div>
              
              <h3 className="text-lg font-bold text-foreground mb-1 leading-tight group-hover:text-primary transition-colors">
                {r.institution}
              </h3>
              <p className="text-xs text-muted-foreground mb-6">
                {r.location}
              </p>
              
              <div className="mt-auto pt-4 border-t border-border flex items-end justify-between">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                  {r.label}
                </p>
                <p className="text-3xl font-bold text-foreground">
                  <CountUp
                    target={r.value}
                    decimals={r.decimals}
                    suffix={r.suffix}
                    start={inView}
                  />
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicResultSection;
