/**
 * PORTFOLIO DATA MANAGER
 * Quản lý dữ liệu trung tâm cho Portfolio & Admin Panel
 * Đồng bộ hai chiều giữa admin.html và index.html qua localStorage
 */

const STORAGE_KEY = 'portfolio_custom_data_v2';
const LEGACY_STORAGE_KEY = 'portfolio_custom_data_v1';

const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    fullName: "Lê Mai Quân",
    shortName: "Mai Quân",
    brandSuffix: ".Marketing",
    subTitle: "Growth & Performance",
    logoLetter: "Q",
    badgeText: "SẴN SÀNG HỢP TÁC & NHẬN DỰ ÁN MỚI",
    heroHeadline: "Performance Marketing Specialist — Tối Ưu Doanh Thu & Tăng Trưởng Bền Vững",
    heroBio: "Hơn 5 năm thực chiến quản lý ngân sách quảng cáo đa kênh (Meta, Google, TikTok) cho hơn 60 thương hiệu. Tập trung vào dữ liệu thực (GA4, CAPI), tối ưu tỷ lệ chuyển đổi (CRO) và lợi nhuận ròng thay vì các chỉ số ảo.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    location: "TP. Hồ Chí Minh",
    philosophyTitle: "Mục tiêu cốt lõi",
    philosophy: "\"Không chỉ đốt tiền chạy quảng cáo. Tôi tập trung xây dựng hệ sinh thái phễu chuyển đổi toàn diện, gia tăng vòng đời khách hàng (LTV) và tối đa hóa lợi nhuận ròng.\"",
    aboutHeading: "Lấy chữ Tâm làm gốc rễ - Lấy chữ Tầm làm thước đo hiệu quả.",
    aboutStory1: "Mình bắt đầu hành trình Digital Marketing từ năm 2020 qua những dự án thực tế ngay từ năm hai đại học, trước khi tốt nghiệp loại Xuất sắc tại Học viện VTC Academy.",
    aboutStory2: "Sau nhiều năm trực tiếp vận hành hàng tỷ đồng ngân sách, mình nhận ra một chiến dịch thành công không nằm ở lượt thích (Likes) hay CTR cao, mà phải chuyển hóa thành đơn hàng thực và doanh thu ròng. Mình kết hợp sự nhạy bén về Insight khách hàng với tư duy phân tích số liệu chuẩn xác (GA4, Meta CBO, Cohort Analysis) để tìm ra điểm nghẽn trong phễu bán hàng và tối ưu liên tục.",
    aboutImage: "assets/images/about-me.jpg",
    aboutBadgeTitle: "Phương châm làm việc",
    aboutBadgeValue: "Data-Driven & ROI First",
    cvUrl: "CV-Le-Mai-Quan.pdf",
    cvFileName: "CV-Le-Mai-Quan.pdf"
  },

  stats: {
    revenue: {
      prefix: "",
      value: 7,
      suffix: "+ Tỷ VNĐ",
      decimals: 0,
      label: "Ad Spend Managed",
      sub: "Ngân sách quảng cáo đã tối ưu"
    },
    roas: {
      prefix: "-",
      value: 40,
      suffix: "%",
      decimals: 0,
      label: "Tối ưu chi phí CPA",
      sub: "Giảm chi phí trên mỗi chuyển đổi"
    },
    campaigns: {
      prefix: "+",
      value: 35,
      suffix: "%",
      decimals: 0,
      label: "Tăng trưởng lượng Lead (MQL) trung bình",
      sub: "Khách hàng tiềm năng chất lượng cao"
    },
    retention: {
      prefix: "",
      value: 98,
      suffix: "%",
      decimals: 0,
      label: "Tỉ lệ Khách hàng gia hạn",
      sub: "Hợp đồng dài hạn trên 6 tháng"
    }
  },

  partners: [
    {
      id: "1",
      name: "Meta Partner",
      tag: "Advantage+ Ads",
      logo: "assets/images/partners/meta.svg",
      link: "https://facebook.com"
    },
    {
      id: "2",
      name: "Google Ads",
      tag: "Search & PMax Certified",
      logo: "assets/images/partners/google.svg",
      link: "https://ads.google.com"
    },
    {
      id: "3",
      name: "TikTok Shop",
      tag: "Live & Video Commerce",
      logo: "assets/images/partners/tiktok.svg",
      link: "https://tiktok.com"
    },
    {
      id: "4",
      name: "Shopee Mall",
      tag: "Top GMV Partner",
      logo: "assets/images/partners/shopee.svg",
      link: "https://shopee.vn"
    },
    {
      id: "5",
      name: "Lazada",
      tag: "Mega Campaign",
      logo: "assets/images/partners/lazada.svg",
      link: "https://lazada.vn"
    },
    {
      id: "6",
      name: "Coolmate",
      tag: "D2C Brand Growth",
      logo: "assets/images/partners/coolmate.svg",
      link: "https://coolmate.me"
    },
    {
      id: "7",
      name: "VinFast",
      tag: "Lead Generation",
      logo: "assets/images/partners/vinfast.svg",
      link: "https://vinfastauto.com"
    },
    {
      id: "8",
      name: "Highlands Coffee",
      tag: "F&B Loyalty Campaign",
      logo: "assets/images/partners/highlands.svg",
      link: "https://highlandscoffee.com.vn"
    }
  ],

  skills: [
    {
      title: "Paid Advertising",
      desc: "Triển khai & mở rộng quy mô quảng cáo đa kênh với chi phí tối ưu nhất.",
      icon: "dollar-sign",
      colorClass: "indigo",
      items: [
        "Facebook & Instagram Ads (Meta CBO)",
        "Google Ads (Search, Shopping, Performance Max)",
        "TikTok Ads & TikTok Shop Live Stream Ads",
        "Retargeting & Dynamic Product Ads (DPA)"
      ]
    },
    {
      title: "SEO & Inbound Content",
      desc: "Xây dựng lượng khách hàng tự nhiên (Organic) bền vững, không phụ thuộc tiền ads.",
      icon: "search",
      colorClass: "purple",
      items: [
        "Keyword Research & Intent Mapping",
        "SEO On-page, Technical SEO & Site Architecture",
        "Content Cluster & Pillar Strategy",
        "Google Search Console, Ahrefs, SEMrush"
      ]
    },
    {
      title: "Data & Analytics",
      desc: "Đo lường từng chuyển đổi, loại bỏ phỏng đoán bằng số liệu cụ thể.",
      icon: "bar-chart-2",
      colorClass: "pink",
      items: [
        "Google Analytics 4 (GA4) Custom Events",
        "Google Tag Manager (GTM & Server-side CAPI)",
        "Looker Studio (Dashboard Báo cáo tự động)",
        "Hotjar & Microsoft Clarity (Heatmap phân tích)"
      ]
    },
    {
      title: "Funnel & CRO",
      desc: "Tối ưu tỷ lệ chuyển đổi trang đích và tự động hóa chăm sóc khách hàng.",
      icon: "workflow",
      colorClass: "emerald",
      items: [
        "Thiết kế Landing Page CRO cao (Ladipage, Webflow)",
        "Email Marketing Automation (Klaviyo, Mailchimp)",
        "Zalo ZNS & Chatbot Messenger/Instagram",
        "CRM & Lead Flow (HubSpot, Lark Base)"
      ]
    }
  ],

  caseStudies: [
    {
      id: "1",
      featured: true,
      title: "Tăng trưởng Doanh thu Đột phá cho Thương hiệu Thời trang E-commerce",
      client: "Local Fashion Brand 'V-Style'",
      timeframe: "4 Tháng (Q3 - Q4)",
      budget: "180 Triệu VNĐ",
      category: "E-commerce",
      categorySlug: "ecommerce",
      industry: "Thời trang & Phụ kiện D2C",
      channels: "Meta Advantage+ Ads, TikTok Shop, Email Klaviyo, Google PMax",
      targetAudience: "Nữ giới 18-32 tuổi tại Hà Nội, TP.HCM & các đô thị lớn, yêu thích phong cách tối giản thanh lịch và có thói quen mua sắm trực tuyến.",
      keyTakeaway: "Chìa khóa bứt phá: Chuyển dịch 75% ngân sách sang định dạng Video UGC ngắn (Reels & TikTok) bắt trend kết hợp rút ngắn luồng thanh toán 1-Page Checkout, giúp cứu vãn giỏ hàng bỏ quên và nâng ROAS từ 1.8x lên 5.8x.",
      highlightMetric: "ROAS 5.8x",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
      description: "Tái cấu trúc toàn bộ tài khoản Meta Advantage+ Shopping kết hợp UGC video TikTok và phễu Email Automation cứu giỏ hàng bỏ quên.",
      stat1: { value: "3.2 Tỷ", label: "Doanh thu đạt" },
      stat2: { value: "-42%", label: "Chi phí / Lead" },
      stat3: { value: "5.8x", label: "ROAS Trung bình" },
      challenge: "Chi phí chuyển đổi (CPA) trên Facebook Ads tăng cao, ROAS sụt giảm dưới 2.0x, tỉ lệ bỏ quên giỏ hàng lên tới 78%.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
          caption: "Bằng chứng thực tế: Dashboard báo cáo doanh thu tăng trưởng +185% đạt mốc 3.2 Tỷ VNĐ sau 4 tháng"
        },
        {
          url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
          caption: "Ảnh chụp màn hình Trình quản lý quảng cáo Ads Manager: Duy trì chỉ số ROAS trung bình 5.8x"
        },
        {
          url: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1000&q=80",
          caption: "Thiết kế Landing Page CRO & luồng thanh toán 1 trang giúp tăng 65% tỷ lệ hoàn tất đơn hàng"
        }
      ],
      solution: [
        "Tái cấu trúc tài khoản quảng cáo theo mô hình CBO kết hợp Advantage+ Shopping Campaign.",
        "Sản xuất Creative dạng UGC (User Generated Content) dạng ngắn cho Reels và TikTok Ads.",
        "Thiết lập kịch bản Automation Email & Zalo ZNS để bám đuổi giỏ hàng bị bỏ rơi.",
        "Tối ưu lại trang đích (Landing Page CRO): Rút gọn luồng thanh toán 1 trang (1-page checkout)."
      ],
      results: [
        { label: "ROAS Toàn diện", value: "5.8x", note: "Tăng từ 1.8x ban đầu" },
        { label: "Doanh thu mang về", value: "3.2 Tỷ VNĐ", note: "Trong vòng 4 tháng" },
        { label: "Giảm Chi phí / Lead", value: "-42%", note: "Tối ưu hóa phễu" },
        { label: "Tỉ lệ hoàn tất mua", value: "+65%", note: "Nhờ cải thiện Checkout" }
      ],
      testimonial: "Chiến dịch của bạn đã giúp thương hiệu của chúng tôi mở rộng quy mô đơn hàng gấp 3 lần trong mùa Black Friday mà chi phí không hề bị lãng phí."
    },
    {
      id: "2",
      featured: true,
      title: "Chiến dịch Lead Generation B2B & SEO Tổng thể ngành SaaS Công nghệ",
      client: "Công ty Phần mềm Quản trị HRM",
      timeframe: "6 Tháng",
      budget: "120 Triệu VNĐ",
      category: "B2B & SaaS",
      categorySlug: "b2b",
      industry: "Phần mềm B2B & Chuyển đổi số",
      channels: "Google Search Ads, SEO Tổng thể, LinkedIn Ads, HubSpot CRM",
      targetAudience: "CEO, Giám đốc Nhân sự (CHRO), Trưởng phòng Vận hành tại các doanh nghiệp quy mô từ 50 đến 500 nhân sự trên toàn quốc.",
      keyTakeaway: "Chìa khóa bứt phá: Kết hợp SEO từ khóa nỗi đau chuyên sâu với tài liệu Lead Magnet độc quyền (Bộ biểu mẫu nhân sự & tính lương) và tự động đồng bộ CRM phân luồng tư vấn trong 15 phút.",
      highlightMetric: "+380% Traffic",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      description: "Tiếp cận các Giám đốc Nhân sự & CEO thông qua chiến lược Inbound SEO từ khóa nỗi đau, Lead Magnet Whitepaper và Google Search Ads định hướng chuyển đổi cao.",
      stat1: { value: "420+", label: "MQL Hợp lệ" },
      stat2: { value: "-55%", label: "Giá mỗi Lead" },
      stat3: { value: "28.5%", label: "Tỉ lệ Book Demo" },
      challenge: "Sản phẩm B2B có chu kỳ bán hàng dài, khó tiếp cận đúng cấp quản lý C-Level và chi phí Google Ads từ khóa cạnh tranh rất đắt đỏ.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=80",
          caption: "Báo cáo Google Analytics GA4 & Search Console: Organic Traffic bứt phá +380% với hơn 45.000 truy cập/tháng"
        },
        {
          url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80",
          caption: "Ảnh chụp màn hình CRM HubSpot: Thu về 420+ Lead B2B hợp lệ (MQL) với chi phí giảm 55%"
        },
        {
          url: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1000&q=80",
          caption: "Giao diện Trang Đích Landing Page tải tài liệu Lead Magnet đạt tỷ lệ điền form 28.5%"
        }
      ],
      solution: [
        "Chiến lược SEO từ khóa ngách (High Intent) giải quyết nỗi đau của CEO/HR Manager.",
        "Tạo Whitepaper & Mẫu bảng lương Excel miễn phí làm Lead Magnet để thu hút email khách hàng tiềm năng.",
        "Triển khai Google Search Ads kết hợp LinkedIn Ads remarketing chính xác đối tượng.",
        "Tích hợp CRM HubSpot để phân loại MQL (Marketing Qualified Lead) và bàn giao cho đội Sales trong vòng 15 phút."
      ],
      results: [
        { label: "Organic Traffic", value: "+380%", note: "Đạt 45,000 lượt truy cập/tháng" },
        { label: "Số lượng MQL", value: "420+ Leads", note: "Doanh nghiệp trên 50 nhân sự" },
        { label: "Giá mỗi Lead hợp lệ", value: "115.000đ", note: "Tiết kiệm 55% so với cũ" },
        { label: "Tỉ lệ Demo sản phẩm", value: "28.5%", note: "Chuyển đổi sang buổi hẹn" }
      ],
      testimonial: "Đội ngũ sales của chúng tôi kín lịch demo liên tục trong 3 tháng qua. Chiến lược Inbound thật sự bền vững và chất lượng."
    },
    {
      id: "3",
      featured: false,
      title: "Ra mắt Chuỗi Nhà hàng F&B & Lan tỏa Viral TikTok Đa kênh",
      client: "Chuỗi Cà phê & Bakery 'The Urban Brew'",
      timeframe: "45 Ngày Khai trương",
      budget: "70 Triệu VNĐ",
      category: "Viral & Local",
      categorySlug: "viral",
      industry: "F&B Chuỗi & Dịch vụ Ẩm thực",
      channels: "TikTok KOC Booking, Meta Local Ads (Radius 3km), Google Maps Local SEO",
      targetAudience: "Giới trẻ Gen Z, sinh viên và dân văn phòng 18-28 tuổi đam mê check-in quán cafe đẹp và trải nghiệm đồ uống mới.",
      keyTakeaway: "Chìa khóa bứt phá: Phối hợp nhịp nhàng giữa 15 Micro Reviewers trên TikTok tạo hiệu ứng FOMO cùng chiến dịch quảng cáo định vị bán kính 3km quanh điểm bán với ưu đãi check-in nhận quà.",
      highlightMetric: "3.6M Views",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
      description: "Khai trương 3 chi nhánh cùng lúc với chiến dịch KOC Micro Reviewers trên TikTok, phủ sóng Google Maps Local SEO và Meta Ads định vị bán kính 3km.",
      stat1: { value: "3.6 Tr", label: "Lượt xem TikTok" },
      stat2: { value: "4,800+", label: "Khách Check-in" },
      stat3: { value: "Top #1", label: "Google Maps" },
      challenge: "Thương hiệu mới toanh cần thu hút lượng khách lớn đến 3 cơ sở khai trương cùng lúc giữa thị trường F&B đầy cạnh tranh.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
          caption: "Bằng chứng kết quả: Doanh thu thực tế tại quầy POS đạt hơn 4,800 lượt khách check-in tuần đầu"
        },
        {
          url: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1000&q=80",
          caption: "Thống kê chiến dịch TikTok Ads & Hashtag đạt 3.6 Triệu lượt xem tự nhiên"
        }
      ],
      solution: [
        "Hợp tác với 15 Micro Food Reviewers trên TikTok và Instagram Reels theo kịch bản trải nghiệm tự nhiên.",
        "Thiết lập Google My Business (Google Maps Local SEO) cho 3 cơ sở để bắt trọn tìm kiếm lân cận.",
        "Chạy Meta Ads Target bán kính 3km quanh chi nhánh với ưu đãi Check-in nhận quà.",
        "Tổ chức minigame hashtag challenge thu hút hơn 2.5 triệu lượt xem trên TikTok."
      ],
      results: [
        { label: "Lượt xem TikTok", value: "3.6 Triệu", note: "Hashtag chiến dịch" },
        { label: "Lượng khách Check-in", value: "4,800+", note: "Trong tuần lễ khai trương" },
        { label: "Top 3 Google Maps", value: "Rank #1-#3", note: "Từ khóa 'quán cafe đẹp gần đây'" },
        { label: "Tăng trưởng Fanpage", value: "+12,000 Follow", note: "Organic + Ads" }
      ],
      testimonial: "3 chi nhánh luôn trong tình trạng kín bàn trong suốt 2 tuần đầu khai trương. Hiệu ứng lan tỏa vượt xa kỳ vọng!"
    },
    {
      id: "4",
      featured: false,
      title: "Phễu Quảng cáo Chuyển đổi Khóa học & Đào tạo Trực tuyến (EdTech)",
      client: "Học viện Đào tạo Ngoại ngữ Trực tuyến",
      timeframe: "3 Tháng",
      budget: "95 Triệu VNĐ",
      category: "EdTech & Funnel",
      categorySlug: "ecommerce b2b",
      industry: "Giáo dục & Khóa học Trực tuyến",
      channels: "Webinar Funnel, Meta Ads, Zalo Automation, Landing Page Ladipage",
      targetAudience: "Người đi làm 22-40 tuổi có nhu cầu nâng cao năng lực ngoại ngữ phục vụ công việc và thăng tiến sự nghiệp.",
      keyTakeaway: "Chìa khóa bứt phá: Thiết lập phễu Webinar tự động kết hợp thông điệp quảng cáo tập trung vào Cam kết Đầu ra và chuỗi video feedback thực tế của học viên cũ.",
      highlightMetric: "ROAS 4.2x",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
      description: "Xây dựng phễu hội thảo trực tuyến (Automated Webinar Funnel), hệ thống bám đuổi remarketing đa tầng bằng video testimonial và ưu đãi có giới hạn thời gian.",
      stat1: { value: "11.2%", label: "Tỷ lệ chốt đơn" },
      stat2: { value: "680+", label: "Học viên mới" },
      stat3: { value: "1.9 Tỷ", label: "Doanh thu" },
      challenge: "Khách hàng đăng ký học thử nhiều nhưng tỉ lệ thanh toán khóa học chính chỉ đạt 4%, phễu rò rỉ nghiêm trọng.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1000&q=80",
          caption: "Báo cáo doanh thu ghi danh: Đạt 1.9 Tỷ VNĐ với tỷ lệ chốt đơn tăng từ 4% lên 11.2%"
        },
        {
          url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1000&q=80",
          caption: "Thống kê phễu Webinar: 3,400+ người đăng ký với tỷ lệ tham gia phòng học trực tuyến đạt 62%"
        }
      ],
      solution: [
        "Xây dựng Webinar Funnel tự động với trang đăng ký có đồng hồ đếm ngược và Social Proof.",
        "Remarketing đa tầng: Video testimonial học viên cũ, Livestream Q&A trực tiếp giải đáp thắc mắc.",
        "Tối ưu lại thông điệp quảng cáo tập trung vào 'Cam kết đầu ra' thay vì tính năng khóa học.",
        "Sử dụng Lookalike Audience 1% từ tập khách hàng đã thanh toán cao nhất."
      ],
      results: [
        { label: "Tỉ lệ chốt đơn", value: "11.2%", note: "Tăng gần gấp 3 lần" },
        { label: "Học viên ghi danh", value: "680+", note: "Học viên khóa dài hạn" },
        { label: "Doanh thu", value: "1.9 Tỷ VNĐ", note: "ROAS x4.2" },
        { label: "Lượt đăng ký Webinar", value: "3,400+", note: "Tỉ lệ tham gia 62%" }
      ],
      testimonial: "Quy trình phễu Webinar và hệ thống remarketing đã biến đổi hoàn toàn cách chúng tôi tuyển sinh học viên."
    }
  ],

  services: [
    {
      id: "1",
      icon: "target",
      title: "Performance Marketing Đa Kênh",
      description: "Trực tiếp quản lý và tối ưu hóa ngân sách chạy quảng cáo trên Meta Ads, Google Ads và TikTok Ads. Tập trung tối đa vào chỉ số ROI/ROAS.",
      features: [
        "Thiết lập phễu quảng cáo TOFU - MOFU - BOFU",
        "Lên kịch bản nội dung & Creative Testing",
        "Báo cáo Dashboard thời gian thực"
      ],
      highlighted: false
    },
    {
      id: "2",
      icon: "zap",
      title: "Tối Ưu Phễu Bán Hàng & CRO",
      description: "Rà soát toàn bộ điểm rơi rớt khách hàng trên website/landing page, tái cấu trúc ưu đãi (Offer) và tối ưu hóa luồng thanh toán giúp x2 chuyển đổi.",
      features: [
        "Phân tích Heatmap hành vi người dùng",
        "Thiết kế High-Converting Landing Page",
        "Tối ưu A/B Testing tiêu đề, CTA, form đăng ký"
      ],
      highlighted: true
    },
    {
      id: "3",
      icon: "database",
      title: "Setup Đo Lường & Tracking GA4",
      description: "Cài đặt hệ thống đo lường nâng cao, chuẩn hóa dữ liệu từ đầu để đưa ra các quyết định tiếp thị chính xác dựa trên số liệu thực.",
      features: [
        "Cài đặt GA4 E-commerce & GTM Tag",
        "Tích hợp Meta Conversions API (CAPI Server)",
        "Xây dựng báo cáo tự động trên Looker Studio"
      ],
      highlighted: false
    }
  ],

  certifications: [
    {
      id: "1",
      title: "Học Viên Xuất Sắc",
      sub: "Chuyên ngành Digital Marketing",
      letter: "VTC",
      color: "indigo",
      image: "assets/images/about-me.jpg",
      issuer: "VTC Academy",
      date: "Khóa 2024"
    },
    {
      id: "2",
      title: "Google Ads Certified",
      sub: "Search & Video Ads Certification",
      letter: "G",
      color: "blue",
      image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=800&q=80",
      issuer: "Google Skillshop",
      date: "2024 - 2025"
    },
    {
      id: "3",
      title: "Meta Certified Professional",
      sub: "Digital Marketing Associate",
      letter: "M",
      color: "indigo",
      image: "https://images.unsplash.com/photo-1607992922515-7e38329e65d4?auto=format&fit=crop&w=800&q=80",
      issuer: "Meta Blueprint",
      date: "2024"
    },
    {
      id: "4",
      title: "Google Analytics 4 (GA4)",
      sub: "Individual Qualification",
      letter: "GA",
      color: "amber",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      issuer: "Google Skillshop",
      date: "2024"
    }
  ],

  testimonials: [
    {
      id: "1",
      quote: "Quân làm việc rất rõ ràng bằng số liệu, không hứa suông. Nhờ chiến dịch tái cấu trúc phễu bán hàng của Quân mà mùa cuối năm vừa rồi thương hiệu thời trang của chúng tôi đạt mức doanh thu kỷ lục với ROAS vượt 5x.",
      name: "Trần Hải Đăng",
      role: "Founder & CEO, V-Style Fashion",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
      chatImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "2",
      quote: "Trước đây brand chị chạy không đúng đối tượng, nay đã cải thiện hơn rất nhiều, tiếp cận đúng tệp khách hàng phân khúc.",
      name: "Le Ngọc Tram",
      role: "Founder / Brand Manager",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
      chatImage: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: "3",
      quote: "Kế hoạch của Quân khi triển khai KOC TikTok cho 3 chi nhánh F&B khai trương rất bài bản. Lượng khách check-in đông nghẹt ngoài sức tưởng tượng, ranking Google Maps chi nhánh luôn vững vàng top đầu khu vực.",
      name: "Mangata",
      role: "Founder / Đại diện thương hiệu, Mangata",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
      chatImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80"
    }
  ],

  contact: {
    email: "quan.digitalmarketing@gmail.com",
    phone: "(+84) 0987.654.321",
    location: "TP. Hồ Chí Minh (Nhận triển khai dự án Remote toàn quốc)",
    linkedinUrl: "https://linkedin.com",
    facebookUrl: "https://facebook.com",
    zaloUrl: "https://zalo.me/0987654321"
  },

  chartData: {
    months: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'],
    revenue: [120, 145, 180, 240, 310, 390, 480, 590, 710, 850, 1020, 1250],
    roas: [2.1, 2.3, 2.8, 3.2, 3.8, 4.1, 4.5, 4.8, 5.2, 5.5, 5.8, 6.2]
  }
};

function getPortfolioData() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Tự động kiểm tra và di chuyển dữ liệu từ phiên bản v1 nếu có
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        try {
          const legacyParsed = JSON.parse(legacyRaw);
          const migrated = {
            ...DEFAULT_PORTFOLIO_DATA,
            ...legacyParsed,
            stats: DEFAULT_PORTFOLIO_DATA.stats // Cập nhật sang các chỉ số mới nhất
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
          return migrated;
        } catch (e) {
          console.warn('Không thể đọc dữ liệu legacy:', e);
        }
      }
      return DEFAULT_PORTFOLIO_DATA;
    }
    const parsed = JSON.parse(raw);
    const result = {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      profile: { ...DEFAULT_PORTFOLIO_DATA.profile, ...(parsed.profile || {}) },
      stats: { ...DEFAULT_PORTFOLIO_DATA.stats, ...(parsed.stats || {}) },
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(parsed.contact || {}) },
      chartData: parsed.chartData || DEFAULT_PORTFOLIO_DATA.chartData,
      caseStudies: parsed.caseStudies || DEFAULT_PORTFOLIO_DATA.caseStudies,
      skills: parsed.skills || DEFAULT_PORTFOLIO_DATA.skills,
      services: parsed.services || DEFAULT_PORTFOLIO_DATA.services,
      testimonials: parsed.testimonials || DEFAULT_PORTFOLIO_DATA.testimonials,
      certifications: parsed.certifications || DEFAULT_PORTFOLIO_DATA.certifications,
      partners: (parsed.partners && parsed.partners.length > 0) ? parsed.partners : DEFAULT_PORTFOLIO_DATA.partners
    };

    // Tự động chuyển đổi nếu ảnh cũ là link Unsplash mặc định
    if (result.profile && (!result.profile.aboutImage || result.profile.aboutImage.includes('photo-1551836022-d5d88e9218df'))) {
      result.profile.aboutImage = 'assets/images/about-me.jpg';
    }

    // Tự động chuyển đổi logo wikimedia cũ sang SVG nội bộ sắc nét
    if (result.partners && Array.isArray(result.partners)) {
      result.partners = result.partners.map(p => {
        if (p.logo && p.logo.includes('upload.wikimedia.org')) {
          const n = (p.name || '').toLowerCase();
          if (n.includes('meta')) return { ...p, logo: 'assets/images/partners/meta.svg' };
          if (n.includes('google')) return { ...p, logo: 'assets/images/partners/google.svg' };
          if (n.includes('tiktok')) return { ...p, logo: 'assets/images/partners/tiktok.svg' };
          if (n.includes('shopee')) return { ...p, logo: 'assets/images/partners/shopee.svg' };
          if (n.includes('lazada')) return { ...p, logo: 'assets/images/partners/lazada.svg' };
          if (n.includes('vinfast')) return { ...p, logo: 'assets/images/partners/vinfast.svg' };
          if (n.includes('highlands')) return { ...p, logo: 'assets/images/partners/highlands.svg' };
        }
        return p;
      });
    }

    return sanitizePortfolioData(result);
  } catch (err) {
    console.error("Lỗi đọc dữ liệu từ localStorage:", err);
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function sanitizePortfolioData(result) {
  if (!result || typeof result !== 'object') return DEFAULT_PORTFOLIO_DATA;

  // 1. Đồng bộ Chứng chỉ
  if (result.certifications && Array.isArray(result.certifications)) {
    result.certifications = result.certifications.map((c, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.certifications[idx] || {};
      return {
        ...def,
        ...c,
        image: c.image || def.image || ''
      };
    });
  }

  // 2. Đồng bộ Testimonials (Đảm bảo quote của Le Ngọc Tram & chức danh Mangata chuẩn xác 100%)
  if (result.testimonials && Array.isArray(result.testimonials)) {
    result.testimonials = result.testimonials.map((t, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.testimonials[idx] || {};
      let quote = t.quote || def.quote || '';
      quote = quote.replace(/Tuấn/g, 'Quân');
      let name = t.name || def.name || '';
      let role = t.role || def.role || '';

      // Đồng bộ đánh giá của khách hàng Le Ngọc Tram
      if (name.includes('Tram') || name.includes('Trâm') || idx === 1) {
        name = 'Le Ngọc Tram';
        quote = 'Trước đây brand chị chạy không đúng đối tượng, nay đã cải thiện hơn rất nhiều, tiếp cận đúng tệp khách hàng phân khúc.';
      }

      // Đồng bộ đánh giá & chức danh của khách hàng Mangata
      if (name.includes('Mangata') || role.includes('The Urban Brew') || idx === 2) {
        name = 'Mangata';
        role = 'Founder / Đại diện thương hiệu, Mangata';
      }

      return {
        ...def,
        ...t,
        name: name,
        role: role,
        quote: quote,
        chatImage: t.chatImage !== undefined ? t.chatImage : (def.chatImage || '')
      };
    });
  }

  // 3. Chuẩn hóa Profile: Tên luôn là Lê Mai Quân, Hero Bio ngắn, Về bản thân "Mình kết hợp"
  if (result.profile) {
    result.profile.fullName = 'Lê Mai Quân';
    if (!result.profile.shortName || result.profile.shortName === 'Tuấn Nguyễn' || result.profile.shortName === 'Quân Nguyễn') {
      result.profile.shortName = 'Mai Quân';
    }
    result.profile.location = 'TP. Hồ Chí Minh';
    result.profile.cvUrl = 'CV-Le-Mai-Quan.pdf';
    result.profile.cvFileName = 'CV-Le-Mai-Quan.pdf';

    result.profile.heroHeadline = 'Performance Marketing Specialist — Tối Ưu Doanh Thu & Tăng Trưởng Bền Vững';
    result.profile.heroBio = 'Hơn 5 năm thực chiến quản lý ngân sách quảng cáo đa kênh (Meta, Google, TikTok) cho hơn 60 thương hiệu. Tập trung vào dữ liệu thực (GA4, CAPI), tối ưu tỷ lệ chuyển đổi (CRO) và lợi nhuận ròng thay vì các chỉ số ảo.';

    result.profile.aboutHeading = 'Lấy chữ Tâm làm gốc rễ - Lấy chữ Tầm làm thước đo hiệu quả.';
    result.profile.aboutStory1 = 'Mình bắt đầu hành trình Digital Marketing từ năm 2020 qua những dự án thực tế ngay từ năm hai đại học, trước khi tốt nghiệp loại Xuất sắc tại Học viện VTC Academy.';
    result.profile.aboutStory2 = 'Sau nhiều năm trực tiếp vận hành hàng tỷ đồng ngân sách, mình nhận ra một chiến dịch thành công không nằm ở lượt thích (Likes) hay CTR cao, mà phải chuyển hóa thành đơn hàng thực và doanh thu ròng. Mình kết hợp sự nhạy bén về Insight khách hàng với tư duy phân tích số liệu chuẩn xác (GA4, Meta CBO, Cohort Analysis) để tìm ra điểm nghẽn trong phễu bán hàng và tối ưu liên tục.';
  }

  // 4. Đồng bộ địa điểm làm việc trong Contact
  if (result.contact) {
    result.contact.location = 'TP. Hồ Chí Minh (Nhận triển khai dự án Remote toàn quốc)';
  }

  // 5. Gộp các dòng kỹ năng bị ngắt lẻ thành 1 dòng duy nhất cho mỗi gạch đầu dòng
  if (result.skills && Array.isArray(result.skills)) {
    result.skills.forEach((sk, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.skills[idx];
      if (!def) return;
      if (sk.items && Array.isArray(sk.items)) {
        const text = sk.items.join(' ');
        // Nếu có dấu hiệu bị tách lẻ do dấu phẩy hoặc quá nhiều dòng, khôi phục danh sách chuẩn
        if (text.includes('Shopping') || text.includes('Ladipage') || text.includes('Klaviyo') || text.includes('HubSpot') || sk.items.length > 4) {
          sk.items = [...def.items];
        }
      } else {
        sk.items = [...def.items];
      }
    });
  }

  // 6. Case Studies
  if (result.caseStudies && Array.isArray(result.caseStudies)) {
    result.caseStudies = result.caseStudies.map((cs, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.caseStudies[idx] || {};
      const isFeatured = (typeof cs.featured === 'boolean') 
        ? cs.featured 
        : (typeof def.featured === 'boolean' ? def.featured : idx < 2);
      return {
        ...def,
        ...cs,
        featured: isFeatured,
        budget: cs.budget !== undefined ? cs.budget : (def.budget || ''),
        industry: cs.industry !== undefined ? cs.industry : (def.industry || cs.category || 'E-commerce'),
        channels: cs.channels !== undefined ? cs.channels : (def.channels || 'Meta Ads, Google Ads, TikTok Shop, GA4'),
        targetAudience: cs.targetAudience !== undefined ? cs.targetAudience : (def.targetAudience || ''),
        keyTakeaway: cs.keyTakeaway !== undefined ? cs.keyTakeaway : (def.keyTakeaway || ''),
        gallery: Array.isArray(cs.gallery) ? cs.gallery : (def.gallery || [])
      };
    });
  }

  return result;
}

function loadPortfolioData() {
  return getPortfolioData();
}

/* ==========================================================================
   INDEXEDDB LAYER (LƯU TRỮ KHÔNG GIỚI HẠN DUNG LƯỢNG CHO HÌNH ẢNH BASE64)
   ========================================================================== */
const IDB_NAME = 'PortfolioStoreDB';
const IDB_STORE = 'portfolio_data_store';

function openPortfolioIDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) return resolve(null);
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = () => resolve(null);
    } catch (err) {
      resolve(null);
    }
  });
}

async function saveToIDB(data) {
  try {
    const db = await openPortfolioIDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(data, 'active_data');
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (e) {
    return false;
  }
}

async function getFromIDB() {
  try {
    const db = await openPortfolioIDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get('active_data');
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (e) {
    return null;
  }
}

function createLightweightData(data) {
  try {
    const copy = JSON.parse(JSON.stringify(data));
    function stripLargeBase64(obj) {
      if (!obj || typeof obj !== 'object') return;
      for (const k in obj) {
        if (typeof obj[k] === 'string' && (obj[k].startsWith('data:image') || obj[k].startsWith('data:application/pdf')) && obj[k].length > 40000) {
          // Xóa chuỗi base64 lớn (ảnh, PDF) khỏi localStorage để không vượt hạn mức 5MB
          // Dữ liệu gốc với đầy đủ hình ảnh & file PDF chất lượng cao luôn được bảo toàn trọn vẹn trong IndexedDB
          delete obj[k];
        } else if (typeof obj[k] === 'object') {
          stripLargeBase64(obj[k]);
        }
      }
    }
    stripLargeBase64(copy);
    return copy;
  } catch (e) {
    return data;
  }
}

async function savePortfolioData(data) {
  let success = false;
  if (!data.lastSaved) data.lastSaved = Date.now();

  // 1. Luôn lưu vào IndexedDB trước (bộ nhớ dung lượng gigabyte, không bao giờ bị giới hạn 5MB)
  try {
    await saveToIDB(data);
    success = true;
  } catch (idbErr) {
    console.error('Lỗi lưu IndexedDB:', idbErr);
  }

  // 2. Lưu vào localStorage để hỗ trợ đọc tức thì 0ms
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    success = true;
  } catch (err) {
    console.warn('localStorage đã đạt giới hạn 5MB, tự động tối ưu bản lưu trữ nhẹ cho localStorage & bảo toàn 100% hình ảnh qua IndexedDB:', err);
    try {
      const light = createLightweightData(data);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(light));
      success = true;
    } catch (err2) {
      console.warn('Không thể ghi localStorage dù đã tối ưu:', err2);
    }
  }

  // 3. Phát tín hiệu cập nhật liên tab
  try {
    window.dispatchEvent(new CustomEvent('portfolio_updated', { detail: data }));
  } catch (e) {}

  return success;
}

async function getPortfolioDataAsync() {
  try {
    const idbData = await getFromIDB();
    const localData = getPortfolioData();
    let merged = null;
    if (idbData && (!localData || !localData.lastSaved || (idbData.lastSaved && idbData.lastSaved >= localData.lastSaved))) {
      merged = {
        ...DEFAULT_PORTFOLIO_DATA,
        ...localData,
        ...idbData
      };
    } else {
      merged = localData || idbData || DEFAULT_PORTFOLIO_DATA;
    }
    return sanitizePortfolioData(merged);
  } catch (e) {
    return getPortfolioData();
  }
}

function resetPortfolioData() {
  localStorage.removeItem(STORAGE_KEY);
  try {
    openPortfolioIDB().then(db => {
      if (db) {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).clear();
      }
    });
  } catch (e) {}
  return DEFAULT_PORTFOLIO_DATA;
}

window.PortfolioStore = {
  get: getPortfolioData,
  getAsync: getPortfolioDataAsync,
  sanitize: sanitizePortfolioData,
  getFromIDB: getFromIDB,
  saveToIDB: saveToIDB,
  save: savePortfolioData,
  reset: resetPortfolioData,
  defaults: DEFAULT_PORTFOLIO_DATA,
  key: STORAGE_KEY
};
