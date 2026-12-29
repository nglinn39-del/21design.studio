import process from "./process.json";
import services from "./services.json";

export type Lang = "vi" | "en";
type Heading = { main: string; script: string };

const projects = [
  { id: "crm", image: "/images/crm.webp", title: { vi: "CRM app", en: "CRM app" }, description: { vi: "Ứng dụng quản lý khách hàng — Mobile app", en: "Customer relationship management — Mobile app" } },
  { id: "viettel-post", image: "/images/viettel-post.webp", title: { vi: "Viettel Post", en: "Viettel Post" }, description: { vi: "Hệ thống quản lý SmartLocker — Web dashboard", en: "SmartLocker management system — Web dashboard" } },
  { id: "leadly-ai", image: "/images/leadly-ai.webp", title: { vi: "Leadly AI", en: "Leadly AI" }, description: { vi: "Nền tảng AI hỗ trợ công việc — Mobile app", en: "AI work assistant — Mobile app" } },
  { id: "aura", image: "/images/aura.webp", title: { vi: "Aura", en: "Aura" }, description: { vi: "Ứng dụng giải trí & tương tác — Mobile app", en: "Entertainment & social app — Mobile app" } },
  { id: "joie-talk", image: "/images/joie-talk.webp", title: { vi: "Joie Talk", en: "Joie Talk" }, description: { vi: "Ứng dụng phụ huynh đồng hành cùng robot học tiếng Anh — Mobile app", en: "Parent companion app for an English-speaking robot — Mobile app" } },
  { id: "finance-investment", image: "/images/finance-investment.webp", title: { vi: "Tài chính & Đầu tư", en: "Finance & Investment" }, description: { vi: "Ứng dụng theo dõi dự toán, vốn đầu tư và đấu thầu — Mobile app", en: "Budget, investment capital and bidding tracker — Mobile app" } },
];

const ui = {
  vi: {
    meta: {
      title: "21design.studio — Studio thiết kế sản phẩm số",
      description: "21design là studio thiết kế sản phẩm số và trải nghiệm giao diện cho doanh nghiệp đề cao chất lượng và bản sắc riêng.",
    },
    splash: "Bấm để bắt đầu",
    nav: { top: "Home", work: "Dự án", studio: "Studio", start: "Bắt đầu dự án", openMenu: "Mở menu", closeMenu: "Đóng menu", language: "Ngôn ngữ", home: "21design.studio, về màn mở đầu" },
    hero: {
      line1: "Thiết kế ", script1: "tận tâm", line2: "cho doanh nghiệp có ", script2: "tầm nhìn lớn.",
      since: "Từ năm", basedIn: "Nơi làm việc", place: "Việt Nam", focus: "Chuyên về", focusValue: "App, website, dashboard & design system",
      intro: "21design là studio thiết kế sản phẩm số và trải nghiệm giao diện cho doanh nghiệp đề cao chất lượng và bản sắc riêng. Chúng mình biến ý tưởng phức tạp thành sản phẩm dễ dùng, đồng bộ và dễ mở rộng — để bạn tự tin ra mắt và phát triển.",
      work: "Xem dự án", book: "Đặt lịch trao đổi",
    },
    work: { heading: "Dự án", all: "Xem tất cả dự án" },
    cta: { heading: { main: "Có dự án đang ấp ủ?", script: "kể mình nghe nhé." }, button: "Bắt đầu dự án" },
    inquiry: {
      heading: { main: "Bạn có dự án", script: "cần làm?" },
      intro: "Dù bạn cần một app mới, một website hay muốn làm mới giao diện sản phẩm, cứ kể cho chúng mình nghe. Chúng mình phản hồi trong vòng một ngày làm việc, kèm một buổi trao đổi 30 phút miễn phí.",
      name: "Tên của bạn", namePlaceholder: "Nguyễn Văn A", email: "Email", emailPlaceholder: "ban@congty.vn",
      interests: "Bạn quan tâm đến",
      interestOptions: ["UX audit", "App di động", "Website & landing page", "Dashboard", "Design system", "Đồng hành theo tháng"],
      budget: "Ngân sách dự kiến",
      budgetOptions: ["Dưới 20 triệu", "20 – 50 triệu", "50 – 100 triệu", "Trên 100 triệu"],
      message: "Lời nhắn", messagePlaceholder: "Kể ngắn về sản phẩm, mục tiêu và thời gian bạn mong muốn…",
      submit: "Gửi yêu cầu",
      errors: { name: "Vui lòng nhập tên của bạn", email: "Email chưa đúng định dạng", message: "Vui lòng mô tả ngắn về dự án" },
      sent: "Đã nhận yêu cầu. Chúng mình sẽ phản hồi trong vòng một ngày làm việc.",
      failed: "Chưa gửi được yêu cầu, bạn thử lại sau nhé.",
      notConnected: "Form chưa nối với email nhận nên yêu cầu này chưa được gửi đi.",
    },
    footer: { studio: "Studio", contact: "Liên hệ", follow: "Theo dõi", email: "[email]@21design.studio", phone: "Zalo · [Số điện thoại]", place: "[Thành phố], Việt Nam", top: "Về đầu trang" },
  },
  en: {
    meta: {
      title: "21design.studio — Digital product design studio",
      description: "21design is a digital product and interface design studio for teams that care about quality and identity.",
    },
    splash: "Tap to start",
    nav: { top: "Home", work: "Work", studio: "Studio", start: "Start a project", openMenu: "Open menu", closeMenu: "Close menu", language: "Language", home: "21design.studio, back to the opening screen" },
    hero: {
      line1: "We design ", script1: "with care", line2: "for companies with ", script2: "big vision.",
      since: "Since", basedIn: "Based in", place: "Vietnam", focus: "Focus", focusValue: "App, website, dashboard & design system",
      intro: "21design is a digital product and interface design studio for teams that care about quality and identity. We turn complex ideas into products that are easy to use, consistent and ready to scale — so you can launch and grow with confidence.",
      work: "View work", book: "Book a call",
    },
    work: { heading: "Selected work", all: "View all projects" },
    cta: { heading: { main: "A project in mind?", script: "tell us about it." }, button: "Start a project" },
    inquiry: {
      heading: { main: "Have a project", script: "in mind?" },
      intro: "Whether you need a new app, a website or a refresh of your product UI, tell us about it. We reply within one business day and offer a free 30-minute call.",
      name: "Your name", namePlaceholder: "Jane Doe", email: "Email", emailPlaceholder: "you@company.com",
      interests: "Interested in",
      interestOptions: ["UX audit", "Mobile app", "Website & landing page", "Dashboard", "Design system", "Monthly retainer"],
      budget: "Estimated budget",
      budgetOptions: ["Under 20M VND", "20 – 50M VND", "50 – 100M VND", "Over 100M VND"],
      message: "Message", messagePlaceholder: "Tell us briefly about your product, goals and timeline…",
      submit: "Send request",
      errors: { name: "Please enter your name", email: "That email doesn’t look right", message: "Please tell us briefly about the project" },
      sent: "Request received. We’ll reply within one business day.",
      failed: "Your request wasn’t sent. Please try again later.",
      notConnected: "This form isn’t connected to an inbox yet, so your request was not sent.",
    },
    footer: { studio: "Studio", contact: "Contact", follow: "Follow", email: "[email]@21design.studio", phone: "Zalo · [Phone number]", place: "[City], Vietnam", top: "Back to top" },
  },
};

export function getDictionary(lang: Lang) {
  const heading: Heading = services.section[lang].heading.home;
  return {
    lang,
    ...ui[lang],
    services: {
      ...services.section[lang],
      heading,
      items: services.items.map((item) => ({ id: item.id, number: item.number, ...item[lang] })),
    },
    process: {
      ...process.section[lang],
      defaultActive: process.behavior.defaultActive,
      steps: process.steps.map((step, index) => ({ id: step.id, label: `${index + 1}. ${step[lang].title}`, description: step[lang].description })),
    },
    projects: projects.map((project) => ({ id: project.id, image: project.image, title: project.title[lang], description: project.description[lang] })),
  };
}

export type Dictionary = ReturnType<typeof getDictionary>;
