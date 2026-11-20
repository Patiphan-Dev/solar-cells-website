import Link from "next/link";
import type { Article } from "@/types/business";
import MediaFrame from "@/components/ui/MediaFrame";
import { resolveMediaSrc } from "@/lib/media";
import { formatThaiDate } from "@/lib/format";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/blog/${article.slug}`} className="block overflow-hidden rounded-lg border border-slate-200 hover:border-amber-500">
      <MediaFrame src={resolveMediaSrc(article.imageId)} alt={article.title} className="aspect-video" />
      <div className="p-5">
        <p className="text-xs text-slate-400">
          {formatThaiDate(article.publishedAt)} · อ่าน {article.readMinutes} นาที
        </p>
        <h3 className="mt-2 font-heading font-semibold text-navy-950">{article.title}</h3>
        <p className="mt-2 text-sm text-slate-600">{article.excerpt}</p>
      </div>
    </Link>
  );
}
