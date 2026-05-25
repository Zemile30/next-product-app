import Link from "next/link";
import Image from "next/image";

import { Card } from "antd";

export default function ProductCard({
  product,
}: {
  product: any;
}) {
  return (
    <Link href={`/products/${product.id}`}>
      <Card
        hoverable
        style={{
          width: "100%",
          borderRadius: "12px",
        }}
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={220}
          style={{
            objectFit: "contain",
            width: "100%",
            height: "220px",
            padding: "10px",
          }}
        />

        {/* PRODUCT INFO */}
        <div style={{ marginTop: "10px" }}>
          <h3>{product.title}</h3>

          <p
            style={{
              fontWeight: "bold",
            }}
          >
            ${product.price}
          </p>
        </div>
      </Card>
    </Link>
  );
}