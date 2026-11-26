"use client";

// Aceternity UI "Animated Tabs" (ui.aceternity.com/components/tabs).
// Same behaviour as the original: a pill slides to the chosen tab, and the panels
// sit in a stacked deck that fans out while a tab is hovered. Added for this site:
// the chosen tab can be controlled from outside (so the section can auto-rotate),
// tab labels can carry an icon, the markup has tab roles and arrow-key support,
// back cards are inert, the front card sets the deck's height, and motion follows
// the visitor's reduced-motion setting.
import { cn } from "@/lib/utils";
import { MotionConfig, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type Tab = {
  title: string;
  value: string;
  label?: ReactNode;
  content?: ReactNode;
};

export const Tabs = ({
  tabs: propTabs,
  active,
  onSelect,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
  ariaLabel,
}: {
  tabs: Tab[];
  active: number;
  onSelect: (index: number) => void;
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
  ariaLabel?: string;
}) => {
  const id = useId();
  const [hovering, setHovering] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // The chosen tab moves to the top of the deck; the rest keep their order behind it.
  const deck = [propTabs[active], ...propTabs.filter((_, i) => i !== active)];

  const onKeyDown = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + propTabs.length) % propTabs.length;
    onSelect(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="tablist"
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className={cn(
          "flex flex-row items-center justify-start [perspective:1000px] relative overflow-auto sm:overflow-visible no-visible-scrollbar max-w-full w-full",
          containerClassName,
        )}
      >
        {propTabs.map((tab, idx) => {
          const selected = idx === active;
          return (
            <button
              key={tab.value}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${tab.value}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${tab.value}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(idx)}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className={cn("relative px-4 py-2 rounded-full", tabClassName)}
              style={{ transformStyle: "preserve-3d" }}
            >
              {selected && (
                <motion.div
                  layoutId={`${id}-clickedbutton`}
                  transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                  className={cn("absolute inset-0 bg-gray-200 dark:bg-zinc-800 rounded-full", activeTabClassName)}
                />
              )}
              <span className="relative flex items-center gap-[inherit]">{tab.label ?? tab.title}</span>
            </button>
          );
        })}
      </div>
      <FadeInDiv
        key={propTabs[active].value}
        tabs={deck}
        hovering={hovering}
        idPrefix={id}
        className={cn("mt-32", contentClassName)}
      />
    </MotionConfig>
  );
};

export const FadeInDiv = ({
  className,
  tabs,
  hovering,
  idPrefix,
}: {
  className?: string;
  tabs: Tab[];
  hovering?: boolean;
  idPrefix: string;
}) => {
  return (
    <div className={cn("relative w-full", className)}>
      {tabs.map((tab, idx) => (
        <motion.div
          key={tab.value}
          layoutId={`${idPrefix}-${tab.value}`}
          role="tabpanel"
          id={`${idPrefix}-panel-${tab.value}`}
          aria-labelledby={`${idPrefix}-tab-${tab.value}`}
          aria-hidden={idx > 0 || undefined}
          inert={idx > 0}
          style={{
            scale: 1 - idx * 0.1,
            top: hovering ? idx * -24 : 0,
            zIndex: -idx,
            opacity: idx < 3 ? 1 - idx * 0.1 : 0,
          }}
          animate={{ y: idx === 0 ? [0, 40, 0] : 0 }}
          className={cn("w-full top-0 left-0", idx === 0 ? "relative" : "absolute h-full")}
        >
          {tab.content}
        </motion.div>
      ))}
    </div>
  );
};
