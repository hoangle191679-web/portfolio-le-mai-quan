/**
 * DIGITAL MARKETING PORTFOLIO - MAIN JAVASCRIPT
 * Tác giả: Template Portfolio Digital Marketing (Phiên bản Gốc Đẹp & Đầy đủ Tính năng)
 * Hỗ trợ đồng bộ dữ liệu thời gian thực từ Admin CMS
 */

function initPortfolioApp() {
  // 1. Tải và render toàn bộ dữ liệu từ PortfolioStore NGAY LẬP TỨC (0ms)
  renderPortfolioFromStore();

  // 2. Gỡ bỏ lớp Anti-FOUC ngay lập tức, hiển thị trang hoàn chỉnh đã render dữ liệu mới
  const foucEl = document.getElementById('anti-fouc');
  if (foucEl) foucEl.remove();
  if (document.body) {
    document.body.style.opacity = '1';
  }

  // 3. Khởi tạo Icons Lucide
  if (window.lucide) {
    lucide.createIcons();
  }

  // 4. Chuyển đổi Dark / Light Theme
  initThemeToggle();

  // 5. Xử lý Menu Mobile
  initMobileMenu();

  // 6. Đếm số thống kê (Counter Animation)
  initNumberCounters();

  // 7. Lọc danh mục Case Study
  initCaseStudyFilter();

  // 8. Khởi tạo thanh xoay vòng ngang cho các Case Studies tiếp theo
  initCaseStudyCarousel();

  // 9. Modal xem chi tiết Case Study
  initCaseStudyModal();

  // 10. Modal phóng to hình ảnh (Lightbox cho tin nhắn Feedback & Bằng khen)
  initImageLightboxModal();

  // 11. Xử lý gửi Form liên hệ (Giả lập gửi mail & thông báo Toast)
  initContactForm();

  // 12. Nút cuộn về đầu trang (Back to top) & Header shadow
  initScrollFeatures();

  // 13. Kiểm tra đồng bộ từ IndexedDB (phòng khi ảnh dung lượng lớn lưu qua IndexedDB)
  if (window.PortfolioStore) {
    const fetchLatest = window.PortfolioStore.getAsync 
      ? window.PortfolioStore.getAsync() 
      : (window.PortfolioStore.getFromIDB ? window.PortfolioStore.getFromIDB() : Promise.resolve(null));
    fetchLatest.then(idbData => {
      if (idbData && (idbData.caseStudies || idbData.profile)) {
        renderPortfolioFromStore(idbData);
      }
    });
  }

  // 14. Tự động cập nhật ngay lập tức khi bạn bấm "Lưu Thay Đổi" bên trang Admin (Sync real-time cross-tab)
  window.addEventListener('storage', (e) => {
    if (window.PortfolioStore && e.key === window.PortfolioStore.key) {
      renderPortfolioFromStore();
      document.querySelectorAll('.stat-counter').forEach(animateSingleCounter);
    }
  });

  window.addEventListener('portfolio_updated', (e) => {
    if (e.detail) {
      renderPortfolioFromStore(e.detail);
    } else {
      renderPortfolioFromStore();
    }
    document.querySelectorAll('.stat-counter').forEach(animateSingleCounter);
  });
}

// Khởi chạy ngay lập tức khi file script này nạp xong (cuối body), không cần đợi DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioApp);
} else {
  initPortfolioApp();
}

/* ==========================================================================
   RENDER TOÀN BỘ GIAO DIỆN NGUYÊN BẢN TỪ PORTFOLIO STORE
   ========================================================================== */
window.activePortfolioData = null;

function renderPortfolioFromStore(customData) {
  let store = customData || (window.PortfolioStore ? window.PortfolioStore.get() : null);
  if (!store) return;
  if (window.PortfolioStore && window.PortfolioStore.sanitize) {
    store = window.PortfolioStore.sanitize(store);
  }
  window.activePortfolioData = store;

  const { profile, stats, partners, skills, caseStudies, services, certifications, testimonials, contact } = store;

  // 1. Profile & Header & Hero
  if (profile) {
    const pageTitleText = 'Lê Mai Quân | Performance & Growth Marketing';
    document.title = pageTitleText;
    const pageTitleEl = document.getElementById('page-title');
    if (pageTitleEl) pageTitleEl.textContent = pageTitleText;

    setElementText('header-logo-letter', profile.logoLetter || 'Q');
    setElementText('header-short-name', profile.shortName || 'Mai Quân');
    setElementText('header-brand-suffix', profile.brandSuffix || '.Marketing');
    setElementText('header-subtitle', profile.subTitle || 'Growth & Performance');

    setElementText('hero-badge-text', profile.badgeText || 'SẴN SÀNG HỢP TÁC & NHẬN DỰ ÁN MỚI');
    setElementHTML('hero-headline', 'Performance Marketing Specialist — Tối Ưu Doanh Thu & Tăng Trưởng Bền Vững');
    setElementHTML('hero-bio', 'Hơn 5 năm thực chiến quản lý ngân sách quảng cáo đa kênh (Meta, Google, TikTok) cho hơn 60 thương hiệu. Tập trung vào dữ liệu thực (GA4, CAPI), tối ưu tỷ lệ chuyển đổi (CRO) và lợi nhuận ròng thay vì các chỉ số ảo.');
    
    const authorName = 'Lê Mai Quân';
    setElementText('hero-card-fullname', authorName);
    setElementText('hero-card-role', profile.jobTitle || 'Senior Performance Marketer');
    setElementText('hero-card-location', 'TP. Hồ Chí Minh');
    setElementText('hero-card-philosophy', profile.philosophy || '');
    setElementText('hero-card-philosophy-title', profile.philosophyTitle || 'Mục tiêu cốt lõi');
    
    const avatarEl = document.getElementById('hero-card-avatar');
    if (avatarEl) {
      if (profile.avatarUrl) avatarEl.src = profile.avatarUrl;
      avatarEl.alt = authorName;
    }

    setElementHTML('about-heading', 'Lấy chữ Tâm làm gốc rễ - Lấy chữ Tầm làm thước đo hiệu quả.');
    setElementHTML('about-story-1', 'Mình bắt đầu hành trình Digital Marketing từ năm 2020 qua những dự án thực tế ngay từ năm hai đại học, trước khi tốt nghiệp loại Xuất sắc tại Học viện VTC Academy.');
    
    let story2 = profile.aboutStory2 || '';
    story2 = story2.replace(/Tôi kết hợp/g, 'Mình kết hợp').replace(/tôi kết hợp/g, 'mình kết hợp');
    if (!story2 || story2.includes('Sự nhạy bén với Insight') || story2.includes('Tôi kết hợp')) {
      story2 = 'Sau nhiều năm trực tiếp vận hành hàng tỷ đồng ngân sách, mình nhận ra một chiến dịch thành công không nằm ở lượt thích (Likes) hay CTR cao, mà phải chuyển hóa thành đơn hàng thực và doanh thu ròng. Mình kết hợp sự nhạy bén về Insight khách hàng với tư duy phân tích số liệu chuẩn xác (GA4, Meta CBO, Cohort Analysis) để tìm ra điểm nghẽn trong phễu bán hàng và tối ưu liên tục.';
    }
    setElementHTML('about-story-2', story2);

    setElementText('about-badge-title', profile.aboutBadgeTitle || 'Phương châm làm việc');
    setElementText('about-badge-value', profile.aboutBadgeValue || 'Data-Driven & ROI First');
    if (profile.aboutImage) {
      const aboutImgEl = document.getElementById('about-image');
      if (aboutImgEl) aboutImgEl.src = profile.aboutImage;
    }
    setElementText('footer-author-name', authorName);

    // Cập nhật Nút Tải CV (PDF) tại Hero
    const cvLinkEl = document.getElementById('hero-cv-link');
    if (cvLinkEl) {
      const targetCvUrl = (profile.cvUrl && profile.cvUrl !== '#' && profile.cvUrl.trim() !== '') ? profile.cvUrl : 'CV-Le-Mai-Quan.pdf';
      const cvFileName = profile.cvFileName || 'CV-Le-Mai-Quan.pdf';

      cvLinkEl.title = `Tải xuống CV: ${cvFileName}`;
      const isBase64 = targetCvUrl.startsWith('data:');
      
      if (isBase64) {
        cvLinkEl.href = targetCvUrl;
        cvLinkEl.target = '_blank';
        cvLinkEl.setAttribute('download', cvFileName);
        cvLinkEl.onclick = (e) => {
          try {
            const arr = targetCvUrl.split(',');
            const mime = arr[0].match(/:(.*?);/)[1];
            const bstr = atob(arr[1]);
            let n = bstr.length;
            const u8arr = new Uint8Array(n);
            while (n--) {
              u8arr[n] = bstr.charCodeAt(n);
            }
            const blob = new Blob([u8arr], { type: mime });
            const blobUrl = URL.createObjectURL(blob);
            const tempA = document.createElement('a');
            tempA.href = blobUrl;
            tempA.download = cvFileName;
            document.body.appendChild(tempA);
            tempA.click();
            document.body.removeChild(tempA);
            setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
            e.preventDefault();
          } catch (err) {
            // Để trình duyệt tự xử lý mặc định nếu có sự cố Blob
          }
        };
      } else {
        cvLinkEl.href = targetCvUrl;
        cvLinkEl.target = '_blank';
        cvLinkEl.setAttribute('download', cvFileName);
        cvLinkEl.onclick = null;
      }
    }
  }

  // 2. Stats Section
  if (stats) {
    const updateStat = (id, obj) => {
      const valEl = document.getElementById(`stat-${id}-val`);
      const lblEl = document.getElementById(`stat-${id}-lbl`);
      const subEl = document.getElementById(`stat-${id}-sub`);
      if (valEl && obj) {
        valEl.setAttribute('data-target', obj.value);
        valEl.setAttribute('data-prefix', obj.prefix || '');
        valEl.setAttribute('data-suffix', obj.suffix || '');
        valEl.setAttribute('data-decimals', obj.decimals !== undefined ? obj.decimals : '0');
        if (!statsAnimated) {
          valEl.textContent = (obj.prefix || '') + '0' + (obj.suffix || '');
        } else {
          valEl.textContent = (obj.prefix || '') + obj.value + (obj.suffix || '');
        }
      }
      if (lblEl && obj) lblEl.textContent = obj.label;
      if (subEl && obj) subEl.textContent = obj.sub;
    };

    updateStat('revenue', stats.revenue);
    updateStat('roas', stats.roas);
    updateStat('campaigns', stats.campaigns);
    updateStat('retention', stats.retention);
  }

  // 2.5 Partners & Brands Marquee Section
  if (partners && Array.isArray(partners)) {
    const track = document.getElementById('partners-marquee-track');
    if (track) {
      const fallbackMap = {
        meta: 'assets/images/partners/meta.svg',
        facebook: 'assets/images/partners/meta.svg',
        google: 'assets/images/partners/google.svg',
        tiktok: 'assets/images/partners/tiktok.svg',
        shopee: 'assets/images/partners/shopee.svg',
        lazada: 'assets/images/partners/lazada.svg',
        vinfast: 'assets/images/partners/vinfast.svg',
        highlands: 'assets/images/partners/highlands.svg',
        coolmate: 'assets/images/partners/coolmate.svg'
      };

      const getValidLogo = (p) => {
        if (!p.logo || p.logo.includes('upload.wikimedia.org')) {
          const n = (p.name || '').toLowerCase();
          for (const key of Object.keys(fallbackMap)) {
            if (n.includes(key)) return fallbackMap[key];
          }
        }
        return p.logo || '';
      };

      // Nhân đôi danh sách để tạo luồng chạy vô tận liền mạch (seamless infinite loop)
      const combined = [...partners, ...partners];
      track.innerHTML = combined.map(p => {
        const logoSrc = getValidLogo(p);
        return `
          <a href="${p.link && p.link !== '#' ? p.link : 'javascript:void(0)'}" ${p.link && p.link !== '#' ? 'target="_blank" rel="noreferrer"' : ''} class="group flex items-center space-x-4 px-6 py-3.5 rounded-2xl glass-card-dark border border-white/10 hover:border-indigo-500/50 hover:bg-white/[0.08] transition-all shrink-0 shadow-sm">
            <!-- Khung Logo lớn, sáng rõ, giữ nguyên màu sắc gốc -->
            <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/[0.08] border border-white/10 flex items-center justify-center p-2.5 group-hover:scale-105 group-hover:border-indigo-500/40 transition-all duration-300 shadow-sm shrink-0">
              ${logoSrc ? `<img src="${logoSrc}" alt="${p.name}" class="w-full h-full max-w-[46px] max-h-[46px] object-contain transition-transform duration-300" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-flex';"><span class="hidden font-extrabold text-sm sm:text-base text-indigo-400">${p.name ? p.name.substring(0, 2).toUpperCase() : 'CO'}</span>` : `<span class="font-extrabold text-sm sm:text-base text-indigo-400">${p.name ? p.name.substring(0, 2).toUpperCase() : 'CO'}</span>`}
            </div>
            <div class="text-left">
              <div class="text-sm sm:text-base font-bold text-white group-hover:text-indigo-400 transition-colors">${p.name}</div>
              <div class="text-[11px] sm:text-xs text-slate-400 font-medium">${p.tag || 'Đối tác chiến lược'}</div>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  // 3. Skills Section (Phiên bản đầu tiên với 4 màu ấn tượng)
  if (skills && Array.isArray(skills)) {
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer) {
      const colorPalettes = [
        { text: 'text-indigo-400', bg: 'bg-indigo-500/10', borderHover: 'hover:border-indigo-500/40', dot: 'bg-indigo-400' },
        { text: 'text-purple-400', bg: 'bg-purple-500/10', borderHover: 'hover:border-purple-500/40', dot: 'bg-purple-400' },
        { text: 'text-pink-400', bg: 'bg-pink-500/10', borderHover: 'hover:border-pink-500/40', dot: 'bg-pink-400' },
        { text: 'text-emerald-400', bg: 'bg-emerald-500/10', borderHover: 'hover:border-emerald-500/40', dot: 'bg-emerald-400' }
      ];

      skillsContainer.innerHTML = skills.map((sk, idx) => {
        const c = colorPalettes[idx % colorPalettes.length];
        const itemsHtml = (sk.items || []).map(it => `
          <li class="flex items-center space-x-2">
            <span class="w-1.5 h-1.5 rounded-full ${c.dot}"></span>
            <span>${it}</span>
          </li>
        `).join('');

        return `
          <div class="p-6 rounded-2xl glass-card-dark ${c.borderHover} transition-all group space-y-4">
            <div class="w-12 h-12 rounded-xl ${c.bg} ${c.text} flex items-center justify-center group-hover:scale-110 transition-transform">
              <i data-lucide="${sk.icon || 'star'}" class="w-6 h-6"></i>
            </div>
            <h3 class="text-lg font-bold text-white">${sk.title}</h3>
            <p class="text-xs text-slate-400 leading-relaxed">${sk.desc || ''}</p>
            <ul class="space-y-2 text-xs text-slate-300">
              ${itemsHtml}
            </ul>
          </div>
        `;
      }).join('');
    }
  }

  // 4. Case Studies Section: 2 Case Nổi Bật + Thanh Xoay Vòng Ngang cho các Case khác
  if (caseStudies && Array.isArray(caseStudies)) {
    const projectsGrid = document.getElementById('projects-grid');
    const carouselWrapper = document.getElementById('cases-carousel-wrapper');
    const carouselTrack = document.getElementById('cases-carousel-track');

    // Lọc các Case Studies được đánh dấu Nổi Bật (featured: true) từ Trang Quản Trị
    let featuredCases = caseStudies.filter(cs => cs.featured === true);
    // Nếu chưa có case nào được đánh dấu nổi bật, mặc định hiển thị 2 case đầu tiên
    if (featuredCases.length === 0) {
      featuredCases = caseStudies.slice(0, 2);
    }
    // Các Case Studies còn lại sẽ tự động nằm trong thanh xoay vòng ngang
    const otherCases = caseStudies.filter(cs => !featuredCases.some(fc => String(fc.id) === String(cs.id)));

    if (projectsGrid) {
      projectsGrid.className = featuredCases.length === 1 
        ? 'grid grid-cols-1 max-w-2xl mx-auto gap-8' 
        : 'grid grid-cols-1 md:grid-cols-2 gap-8';
      projectsGrid.innerHTML = featuredCases.map((cs, idx) => {
        return `
          <div class="project-card rounded-3xl glass-card-dark border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 group flex flex-col justify-between" data-category="${cs.categorySlug || 'all'}">
            <div>
              <div class="relative h-64 overflow-hidden">
                <img 
                  src="${cs.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'}" 
                  alt="${cs.title}" 
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                >
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
                <div class="absolute top-4 left-4 flex space-x-2">
                  <span class="px-3 py-1 rounded-full text-xs font-bold bg-indigo-600/90 text-white backdrop-blur-md">${cs.category || 'Case Study'}</span>
                  ${cs.highlightMetric ? `<span class="px-3 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">${cs.highlightMetric}</span>` : ''}
                </div>

                <div class="absolute top-4 right-4">
                  <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md flex items-center space-x-1">
                    <span>★ Nổi Bật #${idx + 1}</span>
                  </span>
                </div>
              </div>

              <div class="p-6 sm:p-8 space-y-4">
                <div class="text-xs text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1.5">
                  <span>Khách hàng: <strong class="text-slate-200">${cs.client || ''}</strong></span>
                  <span>•</span>
                  <span>Thời gian: <strong class="text-slate-200">${cs.timeframe || ''}</strong></span>
                  ${cs.budget ? `
                    <span>•</span>
                    <span class="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <i data-lucide="wallet" class="w-3 h-3"></i>
                      <span>Ngân sách: <strong>${cs.budget}</strong></span>
                    </span>
                  ` : ''}
                </div>

                <h3 class="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                  ${cs.title}
                </h3>

                <p class="text-slate-300 text-sm line-clamp-2">
                  ${cs.description || ''}
                </p>

                <!-- Thống kê nổi bật của dự án -->
                <div class="grid grid-cols-3 gap-2 py-3 border-y border-white/5">
                  <div class="text-center">
                    <div class="text-lg font-bold text-indigo-400">${cs.stat1?.value || '-'}</div>
                    <div class="text-[11px] text-slate-400">${cs.stat1?.label || 'Chỉ số 1'}</div>
                  </div>
                  <div class="text-center border-x border-white/5">
                    <div class="text-lg font-bold text-emerald-400">${cs.stat2?.value || '-'}</div>
                    <div class="text-[11px] text-slate-400">${cs.stat2?.label || 'Chỉ số 2'}</div>
                  </div>
                  <div class="text-center">
                    <div class="text-lg font-bold text-pink-400">${cs.stat3?.value || '-'}</div>
                    <div class="text-[11px] text-slate-400">${cs.stat3?.label || 'Chỉ số 3'}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="px-6 sm:px-8 pb-6">
              <button type="button" class="view-case-study-btn w-full py-3 rounded-xl border border-white/10 hover:border-indigo-500 bg-white/5 hover:bg-indigo-600/20 text-white text-sm font-semibold flex items-center justify-center space-x-2 transition-all" data-id="${cs.id}">
                <span>Xem chi tiết chiến dịch & Chiến lược</span>
                <i data-lucide="external-link" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    if (carouselWrapper && carouselTrack) {
      if (otherCases.length > 0) {
        carouselWrapper.classList.remove('hidden');
        carouselTrack.innerHTML = otherCases.map((cs) => {
          return `
            <div class="carousel-card project-card w-[320px] sm:w-[360px] shrink-0 snap-start rounded-2xl glass-card-dark border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-300 group flex flex-col justify-between" data-category="${cs.categorySlug || 'all'}">
              <div>
                <div class="relative h-44 overflow-hidden">
                  <img 
                    src="${cs.image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'}" 
                    alt="${cs.title}" 
                    class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  >
                  <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  <div class="absolute top-3 left-3 flex space-x-1.5">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-600/90 text-white backdrop-blur-md">${cs.category || 'Case Study'}</span>
                    ${cs.highlightMetric ? `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/80 text-emerald-400 border border-emerald-500/30 backdrop-blur-md">${cs.highlightMetric}</span>` : ''}
                  </div>
                </div>

                <div class="p-5 space-y-3">
                  <div class="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                    <span class="truncate max-w-[130px] text-slate-300"><strong>${cs.client || ''}</strong></span>
                    <span>•</span>
                    <span>${cs.timeframe || ''}</span>
                    ${cs.budget ? `
                      <span>•</span>
                      <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 whitespace-nowrap">
                        Ngân sách: <strong class="ml-1">${cs.budget}</strong>
                      </span>
                    ` : ''}
                  </div>

                  <h4 class="text-base font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
                    ${cs.title}
                  </h4>

                  <p class="text-slate-300 text-xs line-clamp-2">
                    ${cs.description || ''}
                  </p>

                  <!-- Compact KPIs -->
                  <div class="grid grid-cols-3 gap-1.5 py-2 border-y border-white/5 text-center">
                    <div>
                      <div class="text-sm font-bold text-indigo-400">${cs.stat1?.value || '-'}</div>
                      <div class="text-[9px] text-slate-400 truncate">${cs.stat1?.label || 'Chỉ số 1'}</div>
                    </div>
                    <div class="border-x border-white/5">
                      <div class="text-sm font-bold text-emerald-400">${cs.stat2?.value || '-'}</div>
                      <div class="text-[9px] text-slate-400 truncate">${cs.stat2?.label || 'Chỉ số 2'}</div>
                    </div>
                    <div>
                      <div class="text-sm font-bold text-pink-400">${cs.stat3?.value || '-'}</div>
                      <div class="text-[9px] text-slate-400 truncate">${cs.stat3?.label || 'Chỉ số 3'}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="px-5 pb-5 pt-1">
                <button type="button" class="view-case-study-btn w-full py-2.5 rounded-xl border border-white/10 hover:border-indigo-500 bg-white/5 hover:bg-indigo-600/20 text-white text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all" data-id="${cs.id}">
                  <span>Xem chi tiết</span>
                  <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
          `;
        }).join('');
      } else {
        carouselWrapper.classList.add('hidden');
      }
    }

    initCaseStudyCarousel();
  }

  // 5. Services Section (Phiên bản đầu tiên với gói nổi bật viền tím)
  if (services && Array.isArray(services)) {
    const servicesContainer = document.getElementById('services-container');
    if (servicesContainer) {
      servicesContainer.innerHTML = services.map(svc => {
        const isHighlight = svc.highlighted;
        const borderClass = isHighlight ? 'border-2 border-indigo-500 shadow-2xl shadow-indigo-500/20 relative' : 'border border-white/10 hover:border-indigo-500/50';
        const iconBg = isHighlight ? 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-indigo-500/10 text-indigo-400';
        const btnClass = isHighlight ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/30' : 'bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/20';

        const featuresHtml = (svc.features || []).map(f => `
          <li class="flex items-center space-x-2">
            <i data-lucide="check" class="w-3.5 h-3.5 ${isHighlight ? 'text-emerald-400' : 'text-indigo-400'}"></i>
            <span>${f}</span>
          </li>
        `).join('');

        return `
          <div class="p-8 rounded-3xl glass-card-dark ${borderClass} transition-all space-y-6 flex flex-col justify-between">
            ${isHighlight ? `<div class="absolute -top-3.5 right-6 px-3.5 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-[10px] font-bold uppercase tracking-wider">Được chọn nhiều nhất</div>` : ''}
            <div class="space-y-4">
              <div class="w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center">
                <i data-lucide="${svc.icon || 'zap'}" class="w-7 h-7"></i>
              </div>
              <h3 class="text-xl font-bold text-white">${svc.title}</h3>
              <p class="text-slate-400 text-xs sm:text-sm leading-relaxed">${svc.description}</p>
              <ul class="space-y-2 text-xs text-slate-300 pt-2 border-t border-white/5">
                ${featuresHtml}
              </ul>
            </div>
            <a href="#contact" class="w-full py-3 rounded-xl ${btnClass} text-center text-xs font-semibold transition-all">Tư vấn gói này ngay →</a>
          </div>
        `;
      }).join('');
    }
  }

  // 6. Certifications Section
  if (certifications && Array.isArray(certifications)) {
    const certsContainer = document.getElementById('certifications-container');
    if (certsContainer) {
      certsContainer.innerHTML = certifications.map(c => {
        const hasImg = Boolean(c.image);
        return `
          <div class="p-4 sm:p-5 rounded-2xl glass-card-dark border border-white/5 text-center space-y-3.5 hover:border-indigo-500/40 transition-all flex flex-col justify-between group">
            <div class="space-y-3">
              <!-- Ảnh Bằng Khen / Chứng Nhận hoặc Ký tự đại diện -->
              ${hasImg ? `
                <div class="relative cursor-pointer group/cert rounded-xl overflow-hidden border border-white/10 hover:border-indigo-500/60 bg-slate-950/80 transition-all shadow-md" onclick="openImageLightbox('${c.image}', 'Bằng khen & Chứng nhận: ${c.title} - ${c.sub || ''}')">
                  <img src="${c.image}" alt="${c.title}" class="w-full h-32 sm:h-36 object-cover object-top group-hover/cert:scale-105 transition-transform duration-300">
                  <div class="absolute inset-0 bg-slate-950/50 opacity-0 group-hover/cert:opacity-100 transition-opacity flex items-center justify-center">
                    <span class="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-[11px] font-bold flex items-center space-x-1 shadow-lg">
                      <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i>
                      <span>Xem Bằng Khen</span>
                    </span>
                  </div>
                </div>
              ` : `
                <div class="w-14 h-14 mx-auto rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-black text-2xl border border-indigo-500/20 group-hover:scale-105 transition-transform">${c.letter || '★'}</div>
              `}

              <div>
                <h4 class="font-bold text-sm sm:text-base text-white group-hover:text-indigo-400 transition-colors">${c.title}</h4>
                <p class="text-[11px] sm:text-xs text-slate-400 mt-1">${c.sub || ''}</p>
                ${c.issuer || c.date ? `
                  <div class="text-[10px] text-indigo-400 font-semibold mt-1.5 flex items-center justify-center space-x-1">
                    <i data-lucide="award" class="w-3 h-3 inline"></i>
                    <span>${c.issuer || ''} ${c.date ? '• ' + c.date : ''}</span>
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 7. Testimonials Section
  if (testimonials && Array.isArray(testimonials)) {
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
      testimonialsContainer.innerHTML = testimonials.map(t => {
        const hasChat = Boolean(t.chatImage);
        return `
          <div class="p-6 sm:p-7 rounded-3xl glass-card-dark border border-white/10 space-y-5 flex flex-col justify-between hover:border-indigo-500/40 transition-all group">
            <div class="space-y-3.5">
              <div class="flex items-center justify-between">
                <div class="flex text-amber-400 space-x-1 text-sm">★★★★★</div>
                ${hasChat ? `
                  <span class="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>Đã xác thực tin nhắn</span>
                  </span>
                ` : ''}
              </div>

              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                "${t.quote}"
              </p>

              <!-- Ảnh chụp màn hình tin nhắn / feedback khách hàng -->
              ${hasChat ? `
                <div class="pt-2">
                  <div class="text-[11px] font-semibold text-indigo-400 mb-1.5 flex items-center justify-between">
                    <span class="flex items-center space-x-1">
                      <i data-lucide="message-square" class="w-3.5 h-3.5"></i>
                      <span>Ảnh chụp tin nhắn phản hồi:</span>
                    </span>
                    <span class="text-[10px] text-slate-400">Bấm để phóng to 🔍</span>
                  </div>
                  <div class="cursor-pointer group/chat relative rounded-2xl overflow-hidden border border-white/10 hover:border-indigo-500/50 bg-slate-950/80 transition-all" onclick="openImageLightbox('${t.chatImage}', 'Tin nhắn phản hồi từ ${t.name} (${t.role})')">
                    <img src="${t.chatImage}" alt="Tin nhắn phản hồi từ ${t.name}" class="w-full h-36 sm:h-44 object-cover object-top group-hover/chat:scale-105 transition-transform duration-300">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent flex items-end p-2.5 opacity-90 group-hover/chat:opacity-100 transition-opacity">
                      <span class="px-2.5 py-1 rounded-lg bg-indigo-600/90 backdrop-blur-sm text-[10px] font-bold text-white flex items-center space-x-1 shadow-md">
                        <i data-lucide="zoom-in" class="w-3 h-3"></i>
                        <span>Xem ảnh hội thoại đầy đủ</span>
                      </span>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>

            <div class="flex items-center space-x-3 pt-4 border-t border-white/5">
              <img src="${t.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80'}" alt="${t.name}" class="w-10 h-10 rounded-full object-cover ring-2 ring-indigo-500/30">
              <div>
                <div class="font-bold text-sm text-white group-hover:text-indigo-300 transition-colors">${t.name}</div>
                <div class="text-xs text-slate-400">${t.role}</div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // 8. Contact Section
  if (contact) {
    setElementText('contact-email-text', contact.email || '');
    setElementHref('contact-email-link', `mailto:${contact.email || ''}`);
    setElementHref('contact-email-link-2', `mailto:${contact.email || ''}`);
    
    setElementText('contact-phone-text', contact.phone || '');
    setElementHref('contact-phone-link', `tel:${(contact.phone || '').replace(/[^0-9+]/g, '')}`);
    
    setElementText('contact-location-text', contact.location || '');

    setElementHref('social-link-linkedin', contact.linkedinUrl || 'https://linkedin.com');
    setElementHref('social-link-facebook', contact.facebookUrl || 'https://facebook.com');
    setElementHref('social-link-zalo', contact.zaloUrl || 'https://zalo.me');
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

function setElementText(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined) el.textContent = val;
}

function setElementHTML(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined) el.innerHTML = val;
}

function setElementHref(id, url) {
  const el = document.getElementById(id);
  if (el && url) el.href = url;
}

/* ==========================================================================
   THEME TOGGLE (DARK / LIGHT MODE)
   ========================================================================== */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIconDark = document.getElementById('theme-icon-dark');
  const themeIconLight = document.getElementById('theme-icon-light');

  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (savedTheme === 'light' || (!savedTheme && !prefersDark)) {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('bg-mesh-dark', 'text-slate-100');
    document.body.classList.add('bg-mesh-light', 'text-slate-800');
    if (themeIconDark) themeIconDark.classList.add('hidden');
    if (themeIconLight) themeIconLight.classList.remove('hidden');
  } else {
    document.documentElement.classList.add('dark');
    document.body.classList.add('bg-mesh-dark', 'text-slate-100');
    document.body.classList.remove('bg-mesh-light', 'text-slate-800');
    if (themeIconDark) themeIconDark.classList.remove('hidden');
    if (themeIconLight) themeIconLight.classList.add('hidden');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      
      if (isDark) {
        localStorage.setItem('theme', 'dark');
        document.body.classList.add('bg-mesh-dark', 'text-slate-100');
        document.body.classList.remove('bg-mesh-light', 'text-slate-800');
        if (themeIconDark) themeIconDark.classList.remove('hidden');
        if (themeIconLight) themeIconLight.classList.add('hidden');
      } else {
        localStorage.setItem('theme', 'light');
        document.body.classList.remove('bg-mesh-dark', 'text-slate-100');
        document.body.classList.add('bg-mesh-light', 'text-slate-800');
        if (themeIconDark) themeIconDark.classList.add('hidden');
        if (themeIconLight) themeIconLight.classList.remove('hidden');
      }
      
      if (window.lucide) lucide.createIcons();
    });
  }
}

/* ==========================================================================
   MOBILE MENU
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuLinks = document.querySelectorAll('.mobile-nav-link');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }
}

/* ==========================================================================
   COUNTER ANIMATION (HIỆU ỨNG SỐ CHẠY TĂNG DẦN MƯỢT MÀ)
   ========================================================================== */
let statsAnimated = false;

function animateSingleCounter(counter) {
  if (!counter) return;
  let target = parseFloat(counter.getAttribute('data-target') || '0');
  let prefix = counter.getAttribute('data-prefix') || '';
  const suffix = counter.getAttribute('data-suffix') || '';
  const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);

  // Chuẩn hóa tiền tố và giá trị mục tiêu
  if (target < 0 && !prefix) {
    prefix = '-';
    target = Math.abs(target);
  } else if (target < 0 && prefix === '-') {
    target = Math.abs(target);
  }

  const duration = 1800; // Thời gian chạy mượt mà 1.8 giây
  const startTime = performance.now();
  const startVal = 0;

  // Easing hàm mũ mượt mà giảm tốc khi về đích
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeOutCubic(progress);
    const current = startVal + (target - startVal) * eased;

    counter.textContent = prefix + current.toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      counter.textContent = prefix + target.toFixed(decimals) + suffix;
    }
  }

  requestAnimationFrame(frame);
}

function initNumberCounters() {
  const statsSection = document.getElementById('stats-section');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        const counters = document.querySelectorAll('.stat-counter');
        counters.forEach(counter => animateSingleCounter(counter));
        observer.unobserve(statsSection);
      }
    });
  }, { threshold: 0.15 });

  observer.observe(statsSection);
}

/* ==========================================================================
   CASE STUDY FILTER
   ========================================================================== */
function initCaseStudyFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-indigo-600', 'text-white', 'shadow-lg', 'shadow-indigo-500/25');
        b.classList.add('text-slate-400', 'hover:text-indigo-400');
      });
      btn.classList.add('bg-indigo-600', 'text-white', 'shadow-lg', 'shadow-indigo-500/25');
      btn.classList.remove('text-slate-400', 'hover:text-indigo-400');

      const filterValue = btn.getAttribute('data-filter');
      const projectCards = document.querySelectorAll('.project-card');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || category === filterValue || category.includes(filterValue)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });

      // Kiểm tra thanh xoay vòng nếu không có dự án nào phù hợp với bộ lọc thì ẩn tạm thời
      const carouselWrapper = document.getElementById('cases-carousel-wrapper');
      const carouselTrack = document.getElementById('cases-carousel-track');
      if (carouselWrapper && carouselTrack) {
        setTimeout(() => {
          let visibleCount = 0;
          carouselTrack.querySelectorAll('.carousel-card').forEach(c => {
            if (c.style.display !== 'none') visibleCount++;
          });
          if (visibleCount === 0) {
            carouselWrapper.style.display = 'none';
          } else {
            carouselWrapper.style.display = '';
          }
        }, 300);
      }
    });
  });
}

/* ==========================================================================
   CASE STUDY HORIZONTAL CAROUSEL (THANH TRƯỢT XOAY VÒNG CHO CÁC CASE KHÁC)
   ========================================================================== */
function initCaseStudyCarousel() {
  const track = document.getElementById('cases-carousel-track');
  const prevBtn = document.getElementById('carousel-prev-btn');
  const nextBtn = document.getElementById('carousel-next-btn');

  if (!track || !prevBtn || !nextBtn) return;

  // Sử dụng replaceChild để tránh gán nhiều listener khi render lại từ Admin
  const newPrev = prevBtn.cloneNode(true);
  const newNext = nextBtn.cloneNode(true);
  prevBtn.parentNode.replaceChild(newPrev, prevBtn);
  nextBtn.parentNode.replaceChild(newNext, nextBtn);

  const scrollStep = 384; // Thẻ 360px + gap 24px

  newPrev.addEventListener('click', () => {
    track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
  });

  newNext.addEventListener('click', () => {
    track.scrollBy({ left: scrollStep, behavior: 'smooth' });
  });

  const checkScroll = () => {
    newPrev.disabled = track.scrollLeft <= 10;
    newNext.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
  };

  track.addEventListener('scroll', checkScroll, { passive: true });
  setTimeout(checkScroll, 200);
}

/* ==========================================================================
   CASE STUDY MODAL DETAILS (DỰA TRÊN DỮ LIỆU STORE)
   ========================================================================== */
function initCaseStudyModal() {
  const modal = document.getElementById('case-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  if (!modal) return;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-case-study-btn');
    if (!btn) return;

    e.preventDefault();
    const id = btn.getAttribute('data-id');
    const store = window.activePortfolioData || (window.PortfolioStore ? window.PortfolioStore.get() : null);
    const caseStudies = store?.caseStudies || [];
    const data = caseStudies.find(c => String(c.id) === String(id));
    if (!data) return;

    // 1. Tiêu đề & Thông tin cơ bản
    document.getElementById('modal-title').textContent = data.title || '';
    document.getElementById('modal-client').textContent = data.client || '';
    document.getElementById('modal-timeframe').textContent = data.timeframe || '';
    document.getElementById('modal-budget').textContent = data.budget || '';
    document.getElementById('modal-category').textContent = data.category || 'Case Study';
    
    const industryEl = document.getElementById('modal-industry');
    if (industryEl) industryEl.textContent = data.industry || data.category || 'E-commerce';
    const industryBadge = document.getElementById('modal-industry-badge');
    if (industryBadge) industryBadge.textContent = data.industry || data.category || 'Performance Marketing';

    document.getElementById('modal-image').src = data.image || '';
    document.getElementById('modal-challenge').textContent = data.challenge || '';

    // 2. Kênh & Công cụ triển khai (Channels)
    const channelsWrapper = document.getElementById('modal-channels-wrapper');
    const channelsContainer = document.getElementById('modal-channels');
    if (channelsContainer) {
      channelsContainer.innerHTML = '';
      const rawChannels = data.channels || 'Meta Ads, Google Ads, TikTok Shop, GA4';
      const channelList = Array.isArray(rawChannels) 
        ? rawChannels 
        : String(rawChannels).split(',').map(s => s.trim()).filter(Boolean);
      
      if (channelList.length > 0) {
        if (channelsWrapper) channelsWrapper.style.display = 'block';
        channelList.forEach(ch => {
          const pill = document.createElement('span');
          pill.className = 'inline-flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold';
          pill.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-indigo-400"></span><span>${ch}</span>`;
          channelsContainer.appendChild(pill);
        });
      } else if (channelsWrapper) {
        channelsWrapper.style.display = 'none';
      }
    }

    // 3. Chân dung khách hàng mục tiêu (Target Audience)
    const audienceWrapper = document.getElementById('modal-audience-wrapper');
    const audienceEl = document.getElementById('modal-audience');
    if (audienceEl) {
      if (data.targetAudience) {
        if (audienceWrapper) audienceWrapper.style.display = 'block';
        audienceEl.textContent = data.targetAudience;
      } else if (audienceWrapper) {
        audienceWrapper.style.display = 'none';
      }
    }

    // 4. Giải pháp thực thi (Solutions)
    const solutionList = document.getElementById('modal-solutions');
    solutionList.innerHTML = '';
    (data.solution || []).forEach(sol => {
      const li = document.createElement('li');
      li.className = 'flex items-start space-x-2 text-xs sm:text-sm text-slate-300';
      li.innerHTML = `
        <span class="text-emerald-400 font-bold mt-0.5">✓</span>
        <span>${sol}</span>
      `;
      solutionList.appendChild(li);
    });

    // 5. Chìa khóa bứt phá (Key Takeaway)
    const takeawayWrapper = document.getElementById('modal-takeaway-wrapper');
    const takeawayEl = document.getElementById('modal-takeaway');
    if (takeawayEl) {
      const takeawayText = data.keyTakeaway || (data.description ? `Điểm mấu chốt tạo nên tăng trưởng: ${data.description}` : '');
      if (takeawayText) {
        if (takeawayWrapper) takeawayWrapper.style.display = 'block';
        takeawayEl.textContent = takeawayText;
      } else if (takeawayWrapper) {
        takeawayWrapper.style.display = 'none';
      }
    }

    // 6. Kết quả đo lường (Measurable KPIs)
    const resultsContainer = document.getElementById('modal-results');
    resultsContainer.innerHTML = '';
    (data.results || []).forEach(res => {
      const card = document.createElement('div');
      card.className = 'p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center';
      card.innerHTML = `
        <div class="text-xl md:text-2xl font-extrabold text-indigo-400">${res.value}</div>
        <div class="text-xs font-semibold text-slate-200 mt-0.5">${res.label}</div>
        <div class="text-[11px] text-slate-400 mt-1">${res.note || ''}</div>
      `;
      resultsContainer.appendChild(card);
    });

    // 8. HÌNH ẢNH MINH HỌA & BẰNG CHỨNG THỰC TẾ (Proof & Visual Gallery)
    const galleryWrapper = document.getElementById('modal-gallery-wrapper');
    const galleryGrid = document.getElementById('modal-gallery-grid');
    if (galleryGrid) {
      galleryGrid.innerHTML = '';
      
      const defaultGallery = [
        {
          url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
          caption: "Báo cáo Dashboard: Tăng trưởng doanh thu và đơn hàng thực tế"
        },
        {
          url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
          caption: "Bằng chứng Trình quản lý quảng cáo Ads Manager: Duy trì chỉ số ROAS vượt trội"
        },
        {
          url: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80",
          caption: "Mẫu Creative UGC ngắn thu hút hàng nghìn lượt tương tác và chuyển đổi"
        }
      ];

      const images = (data.gallery && data.gallery.length > 0) ? data.gallery : defaultGallery;
      if (images && images.length > 0) {
        if (galleryWrapper) galleryWrapper.style.display = 'block';
        images.forEach(img => {
          if (!img || !img.url) return;
          const card = document.createElement('div');
          card.className = 'group relative rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 cursor-pointer hover:border-indigo-500/50 transition-all hover:scale-[1.02] shadow-lg';
          card.innerHTML = `
            <div class="aspect-video w-full overflow-hidden bg-slate-900 relative">
              <img src="${img.url}" alt="${img.caption || 'Hình ảnh minh họa'}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'">
              <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              <div class="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-950/80 text-white border border-white/10 opacity-80 group-hover:opacity-100 transition-opacity">
                <i data-lucide="zoom-in" class="w-3.5 h-3.5"></i>
              </div>
            </div>
            <div class="p-3 bg-slate-900/95 border-t border-white/5">
              <p class="text-xs font-medium text-slate-200 line-clamp-2">${img.caption || 'Ảnh chụp màn hình minh chứng kết quả'}</p>
              <span class="text-[10px] text-indigo-400 font-semibold mt-1 inline-flex items-center space-x-1">
                <span>Phóng to xem chi tiết</span>
                <i data-lucide="arrow-right" class="w-2.5 h-2.5"></i>
              </span>
            </div>
          `;
          card.addEventListener('click', () => {
            if (window.openImageLightbox) {
              window.openImageLightbox(img.url, img.caption || data.title || 'Hình ảnh minh họa');
            }
          });
          galleryGrid.appendChild(card);
        });
      } else if (galleryWrapper) {
        galleryWrapper.style.display = 'none';
      }
    }

    // 9. Nhận xét của khách hàng (Testimonial)
    const testiWrapper = document.getElementById('modal-testimonial-wrapper');
    const testiEl = document.getElementById('modal-testimonial');
    if (testiEl) {
      if (data.testimonial) {
        if (testiWrapper) testiWrapper.style.display = 'block';
        testiEl.textContent = `"${data.testimonial}"`;
      } else if (testiWrapper) {
        testiWrapper.style.display = 'none';
      }
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (window.lucide) lucide.createIcons();
  });

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* ==========================================================================
   IMAGE LIGHTBOX MODAL (PHÓNG TO ẢNH CHỤP TIN NHẮN FEEDBACK & BẰNG KHEN)
   ========================================================================== */
window.openImageLightbox = function(src, caption) {
  if (!src) return;
  const modal = document.getElementById('image-lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const cap = document.getElementById('lightbox-caption');
  if (!modal || !img) return;

  img.src = src;
  if (cap) cap.textContent = caption || '';

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
  if (window.lucide) lucide.createIcons();
};

function initImageLightboxModal() {
  const modal = document.getElementById('image-lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close-btn');
  if (!modal) return;

  const close = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    const caseModal = document.getElementById('case-modal');
    if (caseModal && !caseModal.classList.contains('hidden')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  if (closeBtn) closeBtn.addEventListener('click', close);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'image-lightbox-modal') close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
  });
}

/* ==========================================================================
   CONTACT FORM & TOAST NOTIFICATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
      </svg> Đang gửi yêu cầu...
    `;

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();

      showToast("Cảm ơn bạn! Thông tin liên hệ đã được gửi thành công. Tôi sẽ phản hồi lại trong vòng 2-4 giờ.");
    }, 1200);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMessage = document.getElementById('toast-message');
  if (!toast || !toastMessage) return;

  toastMessage.textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 4500);
}

/* ==========================================================================
   SCROLL FEATURES
   ========================================================================== */
function initScrollFeatures() {
  const header = document.getElementById('main-header');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      if (header) header.classList.add('shadow-md', 'backdrop-blur-md');
    } else {
      if (header) header.classList.remove('shadow-md');
    }

    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'invisible');
        backToTopBtn.classList.add('opacity-100', 'visible');
      } else {
        backToTopBtn.classList.add('opacity-0', 'invisible');
        backToTopBtn.classList.remove('opacity-100', 'visible');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
