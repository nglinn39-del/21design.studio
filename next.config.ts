import type { NextConfig } from "next";

// `PREVIEW=1 next build` tạo bản xem thử dùng đường dẫn tương đối,
// mở được từ bất kỳ thư mục nào mà không cần máy chủ riêng.
const preview = process.env.PREVIEW === "1";

const nextConfig: NextConfig = {
  output: "export",
  assetPrefix: preview ? "." : undefined,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_PREVIEW: preview ? "1" : "" },
};

export default nextConfig;
