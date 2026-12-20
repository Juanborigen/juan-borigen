import type { WPPost } from "@/types/post";

interface Props {
  post: WPPost;
}

export const SinglePost = ({ post }: Props) => {
  const date = new Date(post.date).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="w-[93vw] 2xl:w-[85vw] mx-auto pt-36 pb-72 md:pt-44">
      <article className="max-w-2xl mx-auto flex flex-col gap-6">
        <span className="text-[0.6875rem] uppercase tracking-widest text-foreground/40">
          {date}
        </span>
        <h1
          className="text-5xl font-semibold tracking-tighter leading-tight text-foreground md:text-6xl"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        <div
          className="post-content text-xl"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
      </article>
    </main>
  );
};

export default SinglePost;
