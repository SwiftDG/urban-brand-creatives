"use client";

import Image from "next/image";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CaseStudy } from "@/lib/data/caseStudies";
import { Reveal } from "@/components/motion/Reveal";

interface WorkGridProps {
  caseStudies: CaseStudy[];
}

export function WorkGrid({ caseStudies }: WorkGridProps) {
  const projectTypes = useMemo(
    () => Array.from(new Set(caseStudies.map((study) => study.projectType))),
    [caseStudies]
  );
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filteredStudies =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((study) => study.projectType === activeFilter);

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {["All", ...projectTypes].map((type) => {
          const isActive = activeFilter === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() => setActiveFilter(type)}
              className={`rounded-button border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-clay bg-clay text-white"
                  : "border-stone-light text-black hover:border-clay hover:text-clay"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredStudies.map((study, index) => (
          <Reveal variant="media" key={study.slug} delay={index * 60}>
            <Link href={`/work/${study.slug}`} className="group block">
              <div className="aspect-[4/3] w-full overflow-hidden bg-bone">
                <Image
                  src={study.heroImage.src}
                  alt={study.heroImage.alt}
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
                />
              </div>
              <p className="mt-5 text-xs tracking-normal text-stone">
                {study.projectType} &middot; {study.year} &middot;{" "}
                <span className="text-clay">Invented client</span>
              </p>
              <h3 className="mt-2 font-display text-2xl group-hover:text-clay transition-colors">
                {study.client}
              </h3>
              <p className="mt-2 text-sm text-black/70">{study.summary}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
