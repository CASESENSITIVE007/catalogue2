import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Doodle } from "./doodle";
import { Reveal } from "./reveal";
import { CardBody, CardContainer, CardItem } from "./ui/3d-card";

const v = (n: number) => ({ "--i": n }) as CSSProperties;

type Project = {
  name: string;
  category: string;
  year: string;
  url: string;
  image: string;
  description: string;
  tone: "violet" | "cyan" | "pink";
  lead?: boolean;
};

const PROJECTS: Project[] = [
  {
    name: "Original Traders",
    category: "Industrial Hardware",
    year: "2025",
    url: "https://www.theoriginaltraders.com/",
    image: "/work/original-traders.png",
    description:
      "Corporate site for an industrial hardware distributor supplying bearings, lubricants and automotive spare parts to infrastructure, cement, textile and paper industries across domestic and export markets.",
    tone: "violet",
    lead: true,
  },
  {
    name: "Vista Exhibition",
    category: "Exhibition & Events",
    year: "2025",
    url: "https://vistaexhibition.com/",
    image: "/work/vista-exhibition.png",
    description:
      "Site for a global exhibition stand design and build company, showcasing custom and modular stands delivered across India, the UAE, Saudi Arabia, Qatar and Europe.",
    tone: "cyan",
  },
  {
    name: "Cloud Ignited",
    category: "EdTech / Training",
    year: "2025",
    url: "https://www.cloudignited.com/",
    image: "/work/cloud-ignited.png",
    description:
      "Marketing site for a Salesforce training academy offering courses, webinars and mentorship to help learners move from Administrator to Developer roles.",
    tone: "pink",
  },
  {
    name: "Nacaram",
    category: "Handmade / Fashion",
    year: "2025",
    url: "https://www.nacaram.com/",
    image: "/work/nacaram.png",
    description:
      "E-commerce site for a Tenerife-based artisanal accessories brand, showcasing handmade beaded bags and jewellery built on a slow-fashion, one-of-a-kind philosophy.",
    tone: "violet",
  },
  {
    name: "RHC",
    category: "Real Estate",
    year: "2026",
    url: "https://rhc-olive.vercel.app/",
    image: "/work/rhc.png",
    description:
      "Property platform for a Varanasi real estate firm, where buyers and investors explore verified homes, villas and plots, check documents and book guided site visits.",
    tone: "cyan",
  },
];

export function RecentWork({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="section">
      <span className="glow glow--pink" style={{ top: "12%", right: "-12%" }} aria-hidden="true" />
      <div className="container">
        <Reveal className="head">
          <Doodle name="squiggle" color="pink" className="head__doodle" />
          <h2 data-reveal>What we&apos;ve built</h2>
          <p className="lead" data-reveal style={v(1)}>
            Live websites we have designed, built and launched for our clients.
          </p>
        </Reveal>

        <ul className="works">
          {PROJECTS.map((project) => (
            <li key={project.name} className={project.lead ? "works__lead" : undefined}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        {!standalone && (
          <Reveal className="section-foot">
            <Link href="/work" className="btn" data-reveal>
              See all work
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const host = new URL(project.url).hostname.replace(/^www\./, "");
  return (
    // The entrance runs on the wrapper: it holds `transform` once finished, which
    // would otherwise override the 3D card's own transforms.
    <Reveal className="work3d">
      <div className="work3d" data-reveal>
        <CardContainer containerClassName="work3d p-0 block" className="work3d block">
          <CardBody className="work3d">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`work work--3d work--${project.tone} ${project.lead ? "work--lead" : ""}`}
            >
              <CardItem translateZ={50} className="work__text">
                <span className="tag">
                  {project.category} · {project.year}
                </span>
                <h3 className="work__name">{project.name}</h3>
                <p>{project.description}</p>
                <span className="work__more">View project</span>
              </CardItem>
              <CardItem translateZ={90} className="work__art w-full">
                <span className="work__shape work__shape--a" aria-hidden="true" />
                <span className="work__shape work__shape--b" aria-hidden="true" />
                <div className="window">
                  <div className="window__bar">
                    <i />
                    <i />
                    <i />
                    <span>{host}</span>
                  </div>
                  <div className="work__shot">
                    <Image
                      src={project.image}
                      alt={`${project.name} website preview`}
                      fill
                      sizes="(max-width: 960px) 100vw, 60vw"
                    />
                  </div>
                </div>
              </CardItem>
            </a>
          </CardBody>
        </CardContainer>
      </div>
    </Reveal>
  );
}
