import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import newsData from "@/data/news/list.json";
import { formatDate } from "@/utils/formatDate";
import { getNewsTags } from "@/utils/getNewsTags";

type NewsItem = {
  _id: string;
  slug: string;
  headline: string;
  thumbnail_image: string;
  summary: string;
  last_updated: string;
  category?: string;
  tags?: string[];
};

export const metadata: Metadata = {
  title: "News - OpenTools",
  description: "Latest AI and tech news from OpenTools.",
};

// Helper function to convert tag name to URL-friendly slug
function tagToSlug(tag: string): string {
  return tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters except spaces and hyphens
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .replace(/^-|-$/g, ""); // Remove leading/trailing hyphens
}

export default function NewsPage() {
  const items = (newsData as NewsItem[]).slice().sort((a, b) => {
    const dateA = new Date(a.last_updated).getTime();
    const dateB = new Date(b.last_updated).getTime();
    return dateB - dateA;
  });

  // Get all unique tags from news/list.json
  const allTags = getNewsTags();

  return (
    <div className="space-y-12 pb-20">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-black dark:text-zinc-50">
          News
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Stay updated with the latest AI and tech news.
        </p>
      </div>

      {/* Explore News by Tags Section */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center text-black dark:text-zinc-50">
          Explore News by Tags
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {allTags.map((tag) => (
            <Link
              key={tag}
              href={`/news/${tagToSlug(tag)}`}
              className="px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 font-medium text-sm hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-200 border border-blue-200 dark:border-blue-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm hover:shadow-md"
            >
              {tag}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <Link
            key={item._id}
            href={`/news/${item.slug}`}
            className="flex flex-col rounded-lg overflow-hidden bg-white shadow-sm border border-zinc-200 hover:shadow-md transition-shadow"
          >
            <div className="relative h-48 bg-zinc-100">
              <Image
                src={item.thumbnail_image}
                alt={item.headline}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                priority
              />
            </div>
            <div className="flex flex-col flex-1 p-4 space-y-3">
              <h2 className="text-lg font-semibold leading-snug text-black dark:text-zinc-50">
                {item.headline}
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {formatDate(item.last_updated, "long")}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 line-clamp-3">
                {item.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
