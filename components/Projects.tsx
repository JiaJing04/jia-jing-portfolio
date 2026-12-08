"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa6";

type Project = {
  name: string;
  short: string;
  /** One line under the name on the card. */
  category: string;
  desc: string;
  tags: string[];
  image?: string;
  video?: string;
  code?: string;
};

const projects: Project[] = [
  {
    name: "Event-Driven Order Processing",
    short: "Order Processing",
    category: "microservices",
    desc: "Three Spring Boot services that create orders, reserve stock, and process payments through Kafka events, using saga compensation, a transactional outbox, and idempotent consumers.",
    tags: ["Java", "Spring Boot", "Apache Kafka", "PostgreSQL", "Docker"],
    image: "/project-sketches/order-processing.png",
    code: "https://github.com/JiaJing04/Event-Driven-Order-Processing",
  },
  {
    name: "Academic Dashboard Website",
    short: "Academic Dashboard",
    category: "full-stack development",
    desc: "A classroom analytics dashboard for tracking attendance, engagement, and at-risk students.",
    tags: ["Java", "Spring Boot", "React.js", "Tailwind CSS", "Firebase"],
    image: "/project-sketches/academic-dashboard.png",
  },
  {
    name: "Ticket To Ride",
    short: "Ticket To Ride",
    category: "software design",
    desc: "A Java adaptation of the board game with extensible, object-oriented game logic.",
    tags: ["Java", "Java Swing", "OOP", "SOLID", "Design Patterns"],
    image: "/project-sketches/ticket-to-ride.png",
    code: "https://github.com/JiaJing04/Ticket-To-Ride",
  },
  {
    name: "Run Monash Database System",
    short: "Run Monash DB",
    category: "database design",
    desc: "An Oracle and MongoDB database project covering business rules, data integrity, and complex queries.",
    tags: ["Oracle SQL", "MongoDB", "PL/SQL"],
    image: "/project-sketches/run-monash-db.png",
    code: "https://github.com/JiaJing04/Run-Monash-Database-System",
  },
  {
    name: "Guitar Hero",
    short: "Guitar Hero",
    category: "game development",
    desc: "A TypeScript rhythm game powered by RxJS and functional reactive programming.",
    tags: ["TypeScript", "RxJS", "Functional Programming"],
    image: "/project-sketches/guitar-hero.png",
    code: "https://github.com/JiaJing04/Guitar-Hero",
  },
];

function Media({ project, large = false }: { project: Project; large?: boolean }) {
  if (project.video) {
    return (
      <video src={project.video} autoPlay loop muted playsInline disablePictureInPicture tabIndex={-1} aria-label={`${project.name} demonstration`} />
    );
  }
  return (
    <Image
      src={project.image!}
      alt={large ? `${project.name} sketch` : ""}
      fill
      sizes={large ? "(max-width: 520px) 92vw, 480px" : "(max-width: 820px) 46vw, 400px"}
    />
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open the details as a modal; the browser returns focus to the card when it closes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected !== null && dialog && !dialog.open) dialog.showModal();
  }, [selected]);

  const close = () => dialogRef.current?.close();
  const project = selected === null ? null : projects[selected];

  return (
    <div className="pj">
      <h2 className="pj-title">Projects</h2>

      <ul className="pj-grid">
        {projects.map((p, i) => (
          <li key={p.name}>
            <button type="button" className="pj-card" onClick={() => setSelected(i)} aria-haspopup="dialog">
              <span className="pj-media">
                <Media project={p} />
              </span>
              <span className="pj-head">
                <span className="pj-name">{p.short}</span>
                <span className="pj-arrow" aria-hidden="true">↗</span>
              </span>
              <span className="pj-category">{p.category}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="pj-dialog"
        aria-labelledby="pj-dialog-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {project && (
          <div className="pj-sheet">
            <button type="button" className="pj-close" aria-label="Close" onClick={close}>×</button>
            <div className="pj-sheet-media"><Media project={project} large /></div>
            <p className="pj-category">{project.category}</p>
            <h3 id="pj-dialog-title">{project.name}</h3>
            <p className="pj-desc">{project.desc}</p>
            <ul className="pj-tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            {project.code && (
              <a className="pj-code" href={project.code} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> view code <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
