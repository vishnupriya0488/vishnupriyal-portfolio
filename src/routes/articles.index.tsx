import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";

import { PageTitle } from "@/components/shell/reveal";
import { Page, useTransitionNav } from "@/components/shell/transition";
import { articles, pageHead, publication } from "@/lib/portfolio";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/articles/")({
  head: () =>
    pageHead("Articles", "Published research on Medicare fraud detection and short notes on SQL, cleaning and charts."),
  component: Articles,
});

function Articles() {
  const { go } = useTransitionNav();
  return (
    <Page path="/articles" className="justify-start">
      <PageTitle
        eyebrow="Featured articles"
        title="Research and field notes"
        lead="A published paper, plus short reads on everyday analysis."
      />

      <motion.article
        className="glass relative mb-8 overflow-hidden rounded-3xl p-6 sm:p-9"
        initial={{ opacity: 0, filter: "blur(12px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ delay: 0.3, duration: 0.9 }}
      >
        <span aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--glow)_40%,transparent),transparent)]" />
        <p className="flex items-center gap-2 text-sm font-semibold text-glow">
          <BookOpen className="size-4" /> Published {publication.year}, {publication.venue}
        </p>
        <h2 className="mt-3 max-w-3xl text-2xl font-extrabold leading-tight sm:text-3xl">{publication.title}</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{publication.summary}</p>
      </motion.article>

      <ul className="divide-y">
        {articles.map((article, i) => (
          <motion.li
            key={article.slug}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
          >
            <Link
              to="/articles/$slug"
              params={{ slug: article.slug }}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                go({ to: "/articles/$slug", params: { slug: article.slug } });
              }}
              className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6"
            >
              <span className="min-w-0">
                <span className="font-mono text-xs text-muted-foreground">
                  {article.tag}, {article.minutes} min read
                </span>
                <span className="mt-1 block font-display text-xl font-bold transition-colors group-hover:text-glow sm:text-2xl">
                  {article.title}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{article.excerpt}</span>
              </span>
              <span className="glass flex size-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:-rotate-45 group-hover:bg-glow group-hover:text-primary-foreground">
                <ArrowRight className="size-5" />
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>
    </Page>
  );
}
