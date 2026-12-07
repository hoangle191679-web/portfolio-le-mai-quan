/**
 * PORTFOLIO DATA MANAGER
 * Quản lý dữ liệu trung tâm cho Portfolio & Admin Panel
 * Đồng bộ hai chiều giữa admin.html và index.html qua localStorage
 */

const STORAGE_KEY = 'portfolio_custom_data_v2';
const LEGACY_STORAGE_KEY = 'portfolio_custom_data_v1';

const DEFAULT_PORTFOLIO_DATA = {
    "profile":  {
                    "fullName":  "Lê Mai Quân",
                    "shortName":  "Quân",
                    "brandSuffix":  ".Marketing",
                    "subTitle":  "Growth \u0026 Performance",
                    "logoLetter":  "W",
                    "badgeText":  "SẴN SÀNG HỢP TÁC \u0026 NHẬN DỰ ÁN MỚI",
                    "heroHeadline":  "Performance Marketing Specialist — Tối Ưu Doanh Thu \u0026 Tăng Trưởng Bền Vững",
                    "heroBio":  "Hơn 5 năm thực chiến quản lý ngân sách quảng cáo đa kênh (Meta, Google, TikTok) cho hơn 60 thương hiệu. Tập trung vào dữ liệu thực (GA4, CAPI), tối ưu tỷ lệ chuyển đổi (CRO) và lợi nhuận ròng thay vì các chỉ số ảo.",
                    "avatarUrl":  "assets/uploads/profile-avatar.jpg",
                    "location":  "TP. Hồ Chí Minh",
                    "philosophyTitle":  "Mục tiêu cốt lõi",
                    "philosophy":  "Lấy chữ Tâm làm gốc rễ - Lấy chữ Tầm làm thước đo hiệu quả.",
                    "aboutHeading":  "Lấy chữ Tâm làm gốc rễ - Lấy chữ Tầm làm thước đo hiệu quả.",
                    "aboutStory1":  "Mình bắt đầu hành trình Digital Marketing từ năm 2020 qua những dự án thực tế ngay từ năm hai đại học, trước khi tốt nghiệp loại Xuất sắc tại Học viện VTC Academy.",
                    "aboutStory2":  "Sau nhiều năm trực tiếp vận hành hàng tỷ đồng ngân sách, mình nhận ra một chiến dịch thành công không nằm ở lượt thích (Likes) hay CTR cao, mà phải chuyển hóa thành đơn hàng thực và doanh thu ròng. Mình kết hợp sự nhạy bén về Insight khách hàng với tư duy phân tích số liệu chuẩn xác (GA4, Meta CBO, Cohort Analysis) để tìm ra điểm nghẽn trong phễu bán hàng và tối ưu liên tục.",
                    "aboutImage":  "assets/images/about-me.jpg",
                    "aboutBadgeTitle":  "Phương châm làm việc",
                    "aboutBadgeValue":  "Data-Driven \u0026 ROI First",
                    "cvUrl":  "CV-Le-Mai-Quan.pdf",
                    "jobTitle":  "Digital marketing full stack",
                    "cvFileName":  "CV-Le-Mai-Quan.pdf"
                },
    "stats":  {
                  "revenue":  {
                                  "prefix":  "",
                                  "value":  7,
                                  "suffix":  "+ Tỷ",
                                  "label":  "Ad Spend Managed",
                                  "sub":  "Ngân sách quảng cáo đã tối ưu",
                                  "decimals":  0
                              },
                  "roas":  {
                               "prefix":  "-",
                               "value":  40,
                               "suffix":  "%",
                               "label":  "Tối ưu chi phí CPA",
                               "sub":  "Giảm chi phí trên mỗi chuyển đổi",
                               "decimals":  0
                           },
                  "campaigns":  {
                                    "prefix":  "+",
                                    "value":  35,
                                    "suffix":  "%",
                                    "label":  "Tăng trưởng lượng Lead (MQL) trung bình",
                                    "sub":  "Khách hàng tiềm năng",
                                    "decimals":  0
                                },
                  "retention":  {
                                    "prefix":  "",
                                    "value":  88,
                                    "suffix":  "%",
                                    "label":  "Tỉ lệ Khách hàng gia hạn",
                                    "sub":  "Hợp đồng dài hạn trên 6 tháng",
                                    "decimals":  0
                                }
              },
    "partners":  [
                     {
                         "id":  "1793956589573",
                         "name":  "KYNP Super App",
                         "tag":  "App Development / Mobile Tech",
                         "logo":  "assets/uploads/partner-0.jpg",
                         "link":  "https://www.facebook.com/KYNPSuper"
                     },
                     {
                         "id":  "1",
                         "name":  "Ngọc Phước Logistics",
                         "tag":  "B2B - Logistics",
                         "logo":  "assets/uploads/partner-1.jpg",
                         "link":  "https://ngocphuoclogistics.com/"
                     },
                     {
                         "id":  "2",
                         "name":  "Ngọc Anh Pynt Spa",
                         "tag":  "Massage Trị Liệu",
                         "logo":  "assets/uploads/partner-2.jpg",
                         "link":  "https://www.facebook.com/ngocanhpyntspa/"
                     },
                     {
                         "id":  "3",
                         "name":  "TOYS IN ME",
                         "tag":  "Art Toy",
                         "logo":  "assets/uploads/partner-3.jpg",
                         "link":  "https://www.facebook.com/TOYSINME/"
                     },
                     {
                         "id":  "4",
                         "name":  "Galaxy Hotel",
                         "tag":  "Khách Sạn",
                         "logo":  "assets/uploads/partner-4.jpg",
                         "link":  "https://www.facebook.com/galaxyhoteltphcm"
                     },
                     {
                         "id":  "5",
                         "name":  "Mangata",
                         "tag":  "Thời trang",
                         "logo":  "assets/uploads/partner-5.jpg",
                         "link":  "https://www.facebook.com/mangata.vn"
                     },
                     {
                         "id":  "6",
                         "name":  "Qing Florist",
                         "tag":  "Designer flowers",
                         "logo":  "assets/uploads/partner-6.jpg",
                         "link":  "https://www.facebook.com/profile.php?id=61593047402883"
                     },
                     {
                         "id":  "7",
                         "name":  "Pynt Hotel",
                         "tag":  "Khách sạn",
                         "logo":  "assets/uploads/partner-7.jpg",
                         "link":  "https://www.facebook.com/pynthotelvn"
                     },
                     {
                         "id":  "8",
                         "name":  "EmesEscapeRoom",
                         "tag":  "Escape Room",
                         "logo":  "assets/uploads/partner-8.jpg",
                         "link":  "https://www.facebook.com/emesescape"
                     }
                 ],
    "skills":  [
                   {
                       "title":  "Paid Advertising",
                       "desc":  "Triển khai \u0026 mở rộng quy mô quảng cáo đa kênh với chi phí tối ưu nhất.",
                       "icon":  "dollar-sign",
                       "items":  [
                                     "Facebook \u0026 Instagram Ads (Meta CBO)",
                                     "Google Ads (Search, Shopping, Performance Max)",
                                     "TikTok Ads \u0026 TikTok Shop Live Stream Ads",
                                     "Retargeting \u0026 Dynamic Product Ads (DPA)"
                                 ]
                   },
                   {
                       "title":  "SEO \u0026 Inbound Content",
                       "desc":  "Xây dựng lượng khách hàng tự nhiên (Organic) bền vững, không phụ thuộc tiền ads.",
                       "icon":  "search",
                       "items":  [
                                     "Keyword Research \u0026 Intent Mapping",
                                     "SEO On-page, Technical SEO \u0026 Site Architecture",
                                     "Content Cluster \u0026 Pillar Strategy",
                                     "Google Search Console, Ahrefs, SEMrush"
                                 ]
                   },
                   {
                       "title":  "Data \u0026 Analytics",
                       "desc":  "Đo lường từng chuyển đổi, loại bỏ phỏng đoán bằng số liệu cụ thể.",
                       "icon":  "bar-chart-2",
                       "items":  [
                                     "Google Analytics 4 (GA4) Custom Events",
                                     "Google Tag Manager (GTM \u0026 Server-side CAPI)",
                                     "Looker Studio (Dashboard Báo cáo tự động)",
                                     "Hotjar \u0026 Microsoft Clarity (Heatmap phân tích)"
                                 ]
                   },
                   {
                       "title":  "Funnel \u0026 CRO",
                       "desc":  "Tối ưu tỷ lệ chuyển đổi trang đích và tự động hóa chăm sóc khách hàng.",
                       "icon":  "workflow",
                       "items":  [
                                     "Thiết kế Landing Page CRO cao (Ladipage, Webflow)",
                                     "Email Marketing Automation (Klaviyo, Mailchimp)",
                                     "Zalo ZNS \u0026 Chatbot Messenger/Instagram",
                                     "CRM \u0026 Lead Flow (HubSpot, Lark Base)"
                                 ]
                   }
               ],
    "caseStudies":  [
                        {
                            "id":  "1792685504916",
                            "featured":  true,
                            "title":  "Chiến Dịch Tăng Trưởng Khách Hàng Tiềm Năng Pynt Hotel",
                            "client":  "PYNT  HOTEL",
                            "timeframe":  "24 tháng",
                            "budget":  "762.977.525  VNĐ",
                            "category":  "Khách sạn",
                            "categorySlug":  "ecommerce",
                            "industry":  "Khách sạn",
                            "channels":  "Facebook ,Google, Tiktok Ads",
                            "targetAudience":  "Nữ giới 18-34 tuổi tại  TP.HCM \u0026 các đô thị lớn, du lịch, khách sạn , hotel  boutiique, môi quan  hệ hen hò , đính hôn",
                            "keyTakeaway":  "Từ bỏ định dạng quảng cáo \u0027Hard-sell\u0027 truyền thống để tập trung vào tuyến Video bám sát Insight (những gì khách hàng thực sự muốn xem), kết hợp hệ sinh thái phân phối đa kênh (Multi-channel) nhằm tối đa hóa điểm chạm và tỷ lệ chuyển đổi.\nChiến lược nội dung lấy người dùng làm trung tâm (User-centric Content) thay thế cho các clip giới thiệu rập khuôn, cộng hưởng cùng phễu phân phối đa nền tảng để tạo ra luồng tăng trưởng tự nhiên.",
                            "highlightMetric":  "ROAS 4.5x",
                            "image":  "assets/uploads/case-0-cover.png",
                            "description":  "Tối ưu hệ sinh thái đa kênh \u0026 phễu chốt sale cho Pynt Hotel. Hạ CPA, tăng trưởng doanh thu với mốc ROAS 4.5x",
                            "stat1":  {
                                          "value":  "1.5 Tỷ",
                                          "label":  "Doanh thu"
                                      },
                            "stat2":  {
                                          "value":  "-30%",
                                          "label":  "Chi phí / Lead"
                                      },
                            "stat3":  {
                                          "value":  "4.5x",
                                          "label":  "ROAS"
                                      },
                            "challenge":  "Chưa tối ưu đa nền tảng; Content lệch Insight khiến chi phí CPA đắt đỏ. Quy trình chốt sale rườm rà, tạo ra nhiều điểm ma sát (friction) làm tụt tỷ lệ chuyển đổi (CR).\nChưa có hệ thống tracking đo lường và phân loại khách hàng.",
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-0-gal-0.webp",
                                                "caption":  "Trình quản lý quảng cáo Ads Manager: Duy trì chỉ số ROAS trung bình 5.8x"
                                            },
                                            {
                                                "url":  "assets/uploads/case-0-gal-1.webp",
                                                "caption":  "Thiết lập tracking phân loại dữ liệu người dùng"
                                            },
                                            {
                                                "url":  "assets/uploads/case-0-gal-2.webp",
                                                "caption":  "Triển khai đa kênh (Omnichannel)."
                                            }
                                        ],
                            "solution":  [
                                             "Chuyển dịch từ đơn kênh sang hệ sinh thái đa kênh (Omnichannel).",
                                             "Tái cấu trúc chiến lược nội dung dựa trên số liệu thực tế, loại bỏ các chiến dịch đốt tiền không hiệu quả.",
                                             "Chuẩn hóa kịch bản tư vấn (Sales Script)",
                                             "Thiết lập tracking phân loại dữ liệu người dùng, giúp thuật toán của nền tảng học tệp khách hàng chuẩn xác hơn và tối ưu hiệu quả Remarketing."
                                         ],
                            "results":  [
                                            {
                                                "label":  "Doanh thu",
                                                "value":  "1.5 Tỷ",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Chi phí / Lead",
                                                "value":  "-30%",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "ROAS",
                                                "value":  "4.5x",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Rất hài lòng với sự tận tâm và kết quả thực tế mà bạn mang lại!",
                            "process":  [
                                            {
                                                "step":  "Giai đoạn 1",
                                                "title":  "Audit \u0026 Phân tích Dữ liệu GA4",
                                                "desc":  "Đánh giá tài khoản cũ, nhận diện điểm nghẽn tại bước thanh toán và lọc ra top 20% SKU bán chạy nhất."
                                            },
                                            {
                                                "step":  "Giai đoạn 2",
                                                "title":  "A/B Testing Creatives \u0026 Phễu CBO",
                                                "desc":  "Thử nghiệm 25+ mẫu video ngắn UGC, kích hoạt chiến dịch Advantage+ Shopping và bám đuổi bằng ZNS/Email."
                                            },
                                            {
                                                "step":  "Giai đoạn 3",
                                                "title":  "Scaling Ngân Sách x3 Lần",
                                                "desc":  "Mở rộng quy mô ngân sách trong đợt Mega Sale Black Friday, duy trì biên độ lợi nhuận ròng bền vững."
                                            }
                                        ]
                        },
                        {
                            "id":  "1792685503730",
                            "featured":  true,
                            "title":  "Chiến dịch Tăng trưởng Mới App Install",
                            "client":  "KYNP Super App",
                            "timeframe":  "12  Tháng",
                            "budget":  "450 Triệu VNĐ",
                            "category":  "App Development / Mobile Tech",
                            "categorySlug":  "ecommerce",
                            "industry":  "App Development / Mobile Tech",
                            "channels":  "Facebook Ads, Tiktok Ads, Gooogle Ads",
                            "targetAudience":  "• B2C (App Install): Khách du lịch trẻ (20–35 tuổi), cặp đôi, dân văn phòng đi công tác tìm kiếm trải nghiệm đặt phòng, check-in nhanh và săn ưu đãi qua ứng dụng di động. • B2B (Lead Generation): Chủ khách sạn vừa \u0026 nhỏ, homestay, chuỗi lưu trú muốn tối ưu công suất phòng và chuyển đổi số quy trình quản lý.",
                            "keyTakeaway":  "Chìa khóa bứt phá: Thay thế hoàn toàn tư duy quảng cáo tính năng bằng tuyến nội dung trải nghiệm thực tế (UGC/POV), kết hợp chuẩn hóa hạ tầng Attribution Tracking để phân bổ ngân sách theo thời gian thực — vừa tối ưu CPI ở mức thấp nhất, vừa thu hút tệp đối tác B2B chất lượng cao.",
                            "highlightMetric":  "+ 40% KPI",
                            "image":  "assets/uploads/case-1-cover.webp",
                            "description":  "Tối ưu hóa phễu tăng trưởng đa kênh bằng tuyến nội dung trải nghiệm thực tế (UGC/POV) kết hợp chuẩn hóa hạ tầng Attribution Tracking, giúp hạ sâu CPI và đưa lượt cài đặt app vượt 41% KPI đề ra.",
                            "stat1":  {
                                          "value":  "10.000",
                                          "label":  "App Install"
                                      },
                            "stat2":  {
                                          "value":  "-40%",
                                          "label":  "CPA"
                                      },
                            "stat3":  {
                                          "value":  "170",
                                          "label":  "B2B"
                                      },
                            "challenge":  "Nhận diện số 0: Ứng dụng mới gia nhập thị trường, hoàn toàn thiếu định vị và độ nhận biết thương hiệu.\n\nNội dung lối mòn \u0026 thiếu tương tác: Tuyến creative cũ rập khuôn theo dạng animation tính năng khô cứng, đậm mùi quảng cáo, dẫn đến tỷ lệ giữ chân và tỷ lệ click (CTR) rất thấp.\n\nMục tiêu kép với ngân sách giới hạn: Áp lực vừa xây dựng nhận diện thương hiệu (Branding), vừa phải mang lại kết quả thực tế về lượt cài đặt (App Install) lẫn chuyển đổi tệp đối tác (B2B Lead).\n\nThiếu hụt hạ tầng dữ liệu: Hệ thống tracking và đo lường sự kiện chuyển đổi (In-app Event \u0026 Attribution) chưa được thiết lập, gây khó khăn cho việc tối ưu chiến dịch.",
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-1-gal-0.webp",
                                                "caption":  "Báo cáo Google Analytics GA4 \u0026 Search Console: Organic Traffic bứt phá +380% với hơn 45.000 truy cập/tháng"
                                            },
                                            {
                                                "url":  "assets/uploads/case-1-gal-1.webp",
                                                "caption":  "Ảnh chụp màn hình CRM HubSpot: Thu về 420+ Lead B2B hợp lệ (MQL) với chi phí giảm 55%"
                                            },
                                            {
                                                "url":  "assets/uploads/case-1-gal-2.webp",
                                                "caption":  "Giao diện Trang Đích Landing Page tải tài liệu Lead Magnet đạt tỷ lệ điền form 28.5%"
                                            }
                                        ],
                            "solution":  [
                                             "Thiết lập hạ tầng đo lường chuẩn xác: Cài đặt và đồng bộ hệ thống Mobile Measurement Partner (AppsFlyer/Firebase) kết hợp Meta CAPI \u0026 Google App Campaigns, đảm bảo bóc tách rõ ràng chi phí trên từng lượt cài đặt (CPI) và sự kiện đăng ký đối tác (B2B Lead).",
                                             "Chuyển dịch tuyến Creative chạm cảm xúc: Loại bỏ video animation khô cứng; chuyển sang sản xuất nội dung UGC/POV thực tế trải nghiệm đặt phòng nhanh, săn deal lưu trú giờ chót và video phỏng vấn góc nhìn giải pháp cho chủ khách sạn.",
                                             "Tối ưu hóa cấu trúc chiến dịch đa kênh: Phân bổ ngân sách thông minh 70% tập trung App Install qua TikTok \u0026 Meta Ads (tối ưu tệp Gen Z/Millennials thích du lịch) và 30% chạy Lead Gen B2B trên Facebook \u0026 Search (nhắm mục tiêu chủ chuỗi căn hộ, homestay, boutique hotel).",
                                             "Chiến thuật thử nghiệm \u0026 Tối ưu phễu liên tục (A/B Testing): Liên tục kiểm thử các biến thể hook 3 giây đầu, visual ưu đãi độc quyền và landing page đăng ký B2B ngắn gọn để giảm thiểu drop-off rate, đẩy mạnh chuyển đổi tức thì."
                                         ],
                            "results":  [
                                            {
                                                "label":  "App Install",
                                                "value":  "10.000",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "CPA",
                                                "value":  "-40%",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "B2B",
                                                "value":  "170",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Rất hài lòng với sự tận tâm và kết quả thực tế mà bạn mang lại!",
                            "process":  [
                                            {
                                                "step":  "Giai đoạn 1",
                                                "title":  "Nghiên cứu Keyword Nỗi Đau \u0026 Persona",
                                                "desc":  "Khảo sát sâu bài toán quản lý chấm công, tính lương và xây dựng chân dung C-Level."
                                            },
                                            {
                                                "step":  "Giai đoạn 2",
                                                "title":  "Xây dựng Lead Magnet \u0026 Google Search Ads",
                                                "desc":  "Xuất bản bộ tài liệu Excel mẫu chuẩn và chạy Google Search Ads nhóm từ khóa High Intent."
                                            },
                                            {
                                                "step":  "Giai đoạn 3",
                                                "title":  "Tích hợp HubSpot CRM \u0026 Remarketing đa kênh",
                                                "desc":  "Tự động phân loại MQL/SQL, gửi chuỗi email nurturing tự động và chốt lịch demo trực tuyến."
                                            }
                                        ]
                        },
                        {
                            "id":  "1792684715041",
                            "featured":  false,
                            "title":  "Chiến dịch Tăng trưởng khách hàng tiềm năng",
                            "client":  "Mangata",
                            "timeframe":  "12 Tháng",
                            "budget":  "360 Triệu VNĐ",
                            "category":  "Thời trang thiết kế",
                            "categorySlug":  "ecommerce",
                            "industry":  "Thời trang thiết kế",
                            "channels":  "Shopee Ads, Facebook Ads, Tiktok Ads",
                            "targetAudience":  "Nữ 18–27 tuổi tại các đô thị lớn (Gen Z, sáng tạo, văn phòng trẻ). Gu thẩm mỹ cao, mê phong cách feminine/dreamy/playful; mua sắm vì visual, trend và trang phục có tính ",
                            "keyTakeaway":  "Tư duy dựa trên dữ liệu (Data-Driven): Thành công đến từ việc liên tục A/B Testing và mạnh dạn cắt giảm các nhóm quảng cáo kém hiệu quả để dồn ngân sách cho \"winning content\", giúp kiểm soát CPA chặt chẽ.\nChiến lược phễu đa tầng: Sự kết hợp hoàn hảo giữa việc mở rộng phễu (Lookalike/Broad) và bám đuổi (Retargeting) đúng điểm rơi tâm lý khách hàng.",
                            "highlightMetric":  "ROAS 18.3X + 5.1 k KHTN",
                            "image":  "assets/uploads/case-2-cover.webp",
                            "description":  "Tối ưu hóa phễu quảng cáo đa kênh (Meta, TikTok, Shopee Ads) nhắm trúng tệp Gen Z yêu thích thời trang thiết kế, mang lại 5.1K khách hàng tiềm năng, tỷ lệ tăng trưởng đạt +59.9% và bứt phá ROAS 18.3X.",
                            "stat1":  {
                                          "value":  "5.1 K",
                                          "label":  "Khách hàng tiềm năng"
                                      },
                            "stat2":  {
                                          "value":  "+ 59.9%",
                                          "label":  "Tỉ lệ tăng trưởng"
                                      },
                            "stat3":  {
                                          "value":  "18.3X",
                                          "label":  "ROAS"
                                      },
                            "challenge":  "• Tỷ lệ thu thập Khách hàng tiềm năng (KHTN) thấp, chi phí CPA vượt mức mục tiêu.\n• Yêu cầu cấp thiết: Tối ưu hóa chi phí vận hành và nâng cao hiệu quả quảng cáo.",
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-2-gal-0.webp",
                                                "caption":  "Bằng chứng kết quả: đạt hơn 5,100 lượt khách hàng tiềm năng"
                                            },
                                            {
                                                "url":  "assets/uploads/case-2-gal-1.webp",
                                                "caption":  "Thống kê chiến dịch Shoppee Ads Roas 18.3"
                                            }
                                        ],
                            "solution":  [
                                             "Tối ưu kỹ thuật Ads kết hợp đề xuất các \"winning post\" để scale ngân sách.",
                                             "A/B Testing liên tục các định dạng creative (Video ngắn, Carousel, Single Image) để tìm ra thông điệp có tỷ lệ chuyển đổi cao nhất.",
                                             "Cá nhân hóa thông điệp quảng cáo (Personalized Ads) cho từng phân khúc khách hàng mục tiêu (ví dụ: GenZ, khách du lịch, cặp đôi hẹn hò)."
                                         ],
                            "results":  [
                                            {
                                                "label":  "Khách hàng tiềm năng",
                                                "value":  "5.1 K",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Tỉ lệ tăng trưởng",
                                                "value":  "+ 59.9%",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "ROAS",
                                                "value":  "18.3X",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Rất hài lòng với sự tận tâm và kết quả thực tế mà bạn mang lại!",
                            "process":  [
                                            {
                                                "step":  "Giai đoạn 1",
                                                "title":  "Lên Concept \u0026 Tuyển chọn KOC",
                                                "desc":  "Xác lập concept đồ uống đặc trưng và booking 15 Micro Reviewers có gu thẩm mỹ cao."
                                            },
                                            {
                                                "step":  "Giai đoạn 2",
                                                "title":  "Công phá Tuần Lễ Khai Trương",
                                                "desc":  "Đồng loạt lên video viral TikTok, đẩy Meta Ads bán kính 3km và minigame check-in nhận quà."
                                            },
                                            {
                                                "step":  "Giai đoạn 3",
                                                "title":  "Duy trì Tương Tác \u0026 Google Maps SEO",
                                                "desc":  "Tối ưu hồ sơ Google Business lên Top 1 tìm kiếm lân cận và chăm sóc khách hàng quay lại."
                                            }
                                        ]
                        },
                        {
                            "id":  "1792684712822",
                            "featured":  false,
                            "title":  "Chiến dịch Tăng trưởng khách hàng tiềm năng",
                            "client":  "Emes Escape",
                            "timeframe":  "24 Tháng",
                            "budget":  "912 Triệu VNĐ",
                            "category":  "Giải Trí ",
                            "categorySlug":  "ecommerce",
                            "industry":  "Giải Trí - Escape Room",
                            "channels":  "Facebook Ads, Tiktok Ads, Googlep Map Ads",
                            "targetAudience":  "Nam/Nữ 16-35 tuổi tại TP.HCM. Học sinh, sinh viên và nhân viên văn phòng trẻ. Ưa thích cảm giác mạnh, giải mã logic và các trải nghiệm giải trí nhập vai kịch tính. Thường đi theo nhóm (4-8 người) với mục đích xả stress, hẹn hò hoặc team-building gắn kết",
                            "keyTakeaway":  "Chìa khóa bứt phá: Tận dụng đòn bẩy video ngắn viral khai thác bối cảnh nhập vai kinh dị, đi đôi với luồng tư vấn tự động hóa giúp hạ 30% CPA và đạt ROAS 4.5x",
                            "highlightMetric":  "ROAS 4.5x",
                            "image":  "assets/uploads/case-3-cover.webp",
                            "description":  "Tái định vị trải nghiệm nhập vai kinh dị bằng chuỗi video POV viral kết hợp phễu tin nhắn tự động hóa, mang lại 7.7K khách hàng tiềm năng, giảm 25% chi phí/lead và xác lập ROAS 4.5x",
                            "stat1":  {
                                          "value":  "7.7K",
                                          "label":  "Khách hàng tiềm năng"
                                      },
                            "stat2":  {
                                          "value":  "-25%",
                                          "label":  "Chi phí / Lead"
                                      },
                            "stat3":  {
                                          "value":  "4.5x",
                                          "label":  "ROAS"
                                      },
                            "challenge":  "Chi phí chuyển đổi (CPA) rủi ro: Số lượng khách hàng tiềm năng ít, tỷ lệ chốt thấp dẫn đến CPA vọt mức trần.Bất lợi của \"Tân binh\" giá cao: Thương hiệu mới chưa có độ phủ, gặp rào cản lớn khi giành thị phần với các đối thủ lâu đời có lợi thế giá rẻ.Điểm nghẽn thông điệp: Chưa truyền tải được giá trị cốt lõi (USP) để phá bỏ rào cản tâm lý về giá của khách hàng.Đình trệ Content Marketing: Các tuyến nội dung bão hòa. Thị trường chung thiếu các định dạng sáng tạo, đổi mới để thu hút người xem",
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-3-gal-0.webp",
                                                "caption":  "Báo cáo doanh thu ghi danh: Đạt 1.9 Tỷ VNĐ với tỷ lệ chốt đơn tăng từ 4% lên 11.2%"
                                            },
                                            {
                                                "url":  "assets/uploads/case-3-gal-1.webp",
                                                "caption":  "Thống kê phễu Webinar: 3,400+ người đăng ký với tỷ lệ tham gia phòng học trực tuyến đạt 62%"
                                            }
                                        ],
                            "solution":  [
                                             "Tái định vị giá trị trải nghiệm độc bản: Truyền thông mạnh mẽ vào yếu tố \"Immersive Theater\" (nhập vai thực tế có diễn viên/NPC tương tác) và quy mô đầu tư bối cảnh, giúp khách hàng nhận thấy giá vé tương xứng hoàn toàn với trải nghiệm điện ảnh chân thực.",
                                             "Chiến lược Video Content Viral \u0026 POV, Hightlight : Đổi mới định dạng truyền thông bằng chuỗi video ngắn TikTok/Reels khai thác góc nhìn POV giật gân, reaction chân thực của người chơi và cốt truyện ly kỳ (Ngũ Quỷ Hoàn Hồn, Trấn Ân Thi) để tạo viral tự nhiên cho tệp 16–30 tuổi.",
                                             "Khai thác Social Proof \u0026 Đòn bẩy KOC: Hợp tác cùng các nhóm reviewer trải nghiệm và người chơi trẻ chia sẻ cảm nhận sau giờ chơi để xây dựng niềm tin nhanh chóng, vượt qua rào cản thương hiệu mới trên thị trường giải trí."
                                         ],
                            "results":  [
                                            {
                                                "label":  "Khách hàng tiềm năng",
                                                "value":  "7.7K",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Chi phí / Lead",
                                                "value":  "-25%",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "ROAS",
                                                "value":  "4.5x",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Rất hài lòng với sự tận tâm và kết quả thực tế mà bạn mang lại!",
                            "process":  [
                                            {
                                                "step":  "Giai đoạn 1",
                                                "title":  "Tái định vị Giá trị Khóa học",
                                                "desc":  "Xác lập thông điệp cốt lõi \u0027Cam kết nói lưu loát sau 90 ngày\u0027 thay vì liệt kê tính năng bài giảng."
                                            },
                                            {
                                                "step":  "Giai đoạn 2",
                                                "title":  "Xây dựng Phễu Webinar Tự Động",
                                                "desc":  "Thiết lập chuỗi trang đích tối ưu chuyển đổi, tích hợp email và tin nhắn Zalo nhắc lịch tham gia."
                                            },
                                            {
                                                "step":  "Giai đoạn 3",
                                                "title":  "Remarketing Đa Tầng Bám Đuổi",
                                                "desc":  "Chạy video testimonial học viên cũ và đưa ra voucher ưu đãi có thời hạn 48 giờ."
                                            }
                                        ]
                        },
                        {
                            "id":  "1792684711171",
                            "title":  "Chiến dịch Tăng trưởng khách hàng tiềm năng",
                            "client":  "TOYS IN ME",
                            "timeframe":  "24 Tháng",
                            "budget":  "720 Triệu VNĐ",
                            "category":  "Art Toy",
                            "categorySlug":  "ecommerce",
                            "highlightMetric":  "",
                            "image":  "assets/uploads/case-4-cover.webp",
                            "description":  "Giải pháp chiến dịch kép: Tối ưu phễu tin nhắn kết hợp phát triển thương hiệu Instagram bền vững. Đạt lượng tăng trưởng Follow real ấn tượng cùng chi phí chuyển đổi (CPL) tối ưu vượt mong đợi.",
                            "stat1":  {
                                          "value":  "14K",
                                          "label":  "Khách hàng tiềm năng"
                                      },
                            "stat2":  {
                                          "value":  "37.8K",
                                          "label":  "Follow IG"
                                      },
                            "stat3":  {
                                          "value":  "- 28%",
                                          "label":  "CPA"
                                      },
                            "challenge":  "Xây dựng định vị thương hiệu trên Instagram và gia tăng lượng Follow thật (real followers) nhằm thiết lập tệp khách hàng trung thành bền vững; đồng thời hiện thực hóa mục tiêu kép: vừa phát triển giá trị cốt lõi thương hiệu, vừa thúc đẩy tăng trưởng doanh số khách hàng.",
                            "solution":  [
                                             "• Triển khai chiến lược song hành: Kết hợp tối ưu lượt gửi tin nhắn chuyển đổi và thu hút lượt truy cập trang Instagram.",
                                             "• Ứng dụng kỹ thuật A/B Testing liên tục về Target Audience \u0026 Creative để tìm ra nhóm quảng cáo chiến thắng (Winning Ad Sets).",
                                             "• Tối ưu hóa ngân sách và Scale-up các chiến dịch hiệu quả nhằm hạ giá thành mỗi cuộc trò chuyện (CPL) mà vẫn giữ đà tăng trưởng follow."
                                         ],
                            "results":  [
                                            {
                                                "label":  "Khách hàng tiềm năng",
                                                "value":  "14K",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Follow IG",
                                                "value":  "37.8K",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "CPA",
                                                "value":  "- 28%",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Rất hài lòng với sự tận tâm và kết quả thực tế mà bạn mang lại!",
                            "industry":  "Art Toy / Designer Toy",
                            "channels":  "Meta Ads, TikTok Ads",
                            "targetAudience":  "Độ tuổi: 18 – 28 tuổi (tập trung mạnh nhất ở Gen Z và Millennial trẻ).  18 – 22 tuổi (Học sinh cuối cấp, sinh viên): Yêu thích trào lưu, săn tìm nhân vật viral, check-in pop-up, chuộng các dòng Blind Box hoặc phụ kiện custom mức giá vừa phải.  23 – 28 tuổi (Người đi làm, thu nhập ổn định): Có khả năng chi trả cho các mẫu Figure đắt tiền hơn, mua theo series trọn bộ hoặc các dòng mô hình sưu tầm bản quyền (Marvel/ZD Toys, Art Toy giới hạn)",
                            "keyTakeaway":  "• Chiến lược nội dung chạm đúng insight: Xây dựng hệ thống content trực quan, thẩm mỹ cao kết hợp tính tương tác cao trên Instagram để giữ chân người dùng.\n• Tối ưu phễu chuyển đổi kép: Khéo léo điều hướng lượng truy cập từ profile và nội dung tự nhiên sang hệ thống tin nhắn tư vấn (Mess/DM) một cách tự nhiên.\n• Kỹ thuật phân phối quảng cáo thông minh: Ứng dụng A/B Testing liên tục để tinh chỉnh tệp đối tượng, tối ưu chi phí (CPL) và bứt phá lượng follow thật chất lượng.",
                            "process":  [

                                        ],
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-4-gal-0.webp",
                                                "caption":  "Bằng chứng số liệu / Ảnh chụp màn hình tăng trưởng Mess"
                                            },
                                            {
                                                "url":  "assets/uploads/case-4-gal-1.webp",
                                                "caption":  "Bằng chứng số liệu / Ảnh chụp màn hình tăng trưởng Follow IG"
                                            }
                                        ],
                            "featured":  false
                        },
                        {
                            "id":  "1",
                            "title":  "Tăng trưởng Doanh thu Đột phá ",
                            "client":  "Galaxy Hotel",
                            "timeframe":  "4 Tháng (Q3 - Q4)",
                            "budget":  "180 Triệu VNĐ",
                            "category":  "Khách Sạn",
                            "categorySlug":  "ecommerce",
                            "highlightMetric":  "",
                            "image":  "assets/uploads/case-5-cover.webp",
                            "description":  "Tái cấu trúc toàn bộ tài khoản Meta Advantage+ Shopping kết hợp UGC video TikTok và phễu Email Automation cứu giỏ hàng bỏ quên.",
                            "stat1":  {
                                          "value":  "2.8 Lần",
                                          "label":  "Lợi nhuận trên chi tiêu quảng cáo tăng 2.8 lần"
                                      },
                            "stat2":  {
                                          "value":  "67%",
                                          "label":  "Chi phí trên mỗi lượt đặt phòng giảm 67%"
                                      },
                            "stat3":  {
                                          "value":  "3 Lần",
                                          "label":  "Số lượng đặt phòng tăng gấp 3 lần với cùng ngân sách"
                                      },
                            "challenge":  "Đối mặt với thị trường cạnh tranh khốc liệt trong khi nguồn lực In-house Marketing còn mỏng và số lượng nội dung (content) hạn chế.\n\nÁp lực cạnh tranh cao từ thị trường, đi kèm với rào cản về đội ngũ Marketing nội bộ thiếu nhân lực và khan hiếm ý tưởng nội dung.\n\nBài toán đặt ra: Vượt lên thị trường cạnh tranh với nguồn lực In-house và khối lượng nội dung khiêm tốn.",
                            "solution":  [
                                             "Xây dựng mạng lưới KOC/KOL phù hợp với thương hiệu, tái sử dụng nội dung UGC (User-Generated Content) để tối ưu chi phí sản xuất Media.",
                                             "Kết hợp luồng traffic tự nhiên từ kênh của KOC với phễu Performance Ads để bùng nổ chuyển đổi và mang lại tệp khách hàng quy mô lớn."
                                         ],
                            "results":  [
                                            {
                                                "label":  "Lợi nhuận trên chi tiêu quảng cáo tăng 2.8 lần",
                                                "value":  "2.8 Lần",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Chi phí trên mỗi lượt đặt phòng giảm 67%",
                                                "value":  "67%",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "Số lượng đặt phòng tăng gấp 3 lần với cùng ngân sách",
                                                "value":  "3 Lần",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Chiến dịch của bạn đã giúp thương hiệu của chúng tôi mở rộng quy mô đơn hàng gấp 3 lần trong mùa Black Friday mà chi phí không hề bị lãng phí.",
                            "industry":  "Dịch vụ / Khách Sạn",
                            "channels":  "Meta Ads, Google Ads, TikTok Shop, GA4",
                            "targetAudience":  "Nam, Nữ 22-40, TP.HCM \u0026 Hà Nội. Interests: Khách sạn, Traveloka, Agoda, Staycation, Check-in. Behaviors: Frequent travelers, Anniversary. Retargeting: Tệp KH tương tác Fanpage 90 ngày \u0026 Website Pixel. LAL: 1-3% Messaged Page.",
                            "keyTakeaway":  "Bí quyết nằm ở việc tận dụng sức mạnh của UGC (User-Generated Content) từ KOC để thiết lập chuỗi \"Winning Content\" bền vững. Phương pháp này đảm bảo khả năng tiếp cận khách hàng liên tục (Always-on), đồng thời tối ưu hóa chi phí và gia tăng hiệu suất chuyển đổi ROI (Return on Investment).",
                            "process":  [

                                        ],
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-5-gal-0.webp",
                                                "caption":  "Ảnh chụp màn hình kết quả chiến dịch  Winning Content chạy quanh năm"
                                            }
                                        ],
                            "featured":  false
                        },
                        {
                            "id":  "2",
                            "title":  "Chiến dịch Lead Generation B2B \u0026 Ngành Logistics",
                            "client":  "Ngọc Phước Logistics",
                            "timeframe":  "12 Tháng",
                            "budget":  "50 Triệu VNĐ",
                            "category":  "B2B",
                            "categorySlug":  "b2b",
                            "highlightMetric":  "",
                            "image":  "assets/uploads/case-6-cover.webp",
                            "description":  "Chiến lược tiếp thị đa kênh tối ưu hóa phễu tìm kiếm khách hàng B2B (doanh nghiệp XNK cảng biển quy mô lớn) qua Google Search \u0026 Website, kết hợp phát triển thương hiệu và đẩy mạnh tuyển dụng nhân sự logistics chất lượng cao trên Facebook.",
                            "stat1":  {
                                          "value":  "120+",
                                          "label":  "MQL Hợp lệ"
                                      },
                            "stat2":  {
                                          "value":  "-55%",
                                          "label":  "Giá mỗi Lead"
                                      },
                            "stat3":  {
                                          "value":  "28.5%",
                                          "label":  "Tỉ lệ Book Demo"
                                      },
                            "challenge":  "Thách thức kinh doanh: Cạnh tranh cao trong phân khúc dịch vụ cảng biển quy mô lớn; thiếu hụt nguồn B2B Leads chất lượng cao có nhu cầu thực tế và tỷ lệ chốt hợp đồng lớn.\nThách thức nhân sự: Ngành logistics có tỷ lệ biến động nhân sự cao, cần một kênh truyền thông tuyển dụng đủ mạnh và uy tín để thu hút ứng viên phù hợp.",
                            "solution":  [
                                             "Website \u0026 Google Ads: Đóng vai trò phễu chuyển đổi chính, nắm bắt nhu cầu tìm kiếm trực tiếp của các nhà quản trị/thu mua logistics.",
                                             "Facebook: Đóng vai trò xây dựng uy tín thương hiệu (Brand Awareness) kết hợp chiến lược Employer Branding phục vụ tuyển dụng."
                                         ],
                            "results":  [
                                            {
                                                "label":  "MQL Hợp lệ",
                                                "value":  "120+",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Giá mỗi Lead",
                                                "value":  "-55%",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "Tỉ lệ Book Demo",
                                                "value":  "28.5%",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Đội ngũ sales của chúng tôi kín lịch demo liên tục trong 3 tháng qua. Chiến lược Inbound thật sự bền vững và chất lượng.",
                            "industry":  "B2B \u0026 SaaS",
                            "channels":  "Meta Ads, Google Ads",
                            "targetAudience":  "Doanh nghiệp xuất nhập khẩu (XNK), sản xuất \u0026 thương mại quy mô vừa - lớn có nhu cầu vận tải biển, khai báo hải quan và logistics chuỗi cung ứng; Người ra quyết định là Chủ doanh nghiệp, Giám đốc Logistics/Supply Chain, Trưởng phòng Thu mua \u0026 XNK (30 - 55 tuổi) tại TP.HCM \u0026 các tỉnh kinh tế trọng điểm phía Nam.",
                            "keyTakeaway":  "Phân bổ vai trò đa kênh chính xác (Channel-role Allocation): Không dàn trải ngân sách mà tập trung 100% mục tiêu B2B Lead Gen chất lượng cao vào Google Search Ads (đón đầu nhu cầu tìm forwarder/vận tải cảng biển tức thời với bộ từ khóa Long-tail có High-intent), đồng thời biến Facebook thành kênh đòn bẩy Employer Branding – vừa củng cố uy tín thương hiệu trong mắt đối tác lớn, vừa giải quyết triệt để bài toán tuyển dụng nhân tài chuyên môn với chi phí tối ưu.",
                            "process":  [

                                        ],
                            "gallery":  [

                                        ],
                            "featured":  false
                        },
                        {
                            "id":  "3",
                            "title":  "Chiến dịch Tăng mức độ Nhận diện Thương hiệu (Brand Awareness) và Thu hút Khách hàng Tiềm năng (Lead Generation).",
                            "client":  "Ngọc Anh Pynt Spa",
                            "timeframe":  "12 Tháng ",
                            "budget":  "220 Triệu VNĐ",
                            "category":  "Spa Massage Trị Liệu",
                            "categorySlug":  "viral",
                            "highlightMetric":  "4.5x ROAS",
                            "image":  "assets/uploads/case-7-cover.webp",
                            "description":  "Chiến dịch Launching thương hiệu Ngọc Anh Pynt Spa (phân khúc Luxury). Ứng dụng nội dung trải nghiệm ASMR/POV kết hợp chiến thuật phễu lọc Dark Post để tiếp cận chính xác tệp khách hàng C-Level \u0026 giới chơi thể thao cao cấp, tối ưu hóa Qualified Leads.",
                            "stat1":  {
                                          "value":  "4.5x",
                                          "label":  "ROAS"
                                      },
                            "stat2":  {
                                          "value":  "5.200+",
                                          "label":  "Tin Nhắn"
                                      },
                            "stat3":  {
                                          "value":  "-35%",
                                          "label":  "Chi Phí  Tin nhắn"
                                      },
                            "challenge":  "Đưa một thương hiệu mới toanh thuộc phân khúc cao cấp tiếp cận thị trường là một bài toán không dễ. Thách thức lớn nhất của chiến dịch này là làm sao cân bằng hoàn hảo giữa việc \"educate\" thị trường, xây dựng hình ảnh thương hiệu sang trọng, đồng thời vẫn phải tạo ra doanh số bán hàng thực tế.",
                            "solution":  [
                                             "Triển khai đa dạng định dạng nội dung thu hút (Winning Content): POV, ASMR, KOC Review để phủ sóng nhận diện và thu hút phễu khách hàng tiềm năng.",
                                             "Chạy quảng cáo bài viết ẩn (Dark Post) kết hợp định dạng Carousel hiển thị giá nhằm tối ưu hóa việc phân loại và lọc khách hàng chất lượng cao (Qualified Leads)."
                                         ],
                            "results":  [
                                            {
                                                "label":  "ROAS",
                                                "value":  "4.5x",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Tin Nhắn",
                                                "value":  "5.200+",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "Chi Phí  Tin nhắn",
                                                "value":  "-35%",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "3 chi nhánh luôn trong tình trạng kín bàn trong suốt 2 tuần đầu khai trương. Hiệu ứng lan tỏa vượt xa kỳ vọng!",
                            "industry":  "Sức khỏe \u0026 Làm đẹp, B2C",
                            "channels":  "Meta Ads, Tiktok Ads",
                            "targetAudience":  "Nam \u0026 Nữ 25-55 tuổi tại Gò Vấp (+4km). Tệp khách hàng cao cấp (Tổng giám đốc/CEO), đam mê thể thao (Golf, Tennis, Pickleball) và có nhu cầu phục hồi chuyên sâu (Wellness, Stone/Hydro Massage).",
                            "keyTakeaway":  "Chìa khóa bứt phá nằm ở sự kết hợp giữa Nội dung chạm cảm xúc (ASMR, POV) và Chiến thuật phễu lọc lý trí (Dark Post báo giá). Đối với phân khúc Luxury, sự minh bạch và trực diện này không làm mất đi độ sang trọng, ngược lại còn giúp thương hiệu tối ưu ngân sách quảng cáo, tiếp cận đúng tệp khách hàng C-level và giới mộ điệu thể thao cao cấp, biến nhận diện thương hiệu thành doanh thu thực tế ngay trong giai đoạn Launching.",
                            "process":  [

                                        ],
                            "gallery":  [
                                            {
                                                "url":  "assets/uploads/case-7-gal-0.webp",
                                                "caption":  "Bằng chứng số liệu / Ảnh chụp màn hình kết quả chiến dịch"
                                            }
                                        ],
                            "featured":  false
                        },
                        {
                            "id":  "4",
                            "title":  "Tối ưu Hóa Nhận diện Thương hiệu \u0026 Chuyển đổi Khách hàng Tiềm năng",
                            "client":  "Qing Florist",
                            "timeframe":  "6 Tháng",
                            "budget":  "95 Triệu VNĐ",
                            "category":  "Designer Flowers",
                            "categorySlug":  "ecommerce b2b",
                            "highlightMetric":  "",
                            "image":  "assets/uploads/case-8-cover.webp",
                            "description":  "Tái định vị thương hiệu hoa thiết kế cao cấp qua định dạng Carousel Showcase và chiến lược lọc tệp chuyên sâu, loại bỏ hoàn toàn tương tác ảo để bứt phá tỷ lệ chốt đơn và doanh thu.",
                            "stat1":  {
                                          "value":  "11.2%",
                                          "label":  "Tỷ lệ chốt đơn"
                                      },
                            "stat2":  {
                                          "value":  "680+",
                                          "label":  "Học viên mới"
                                      },
                            "stat3":  {
                                          "value":  "1.9 Tỷ",
                                          "label":  "Doanh thu"
                                      },
                            "challenge":  "hương hiệu mới gia nhập phân khúc hoa thiết kế cao cấp (Luxury/Bespoke Florist) với độ nhận diện thấp. Các chiến dịch quảng cáo trước đó thu hút tệp tương tác rác và tài khoản ảo (clone), dẫn đến tỷ lệ chuyển đổi đơn hàng thực tế rất thấp và chi phí tiếp cận khách hàng tiềm năng bị lãng phí",
                            "solution":  [
                                             "Tái định hướng tuyến nội dung tập trung vào tính thẩm mỹ cao cấp (Aesthetic/Bespoke), đẩy mạnh định dạng Carousel Showcase để tôn vinh chi tiết hoa thiết kế độc bản.",
                                             "Tối ưu chiến lược nhắm mục tiêu (Targeting \u0026 Exclusions) theo hành vi chi tiêu và thiết bị cao cấp, loại trừ triệt để tệp tài khoản ảo (clone) nhằm thu hút khách hàng có sức mua thực tế.",
                                             "Triển khai phễu chuyển đổi tin nhắn (Click-to-Messenger/Direct) kết hợp kịch bản tư vấn cá nhân hóa để tăng tỷ lệ chốt đơn giá trị cao (AOV)."
                                         ],
                            "results":  [
                                            {
                                                "label":  "Tỷ lệ chốt đơn",
                                                "value":  "11.2%",
                                                "note":  "Kết quả đo lường"
                                            },
                                            {
                                                "label":  "Học viên mới",
                                                "value":  "680+",
                                                "note":  "Chỉ số thực tế"
                                            },
                                            {
                                                "label":  "Doanh thu",
                                                "value":  "1.9 Tỷ",
                                                "note":  "Tăng trưởng"
                                            }
                                        ],
                            "testimonial":  "Quy trình phễu Webinar và hệ thống remarketing đã biến đổi hoàn toàn cách chúng tôi tuyển sinh học viên.",
                            "industry":  "Floral Design",
                            "channels":  "Meta Ads,",
                            "targetAudience":  "Nữ \u0026 Nam 22–45 tuổi tại TP.HCM \u0026 đô thị lớn; thu nhập khá – cao (A/B class); nhân viên văn phòng cao cấp, quản lý, chủ doanh nghiệp, người yêu nghệ thuật \u0026 lifestyle; có nhu cầu tặng quà tinh tế dịp lễ/kỷ niệm/sinh nhật, hoa chúc mừng đối tác B2B và decor không gian sống",
                            "keyTakeaway":  "Thành công của chiến dịch đến từ việc kết hợp đồng thời hai yếu tố: Visual Content chuẩn gu (định dạng Carousel tôn vinh tính độc bản của hoa thiết kế) và kỹ thuật lọc tệp chuyên sâu (loại trừ tài khoản ảo, siết chặt hành vi chi tiêu cao cấp). Việc chuẩn hóa kịch bản tư vấn tin nhắn tức thì chính là mắt xích cuối cùng giúp biến tệp khách hàng tiềm năng thành các đơn hàng giá trị cao (AOV lớn",
                            "process":  [

                                        ],
                            "gallery":  [

                                        ],
                            "featured":  false
                        }
                    ],
    "services":  [
                     {
                         "id":  "1",
                         "icon":  "target",
                         "title":  "Performance Marketing Đa Kênh",
                         "description":  "Trực tiếp quản lý và tối ưu hóa ngân sách chạy quảng cáo trên Meta Ads, Google Ads và TikTok Ads. Tập trung tối đa vào chỉ số ROI/ROAS.",
                         "features":  [
                                          "Thiết lập phễu quảng cáo TOFU - MOFU - BOFU",
                                          "Lên kịch bản nội dung \u0026 Creative Testing",
                                          "Báo cáo Dashboard thời gian thực"
                                      ],
                         "highlighted":  true
                     },
                     {
                         "id":  "2",
                         "icon":  "zap",
                         "title":  "Tối Ưu Phễu Bán Hàng \u0026 CRO",
                         "description":  "Rà soát toàn bộ điểm rơi rớt khách hàng trên website/landing page, tái cấu trúc ưu đãi (Offer) và tối ưu hóa luồng thanh toán giúp x2 chuyển đổi.",
                         "features":  [
                                          "Phân tích Heatmap hành vi người dùng",
                                          "Thiết kế High-Converting Landing Page",
                                          "Tối ưu A/B Testing tiêu đề, CTA, form đăng ký"
                                      ],
                         "highlighted":  false
                     },
                     {
                         "id":  "3",
                         "icon":  "database",
                         "title":  "Setup Đo Lường \u0026 Tracking GA4",
                         "description":  "Cài đặt hệ thống đo lường nâng cao, chuẩn hóa dữ liệu từ đầu để đưa ra các quyết định tiếp thị chính xác dựa trên số liệu thực.",
                         "features":  [
                                          "Cài đặt GA4 E-commerce \u0026 GTM Tag",
                                          "Tích hợp Meta Conversions API (CAPI Server)",
                                          "Xây dựng báo cáo tự động trên Looker Studio"
                                      ],
                         "highlighted":  false
                     }
                 ],
    "certifications":  [
                           {
                               "id":  "1",
                               "title":  "The Fundamentals of Digital Marketing",
                               "sub":  "Digital Marketing",
                               "letter":  "G",
                               "color":  "blue",
                               "image":  "assets/uploads/cert-0.png",
                               "issuer":  "Google Digital Unlocked",
                               "date":  "Khóa 2022"
                           },
                           {
                               "id":  "2",
                               "title":  "Digital Marketing Foundations",
                               "sub":  "Digital Marketing",
                               "letter":  "M",
                               "color":  "indigo",
                               "image":  "assets/uploads/cert-1.jpg",
                               "issuer":  "LinkedIn Learning",
                               "date":  "2022"
                           },
                           {
                               "id":  "3",
                               "title":  "Certified Digital Marketing Associate",
                               "sub":  "Digital Marketing",
                               "letter":  "GA",
                               "color":  "amber",
                               "image":  "assets/uploads/cert-2.png",
                               "issuer":  "Digital Marketing Institute",
                               "date":  "2024"
                           }
                       ],
    "testimonials":  [
                         {
                             "id":  "1",
                             "quote":  "Đạt mục tiêu kinh doanh, hoàn thành tốt KPI các giai đoạn",
                             "name":  "Trần Hải Đăng",
                             "role":  "Project leader ",
                             "avatar":  "assets/uploads/testi-0-avatar.webp",
                             "chatImage":  "assets/uploads/testi-0-chat.webp"
                         },
                         {
                             "id":  "2",
                             "quote":  "Trước đây brand chị chạy không đúng đối tượng, nay đã cải thiện hơn rất nhiều, tiếp cận đúng tệp khách hàng phân khúc.",
                             "name":  "Le Ngọc Tram",
                             "role":  "Project leader ",
                             "avatar":  "assets/uploads/testi-1-avatar.webp",
                             "chatImage":  "assets/uploads/testi-1-chat.webp"
                         },
                         {
                             "id":  "3",
                             "quote":  "ok ads đang tốt nha !",
                             "name":  "Mangata",
                             "role":  "Founder / Đại diện thương hiệu, Mangata",
                             "avatar":  "assets/uploads/testi-2-avatar.webp",
                             "chatImage":  "assets/uploads/testi-2-chat.webp"
                         }
                     ],
    "contact":  {
                    "email":  "hoangle191679@gmail.com",
                    "phone":  "(+84) 0384.274.652",
                    "location":  "TP. Hồ Chí Minh (Nhận triển khai dự án Remote toàn quốc)",
                    "zaloUrl":  "https://zalo.me/0384274652",
                    "linkedinUrl":  "https://linkedin.com",
                    "facebookUrl":  "https://facebook.com"
                },
    "chartData":  {
                      "months":  [
                                     "Tháng 1",
                                     "Tháng 2",
                                     "Tháng 3",
                                     "Tháng 4",
                                     "Tháng 5",
                                     "Tháng 6",
                                     "Tháng 7",
                                     "Tháng 8",
                                     "Tháng 9",
                                     "Tháng 10",
                                     "Tháng 11",
                                     "Tháng 12"
                                 ],
                      "revenue":  [
                                      120,
                                      145,
                                      180,
                                      240,
                                      310,
                                      390,
                                      480,
                                      590,
                                      710,
                                      850,
                                      1020,
                                      1250
                                  ],
                      "roas":  [
                                   2.1,
                                   2.3,
                                   2.8,
                                   3.2,
                                   3.8,
                                   4.1,
                                   4.5,
                                   4.8,
                                   5.2,
                                   5.5,
                                   5.8,
                                   6.2
                               ]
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

  // 1. Đồng bộ Chứng chỉ (chỉ bổ sung ảnh mặc định nếu trống)
  if (result.certifications && Array.isArray(result.certifications)) {
    result.certifications = result.certifications.map((c, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.certifications[idx] || {};
      return {
        ...def,
        ...c,
        image: c.image !== undefined && c.image !== '' ? c.image : (def.image || '')
      };
    });
  }

  // 2. Đồng bộ Testimonials (giữ nguyên chỉnh sửa của người dùng)
  if (result.testimonials && Array.isArray(result.testimonials)) {
    result.testimonials = result.testimonials.map((t, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.testimonials[idx] || {};
      return {
        ...def,
        ...t,
        name: t.name !== undefined ? t.name : (def.name || ''),
        role: t.role !== undefined ? t.role : (def.role || ''),
        quote: t.quote !== undefined ? t.quote : (def.quote || ''),
        avatar: t.avatar !== undefined && t.avatar !== '' ? t.avatar : (def.avatar || ''),
        chatImage: t.chatImage !== undefined ? t.chatImage : (def.chatImage || '')
      };
    });
  }

  // 3. Bổ sung các trường Profile bị thiếu (không ghi đè dữ liệu người dùng đã chỉnh sửa)
  if (result.profile) {
    const defProf = DEFAULT_PORTFOLIO_DATA.profile;
    result.profile.fullName = result.profile.fullName || defProf.fullName;
    result.profile.shortName = result.profile.shortName || defProf.shortName;
    result.profile.location = result.profile.location || defProf.location;
    result.profile.cvUrl = result.profile.cvUrl || defProf.cvUrl;
    result.profile.cvFileName = result.profile.cvFileName || defProf.cvFileName;
    result.profile.heroHeadline = result.profile.heroHeadline || defProf.heroHeadline;
    result.profile.heroBio = result.profile.heroBio || defProf.heroBio;
    result.profile.aboutHeading = result.profile.aboutHeading || defProf.aboutHeading;
    result.profile.aboutStory1 = result.profile.aboutStory1 || defProf.aboutStory1;
    result.profile.aboutStory2 = result.profile.aboutStory2 || defProf.aboutStory2;
  }

  // 4. Bổ sung địa điểm Contact nếu trống
  if (result.contact) {
    result.contact.location = result.contact.location || DEFAULT_PORTFOLIO_DATA.contact.location;
  }

  // 5. Đảm bảo mảng kỹ năng hợp lệ
  if (result.skills && Array.isArray(result.skills)) {
    result.skills.forEach((sk, idx) => {
      const def = DEFAULT_PORTFOLIO_DATA.skills[idx];
      if (!sk.items || !Array.isArray(sk.items)) {
        sk.items = def ? [...def.items] : [];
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
