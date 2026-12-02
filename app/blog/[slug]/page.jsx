import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { BLOG_ITEMS_PER_PAGE } from "../config";
import BlogArticleRepair from "./BlogArticleRepair";
import BlogInquiryEffects from "../../components/BlogInquiryEffects";
import { buildRelatedBlogsHtml } from "./RelatedBlogs";
import JsonLd from "../../components/JsonLd";
import { blogHtml } from "../publishedContent";
import { buildBlogArticleHtml } from "../../lib/htmlSections";
import {
  buildBlogAuthorSchema,
  normalizeSiteHtml,
  SITE_URL,
} from "../../lib/siteRoutes";
import { blogArticles } from "../publishedArticles";

export const dynamicParams = false;

const getDefaultBlogReturnHref = (slug) => {
  const cardSlugs = [...blogHtml.matchAll(/<a class="blog-feature-card" href="\/blog\/([^"#]+)"/g)]
    .map((match, index) => ({
      slug: match[1],
      index,
      timestamp: Date.parse(blogArticles[match[1]]?.datePublished || "") || 0,
    }))
    .sort((a, b) => b.timestamp - a.timestamp || a.index - b.index);
  const articleIndex = cardSlugs.findIndex((card) => card.slug === slug);
  if (articleIndex < 0) return "/blog";

  const page = Math.floor(articleIndex / BLOG_ITEMS_PER_PAGE) + 1;
  return page > 1 ? `/blog?page=${page}` : "/blog";
};

const getAvailableArticleImage = (article) => {
  const image = article?.image || article?.socialImage || "";
  if (!image) return "";
  if (/^https?:\/\//.test(image)) return image;

  const imagePath = image.split("?")[0];
  const filePath = join(process.cwd(), "public", ...imagePath.split("/").filter(Boolean));
  return existsSync(filePath) ? image : "";
};

export function generateStaticParams() {
  return Object.keys(blogArticles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = blogArticles[slug];
  if (!article) return {};
  const socialImage = getAvailableArticleImage(article);
  const socialImageUrl = socialImage
    ? (/^https?:\/\//.test(socialImage) ? socialImage : `${SITE_URL}${socialImage}`)
    : "";

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `${SITE_URL}/blog/${slug}`,
      type: "article",
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified || article.datePublished,
      ...(socialImage
        ? { images: [{ url: socialImageUrl }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      ...(socialImage ? { images: [socialImageUrl] } : {}),
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const article = blogArticles[slug];
  if (!article) notFound();
  const articleImage = getAvailableArticleImage(article);
  const relatedBlogsHtml = buildRelatedBlogsHtml(blogHtml, slug);
  const defaultBlogReturnHref = getDefaultBlogReturnHref(slug);
  const articleHtml = normalizeSiteHtml(buildBlogArticleHtml(blogHtml, slug, article))
    .replace(
      'class="blog-back-link" href="/blog"',
      `class="blog-back-link" href="${defaultBlogReturnHref}"`,
    )
    .replace("</main>", `${relatedBlogsHtml}</main>`);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": article.schemaType || "BlogPosting",
          headline: article.headline || article.title,
          description: article.description,
          url: `${SITE_URL}/blog/${slug}`,
          image: articleImage
            ? (/^https?:\/\//.test(articleImage) ? articleImage : `${SITE_URL}${articleImage}`)
            : undefined,
          datePublished: article.datePublished,
          dateModified: article.dateModified || article.datePublished,
          mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
          author: buildBlogAuthorSchema(article),
          publisher: {
            "@type": "Organization",
            name: "Unique Pin",
            logo: {
              "@type": "ImageObject",
              url: `${SITE_URL}/assets/images/logo.png`,
            },
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: SITE_URL,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blog",
              item: `${SITE_URL}/blog`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: article.title,
              item: `${SITE_URL}/blog/${slug}`,
            },
          ],
        }}
      />
      {article.faq?.length ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: article.faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          }}
        />
      ) : null}
      <div
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: articleHtml }}
      />
      <BlogArticleRepair slug={slug} />
      <BlogInquiryEffects />
    </>
  );
}
