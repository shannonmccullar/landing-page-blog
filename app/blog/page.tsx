import Link from "next/link";
import { getSortedPostsData } from "@/lib/posts";

export default function BlogPage() {
  const posts = getSortedPostsData();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Blog
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Thoughts, ideas, and updates
        </p>
      </div>

      <div className="space-y-8">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border-b border-gray-200 dark:border-gray-800 pb-8 last:border-b-0"
          >
            <div className="mb-2">
              <time className="text-sm text-gray-500 dark:text-gray-400">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            {post.excerpt && (
              <p className="text-gray-600 dark:text-gray-400 mb-4">{post.excerpt}</p>
            )}
            <Link
              href={`/blog/${post.slug}`}
              className="text-gray-900 dark:text-white font-semibold hover:text-gray-600 dark:hover:text-gray-400 transition-colors inline-flex items-center"
            >
              Read more →
            </Link>
          </article>
        ))}

        {posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">
              No blog posts yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

