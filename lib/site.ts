const preview = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const isPreview = preview;

/** Đường dẫn tới file trong thư mục public/. */
export const asset = (path: string) => (preview ? `.${path}` : path);

/**
 * Địa chỉ nhận yêu cầu từ form. Để trống thì form chỉ kiểm tra dữ liệu
 * và báo cho khách là chưa gửi được.
 */
export const inquiryEndpoint = process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT ?? "";

/** `null` là trang hoặc địa chỉ chưa có: hiện chữ nhưng chưa bấm được. */
export const links: Record<string, string | null> = {
  home: "#top",
  work: "#work",
  contact: "#contact",
  process: "#process",
  studio: null,
  allProjects: null,
  behanceVox: "https://www.behance.net/voxov",
  behanceLinh: "https://www.behance.net/nglinn2699",
  linkedin: null,
  instagram: null,
};
