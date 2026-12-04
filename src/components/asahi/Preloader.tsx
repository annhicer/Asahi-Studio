"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";

const SESSION_KEY = "asahi_intro_seen";

/**
 * Lightweight, LCP-friendly brand curtain.
 * - Never renders on initial SSR HTML (so crawlers and First Contentful Paint are never blocked).
 * - Only plays once per browser session on the homepage ("/"), never on SEO landing/blog/service pages.
 * - Finishes in ~450ms and respects prefers-reduced-motion.
 */
export function Preloader() {
  const t = useTranslations("preloader");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || sessionStorage.getItem(SESSION_KEY)) return;

    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(true);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 450);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/95 text-foreground backdrop-blur-sm"
        >
          <div className="flex flex-col items-center justify-center gap-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="h-20 w-20 rounded-full bg-primary"
              style={{ boxShadow: "0 0 40px var(--color-primary)" }}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-foreground/60">
              {t("brand")} · {t("jp")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
