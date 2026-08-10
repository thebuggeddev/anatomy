import type { UiDictionary } from "../types";

export const ui: UiDictionary = {
  meta: {
    title: "Anatomy Atelier — Học giải phẫu như một nghệ sĩ",
    description:
      "Khám phá các cơ quan 3D chi tiết theo chuẩn y khoa — tim, não, phổi, gan, thận, mắt, ruột, tụy và da — trong một xưởng giải phẫu tương tác đầy tinh tế.",
    ogTitle: "Anatomy Atelier — Học giải phẫu như một nghệ sĩ",
    ogDescription: "Học giải phẫu như một nghệ sĩ qua các tiêu bản 3D sống động, chi tiết theo chuẩn y khoa.",
    imageAlt: "Tiêu bản tim giải phẫu lơ lửng trên bệ đỡ, bên cạnh là logo chữ Anatomy Atelier",
  },
  brand: { tagline: "Học giải phẫu như một nghệ sĩ", home: "Trang chủ Anatomy Atelier" },
  nav: { explore: "Khám phá", systems: "Hệ cơ quan", lessons: "Bài học", library: "Thư viện", notes: "Ghi chú" },
  search: { placeholder: "Tìm cơ quan, chủ đề…" },
  profile: { open: "Mở hồ sơ người học" },
  language: { label: "Ngôn ngữ", choose: "Chọn ngôn ngữ" },
  library: {
    title: "Thư viện cơ quan", open: "Mở thư viện cơ quan", close: "Đóng thư viện", saved: "Cơ quan đã lưu",
    viewAll: "Xem tất cả cơ quan",
    quoteLine1: "Học tập là", quoteLine2: "một hành động của sự tò mò.", quoteSign: "Cứ khám phá tiếp nhé!",
  },
  tools: {
    label: "Công cụ xem 3D", rotate: "Xoay", zoom: "Thu phóng", isolate: "Tách riêng",
    section: "Mặt cắt", layers: "Lớp", compare: "So sánh", reset: "Đặt lại",
  },
  viewer: {
    title: "Trình xem tương tác {organ}",
    canvas: "Mô hình giải phẫu 3D tương tác. Kéo để xoay, cuộn để thu phóng và bấm vào một chấm để đọc về cấu trúc đó.",
    tip: "Mẹo", tipDrag: "Kéo để xoay", tipScroll: "Cuộn để thu phóng", tipClick: "Bấm vào một chấm để tìm hiểu thêm",
    loading: "Đang chuẩn bị {organ}", autoRotate: "Tự động xoay",
    caption: "Tiêu bản 3D · bấm vào một chấm để khám phá", structures: "Các cấu trúc trong tiêu bản này",
  },
  info: {
    kicker: "{organ}", keyFacts: "Thông tin chính", size: "Kích thước", weight: "Khối lượng", daily: "Mỗi ngày",
    location: "Vị trí", bloodSupply: "Nguồn cấp máu", function: "Chức năng",
    medical: "Ý nghĩa y học", didYouKnow: "Bạn có biết", viewLesson: "Xem bài học",
    animate: "Hoạt ảnh", quiz: "Trắc nghiệm", compare: "So sánh",
  },
  compare: {
    title: "So sánh cơ quan", comparing: "Đang so sánh", reference: "Đối chiếu",
    primaryRole: "Vai trò chính", scale: "Tỉ lệ", vs: "so với", close: "Đóng so sánh",
  },
  cards: {
    resources: "Tài liệu học về {organ}",
    microscopic: "Góc nhìn vi thể", compareOrgans: "So sánh các cơ quan", functionAnimation: "Hoạt ảnh chức năng",
    clinicalNotes: "Ghi chú lâm sàng", whereItWorks: "Hoạt động ở đâu", commonConditions: "Bệnh lý thường gặp",
    exploreTissue: "Khám phá mô", openComparison: "Mở phần so sánh", playAnimation: "Phát hoạt ảnh",
    seeAll: "Xem tất cả", seeSystem: "Xem hệ cơ quan",
    playAria: "Phát hoạt ảnh chức năng của {organ}", systemAria: "Xem vị trí của {organ} trong cơ thể",
  },
  quiz: {
    start: "Bắt đầu bài trắc nghiệm ghi nhãn", find: "Hãy tìm", progress: "{current} trên {total}",
    correct: "Chính xác", wrong: "Chưa đúng", reveal: "Đó là {label}", answer: "{label} được đánh dấu màu xanh lá",
    done: "Hoàn thành bài trắc nghiệm", score: "Đúng {score} trên {total}", retry: "Thử lại",
    exit: "Thoát trắc nghiệm", hint: "Bấm vào chấm tương ứng trên mô hình",
  },
  modal: {
    guided: "Khám phá có hướng dẫn", close: "Đóng", continueExploring: "Tiếp tục khám phá",
    quizTitle: "Trắc nghiệm nhanh về {organ}", motionTitle: "{organ} chuyển động",
    bodyTitle: "{organ} trong cơ thể", insideTitle: "Bên trong {organ}",
    quizPrompt: "Phát biểu nào mô tả đúng nhất về {organ}?",
    quizA: "Nó đảm nhận một vai trò chuyên biệt để duy trì hoạt động của cơ thể",
    quizB: "Nó hoạt động hoàn toàn độc lập",
    quizC: "Nó chỉ hoạt động khi ta ngủ",
    lessonBody:
      "Hãy lần theo các cấu trúc được làm nổi bật, xoay tiêu bản và kết nối hình thái với chức năng. Khoảnh khắc học ngắn này được thiết kế để xây dựng một mô hình tư duy bền vững.",
    systemIntro: "{location}. Hãy lần theo cách {organ} kết nối với phần còn lại của cơ thể.",
    system: "Hệ cơ quan", primaryRole: "Vai trò chính", bloodSupply: "Nguồn cấp máu",
  },
};
