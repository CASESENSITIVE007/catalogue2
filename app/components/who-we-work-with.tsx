import type { CSSProperties, ReactNode } from "react";
import { GrowthIllo, LayersIllo, RocketIllo } from "./illustrations";
import { Doodle } from "./doodle";
import { Reveal } from "./reveal";
import { GlareCard } from "./ui/glare-card";

const v = (n: number) => ({ "--i": n }) as CSSProperties;

const AUDIENCES: { title: string; body: string; art: ReactNode }[] = [
  { title: "Startups", body: "Launching a first product and needing it built properly.", art: <RocketIllo /> },
  { title: "Growing teams", body: "Your MVP has hit its limits and needs a rebuild.", art: <GrowthIllo /> },
  {
    title: "Established businesses",
    body: "Adding an app, a platform or AI to what you already do.",
    art: <LayersIllo />,
  },
];

export function WhoWeWorkWith() {
  return (
    <section className="section">
      <span className="glow glow--violet" style={{ bottom: "0", right: "-10%" }} aria-hidden="true" />
      <div className="container">
        <Reveal className="head">
          <Doodle name="loop" color="cyan" className="head__doodle" />
          <h2 data-reveal>Who we work with</h2>
          <p className="lead" data-reveal style={v(1)}>
            One team takes your idea from sketch to a launched product, then stays to help it grow.
          </p>
        </Reveal>

        <Reveal className="audiences">
          {AUDIENCES.map((a, n) => (
            // The entrance runs on this wrapper so it never fights the card's tilt.
            <div key={a.title} className="audience-slot" data-reveal style={v(n)}>
              <GlareCard containerClassName="audience-glare" className="audience audience--glare">
                <div className="audience__art">{a.art}</div>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </GlareCard>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
