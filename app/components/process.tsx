"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { Doodle } from "./doodle";
import { Icon } from "./icons";
import { Reveal } from "./reveal";
import { Timeline } from "./ui/timeline";

const v = (n: number) => ({ "--i": n }) as CSSProperties;

const STEPS = [
  {
    when: "Week 1",
    icon: "search",
    title: "Discover",
    body: "We sit with your team, map the users and the risks, and agree what the first release must prove.",
    chips: ["Workshop", "User map", "Release scope"],
  },
  {
    when: "Weeks 2-3",
    icon: "design",
    title: "Design",
    body: "Flows, then screens, then a clickable prototype you can put in front of real people before a line of code.",
    chips: ["Flows", "Interface", "Prototype"],
  },
  {
    when: "Weeks 4-8",
    icon: "code",
    title: "Build",
    body: "Two-week sprints with a working build at the end of each. You see progress in a live environment, not a slide.",
    chips: ["Sprints", "Staging", "QA"],
  },
  {
    when: "Week 9 on",
    icon: "rocket",
    title: "Launch & grow",
    body: "We ship, watch the numbers and keep improving, or hand everything over cleanly if you prefer to take it from here.",
    chips: ["Release", "Analytics", "Handover"],
  },
];

export function Process({ standalone = false }: { standalone?: boolean }) {
  const data = STEPS.map((step) => ({
    title: step.title,
    content: (
      <Reveal>
        <div className="stage__card spot" data-reveal>
          <div className="stage__head">
            <span className="stage__icon tile">
              <Icon name={step.icon} />
            </span>
            <span className="tag">{step.when}</span>
          </div>
          <p>{step.body}</p>
          <ul className="stage__chips">
            {step.chips.map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    ),
  }));

  return (
    <section className="section">
      <div className="container">
        <div className="band">
          <span className="glow glow--violet" style={{ top: "-20%", left: "-10%" }} aria-hidden="true" />
          <span className="glow glow--cyan" style={{ bottom: "-20%", right: "-10%" }} aria-hidden="true" />
          <Doodle name="zigzag" color="pink" className="band__doodle band__doodle--a" />
          <Doodle name="star" color="sun" className="band__doodle band__doodle--b" />

          <Reveal className="head">
            <h2 data-reveal>
              From idea to launch <span className="grad">in weeks.</span>
            </h2>
            <p className="lead" data-reveal style={v(1)}>
              A simple rhythm, the same on every project, so you always know what happens next.
            </p>
          </Reveal>

          <Timeline data={data} />

          {!standalone && (
            <Reveal className="section-foot">
              <Link href="/process" className="btn" data-reveal>
                See our full process
              </Link>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
