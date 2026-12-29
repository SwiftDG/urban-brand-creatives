import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/data/blogPosts";
import { formatDate } from "@/lib/formatDate";
import { Reveal } from "@/components/motion/Reveal";

interface BlogGridProps {
  posts: BlogPost[];
}

export function BlogGrid({ posts }: BlogGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post, index) => (
        <Reveal variant="media" key={post.slug} delay={index * 60}>
          <Link href={`/blog/${post.slug}`} className="group block">
            <div className="aspect-[4/3] w-full overflow-hidden bg-bone">
              <Image
                src={post.coverImage}
                alt=""
                width={1200}
                height={900}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 31vw"
              />
            </div>
            <p className="mt-5 text-xs tracking-normal text-clay">
              {post.category}
            </p>
            <h3 className="mt-2 font-display text-2xl group-hover:text-clay transition-colors">
              {post.title}
            </h3>
            <p className="mt-2 text-sm text-black/70">{post.excerpt}</p>
            <p className="mt-4 text-xs text-stone">
              {formatDate(post.publishDate)} &middot; {post.readTime}
            </p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
