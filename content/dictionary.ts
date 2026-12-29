import process from "./process.json";
import services from "./services.json";

export type Lang = "vi" | "en";
type Heading = { main: string; script: string };

const projects = [
  { id: "crm", image: "/images/crm.webp", title: { vi: "CRM app", en: "CRM app" }, description: { vi: "Quản lý khách hàng và cơ hội bán hàng — Mobile app", en: "Manage customers and sales opportunities on the go — Mobile app" } },
  { id: "viettel-post", image: "/images/viettel-post.webp", title: { vi: "Viettel Post", en: "Viettel Post" }, description: { vi: "Quản lý tủ SmartLocker, đơn hàng và kho — Web dashboard", en: "SmartLockers, orders and warehouses in one system — Web dashboard" } },
  { id: "leadly-ai", image: "/images/leadly-ai.webp", title: { vi: "Leadly AI", en: "Leadly AI" }, description: { vi: "Trợ lý AI tra cứu khách hàng và gợi ý bán hàng — Mobile app", en: "AI assistant for customer lookup and sales suggestions — Mobile app" } },
  { id: "aura", image: "/images/aura.webp", title: { vi: "Aura", en: "Aura" }, description: { vi: "Nền tảng LIVE để fan ủng hộ người sáng tạo — Mobile app", en: "LIVE platform where fans support creators — Mobile app" } },
  { id: "joie-talk", image: "/images/joie-talk.webp", title: { vi: "Joie Talk", en: "Joie Talk" }, description: { vi: "Ba mẹ giao bài và theo dõi con học tiếng Anh cùng robot — Mobile app", en: "Parents assign and track English lessons with a robot — Mobile app" } },
  { id: "finance-investment", image: "/images/finance-investment.webp", title: { vi: "Tài chính & Đầu tư", en: "Finance & Investment" }, description: { vi: "Theo dõi dự toán, vốn đầu tư và đấu thầu — Mobile app", en: "Budgets, investment capital and bidding in one app — Mobile app" } },
];

const ui = {
  vi: {
    meta: {
      title: "21design.studio — Thiết kế UI/UX app, website, dashboard",
      description: "Studio UI/UX tại Việt Nam, thiết kế app, website và dashboard cho doanh nghiệp. Hai designer hơn 10 năm kinh nghiệm trực tiếp làm. Tư vấn 30 phút miễn phí.",
    },
    splash: "Bắt đầu",
    nav: { top: "Home", work: "Dự án", studio: "Studio", start: "Nhận tư vấn", openMenu: "Mở menu", closeMenu: "Đóng menu", language: "Ngôn ngữ", home: "21design.studio, về màn mở đầu" },
    hero: {
      line1: "Thiết kế ", script1: "app & website", line2: "giúp khách hàng ", script2: "dễ dùng, dễ mua.",
      facts: [["Kinh nghiệm", "10+ năm mỗi designer"], ["Đã thiết kế", "20+ app, website & dashboard"], ["Phản hồi", "Trong một ngày làm việc"]],
      intro: "21design là studio UI/UX cho doanh nghiệp cần làm sản phẩm số mới hoặc cải thiện sản phẩm đang khó dùng. Hai designer trực tiếp làm dự án của bạn, từ nghiên cứu người dùng đến bàn giao cho dev.",
      work: "Xem dự án", book: "Nhận tư vấn miễn phí",
    },
    work: { heading: "Dự án đã làm", all: "Xem tất cả dự án" },
    cta: { heading: { main: "Cần làm app, website?", script: "tư vấn miễn phí 30 phút." }, button: "Nhận tư vấn miễn phí" },
    inquiry: {
      heading: { main: "Nhận tư vấn", script: "cho dự án của bạn." },
      intro: "Cho chúng mình biết bạn cần làm gì, ngân sách và thời gian dự kiến. Bạn nhận phản hồi trong một ngày làm việc, kèm lịch trao đổi 30 phút miễn phí.",
      name: "Tên của bạn", namePlaceholder: "Nguyễn Văn A", email: "Email", emailPlaceholder: "ban@congty.vn",
      interests: "Bạn cần làm gì?",
      interestOptions: ["UX audit", "App di động", "Website & landing page", "Dashboard", "Design system", "Đồng hành theo tháng"],
      budget: "Ngân sách dự kiến",
      budgetOptions: ["Dưới 20 triệu", "20 – 50 triệu", "50 – 100 triệu", "Trên 100 triệu"],
      message: "Mô tả dự án", messagePlaceholder: "Ví dụ: app đặt lịch cho phòng khám, cần ra mắt trong 3 tháng",
      submit: "Gửi yêu cầu tư vấn",
      errors: { name: "Nhập tên để chúng mình tiện xưng hô", email: "Nhập email đúng dạng ban@congty.vn", message: "Mô tả ngắn dự án để chúng mình tư vấn đúng nhu cầu" },
      sent: "Đã nhận yêu cầu. Chúng mình sẽ trả lời qua email trong một ngày làm việc.",
      failed: "Yêu cầu chưa gửi được. Bạn kiểm tra mạng rồi bấm gửi lại nhé.",
      notConnected: "Form chưa nối với email nhận nên yêu cầu này chưa được gửi đi.",
    },
    footer: { studio: "Studio", contact: "Liên hệ", follow: "Theo dõi", email: "[email]@21design.studio", phone: "Zalo · [Số điện thoại]", place: "[Thành phố], Việt Nam", top: "Về đầu trang" },
  },
  en: {
    meta: {
      title: "21design.studio — UI/UX design for apps, websites, dashboards",
      description: "UI/UX studio in Vietnam designing apps, websites and dashboards for businesses. Two designers with 10+ years of experience each. Free 30-minute consultation.",
    },
    splash: "Start",
    nav: { top: "Home", work: "Work", studio: "Studio", start: "Get advice", openMenu: "Open menu", closeMenu: "Close menu", language: "Language", home: "21design.studio, back to the opening screen" },
    hero: {
      line1: "We design ", script1: "apps & websites", line2: "your customers find ", script2: "easy to use.",
      facts: [["Experience", "10+ years per designer"], ["Designed", "20+ apps, websites & dashboards"], ["Reply time", "Within one business day"]],
      intro: "21design is a UI/UX studio for businesses building a new digital product or fixing one that is hard to use. Two designers work on your project directly, from user research to developer handoff.",
      work: "View work", book: "Get a free consultation",
    },
    work: { heading: "Selected work", all: "View all projects" },
    cta: { heading: { main: "Need an app or website?", script: "get 30 minutes free." }, button: "Get a free consultation" },
    inquiry: {
      heading: { main: "Get advice", script: "on your project." },
      intro: "Tell us what you need, your budget and your timeline. You will get a reply within one business day, with a time for a free 30-minute call.",
      name: "Your name", namePlaceholder: "Jane Doe", email: "Email", emailPlaceholder: "you@company.com",
      interests: "What do you need?",
      interestOptions: ["UX audit", "Mobile app", "Website & landing page", "Dashboard", "Design system", "Monthly retainer"],
      budget: "Estimated budget",
      budgetOptions: ["Under 20M VND", "20 – 50M VND", "50 – 100M VND", "Over 100M VND"],
      message: "Project details", messagePlaceholder: "Example: a booking app for a clinic, launching in 3 months",
      submit: "Send request",
      errors: { name: "Enter your name", email: "Enter an email like you@company.com", message: "Describe the project briefly so we can give useful advice" },
      sent: "Request received. We’ll reply by email within one business day.",
      failed: "Your request wasn’t sent. Check your connection and send it again.",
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
