import { client } from "@/sanity/lib/client";
import ProductClient from "@/screens/shop/widgets/product-client";
import { Product } from "@/types/product";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const products = await client.fetch<{ slug?: string }[]>(
    `*[_type == "product" && defined(slug.current)]{ "slug": slug.current }`,
  );
  const params = products
    .filter((p): p is { slug: string } => Boolean(p.slug))
    .map((p) => ({ productSlug: p.slug }));
  return params.length > 0 ? params : [{ productSlug: "_archive" }];
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await params;
  const PRODUCT_QUERY = `*[_type == "product" && slug.current == $slug][0]`;

  const product = await client.fetch<Product | null>(PRODUCT_QUERY, {
    slug: productSlug,
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="my-16">
      <ProductClient product={product} />
    </div>
  );
}
