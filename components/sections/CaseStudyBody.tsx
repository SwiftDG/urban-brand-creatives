import Image from "next/image";
import type { CaseStudy } from "@/lib/data/caseStudies";
import { services } from "@/lib/data/services";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

interface CaseStudyBodyProps {
  study: CaseStudy;
}

/**
 * Splits off the first sentence as a pull-quote-style hook. Case studies
 * with a single-sentence challenge (no internal sentence break) end up with
 * just the hook and no separate body line, which is fine: it keeps each
 * case study's pacing driven by its own content rather than forcing every
 * one into an identical two-part shape.
 */
function splitHook(text: string): { hook: string; rest: string } {
  const match = text.match(/^(.*?[.!?])\s+([\s\S]*)$/);
  if (!match) return { hook: text, rest: "" };
  return { hook: match[1], rest: match[2] };
}

export function CaseStudyBody({ study }: CaseStudyBodyProps) {
  const relatedServices = services.filter((service) =>
    study.services.includes(service.slug)
  );
  const { hook, rest } = splitHook(study.challenge);

  return (
    <>
      <section className="py-section-gap">
        <Container>
          <p className="mb-8 border-l-2 border-clay bg-bone px-4 py-3 text-sm text-moss-dark">
            <span className="font-semibold">This case study is invented.</span>{" "}
            {study.client} is not a real client, the work described here was
            never carried out, and the figure below is made up. The page exists
            to show how a case study would be laid out.
          </p>

          <Reveal variant="media">
            <div className="aspect-[16/9] w-full overflow-hidden bg-bone">
              <Image
                src={study.heroImage.src}
                alt={study.heroImage.alt}
                width={1600}
                height={900}
                priority
                className="h-full w-full object-cover"
                sizes="(max-width: 1280px) 92vw, 1200px"
              />
            </div>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <p className="text-xs tracking-normal text-stone">
                Client
              </p>
              <p className="mt-2 font-display text-xl">{study.client}</p>

              <p className="mt-8 text-xs tracking-normal text-stone">
                Project Type
              </p>
              <p className="mt-2 text-base">{study.projectType}</p>

              <p className="mt-8 text-xs tracking-normal text-stone">
                Year
              </p>
              <p className="mt-2 text-base">{study.year}</p>

              {relatedServices.length > 0 && (
                <>
                  <p className="mt-8 text-xs tracking-normal text-stone">
                    Services
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {relatedServices.map((service) => (
                      <li
                        key={service.slug}
                        className="rounded-button border border-stone-light px-3 py-1.5 text-xs text-black/70"
                      >
                        {service.name}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="md:col-span-8 space-y-14">
              {/* The Challenge: opens with an italic hook line, the way the
                  problem would actually be framed in conversation, then the
                  supporting detail (when there is any) in standard body copy. */}
              <Reveal variant="headline">
                <h2 className="font-display text-2xl sm:text-3xl">
                  The Challenge
                </h2>
                <p className="mt-4 font-accent italic text-2xl leading-snug text-moss-deep">
                  {hook}
                </p>
                {rest && (
                  <p className="mt-4 max-w-xl text-base text-black/70">
                    {rest}
                  </p>
                )}
              </Reveal>

              {/* Our Approach: the methodical middle, standard body weight. */}
              <Reveal>
                <h2 className="font-display text-2xl sm:text-3xl">
                  Our Approach
                </h2>
                <p className="mt-4 max-w-xl text-base text-black/70">
                  {study.approach}
                </p>
              </Reveal>

              {/* The Outcome: leads with the number, since that's the part
                  that actually lands, then the paragraph fills in the rest. */}
              <Reveal>
                <h2 className="font-display text-2xl sm:text-3xl">
                  The Outcome
                </h2>
                <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="shrink-0 sm:w-40">
                    <p className="font-display text-5xl text-clay">
                      {study.keyResult.value}
                    </p>
                    <p className="mt-1 text-xs tracking-normal text-stone">
                      {study.keyResult.label}
                    </p>
                    <p className="mt-2 text-xs font-medium text-clay">
                      Invented figure
                    </p>
                  </div>
                  <p className="max-w-xl text-base text-black/70">
                    {study.outcome}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {study.gallery.length > 0 && (
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {study.gallery.map((image, index) => (
                <Reveal variant="media" key={image.src} delay={index * 80}>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-bone">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={1200}
                      height={900}
                      className="h-full w-full object-cover"
                      sizes="(max-width: 640px) 92vw, 46vw"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="tex-green py-section-gap text-white">
        <Container>
          <Reveal variant="headline">
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-xl font-display text-4xl sm:text-5xl">
                Ready to build a brand that travels?
              </h2>
              <div className="flex gap-4">
                <Button href="/work" variant="ghost">
                  Back to Work
                </Button>
                <Button href="/contact" variant="primary">
                  Start a Project
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
