// /blog and /blog/:slug. The same text is written into the HTML Google gets by
// scripts/static-pages.mjs, from the same Markdown files and the same converter.
import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import heroImg from '@/assets/Brand ID/generated/empirial-hero.webp';
import { CtaBand, Chip, GlassPage, Heading, PageHero, WhatsAppButton, card, display, fadeUp, glass, lightButton, press } from '@/features/marketing/components/GlassSite';
import { useSeo } from '@/features/marketing/lib/seo';
import { ARTICLES } from '@/features/marketing/blog/articles';
import { BLOG_DESCRIPTION, BLOG_H1, BLOG_INTRO, BLOG_TITLE, articleJsonLd, formatDate, markdownToHtml } from '@/features/marketing/blog/blog.js';
import NotFound from '@/pages/NotFound';

const prose = [
  'max-w-[720px] text-[16px] leading-[1.7] text-[#2a2733]',
  '[&_p]:mt-5 [&_p:first-child]:mt-0',
  "[&_h2]:mt-10 [&_h2]:text-[28px] [&_h2]:font-semibold [&_h2]:leading-[1.15] [&_h2]:tracking-[-0.03em] [&_h2]:text-[#111] [&_h2]:font-['Geist',Inter,sans-serif]",
  '[&_h3]:mt-8 [&_h3]:text-[20px] [&_h3]:font-semibold [&_h3]:tracking-[-0.02em] [&_h3]:text-[#111]',
  '[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6',
  '[&_blockquote]:mt-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[#8138ff] [&_blockquote]:pl-5 [&_blockquote]:italic',
  '[&_a]:font-medium [&_a]:text-[#5b21b6] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-[#111] [&_a:focus-visible]:rounded-sm [&_a:focus-visible]:outline-none [&_a:focus-visible]:ring-2 [&_a:focus-visible]:ring-[#8138ff]',
  '[&_strong]:font-semibold [&_strong]:text-[#111]',
].join(' ');

const Byline = ({ date, author }: { date: string; author: string }) => (
  <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#6b6778]">
    <time dateTime={date}>{formatDate(date)}</time> · {author}
  </p>
);

export const BlogIndexPage = () => {
  useSeo({ title: BLOG_TITLE, description: BLOG_DESCRIPTION, path: '/blog' });
  return (
    <GlassPage>
      <PageHero image={heroImg} imagePos="object-[72%_center]" chip="Blog" title={BLOG_H1} intro={BLOG_INTRO}>
        <Link to="/contact" className={lightButton}>
          Get a free quote <ArrowRight className="h-[18px] w-[18px]" />
        </Link>
        <WhatsAppButton />
      </PageHero>

      <motion.section {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <Chip>Articles</Chip>
        <Heading className="mt-4">Latest articles</Heading>
        {ARTICLES.length ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {ARTICLES.map((a) => (
              <Link key={a.slug} to={`/blog/${a.slug}`} className={`${card} block p-6 ${press}`}>
                <Byline date={a.date} author={a.author} />
                <h2 className={`${display} mt-3 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-[#111]`}>{a.title}</h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5d5968]">{a.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#111]">
                  Read the article <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-5 max-w-[560px] text-[15px] leading-[1.7] text-[#4a4656]">
            The first articles are on their way. In the meantime, send us a message and we will answer your website questions directly.
          </p>
        )}
      </motion.section>

      <CtaBand
        title="Want a website that brings in customers?"
        text="Get a free, no-obligation quote. We will tell you exactly what it takes."
        button="Get a free quote"
      />
    </GlassPage>
  );
};

export const BlogArticlePage = () => {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);
  const jsonLd = useMemo(() => (article ? articleJsonLd(article) : undefined), [article]);
  useSeo({
    title: article ? `${article.title} | Empirial Designs` : BLOG_TITLE,
    description: article ? article.description : BLOG_DESCRIPTION,
    path: article ? `/blog/${article.slug}` : '/blog',
    jsonLd,
  });
  if (!article) return <NotFound />;
  return (
    <GlassPage>
      <PageHero image={heroImg} imagePos="object-[72%_center]" chip="Blog" title={article.title} intro={article.description} />

      <motion.article {...fadeUp} className={`${glass} p-6 sm:p-10`}>
        <Byline date={article.date} author={article.author} />
        {article.image ? (
          <img src={article.image} alt="" loading="lazy" className="mt-6 w-full max-w-[720px] rounded-[24px] shadow-[0_18px_40px_-18px_rgba(27,16,48,.45)]" />
        ) : null}
        <div className={`mt-8 ${prose}`} dangerouslySetInnerHTML={{ __html: markdownToHtml(article.body) }} />
        <Link to="/blog" className={`mt-10 inline-flex items-center gap-2 rounded-full text-sm font-semibold text-[#111] ${press}`}>
          More articles <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.article>

      <CtaBand
        title="Want a website that brings in customers?"
        text="Get a free, no-obligation quote. We will tell you exactly what it takes."
        button="Get a free quote"
      />
    </GlassPage>
  );
};
