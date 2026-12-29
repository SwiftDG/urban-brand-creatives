import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/data/caseStudies";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export function WorkPreview() {
  const [featured, ...rest] = caseStudies;

  return (
    <section className="py-section-gap bg-off-white">
      <Container>
        <Reveal variant="headline">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm tracking-normal text-clay font-medium">
                Selected Work
              </p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl">
                Case studies from across the continent.
              </h2>
            </div>
            <Button href="/work" variant="secondary">
              View All Work
            </Button>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {featured && (
            <Reveal variant="media" className="lg:col-span-7">
              <Link href={`/work/${featured.slug}`} className="group block">
                <div className="aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden bg-bone">
                  <Image
                    src={featured.heroImage.src}
                    alt={featured.heroImage.alt}
                    width={1600}
                    height={900}
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 1024px) 92vw, 54vw"
                  />
                </div>
                <p className="mt-5 text-xs tracking-normal text-stone">
                  {featured.projectType} &middot; {featured.year} &middot;{" "}
                  <span className="text-clay">Invented client</span>
                </p>
                <h3 className="mt-2 font-display text-3xl group-hover:text-clay transition-colors">
                  {featured.client}
                </h3>
                <p className="mt-2 max-w-md text-sm text-black/70">
                  {featured.summary}
                </p>
              </Link>
            </Reveal>
          )}

          <div className="lg:col-span-5 flex flex-col gap-8">
            {rest.map((study, index) => (
              <Reveal variant="media" key={study.slug} delay={index * 80}>
                <Link href={`/work/${study.slug}`} className="group flex gap-5">
                  <div className="aspect-square w-28 shrink-0 overflow-hidden bg-bone sm:w-36">
                    <Image
                      src={study.heroImage.src}
                      alt={study.heroImage.alt}
                      width={1200}
                      height={900}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="144px"
                    />
                  </div>
                  <div>
                    <p className="text-xs tracking-normal text-stone">
                      {study.projectType} &middot; {study.year} &middot;{" "}
                      <span className="text-clay">Invented client</span>
                    </p>
                    <h3 className="mt-2 font-display text-xl group-hover:text-clay transition-colors">
                      {study.client}
                    </h3>
                    <p className="mt-2 text-sm text-black/70">{study.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
