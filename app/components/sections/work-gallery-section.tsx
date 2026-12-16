"use client";

import { useEffect, useRef } from "react";

interface WorkItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  featured?: boolean;
  actionHref?: string;
  actionLabel?: string;
}

const leftColumnItems: WorkItem[] = [
  {
    id: "customer-support",
    title: "CUSTOMER SUPPORT",
    description:
      "Managed customer enquiries, troubleshoot service-related issues, coordinate technical escalations, and oversee case follow-ups using Chatwoot. My work involves ensuring that customer concerns are properly documented, assigned, tracked, and communicated through to resolution.",
    image: "/work-customer-support.jpg",
    alt: "Chatwoot customer support dashboard showing customer conversations, case status, and contact details",
    width: 1012,
    height: 391,
  },
  {
    id: "installation-coordination",
    title: "INSTALLATION AND OPERATION COORDINATION",
    description:
      "Coordinated customer onboarding, signal testing, quotations, and installation scheduling to ensure a smooth service activation process. My responsibilities include liaising with customers and technicians, confirming appointments, coordinating equipment retrievals, and maintaining accurate operational records.",
    image: "/work-installation-coordination.jpg",
    alt: "Installation and operation coordination board tracking signal checks, quotations, pending payments, scheduled installations, and completed jobs",
    width: 1122,
    height: 537,
  },
  {
    id: "wiki-sops",
    title: "CUSTOMER SUPPORT",
    description:
      "Developed and maintained standard operating procedures (SOPs), customer communication templates, and internal process documentation using Wiki.js.",
    image: "/work-wiki-sops.jpg",
    alt: "Wiki.js internal knowledge base displaying customer communication templates and standard operating procedures",
    width: 1474,
    height: 561,
  },
  {
    id: "trello-workspace",
    title: "TRELLO WORKSPACE SETUP",
    description:
      "Organized and set up Trello workspaces to streamline task management, improve team collaboration, and provide better visibility into ongoing activities.",
    image: "/work-trello-workspace.jpg",
    alt: "Trello workspace board organized into New Tickets, In Progress, Waiting on Customer, Resolved, and Closed columns",
    width: 1291,
    height: 723,
  },
  {
    id: "social-media",
    title: "SOCIAL MEDIA MANAGEMENT",
    description:
      "Managed and coordinated social media content across digital platforms, from content planning and calendar management to caption writing, creative asset preparation, and post scheduling.",
    image: "/work-social-media.jpg",
    alt: "Social media management overview showing content calendar, Trello workflow board, performance tracking, and creative assets",
    width: 1000,
    height: 594,
  },
  {
    id: "workflow-sheets",
    title: "WORKFLOW AUTOMATION & PROCESS OPTIMIZATION",
    description:
      "Developed a Google Sheets-based payment reminder workflow to notify management of upcoming payment deadlines, supporting proactive follow-ups and better financial oversight.",
    image: "/work-automation-sheets.jpg",
    alt: "Google Sheets payment due notifications workflow showing trigger, date filter, Gmail notification, and payment tracker table",
    width: 1380,
    height: 600,
    featured: true,
  },
];

const rightColumnItems: WorkItem[] = [
  {
    id: "billing-administration",
    title: "BILLING & ACCOUNT ADMINISTRATION",
    description:
      "Managed customer billing enquiries, monitor outstanding balances, and coordinate payment follow-ups using UISP. My responsibilities include tracking invoices, verifying payments, resolving billing discrepancies, and coordinating service suspensions and restorations",
    image: "/work-billing-uisp.jpg",
    alt: "UISP billing and account administration dashboard showing customer account details, financial summary, invoices, and recent payments",
    width: 1550,
    height: 598,
  },
  {
    id: "vendor-coordination",
    title: "VENDOR AND INTERNAL STAKEHOLDER COORDINATION",
    description:
      "Managed supplier correspondence, payment follow-ups, and account-related enquiries while coordinating activities across finance, technical, sales, and management teams.",
    image: "/work-vendor-coordination.jpg",
    alt: "Gmail workspace showing supplier invoice correspondence, finance allocations, and internal stakeholder labels",
    width: 1474,
    height: 566,
  },
  {
    id: "team-onboarding",
    title: "TEAM ONBOARDING",
    description:
      "Supported the onboarding and training of new team members, helping them understand company processes, customer service procedures, and the tools required for their roles.",
    image: "/work-team-onboarding.jpg",
    alt: "Team Onboarding and Offboarding SOP document with structured onboarding and offboarding checklists",
    width: 1092,
    height: 730,
  },
  {
    id: "meeting-agenda",
    title: "MEETING AGENDA",
    description:
      "Prepared and structured professional meeting agendas that support effective time management, team collaboration, and productive decision-making.",
    image: "/work-meeting-agenda.jpg",
    alt: "Team Meeting Agenda document detailing meeting title, attendees, and timed discussion items",
    width: 804,
    height: 558,
    actionHref: "mailto:akwetekayi@gmail.com?subject=Meeting%20agenda",
    actionLabel: "VIEW",
  },
  {
    id: "workflow-pabbly",
    title: "WORKFLOW AUTOMATION & PROCESS OPTIMIZATION",
    description:
      "Automated ticket creation between Chatwoot and Trello, using Pabbly Connect. Allowing support conversations tagged “Create Ticket” to automatically generate Trello cards for tracking and follow-up.",
    image: "/work-automation-pabbly.jpg",
    alt: "Pabbly Connect automation workflow linking Chatwoot conversations tagged Create Ticket to automatic Trello card creation",
    width: 1469,
    height: 543,
    featured: true,
  },
];

function WorkCard({
  item,
  side,
}: {
  item: WorkItem;
  side: "left" | "right";
}) {
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 6.5;
    const rotateX = (0.5 - py) * 5.5;
    const shiftX = (px - 0.5) * -8;
    const shiftY = (py - 0.5) * -6;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
      el.style.setProperty("--img-x", `${shiftX.toFixed(2)}px`);
      el.style.setProperty("--img-y", `${shiftY.toFixed(2)}px`);
      el.dataset.hovering = "true";
    });
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--img-x", "0px");
    el.style.setProperty("--img-y", "0px");
    delete el.dataset.hovering;
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <article
      ref={cardRef}
      className={`work-card work-card-${side}${item.featured ? " work-card-featured" : ""}`}
      data-reveal="card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="work-card-sheen" aria-hidden="true" />
      <div className="work-card-media">
        <img
          src={item.image}
          alt={item.alt}
          width={item.width}
          height={item.height}
          data-zoomable="true"
        />
        <span className="work-card-zoom" aria-hidden="true">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </span>
      </div>
      <div className="work-card-body">
        <div className="work-card-title-mask">
          <h3>{item.title}</h3>
        </div>
        <p>{item.description}</p>
        {item.actionHref && item.actionLabel && (
          <a className="work-card-btn" href={item.actionHref}>
            {item.actionLabel}
          </a>
        )}
      </div>
    </article>
  );
}

export function WorkGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId: number | null = null;

    const updateParallax = () => {
      rafId = null;
      const section = sectionRef.current;
      const rightCol = rightColRef.current;
      if (!section || !rightCol) return;

      if (window.innerWidth <= 860) {
        rightCol.style.setProperty("--col-parallax", "0px");
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (rect.height + vh))
      );
      const offset = (0.5 - progress) * 44;
      rightCol.style.setProperty("--col-parallax", `${offset.toFixed(1)}px`);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="work-gallery-frame" id="work">
      <div className="work-gallery-inner">
        <div className="work-column work-column-left">
          {leftColumnItems.map((item) => (
            <WorkCard key={item.id} item={item} side="left" />
          ))}
        </div>
        <div ref={rightColRef} className="work-column work-column-right">
          {rightColumnItems.map((item) => (
            <WorkCard key={item.id} item={item} side="right" />
          ))}
        </div>
      </div>
    </section>
  );
}
