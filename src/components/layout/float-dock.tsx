import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { IconTelegram, IconWhatsApp } from "@/components/brand/social-icons";
import { contacts } from "@/content";

const btn =
  "flex size-12 items-center justify-center rounded-full bg-brand text-on-brand shadow-[var(--shadow-brand)] hover:bg-brand-deep active:scale-[0.98]";

export function FloatDock() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    const hero = document.getElementById("hero");
    const form = document.getElementById("zayavka");
    const footer = document.querySelector("footer");
    let heroPast = false;
    let formOn = false;
    let footerOn = false;

    const apply = () => setVisible(heroPast && !formOn && !footerOn);

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === "hero") {
            heroPast = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          } else if (entry.target.id === "zayavka") {
            formOn = entry.isIntersecting;
          } else {
            footerOn = entry.isIntersecting;
          }
        }
        apply();
      },
      { threshold: 0.01 },
    );

    if (hero) io.observe(hero);
    if (form) io.observe(form);
    if (footer) io.observe(footer);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div
      className="fixed z-40 flex flex-col gap-2"
      style={{
        right: 12,
        bottom: "calc(16px + env(safe-area-inset-bottom))",
        opacity: visible ? 0.92 : 0,
        pointerEvents: visible ? "auto" : "none",
      }}
      aria-hidden={!visible}
    >
      <a className={btn} href={contacts.telegram.href} target="_blank" rel="noreferrer" aria-label="Telegram" tabIndex={visible ? 0 : -1}>
        <IconTelegram className="size-5" />
      </a>
      <a className={btn} href={contacts.phone.href} target="_blank" rel="noreferrer" aria-label="WhatsApp" tabIndex={visible ? 0 : -1}>
        <IconWhatsApp className="size-5" />
      </a>
    </div>
  );
}
