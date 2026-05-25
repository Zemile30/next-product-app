"use client";

import { Input } from "antd";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import { useEffect, useState } from "react";

export default function Search() {
  const router = useRouter();
  const params = useSearchParams();

  const [text, setText] = useState("");

  useEffect(() => {
    setText(params.get("q") || "");
  }, [params]);

  return (
    <div style={{ marginBottom: "20px" }}>
      <Input
        size="large"
        placeholder="Search products..."
        value={text}
        onChange={(e) => {
          const value = e.target.value;

          setText(value);

          router.push(
            `/?q=${value}`
          );
        }}
      />

      <p style={{ marginTop: "10px" }}>
        Searching: {text}
      </p>
    </div>
  );
}