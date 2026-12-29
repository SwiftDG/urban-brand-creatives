import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/data/blogPosts";
import { formatDate } from "@/lib/formatDate";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

interface ArticleBodyProps {
  post: BlogPost;
}

export function ArticleBody({ post }: ArticleBodyProps) {
  return (
    <article className="py-section-gap">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal variant="media">
            <div className="aspect-[16/9] w-full overflow-hidden bg-bone">
              <Image
                src="/images/about/studio-collage-wide.webp"
                alt=""
                width={1440}
                height={810}
                priority
                className="h-full w-full object-cover"
                sizes="(max-width: 768px) 92vw, 768px"
              />
            </div>
          </Reveal>

          <Reveal>
            <p className="mt-10 text-xs tracking-normal text-stone">
              {formatDate(post.publishDate)} &middot; {post.readTime}
            </p>
            <div className="mt-8 space-y-6 text-base text-black/70">
              <p>{post.body}</p>
            </div>

            <div className="mt-16 border-t border-stone-light pt-8">
              <Link
                href="/blog"
                className="text-sm font-medium text-clay hover:text-clay-dark transition-colors"
              >
                &larr; Back to all articles
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
