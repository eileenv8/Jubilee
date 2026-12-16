import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Link from "next/link";
import type { ParsedUrlQuery } from "querystring";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import EmailSignup from "../../components/EmailSignup";
import KelmBorder from "../../components/KelmBorder";
import type { BlogPost } from "../../types/blog";
import { getAllPosts, getPostBySlug } from "../../utils/posts";

interface PostProps {
  post: BlogPost;
}

interface Params extends ParsedUrlQuery {
  slug: string;
}

export default function Post({ post }: PostProps) {
  if (!post) {
    return (
      <div className="folio-stage">
        <div className="folio-frame-wrap">
          <main className="folio-sheet folio-sheet--article">
            <h1 className="gothic article-title">Entry Not Found</h1>
            <Link href="/" className="back-link">
              &larr; Jubilee Studio
            </Link>
          </main>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="folio-stage">
      <Head>
        <title>{post.title} &mdash; Jubilee Studio</title>
      </Head>

      <div className="folio-frame-wrap">
        <KelmBorder
          className="folio-outer"
          species="grape-large"
          margin={58}
          mobileMargin={22}
          bottomRatio={1.2}
          animate
          animateSeconds={3.6}
          ink="#090909"
          paper="#f4f3ef"
        >
          <article className="folio-sheet folio-sheet--article">
            <div className="article-topbar">
              <Link href="/" className="back-link">
                &larr; Jubilee Studio
              </Link>
              <time className="eyebrow">{formattedDate}</time>
            </div>

            <header className="article-header">
              <p className="eyebrow">Family Journal</p>
              <h1 className="gothic article-title">{post.title}</h1>
              {post.description && <p className="article-description">{post.description}</p>}
            </header>

            <div className="prose-article">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
            </div>

            <footer className="article-footer">
              <p className="eyebrow">Stay in Touch</p>
              <p>
                Dispatches from Eileen, Calvin, and Arthur Jubilee &mdash; new letters are
                published here each season.
              </p>
              <EmailSignup />
            </footer>
          </article>
        </KelmBorder>
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllPosts();

  return {
    paths: posts.map((post) => ({
      params: {
        slug: post.slug,
      },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PostProps, Params> = async ({ params }) => {
  if (!params?.slug) {
    return {
      notFound: true,
    };
  }

  const post = getPostBySlug(params.slug);

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      post,
    },
  };
};
