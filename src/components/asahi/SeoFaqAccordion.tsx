"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/seo";

type SeoFaqAccordionProps = {
  eyebrow: string;
  title: string;
  items: FaqItem[];
};

export function SeoFaqAccordion({ eyebrow, title, items }: SeoFaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="border-t border-foreground/15">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="min-w-0 md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="text-primary">●</span> {eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[0.98] tracking-tight sm:text-4xl md:text-5xl">
              {title}
            </h2>
          </div>

          <div className="min-w-0 border-t border-foreground/15 md:col-span-8">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className="border-b border-foreground/15">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="flex min-w-0 items-baseline gap-3 sm:gap-4">
                      <span className="shrink-0 font-mono text-xs text-muted-foreground">
                        0{i + 1}
                      </span>
                      <span className="break-words font-display text-lg transition group-hover:text-primary sm:text-xl md:text-2xl">
                        {item.q}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-foreground/20 group-hover:border-primary group-hover:text-primary"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-9 pr-10 text-base leading-relaxed text-foreground/75">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
