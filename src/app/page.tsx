import Search from "@/components/Search";
import ProductCard from "@/components/ProductCard";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
  }>;
}) {
  const { q, category } =
    await searchParams;

  const res = await fetch(
    "https://dummyjson.com/products",
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  const filtered = data.products.filter(
    (product: any) => {
      const matchSearch =
        !q ||
        product.title
          .toLowerCase()
          .includes(q.toLowerCase());

      const matchCategory =
        !category ||
        product.category === category;

      return (
        matchSearch && matchCategory
      );
    }
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛍 Product App</h1>

      <Search />

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3, 1fr)",
          gap: "20px",
        }}
      >
        {filtered.map((product: any) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}