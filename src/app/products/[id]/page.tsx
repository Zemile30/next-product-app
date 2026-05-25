import Image from "next/image";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(
    `https://dummyjson.com/products/${id}`
  );

  const product = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={500}
        height={400}
      />

      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <h2>${product.price}</h2>
    </div>
  );
}