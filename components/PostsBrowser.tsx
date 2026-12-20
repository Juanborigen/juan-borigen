"use client";

import { useMemo, useState } from "react";
import { TransitionLink } from "@/components/TransitionLink";
import type { WPCategory, WPPost } from "@/types/post";

const ALL_CATEGORIES_ID = 0;
const ALL_CATEGORIES_LABEL = "Todos";
const CATEGORIES_NAV_ID = "categories-nav";
const CHEVRON_STROKE_WIDTH = 1.5;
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
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  const filteredPosts = useMemo(() => {
    if (selectedCategoryId === ALL_CATEGORIES_ID) return posts;
    return posts.filter((post) => post.categories.includes(selectedCategoryId));
  }, [posts, selectedCategoryId]);

  const selectedLabel =
    categories.find((category) => category.id === selectedCategoryId)?.name ?? ALL_CATEGORIES_LABEL;

  // En mobile, elegir una categoría cierra el desplegable
  const selectCategory = (categoryId: number) => {
    setSelectedCategoryId(categoryId);
    setIsCategoriesOpen(false);
  };

  return (
    <div className="flex flex-col gap-10 px-4 md:px-0">
      <div className="flex flex-col gap-4">
        {/* Solo mobile: despliega las pills */}
        <button
          type="button"
          onClick={() => setIsCategoriesOpen((open) => !open)}
          aria-expanded={isCategoriesOpen}
          aria-controls={CATEGORIES_NAV_ID}
          className="flex items-center justify-between w-full px-5 py-2.5 text-base tracking-wide rounded-full border border-foreground/20 md:hidden"
        >
          <span>
            Categorías <span className="opacity-50">· {selectedLabel}</span>
          </span>
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className={`w-4 h-4 fill-none stroke-current transition-transform duration-300 ${
              isCategoriesOpen ? "rotate-180" : ""
            }`}
            strokeWidth={CHEVRON_STROKE_WIDTH}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        <nav
          id={CATEGORIES_NAV_ID}
          aria-label="Filtrar por categoría"
          className={`${isCategoriesOpen ? "flex" : "hidden"} flex-wrap gap-2 md:flex`}
        >
          <FilterPill
            label={ALL_CATEGORIES_LABEL}
            isActive={selectedCategoryId === ALL_CATEGORIES_ID}
            onClick={() => selectCategory(ALL_CATEGORIES_ID)}
          />
          {categories.map((category) => (
            <FilterPill
              key={category.id}
              label={category.name}
              isActive={selectedCategoryId === category.id}
              onClick={() => selectCategory(category.id)}
            />
          ))}
        </nav>
      </div>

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
