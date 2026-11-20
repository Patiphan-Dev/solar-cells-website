import type { Product } from "@/types/business";
import MediaFrame from "@/components/ui/MediaFrame";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/content/products";
import { formatBaht } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  imageSrc: string | null;
}

export default function ProductCard({ product, imageSrc }: ProductCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200">
      <MediaFrame
        src={imageSrc}
        alt={PRODUCT_CATEGORY_LABELS[product.category]}
        className="aspect-[4/3]"
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-amber-600">
          {PRODUCT_CATEGORY_LABELS[product.category]}
        </span>
        <h3 className="mt-1 font-heading font-semibold text-navy-950">{product.name}</h3>
        <p className="mt-1 flex-1 text-xs text-slate-500">{product.spec}</p>
        <p className="mt-2 text-xs text-slate-500">รับประกัน {product.warranty}</p>
        <p className="mt-3 font-heading font-semibold text-navy-900">
          {formatBaht(product.price)}
          <span className="text-xs font-normal text-slate-500"> / {product.priceUnit}</span>
        </p>
      </div>
    </article>
  );
}
