"use client";

import { useMemo, useState } from "react";
import { TransitionLink } from "@/components/TransitionLink";
import type { WPCategory, WPPost } from "@/types/post";

const ALL_CATEGORIES_ID = 0;
const DATE_LOCALE = "es-AR";
const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
};

type FilterPillProps = {
  label: string;
  isActive: boolean;
  onClick: () => void;
};

const FilterPill = ({ label, isActive, onClick }: FilterPillProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isActive}
    className={`px-4 py-1.5 text-sm tracking-wide whitespace-nowrap rounded-full border transition-colors duration-300 ${
      isActive
        ? "border-foreground bg-foreground text-background!"
        : "border-foreground/20 text-foreground/60! hover:border-foreground hover:text-foreground!"
    }`}
  >
    {label}
  </button>
);

type PostCardProps = {
  post: WPPost;
};

const PostCard = ({ post }: PostCardProps) => (
  <TransitionLink
    href={`/escritos/${post.slug}`}
    className="group flex h-full flex-col gap-3 p-6 rounded-2xl border border-foreground/15 transition-[border-color,box-shadow] duration-300 hover:border-foreground/40 hover:shadow-[0_0_40px_color-mix(in_srgb,var(--color-foreground)_12%,transparent)]"
  >
    <span className="text-sm text-foreground/40">
      {new Date(post.date).toLocaleDateString(DATE_LOCALE, DATE_FORMAT)}
    </span>
    <h3
      className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold leading-7 text-foreground"
      dangerouslySetInnerHTML={{ __html: post.title.rendered }}
    />
    <div
      className="text-md text-foreground/60 line-clamp-3"
      dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
    />
    <span className="mt-auto pt-2 w-fit text-sm uppercase tracking-widest text-foreground/40 transition-colors duration-300 group-hover:text-foreground group-hover:underline">
      Leer
    </span>
  </TransitionLink>
);

type PostsBrowserProps = {
  posts: WPPost[];
  categories: WPCategory[];
};

export const PostsBrowser = ({ posts, categories }: PostsBrowserProps) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(ALL_CATEGORIES_ID);

  const filteredPosts = useMemo(() => {
    if (selectedCategoryId === ALL_CATEGORIES_ID) return posts;
    return posts.filter((post) => post.categories.includes(selectedCategoryId));
  }, [posts, selectedCategoryId]);

  return (
    <div className="flex flex-col gap-10 px-4 md:px-0">
      {/* Pills: scroll horizontal en mobile, wrap en desktop */}
      <nav
        aria-label="Filtrar por categoría"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      >
        <FilterPill
          label="Todos"
          isActive={selectedCategoryId === ALL_CATEGORIES_ID}
          onClick={() => setSelectedCategoryId(ALL_CATEGORIES_ID)}
        />
        {categories.map((category) => (
          <FilterPill
            key={category.id}
            label={category.name}
            isActive={selectedCategoryId === category.id}
            onClick={() => setSelectedCategoryId(category.id)}
          />
        ))}
      </nav>

      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>

      {filteredPosts.length === 0 && (
        <p className="text-center text-sm text-foreground/40">No hay escritos en esta categoría.</p>
      )}
    </div>
  );
};

export default PostsBrowser;
