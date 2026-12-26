import { createFileRoute, notFound } from "@tanstack/react-router";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft } from "lucide-react";

import { Page, TransitionLink } from "@/components/shell/transition";
import { articles, pageHead } from "@/lib/portfolio";

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.title, loaderData.excerpt)
      : { meta: [{ title: "Article not found" }, { name: "robots", content: "noindex" }] },
  component: ArticlePage,
  notFoundComponent: MissingArticle,
  errorComponent: MissingArticle,
});

function MissingArticle() {
  return (
    <main id="page" className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-extrabold">That article isn't here</h1>
      <TransitionLink to="/articles" className="glass mt-6 rounded-full px-6 py-3 font-semibold">
        Back to articles
      </TransitionLink>
    </main>
  );
}

function ArticlePage() {
  const article = Route.useLoaderData();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });

  return (
    <Page key={article.slug} path={`/articles/${article.slug}`} className="max-w-3xl justify-start">
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-glow" style={{ scaleX: progress }} />
      <TransitionLink
        to="/articles"
        className="mb-8 inline-flex items-center gap-2 self-start text-sm font-semibold text-muted-foreground hover:text-glow"
      >
        <ArrowLeft className="size-4" /> All articles
      </TransitionLink>
      <article>
        <p className="font-mono text-xs text-glow">
          {article.tag}, {article.minutes} min read
        </p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-5xl">{article.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{article.excerpt}</p>
        <div className="glass mt-10 space-y-8 rounded-3xl p-5 sm:p-9">
          {article.sections.map((section) => (
            <motion.section
              key={section.heading}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xl font-bold">{section.heading}</h2>
              <p className="mt-2 leading-relaxed text-foreground/85">{section.body}</p>
              {section.code && (
                <pre className="mt-4 overflow-x-auto rounded-2xl border bg-background p-4 font-mono text-xs leading-relaxed sm:text-sm" data-no-swipe>
                  <code>{section.code}</code>
                </pre>
              )}
            </motion.section>
          ))}
        </div>
      </article>
    </Page>
  );
}
