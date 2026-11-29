import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Family, FamilyKey } from "./data";

export type Language = "en" | "vi";

interface Messages {
  language: string;
  english: string;
  vietnamese: string;
  about: string;
  aboutTitle: string;
  aboutTagline: string;
  fontCoverage: string;
  shortcuts: [string, string][];
  site: string;
  switchToLight: string;
  switchToDark: string;
  lightTheme: string;
  darkTheme: string;
  backToFamilies: string;
  previewAll: string;
  preview: string;
  previewOwn: string;
  clearPreview: string;
  downloadAll: string;
  downloadAllTitle: string;
  agentFit: string;
  filterFamilies: string;
  groups: { all: string; sans: string; serif: string; display: string; mono: string };
  families: string;
  chooseFamily: string;
  allFamiliesEsc: string;
  open: string;
  glyphsCount: string;
  variableRange: string;
  license: string;
  download: string;
  downloadTitle: string;
  view: string;
  modes: { type: string; text: string; interface: string; glyphs: string };
  weight: string;
  weightNames: Record<number, string>;
  typeEditable: string;
  clickToType: string;
  newSample: string;
  samples: string[];
  sizeWaterfall: string;
  textWaterfall: string;
  textBody: string;
  textCaption: string;
  dashboard: {
    overview: string;
    projects: string;
    customers: string;
    reports: string;
    settings: string;
    admin: string;
    greeting: string;
    changed: string;
    export: string;
    newProject: string;
    revenue: string;
    activeUsers: string;
    churn: string;
    vsLastWeek: string;
    weeklySignups: string;
    last12Weeks: string;
    recentActivity: string;
    viewAll: string;
    rows: [string, string, string, string][];
  };
  inspect: string;
  characterSet: string;
  basicLatin: string;
  accentsSymbols: string;
  advance: string;
  renderedFromFont: string;
  showConstruction: string;
  construction: string;
  ascender: string;
  capHeight: string;
  xHeight: string;
  baseline: string;
  descender: string;
  constructionNote: string;
  outlineNote: string;
  compositeNote: string;
  builtBy: string;
  footerTagline: string;
  footerResources: string;
  and: string;
  giveToAgent: string;
  promptCopied: string;
  copyFailed: string;
  copyPromptTitle: string;
  promptCopiedToast: string;
  copyFailedToast: string;
}

const messages: Record<Language, Messages> = {
  en: {
    language: "Language",
    english: "English",
    vietnamese: "Vietnamese",
    about: "About and shortcuts",
    aboutTitle: "About Game9K Fontzz",
    aboutTagline: "Drawn in code. Free for any project under the OFL.",
    fontCoverage:
      "Vietnamese support is partial: each family includes 36 of 134 Vietnamese-specific accented letters. Characters such as ơ, ư, ạ and ậ are missing and fall back to your system font.",
    shortcuts: [
      ["/", "Preview your text"],
      ["Arrows", "Move between families"],
      ["← →", "Weight, inside a family"],
      ["Esc", "Back"],
      ["?", "This panel"],
    ],
    site: "Site controls",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    lightTheme: "Light theme",
    darkTheme: "Dark theme",
    backToFamilies: "Game9K Fontzz, back to all families",
    previewAll: "Type to preview all {count} families",
    preview: "Type to preview",
    previewOwn: "Preview your own text",
    clearPreview: "Clear preview text",
    downloadAll: "Download all {count} families",
    downloadAllTitle: "Download all {count} families (7 MB zip)",
    agentFit: "the family that fits your project",
    filterFamilies: "Filter families",
    groups: { all: "All", sans: "Sans", serif: "Serif", display: "Display", mono: "Mono" },
    families: "Families",
    chooseFamily: "Choose a family",
    allFamiliesEsc: "All families (Esc)",
    open: "Open",
    glyphsCount: "{count} glyphs",
    variableRange: "Variable {min}–{max} · italic · optical size",
    license: "OFL 1.1",
    download: "Download",
    downloadTitle: "{zip}: variable wght/ital/opsz font, 18 static styles and WOFF2",
    view: "View",
    modes: { type: "Type", text: "Text", interface: "Interface", glyphs: "Glyphs" },
    weight: "Weight",
    weightNames: {
      100: "Thin",
      200: "ExtraLight",
      300: "Light",
      400: "Regular",
      500: "Medium",
      600: "SemiBold",
      700: "Bold",
      800: "ExtraBold",
      900: "Black",
    },
    typeEditable: "Editable sample text",
    clickToType: "Click the text to type your own",
    newSample: "New sample",
    samples: [
      "Clarity is a quiet kind of confidence.",
      "Every pixel, on purpose.",
      "Ship faster, sleep better.",
      "Type is what language looks like.",
      "The quick brown fox jumps over the lazy dog.",
    ],
    sizeWaterfall: "Size waterfall",
    textWaterfall: "The five boxing wizards jump quickly.",
    textBody:
      "{name} is drawn entirely in code. Every curve, junction and terminal comes from a small set of parameters, so all nine weights share one skeleton and interpolate without seams. Spacing and kerning were tuned for screens first, which means it holds up in a 13 pixel table cell as well as in a hero headline.",
    textCaption: "Set in {name} at weight {weight}, body at 400.",
    dashboard: {
      overview: "Overview",
      projects: "Projects",
      customers: "Customers",
      reports: "Reports",
      settings: "Settings",
      admin: "Admin",
      greeting: "Good morning, Ada",
      changed: "Here is what changed since yesterday.",
      export: "Export",
      newProject: "New project",
      revenue: "Revenue",
      activeUsers: "Active users",
      churn: "Churn",
      vsLastWeek: "vs last week",
      weeklySignups: "Weekly signups",
      last12Weeks: "Last 12 weeks",
      recentActivity: "Recent activity",
      viewAll: "View all",
      rows: [
        ["Invoice 2041 paid", "Northwind Labs", "$1,280.00", "2m"],
        ["New seat added", "Atlas Studio", "$48.00", "14m"],
        ["Plan upgraded to Team", "Kestrel Health", "$640.00", "1h"],
        ["Refund issued", "Juniper & Co", "-$96.00", "3h"],
      ],
    },
    inspect: "Inspect {char}",
    characterSet: "Character set",
    basicLatin: "Basic Latin",
    accentsSymbols: "Accents and symbols",
    advance: "Advance {width}",
    renderedFromFont: "Rendered from the font",
    showConstruction: "Show the overlapping strokes each glyph is built from",
    construction: "Construction",
    ascender: "Ascender",
    capHeight: "Cap height",
    xHeight: "x-height",
    baseline: "Baseline",
    descender: "Descender",
    constructionNote: "Each shade is one stroke from the generator. Overlaps merge into a single outline.",
    outlineNote: "The exact outline at this weight, interpolated live.",
    compositeNote: "Accented glyphs are composites of the base letter and a mark.",
    builtBy: "Built by",
    footerTagline: "36 variable type families, free under the SIL Open Font License.",
    footerResources: "Game9K Fontzz resources",
    and: "and",
    giveToAgent: "Give to your agent",
    promptCopied: "Prompt copied",
    copyFailed: "Copy failed",
    copyPromptTitle: "Copies an install prompt your coding agent can follow for {what}",
    promptCopiedToast: "Prompt copied. Paste it into Claude Code, Cursor or any coding agent.",
    copyFailedToast: "Copy failed, your browser blocked the clipboard",
  },
  vi: {
    language: "Ngôn ngữ",
    english: "Tiếng Anh",
    vietnamese: "Tiếng Việt",
    about: "Giới thiệu và phím tắt",
    aboutTitle: "Giới thiệu Game9K Fontzz",
    aboutTagline: "Được tạo bằng mã. Miễn phí cho mọi dự án theo giấy phép OFL.",
    fontCoverage:
      "Font chỉ hỗ trợ một phần tiếng Việt: mỗi bộ có 36/134 ký tự tiếng Việt có dấu. Các chữ như ơ, ư, ạ, ậ chưa có và sẽ hiển thị bằng font hệ thống.",
    shortcuts: [
      ["/", "Xem thử văn bản"],
      ["Phím mũi tên", "Di chuyển giữa các font"],
      ["← →", "Đổi độ đậm của font"],
      ["Esc", "Quay lại"],
      ["?", "Mở bảng này"],
    ],
    site: "Điều khiển trang",
    switchToLight: "Chuyển sang giao diện sáng",
    switchToDark: "Chuyển sang giao diện tối",
    lightTheme: "Giao diện sáng",
    darkTheme: "Giao diện tối",
    backToFamilies: "Game9K Fontzz, quay lại danh sách font",
    previewAll: "Nhập để xem thử cả {count} bộ font",
    preview: "Nhập để xem thử",
    previewOwn: "Xem thử văn bản của bạn",
    clearPreview: "Xóa văn bản xem thử",
    downloadAll: "Tải cả {count} bộ font",
    downloadAllTitle: "Tải tất cả {count} bộ font (tệp zip 7 MB)",
    agentFit: "bộ font phù hợp với dự án của bạn",
    filterFamilies: "Lọc theo nhóm font",
    groups: { all: "Tất cả", sans: "Không chân", serif: "Có chân", display: "Trưng bày", mono: "Đơn cách" },
    families: "Các bộ font",
    chooseFamily: "Chọn một bộ font",
    allFamiliesEsc: "Tất cả font (Esc)",
    open: "Mở",
    glyphsCount: "{count} ký tự",
    variableRange: "Font biến thiên {min}–{max} · chữ nghiêng · cỡ quang học",
    license: "OFL 1.1",
    download: "Tải xuống",
    downloadTitle: "{zip}: font biến thiên wght/ital/opsz, 18 kiểu tĩnh và WOFF2",
    view: "Chế độ xem",
    modes: { type: "Mẫu chữ", text: "Văn bản", interface: "Giao diện", glyphs: "Ký tự" },
    weight: "Độ đậm",
    weightNames: {
      100: "Mảnh",
      200: "Siêu mảnh",
      300: "Nhẹ",
      400: "Thường",
      500: "Trung bình",
      600: "Bán đậm",
      700: "Đậm",
      800: "Rất đậm",
      900: "Đen",
    },
    typeEditable: "Văn bản mẫu có thể chỉnh sửa",
    clickToType: "Nhấp vào chữ để nhập nội dung của bạn",
    newSample: "Mẫu mới",
    samples: [
      "Chữ Việt đủ dấu: ă â đ ê ô ơ ư — sắc, huyền, hỏi, ngã, nặng.",
      "Sáng tạo với tiếng Việt, rõ ràng từ nét chữ đầu tiên.",
      "Một kiểu chữ đẹp giúp ý tưởng cất lời.",
      "Từ thiết kế nhỏ đến câu chuyện lớn.",
      "Hãy thử gõ tiếng Việt có dấu ngay tại đây.",
    ],
    sizeWaterfall: "Bảng mẫu cỡ chữ",
    textWaterfall: "Năm pháp sư nhảy qua chiếc hộp màu nâu.",
    textBody:
      "{name} được tạo hoàn toàn bằng mã. Mỗi đường cong, điểm nối và nét kết thúc được tạo từ một tập tham số nhỏ, để cả chín độ đậm cùng chia sẻ một cấu trúc và chuyển đổi mượt mà. Khoảng cách chữ được tinh chỉnh cho màn hình, nên kiểu chữ vẫn rõ ở bảng dữ liệu cỡ 13 px lẫn tiêu đề lớn.",
    textCaption: "Thiết lập bằng {name} ở độ đậm {weight}; nội dung ở độ đậm 400.",
    dashboard: {
      overview: "Tổng quan",
      projects: "Dự án",
      customers: "Khách hàng",
      reports: "Báo cáo",
      settings: "Cài đặt",
      admin: "Quản trị viên",
      greeting: "Chào buổi sáng, Ada",
      changed: "Đây là những thay đổi kể từ hôm qua.",
      export: "Xuất",
      newProject: "Dự án mới",
      revenue: "Doanh thu",
      activeUsers: "Người dùng hoạt động",
      churn: "Tỷ lệ rời bỏ",
      vsLastWeek: "so với tuần trước",
      weeklySignups: "Đăng ký hằng tuần",
      last12Weeks: "12 tuần gần đây",
      recentActivity: "Hoạt động gần đây",
      viewAll: "Xem tất cả",
      rows: [
        ["Hóa đơn 2041 đã thanh toán", "Northwind Labs", "$1,280.00", "2 phút"],
        ["Đã thêm chỗ ngồi", "Atlas Studio", "$48.00", "14 phút"],
        ["Đã nâng gói lên Team", "Kestrel Health", "$640.00", "1 giờ"],
        ["Đã hoàn tiền", "Juniper & Co", "-$96.00", "3 giờ"],
      ],
    },
    inspect: "Xem {char}",
    characterSet: "Bộ ký tự",
    basicLatin: "Latin cơ bản",
    accentsSymbols: "Dấu và ký hiệu",
    advance: "Độ rộng {width}",
    renderedFromFont: "Hiển thị từ tệp font",
    showConstruction: "Hiển thị các nét chồng lên nhau tạo nên ký tự",
    construction: "Cấu tạo",
    ascender: "Nét vươn lên",
    capHeight: "Chiều cao chữ hoa",
    xHeight: "Chiều cao chữ thường",
    baseline: "Đường chân chữ",
    descender: "Nét vươn xuống",
    constructionNote: "Mỗi mảng màu là một nét từ bộ tạo font. Các nét chồng lên nhau để tạo thành một đường viền.",
    outlineNote: "Đường viền chính xác tại độ đậm này, được nội suy trực tiếp.",
    compositeNote: "Ký tự có dấu được ghép từ chữ cái gốc và dấu.",
    builtBy: "Built by",
    footerTagline: "36 bộ font biến thiên, miễn phí theo giấy phép SIL Open Font License.",
    footerResources: "Tài nguyên Game9K Fontzz",
    and: "và",
    giveToAgent: "Gửi cho trợ lý lập trình",
    promptCopied: "Đã sao chép hướng dẫn",
    copyFailed: "Sao chép thất bại",
    copyPromptTitle: "Sao chép hướng dẫn để trợ lý lập trình cài đặt {what}",
    promptCopiedToast: "Đã sao chép hướng dẫn. Dán vào Claude Code, Cursor hoặc trợ lý lập trình bất kỳ.",
    copyFailedToast: "Không sao chép được — trình duyệt đã chặn bộ nhớ tạm.",
  },
};

const familyCopyVi: Record<FamilyKey, { kind: string; headline: string; blurb: string }> = {
  halden: { kind: "Sans neo-grotesque", headline: "Phần mềm dễ hiểu ngay từ đầu", blurb: "Kiểu chữ không chân trung tính, nét sít, phù hợp với giao diện, bảng điều khiển và nội dung sản phẩm." },
  rondel: { kind: "Hình học", headline: "Đo hai lần, ra mắt một lần", blurb: "Đường tròn chuẩn, đỉnh nét sắc và chiều cao chữ thường nhỏ; nét vươn cao tạo nên vẻ cân bằng." },
  tessera: { kind: "Sans vuông", headline: "Hạ tầng cho đội ngũ luôn ra mắt sản phẩm", blurb: "Đường cong vuông vức và chiều cao chữ thường lớn, tạo cảm giác kỹ thuật, hiện đại và rõ nét." },
  alder: { kind: "Nhân văn", headline: "Những câu chuyện đáng đọc chậm", blurb: "Đầu nét gợi nét bút, độ tương phản nhẹ và hình dáng hẹp, thoáng, dễ đọc ở mọi cỡ chữ." },
  mallow: { kind: "Bo tròn", headline: "Ngân hàng thân thiện như lời chào", blurb: "Đầu nét tròn, chữ a một tầng và chữ l có đuôi: thân thiện, rộng rãi mà không quá ngộ nghĩnh." },
  strata: { kind: "Sans cô đọng", headline: "Mọi chỉ số trong một ánh nhìn", blurb: "Dáng chữ cao và hẹp, dành cho bảng điều khiển dày đặc, bảng dữ liệu và tiêu đề cần tiết kiệm chỗ." },
  plaza: { kind: "Sans mở rộng", headline: "Ý tưởng lớn cần không gian rộng", blurb: "Dáng chữ rộng, vững vàng cho logo, tiêu đề lớn và những nơi cần tạo cảm giác phóng khoáng." },
  vesper: { kind: "Sans tương phản", headline: "Chi tiết tạo nên thiết kế", blurb: "Nét dọc đậm đối lập nét ngang mảnh, tạo vẻ biên tập tinh tế mà không cần chân chữ." },
  ledger: { kind: "Serif chân vuông", headline: "Tài liệu mọi người muốn đọc hết", blurb: "Chân vuông chắc chắn và sắc độ đều, phù hợp với tài liệu, báo cáo và nội dung sản phẩm." },
  folio: { kind: "Serif văn bản", headline: "Bài viết dài, trình bày tinh tế", blurb: "Chân chữ nối mềm và độ tương phản dịu cho bài luận, nội dung dài và trang biên tập." },
  opaline: { kind: "Didone", headline: "Bộ sưu tập mùa thu", blurb: "Chân tóc mảnh, đầu nét tròn và tương phản mạnh cho tiêu đề tạp chí, thời trang và thương hiệu cao cấp." },
  signal: { kind: "Đơn cách", headline: "npm run build && deploy", blurb: "Sans đơn cách gọn gàng cho mã nguồn, cửa sổ dòng lệnh và bảng biểu; các chữ i, l, r có chân để dễ phân biệt." },
  tally: { kind: "Đơn cách chân vuông", headline: "Hóa đơn 0042, đã thanh toán đủ", blurb: "Nét ấm áp như máy đánh chữ cùng khoảng cách hiện đại, hợp với chú thích mã, ghi chú, hóa đơn và nhật ký." },
  topsy: { kind: "Tương phản đảo", headline: "Buổi jam cuối tuần", blurb: "Nét ngang dày, nét dọc mảnh: tương phản đảo chiều dành cho áp phích và những thiết kế vui nhộn." },
  tempo: { kind: "Sans nghiêng", headline: "Ngày đua bắt đầu ngay", blurb: "Sans nghiêng về phía trước với đầu nét như vết cắt bút, đem lại cảm giác tốc độ cho thể thao và sản phẩm mới." },
  pebble: { kind: "Vuông bo mềm", headline: "Nâng cấp mỗi buổi sáng", blurb: "Hình vuông bo tròn, đầu nét mềm và chữ a một tầng, thân thiện với ứng dụng, trò chơi và bảng điều khiển." },
  orbit: { kind: "Vuông mở rộng", headline: "Còn 10 giây đến giờ phóng", blurb: "Hình khối vuông rộng với cảm giác kỹ thuật hàng không, phù hợp thương hiệu, thông số và con số lớn." },
  cleft: { kind: "Serif chân nêm", headline: "Lô nhỏ, bền bỉ theo năm tháng", blurb: "Chân chữ hình nêm như được đục khắc, tạo giọng điệu tự tin cho tiêu đề, nhãn và bao bì." },
  beacon: { kind: "Sans dễ đọc", headline: "Thiết kế cho mọi độc giả", blurb: "Khoảng cách rộng, chữ l có đuôi và chữ I có chân để tránh nhầm lẫn. Sinh ra để dễ đọc." },
  brioche: { kind: "Serif mềm", headline: "Buổi sáng ngon lành, nướng mỗi ngày", blurb: "Chân chữ tròn đầy và đầu nét mềm cho quán cà phê, sách thiếu nhi và thương hiệu ấm áp." },
  diode: { kind: "Ma trận điểm", headline: "Mời lên máy bay tại cổng 12", blurb: "Mỗi chữ được lấy mẫu trên lưới: chấm LED ở độ mảnh, điểm ảnh sắc ở độ thường và mảng đặc ở độ đậm." },
  aurelia: { kind: "Sans loe", headline: "Một buổi tối ở phòng tranh", blurb: "Nét chữ nở nhẹ ở đầu, gợi vẻ thanh lịch của đá chạm khắc mà không cần chân chữ." },
  marquee: { kind: "Art Deco", headline: "Dạ tiệc khai trương", blurb: "Nét ngang cao, đường tròn hoàn hảo và chữ thường thấp, gợi bảng hiệu nhà hát thập niên 1920." },
  anvil: { kind: "Serif chân vuông hình học", headline: "Công cụ cho người làm nghề", blurb: "Đường tròn và chân vuông nặng, vững như biển hiệu xưởng nhưng vẫn thân thiện ở mọi cỡ chữ." },
  gravure: { kind: "Gothic khắc", headline: "Dịch vụ khách hàng riêng", blurb: "Chữ rộng, điềm tĩnh với nét nhô mảnh như danh thiếp trang trọng hoặc tờ tiền." },
  frontier: { kind: "Clarendon cô đọng", headline: "Chuyến xe ngựa cuối về miền Tây", blurb: "Chân vuông cao, nối mềm và đầu tròn; dáng chữ áp phích miền viễn Tây được làm mới." },
  quill: { kind: "Bán serif", headline: "Ghi chú từ bàn viết", blurb: "Sans nhân văn với chân nhỏ như nét bút chỉ ở phía trên, ấm áp mà vẫn dễ đọc." },
  rewind: { kind: "Cô đọng bo tròn", headline: "Băng mixtape, tập hai", blurb: "Dáng hẹp, đầu nét tròn và chắc ở độ đậm cao, mang năng lượng thập niên 1980 cho âm nhạc, trò chơi và đồ lưu niệm." },
  spire: { kind: "Siêu cô đọng", headline: "Tỉ số chung cuộc: 104–98", blurb: "Dáng chữ cực hẹp và cao cho áp phích, tỉ số thể thao và tiêu đề cần vừa khít." },
  vector: { kind: "Vuông góc cạnh", headline: "Hệ thống trực tuyến, 120 fps", blurb: "Hình vuông cô đọng, đầu nét cắt góc 45 độ cho công nghệ, trò chơi và phần cứng." },
  vellum: { kind: "Serif cổ điển", headline: "Những câu chuyện trường tồn", blurb: "Chiều cao chữ thường nhỏ, tương phản thấp và chân chữ dài, ấm áp như trang sách cho những bài đọc dài." },
  lustre: { kind: "Didone cô đọng", headline: "Bộ sưu tập mùa đông", blurb: "Cao, hẹp và tương phản mạnh: dáng Didone thời trang với chân tóc mảnh cho tiêu đề và áp phích." },
  hearth: { kind: "Serif rộng ấm", headline: "Buổi sáng chậm rãi, cà phê ngon", blurb: "Dáng rộng, chắc, chữ thường lớn và chân nối ngắn, ấm áp cho nội dung biên tập và thương hiệu." },
  cove: { kind: "Hình học bo tròn", headline: "Rẽ qua góc phố, bước vào ánh sáng", blurb: "Đường tròn hoàn hảo, nét bo tròn và chữ a một tầng: hình học mềm mại, điềm tĩnh ở mọi cỡ chữ." },
  fathom: { kind: "Đơn cách hình học", headline: "git push origin main", blurb: "Đơn cách hình học vuông vức với chữ a một tầng và dấu chấm vuông, vững vàng cho mã nguồn và nhật ký." },
  meridian: { kind: "Serif chuyển tiếp", headline: "Mười hai năm bền bỉ", blurb: "Serif chuyển tiếp ổn định, sắc độ đều và chiều cao chữ thường lớn, hợp với tài liệu và nội dung dài." },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Messages;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem("fontzz-language");
    if (stored === "en" || stored === "vi") return stored;
  } catch {
    /* storage unavailable */
  }
  return window.navigator.language.toLowerCase().startsWith("vi") ? "vi" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem("fontzz-language", language);
    } catch {
      /* storage unavailable */
    }
  }, [language]);

  return <LanguageContext.Provider value={{ language, setLanguage, t: messages[language] }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider.");
  return value;
}

export function format(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}

export function localizedFamily(family: Family, language: Language) {
  if (language === "en") return { kind: family.kind, headline: family.headline, blurb: family.blurb };
  return familyCopyVi[family.key];
}

export function localizedWeight(weight: number, language: Language) {
  const rounded = Math.min(900, Math.max(100, Math.round(weight / 100) * 100));
  return messages[language].weightNames[rounded] ?? messages.en.weightNames[rounded];
}
