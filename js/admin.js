/**
 * DIGITAL MARKETING PORTFOLIO CMS - ADMIN JAVASCRIPT
 * Tác giả: Template Portfolio Digital Marketing
 * Mô tả: Điều khiển logic Bảng điều khiển quản trị, cập nhật và lưu trữ dữ liệu
 */

/**
 * Tự động nén ảnh thông minh trước khi đưa vào bộ nhớ
 * Giúp giảm dung lượng từ 5MB xuống còn ~80KB mà vẫn sắc nét tuyệt đối
 */
function compressImageFile(file, maxWidth = 1200, maxHeight = 900, quality = 0.82) {
  return new Promise((resolve) => {
    if (!file) return resolve('');
    if (!file.type.startsWith('image/') || file.type.includes('svg')) {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result || '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const rawBase64 = e.target.result;
      const img = new Image();
      img.onload = () => {
        let w = img.width;
        let h = img.height;

        if (w > maxWidth || h > maxHeight) {
          const ratio = Math.min(maxWidth / w, maxHeight / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);

        let compressed = canvas.toDataURL('image/webp', quality);
        if (!compressed || compressed.length >= rawBase64.length || compressed.length < 50) {
          compressed = canvas.toDataURL('image/jpeg', quality);
        }
        resolve((compressed && compressed.length < rawBase64.length) ? compressed : rawBase64);
      };
      img.onerror = () => resolve(rawBase64);
      img.src = rawBase64;
    };
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

function compressBase64(base64Str, maxWidth = 1200, maxHeight = 900, quality = 0.8) {
  return new Promise((resolve) => {
    if (!base64Str || typeof base64Str !== 'string' || !base64Str.startsWith('data:image') || base64Str.includes('svg')) {
      return resolve(base64Str);
    }
    // Nếu ảnh đã nhẹ (< 150KB) thì không cần nén lại
    if (base64Str.length < 150000) {
      return resolve(base64Str);
    }
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxWidth || h > maxHeight) {
        const ratio = Math.min(maxWidth / w, maxHeight / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      let res = canvas.toDataURL('image/jpeg', quality);
      resolve((res && res.length < base64Str.length) ? res : base64Str);
    };
    img.onerror = () => resolve(base64Str);
    img.src = base64Str;
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Khởi tạo Icons
  if (window.lucide) lucide.createIcons();

  // 2. Tải dữ liệu nhanh ban đầu từ localStorage (0ms)
  loadDataIntoAdmin();

  // 3. Đồng bộ đầy đủ từ IndexedDB (kho dữ liệu dung lượng lớn bảo toàn 100% hình ảnh & chi tiết)
  if (window.PortfolioStore) {
    try {
      const fullData = window.PortfolioStore.getAsync 
        ? await window.PortfolioStore.getAsync() 
        : (window.PortfolioStore.getFromIDB ? await window.PortfolioStore.getFromIDB() : null);
      if (fullData && (fullData.profile || fullData.caseStudies)) {
        loadDataIntoAdmin(fullData);
      }
    } catch (err) {
      console.warn('Lỗi đồng bộ IndexedDB vào Admin:', err);
    }
  }

  // 4. Khởi tạo chuyển Tab
  initTabNavigation();

  // 5. Xử lý tải ảnh đại diện, ảnh giới thiệu & CV PDF từ máy tính (Base64)
  initAvatarUpload();
  initAboutImageUpload();
  initCvUpload();

  // 6. Xử lý các nút Hành động (Lưu, Xuất JSON, Nhập JSON, Reset)
  initActionButtons();
});

// Tự động đồng bộ lại khi người dùng quay trở lại tab Admin từ trang Portfolio
window.addEventListener('pageshow', async () => {
  if (window.PortfolioStore) {
    try {
      const fullData = window.PortfolioStore.getAsync 
        ? await window.PortfolioStore.getAsync() 
        : (window.PortfolioStore.getFromIDB ? await window.PortfolioStore.getFromIDB() : null);
      if (fullData && fullData.lastSaved && (!currentData || fullData.lastSaved > (currentData.lastSaved || 0))) {
        loadDataIntoAdmin(fullData);
      }
    } catch (e) {}
  }
});

let currentData = null;

function loadDataIntoAdmin(customData) {
  if (customData) {
    currentData = customData;
  } else {
    currentData = window.PortfolioStore ? window.PortfolioStore.get() : {};
  }
  if (window.PortfolioStore && window.PortfolioStore.sanitize) {
    currentData = window.PortfolioStore.sanitize(currentData);
  }
  if (!currentData.profile) currentData = window.PortfolioStore ? window.PortfolioStore.defaults : {};

  // 1. Profile
  const p = currentData.profile || {};
  setVal('prof-fullName', p.fullName);
  setVal('prof-shortName', p.shortName);
  setVal('prof-logoLetter', p.logoLetter);
  setVal('prof-jobTitle', p.jobTitle);
  setVal('prof-badgeText', p.badgeText);
  setVal('prof-location', p.location);
  setVal('prof-avatarUrl', p.avatarUrl);
  setVal('prof-cvUrl', p.cvUrl || '');
  setVal('prof-cvFileName', p.cvFileName || '');
  updateCvStatusUI(p.cvUrl, p.cvFileName);
  setVal('prof-heroHeadline', p.heroHeadline);
  setVal('prof-heroBio', p.heroBio);
  setVal('prof-philosophy', p.philosophy);

  // Avatar Preview
  const avatarPreview = document.getElementById('avatar-preview');
  if (avatarPreview && p.avatarUrl) avatarPreview.src = p.avatarUrl;

  const avatarInput = document.getElementById('prof-avatarUrl');
  if (avatarInput) {
    avatarInput.addEventListener('input', (e) => {
      if (avatarPreview) avatarPreview.src = e.target.value;
    });
  }

  // 3. About
  setVal('about-heading-input', p.aboutHeading);
  setVal('about-story1-input', p.aboutStory1);
  setVal('about-story2-input', p.aboutStory2);
  setVal('about-badge-title-input', p.aboutBadgeTitle);
  setVal('about-badge-value-input', p.aboutBadgeValue);
  setVal('about-image-input', p.aboutImage);

  const aboutPreview = document.getElementById('about-image-preview');
  if (aboutPreview && p.aboutImage) aboutPreview.src = p.aboutImage;

  const aboutImgInput = document.getElementById('about-image-input');
  if (aboutImgInput) {
    aboutImgInput.addEventListener('input', (e) => {
      if (aboutPreview) aboutPreview.src = e.target.value;
    });
  }

  // 3.5 Partners Editor
  renderPartnersEditor();

  // 4. Skills Editor
  renderSkillsEditor();

  // 5. Case Studies Editor
  renderCaseStudiesEditor();

  // 6. Services Editor
  renderServicesEditor();

  // 7. Testimonials & Certifications Editor
  renderTestimonialsEditor();
  renderCertificationsEditor();

  // 8. Contact
  const c = currentData.contact || {};
  setVal('contact-email', c.email);
  setVal('contact-phone', c.phone);
  setVal('contact-location', c.location);
  setVal('contact-zalo', c.zaloUrl);
  setVal('contact-linkedin', c.linkedinUrl);
  setVal('contact-facebook', c.facebookUrl);

  if (window.lucide) lucide.createIcons();
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined) el.value = val;
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

/* ==========================================================================
   TAB NAVIGATION
   ========================================================================== */
function initTabNavigation() {
  const tabBtns = document.querySelectorAll('.admin-tab-btn');
  const panels = document.querySelectorAll('.admin-tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active', 'bg-indigo-600', 'text-white');
        b.classList.add('text-slate-400');
      });
      btn.classList.add('active', 'bg-indigo-600', 'text-white');
      btn.classList.remove('text-slate-400');

      const targetId = btn.getAttribute('data-tab');
      panels.forEach(p => {
        if (p.id === targetId) {
          p.classList.remove('hidden');
        } else {
          p.classList.add('hidden');
        }
      });
      if (window.lucide) lucide.createIcons();
    });
  });
}

/* ==========================================================================
   AVATAR UPLOAD (CONVERT TO BASE64)
   ========================================================================== */
function initAvatarUpload() {
  const fileInput = document.getElementById('input-avatar-file');
  const preview = document.getElementById('avatar-preview');
  const urlInput = document.getElementById('prof-avatarUrl');

  if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const base64 = await compressImageFile(file, 800, 800, 0.85);
      if (preview) preview.src = base64;
      if (urlInput) urlInput.value = base64;
      showToast("Đã tải ảnh lên!", "Ảnh đại diện đã được tối ưu hóa dung lượng.");
    });
  }
}

/* ==========================================================================
   ABOUT IMAGE UPLOAD (CONVERT TO BASE64)
   ========================================================================== */
function initAboutImageUpload() {
  const fileInput = document.getElementById('input-about-file');
  const preview = document.getElementById('about-image-preview');
  const urlInput = document.getElementById('about-image-input');

  if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const base64 = await compressImageFile(file, 1200, 1000, 0.85);
      if (preview) preview.src = base64;
      if (urlInput) urlInput.value = base64;
      showToast("Đã tải ảnh lên!", "Ảnh mục Giới thiệu đã được tối ưu hóa dung lượng.");
    });
  }
}

/* ==========================================================================
   CV UPLOAD (PDF BASE64 / LINK)
   ========================================================================== */
function convertDataUrlToBlob(dataUrl) {
  try {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  } catch (e) {
    return null;
  }
}

function updateCvStatusUI(url, filename) {
  const badge = document.getElementById('cv-status-badge');
  const filenameDisplay = document.getElementById('cv-filename-display');
  const previewBtn = document.getElementById('btn-preview-cv');
  const removeBtn = document.getElementById('btn-remove-cv');

  const hasFile = url && url !== '#' && url.trim() !== '';

  if (hasFile) {
    const isDriveOrWeb = url.startsWith('http://') || url.startsWith('https://');
    const name = filename || (isDriveOrWeb ? 'Liên kết trực tuyến (Google Drive / Web)' : 'CV-Le-Mai-Quan.pdf');

    if (badge) {
      badge.className = 'text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-medium flex items-center gap-1';
      badge.innerHTML = `<i data-lucide="check-circle" class="w-3 h-3 text-emerald-400"></i><span>Đã có file CV</span>`;
    }
    if (filenameDisplay) {
      filenameDisplay.className = 'text-[11px] text-emerald-400 font-medium truncate max-w-[320px] sm:max-w-[420px] inline-block';
      filenameDisplay.textContent = `File hiện tại: ${name}`;
    }
    if (previewBtn) {
      previewBtn.classList.remove('opacity-50', 'pointer-events-none');
    }
    if (removeBtn) {
      removeBtn.classList.remove('opacity-50', 'pointer-events-none');
    }
  } else {
    if (badge) {
      badge.className = 'text-[11px] px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-white/5';
      badge.innerHTML = `Chưa có file CV`;
    }
    if (filenameDisplay) {
      filenameDisplay.className = 'text-[11px] text-slate-500';
      filenameDisplay.textContent = 'Hỗ trợ định dạng .PDF (Tự động lưu an toàn vào bộ nhớ trình duyệt).';
    }
    if (previewBtn) {
      previewBtn.classList.add('opacity-50', 'pointer-events-none');
    }
    if (removeBtn) {
      removeBtn.classList.add('opacity-50', 'pointer-events-none');
    }
  }
  if (window.lucide) lucide.createIcons();
}

function initCvUpload() {
  const fileInput = document.getElementById('input-cv-file');
  const urlInput = document.getElementById('prof-cvUrl');
  const nameInput = document.getElementById('prof-cvFileName');
  const previewBtn = document.getElementById('btn-preview-cv');
  const removeBtn = document.getElementById('btn-remove-cv');

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
        alert('Vui lòng chỉ chọn file định dạng PDF (.pdf)!');
        fileInput.value = '';
        return;
      }

      if (file.size > 20 * 1024 * 1024) {
        alert('Dung lượng file PDF vượt quá 20MB. Vui lòng chọn file nhỏ hơn hoặc nén dung lượng để trang web mở nhanh nhất!');
        fileInput.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Pdf = event.target.result;
        if (urlInput) urlInput.value = base64Pdf;
        if (nameInput) nameInput.value = file.name;
        updateCvStatusUI(base64Pdf, file.name);
        showToast("Đã nạp file CV thành công!", `File "${file.name}" (${(file.size / 1024 / 1024).toFixed(2)} MB) sẵn sàng. Hãy bấm "Lưu thay đổi".`);
      };
      reader.onerror = () => {
        alert('Không thể đọc file PDF. Vui lòng thử lại!');
      };
      reader.readAsDataURL(file);
    });
  }

  if (urlInput) {
    urlInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      const filename = nameInput ? nameInput.value : '';
      updateCvStatusUI(val, filename || 'CV_Online.pdf');
    });
  }

  if (previewBtn) {
    previewBtn.addEventListener('click', () => {
      const url = urlInput ? urlInput.value.trim() : '';
      if (!url || url === '#') {
        alert('Chưa có file hoặc đường dẫn CV để xem trước!');
        return;
      }

      if (url.startsWith('data:application/pdf') || url.startsWith('data:')) {
        const blob = convertDataUrlToBlob(url);
        if (blob) {
          const blobUrl = URL.createObjectURL(blob);
          window.open(blobUrl, '_blank');
        } else {
          const win = window.open();
          win.document.write(`<iframe src="${url}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
        }
      } else {
        window.open(url, '_blank');
      }
    });
  }

  if (removeBtn) {
    removeBtn.addEventListener('click', () => {
      if (confirm('Bạn có chắc chắn muốn gỡ file CV này không?')) {
        if (urlInput) urlInput.value = '';
        if (nameInput) nameInput.value = '';
        if (fileInput) fileInput.value = '';
        updateCvStatusUI('', '');
        showToast("Đã gỡ file CV", "Bấm 'Lưu thay đổi' để hoàn tất cập nhật lên trang chủ.");
      }
    });
  }
}

/* ==========================================================================
   PARTNERS & BRANDS EDITOR
   ========================================================================== */
function renderPartnersEditor() {
  const container = document.getElementById('partners-editor-list');
  if (!container) return;

  const list = currentData.partners || [];
  if (list.length === 0) {
    container.innerHTML = `
      <div class="text-center py-8 text-slate-500 text-xs">
        Chưa có đối tác nào. Bấm "Thêm Đối Tác Mới" để thêm logo thương hiệu.
      </div>
    `;
    return;
  }

  container.innerHTML = list.map((p, idx) => `
    <div class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4 hover:border-amber-500/30 transition-all">
      <div class="flex items-center justify-between border-b border-white/5 pb-2">
        <div class="flex items-center space-x-2">
          <span class="w-2 h-2 rounded-full bg-amber-400"></span>
          <span class="font-bold text-xs text-amber-400">Đối tác #${idx + 1}: ${p.name || 'Thương hiệu'}</span>
        </div>
        <button type="button" class="btn-delete-partner text-xs text-red-400 hover:text-red-300 font-semibold flex items-center space-x-1" data-idx="${idx}">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          <span>Xóa</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Tên Thương hiệu / Nền tảng</label>
          <input type="text" class="partner-name-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${p.name || ''}" placeholder="Ví dụ: Shopee Mall, Meta, VinFast...">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Nhãn / Phân loại (Tagline ngắn)</label>
          <input type="text" class="partner-tag-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${p.tag || ''}" placeholder="Ví dụ: Advantage+ Ads, E-commerce Mall...">
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Logo URL hoặc Tải ảnh lên</label>
          <div class="flex items-center space-x-2">
            <div class="w-14 h-14 rounded-2xl bg-white/[0.08] border border-white/10 flex items-center justify-center p-2 shrink-0">
              <img id="partner-preview-${idx}" src="${p.logo || ''}" alt="Logo Preview" class="w-full h-full max-w-[44px] max-h-[44px] object-contain ${p.logo ? '' : 'hidden'}" onerror="this.style.display='none'">
            </div>
            <input type="text" class="partner-logo-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${p.logo || ''}" placeholder="Dán link SVG/PNG online...">
            <label class="px-2.5 py-2 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500 hover:text-white border border-amber-500/30 text-xs cursor-pointer shrink-0 transition-colors" title="Tải logo từ máy tính">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i>
              <input type="file" accept="image/*" class="partner-file-input hidden" data-idx="${idx}">
            </label>
          </div>
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Link Website đối tác (Tùy chọn)</label>
          <input type="text" class="partner-link-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${p.link || ''}" placeholder="https://...">
        </div>
      </div>
    </div>
  `).join('');

  // Xử lý Xóa đối tác
  container.querySelectorAll('.btn-delete-partner').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      if (confirm(`Bạn có chắc muốn xóa đối tác này?`)) {
        currentData.partners.splice(idx, 1);
        renderPartnersEditor();
        showToast("Đã xóa đối tác", "Nhấn 'Lưu Thay Đổi' để cập nhật lên trang web.");
      }
    });
  });

  // Xử lý Thay đổi URL logo để cập nhật preview
  container.querySelectorAll('.partner-logo-input').forEach(input => {
    input.addEventListener('input', (e) => {
      const idx = input.getAttribute('data-idx');
      const prev = document.getElementById(`partner-preview-${idx}`);
      if (prev) {
        prev.src = e.target.value;
        prev.style.display = e.target.value ? 'block' : 'none';
      }
    });
  });

  // Xử lý Upload logo file trực tiếp
  container.querySelectorAll('.partner-file-input').forEach(input => {
    input.addEventListener('change', (e) => {
      const idx = input.getAttribute('data-idx');
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = event.target.result;
        const urlInput = container.querySelector(`.partner-logo-input[data-idx="${idx}"]`);
        const prev = document.getElementById(`partner-preview-${idx}`);
        if (urlInput) urlInput.value = base64;
        if (prev) {
          prev.src = base64;
          prev.style.display = 'block';
        }
        showToast("Đã tải logo!", "Logo đã được tải lên thành công.");
      };
      reader.readAsDataURL(file);
    });
  });

  if (window.lucide) lucide.createIcons();
}

/* ==========================================================================
   SKILLS EDITOR
   ========================================================================== */
function renderSkillsEditor() {
  const container = document.getElementById('skills-editor-list');
  if (!container) return;

  const skills = currentData.skills || [];
  container.innerHTML = skills.map((sk, idx) => `
    <div class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
      <div class="flex items-center justify-between">
        <h4 class="font-bold text-sm text-indigo-400">Nhóm Kỹ Năng ${idx + 1}</h4>
        <span class="text-xs text-slate-500">Icon: ${sk.icon || 'star'}</span>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Tên nhóm kỹ năng</label>
          <input type="text" class="skill-title-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${sk.title || ''}">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Mô tả ngắn</label>
          <input type="text" class="skill-desc-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${sk.desc || ''}">
        </div>
      </div>

      <div>
        <label class="block text-[11px] text-slate-400 mb-1">Danh sách kỹ năng / công cụ (Mỗi gạch đầu dòng 1 dòng riêng biệt)</label>
        <textarea rows="4" class="skill-items-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}">${(sk.items || []).join('\n')}</textarea>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   CASE STUDIES EDITOR
   ========================================================================== */
/* ==========================================================================
   HELPER ĐỒNG BỘ INPUTS CASE STUDIES
   ========================================================================== */
function syncCaseStudiesInputs() {
  const container = document.getElementById('casestudies-editor-list');
  if (!container || !currentData.caseStudies) return;

  container.querySelectorAll('.cs-field').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    const field = input.getAttribute('data-field');
    if (currentData.caseStudies[idx]) {
      currentData.caseStudies[idx][field] = input.value;
    }
  });

  container.querySelectorAll('.cs-featured-checkbox').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.caseStudies[idx]) {
      currentData.caseStudies[idx].featured = input.checked;
    }
  });

  container.querySelectorAll('.cs-solutions-field').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.caseStudies[idx]) {
      currentData.caseStudies[idx].solution = input.value.split('\n').map(s => s.trim()).filter(Boolean);
    }
  });

  currentData.caseStudies.forEach((cs, csIdx) => {
    ['stat1', 'stat2', 'stat3'].forEach(stKey => {
      const valEl = container.querySelector(`.cs-stat-val[data-idx="${csIdx}"][data-stat="${stKey}"]`);
      const lblEl = container.querySelector(`.cs-stat-lbl[data-idx="${csIdx}"][data-stat="${stKey}"]`);
      if (valEl && lblEl) {
        cs[stKey] = {
          value: valEl.value.trim() || cs[stKey]?.value || '-',
          label: lblEl.value.trim() || cs[stKey]?.label || ''
        };
      }
    });

    const galleryItems = [];
    container.querySelectorAll(`.cs-gallery-item[data-cs-idx="${csIdx}"]`).forEach(item => {
      const urlInput = item.querySelector('.cs-gallery-url');
      const capInput = item.querySelector('.cs-gallery-caption');
      const url = urlInput ? urlInput.value.trim() : '';
      const caption = capInput ? capInput.value.trim() : '';
      if (url) {
        galleryItems.push({ url, caption });
      }
    });
    if (galleryItems.length > 0 || cs.gallery) {
      cs.gallery = galleryItems;
    }
  });
}

/* ==========================================================================
   RENDER CASE STUDIES EDITOR
   ========================================================================== */
function renderCaseStudiesEditor() {
  const container = document.getElementById('casestudies-editor-list');
  if (!container) return;

  const caseStudies = currentData.caseStudies || [];
  container.innerHTML = caseStudies.map((cs, idx) => {
    const gallery = cs.gallery || [];
    const isFeatured = (typeof cs.featured === 'boolean') ? cs.featured : (idx < 2);
    return `
    <div class="p-6 rounded-2xl transition-all duration-300 ${isFeatured ? 'bg-amber-500/[0.03] border-2 border-amber-500/40 shadow-lg shadow-amber-500/10' : 'bg-white/[0.02] border border-white/10'} space-y-5" id="case-item-${idx}">
      <div class="flex items-center justify-between border-b border-white/5 pb-3 flex-wrap gap-2">
        <div class="flex items-center space-x-2 flex-wrap gap-y-1">
          <span class="w-6 h-6 rounded-lg ${isFeatured ? 'bg-amber-500/20 text-amber-300 font-bold' : 'bg-emerald-500/20 text-emerald-400 font-bold'} flex items-center justify-center text-xs shrink-0">${idx + 1}</span>
          <h4 class="font-bold text-sm text-white">${cs.title || 'Dự án mới'}</h4>
          ${isFeatured ? `
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0 flex items-center space-x-1">
              <i data-lucide="star" class="w-3 h-3 fill-amber-400 text-amber-400"></i>
              <span>★ Nổi Bật Chính</span>
            </span>
          ` : `
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-400 border border-white/10 shrink-0">
              Thanh xoay vòng
            </span>
          `}
        </div>

        <div class="flex items-center space-x-2 flex-wrap gap-2">
          <!-- Nút Đổi Thứ Tự Lên / Xuống -->
          <div class="flex items-center space-x-1 bg-white/5 p-1 rounded-xl border border-white/10">
            <button type="button" class="btn-move-case-up p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="Di chuyển lên trên">
              <i data-lucide="arrow-up" class="w-3.5 h-3.5"></i>
            </button>
            <button type="button" class="btn-move-case-down p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-20 disabled:cursor-not-allowed cursor-pointer" data-idx="${idx}" ${idx === caseStudies.length - 1 ? 'disabled' : ''} title="Di chuyển xuống dưới">
              <i data-lucide="arrow-down" class="w-3.5 h-3.5"></i>
            </button>
          </div>

          <!-- NÚT BẬT / TẮT NỔI BẬT (TOGGLE SPOTLIGHT) -->
          <button type="button" class="btn-toggle-featured px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer border ${isFeatured ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30 shadow-sm shadow-amber-500/20' : 'bg-white/5 text-slate-400 border-white/10 hover:text-white hover:bg-white/10'}" data-idx="${idx}">
            <i data-lucide="star" class="w-3.5 h-3.5 ${isFeatured ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}"></i>
            <span>${isFeatured ? '★ Đang Nổi Bật (Bấm để gỡ)' : '☆ Đặt làm Nổi Bật'}</span>
          </button>

          <!-- Checkbox ẩn để đảm bảo thu thập form dữ liệu -->
          <input type="checkbox" class="cs-featured-checkbox sr-only" data-idx="${idx}" ${isFeatured ? 'checked' : ''}>

          <!-- Nút Xóa Dự Án -->
          <button type="button" class="btn-delete-case text-xs text-red-400 hover:text-red-300 font-semibold flex items-center space-x-1 px-2.5 py-1.5 rounded-xl hover:bg-red-500/10 transition-colors cursor-pointer" data-idx="${idx}">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
            <span>Xóa</span>
          </button>
        </div>
      </div>

      <!-- Tiêu đề & Danh mục -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="sm:col-span-2">
          <label class="block text-[11px] text-slate-400 mb-1">Tiêu đề dự án *</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="title" value="${cs.title || ''}">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Danh mục hiển thị (Tab lọc)</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="category" value="${cs.category || ''}" placeholder="E-commerce, B2B, Viral...">
        </div>
      </div>

      <!-- Khách hàng, Ngành hàng, Thời gian, Ngân sách -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Khách hàng / Thương hiệu</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="client" value="${cs.client || ''}">
        </div>
        <div>
          <label class="block text-[11px] text-indigo-400 mb-1 font-semibold">Ngành hàng / Mô hình</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="industry" value="${cs.industry || ''}" placeholder="Thời trang D2C, B2B SaaS, F&B...">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Thời gian triển khai</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="timeframe" value="${cs.timeframe || ''}">
        </div>
        <div>
          <label class="block text-[11px] text-emerald-400 mb-1 font-semibold">Quy mô ngân sách (vd: 300+ Triệu VNĐ)</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="budget" value="${cs.budget || ''}" placeholder="vd: 300+ Triệu VNĐ">
        </div>
      </div>

      <!-- Kênh triển khai & Chân dung khách hàng mục tiêu -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-indigo-300 mb-1 font-semibold">Kênh & Công cụ triển khai (phân tách bằng dấu phẩy)</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="channels" value="${cs.channels || ''}" placeholder="Meta Ads, TikTok Shop, Google Ads, GA4...">
        </div>
        <div>
          <label class="block text-[11px] text-purple-300 mb-1 font-semibold">Chân dung Khách hàng Mục tiêu (Target Audience)</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="targetAudience" value="${cs.targetAudience || ''}" placeholder="Nữ giới 18-35 tuổi, dân văn phòng...">
        </div>
      </div>

      <!-- Ảnh bìa đại diện dự án & Huy hiệu -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div class="sm:col-span-2 space-y-1.5">
          <label class="block text-[11px] text-slate-400">Ảnh bìa đại diện dự án</label>
          <div class="flex items-center space-x-3">
            <!-- Thumbnail preview -->
            <div class="w-20 h-14 rounded-xl border border-white/10 bg-slate-950 overflow-hidden shrink-0 flex items-center justify-center relative shadow-inner">
              <img id="cs-cover-prev-${idx}" src="${cs.image || ''}" alt="Cover Preview" class="w-full h-full object-cover ${cs.image ? '' : 'hidden'}" onerror="this.classList.add('hidden')">
              <i data-lucide="image" class="w-5 h-5 text-slate-600 ${cs.image ? 'hidden' : ''}"></i>
            </div>
            <!-- Input & Upload button -->
            <div class="flex-1 space-y-1.5">
              <input type="text" id="cs-cover-url-${idx}" class="cs-field cs-cover-input w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="image" value="${cs.image || ''}" placeholder="Dán link ảnh hoặc bấm tải lên từ máy...">
              <label class="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-[11px] font-semibold border border-indigo-500/30 cursor-pointer transition-colors shadow-sm">
                <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                <span>Tải ảnh từ máy tính</span>
                <input type="file" accept="image/*" class="cs-cover-file-input hidden" data-idx="${idx}">
              </label>
            </div>
          </div>
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Huy hiệu kết quả (Badge)</label>
          <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="highlightMetric" value="${cs.highlightMetric || ''}" placeholder="ROAS 5.8x, +380% Lead...">
        </div>
      </div>

      <div>
        <label class="block text-[11px] text-slate-400 mb-1">Mô tả tóm tắt ngắn ngoài trang chủ</label>
        <textarea rows="2" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}" data-field="description">${cs.description || ''}</textarea>
      </div>

      <!-- 3 Chỉ số nổi bật ngoài trang chủ (Stats Cards) -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
        <div>
          <label class="block text-[11px] text-indigo-400 mb-1 font-semibold">Chỉ số 1 (Giá trị / Tên nhãn)</label>
          <div class="grid grid-cols-2 gap-1.5">
            <input type="text" class="cs-stat-val w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs font-bold" data-idx="${idx}" data-stat="stat1" value="${cs.stat1?.value || ''}" placeholder="vd: 1.5 Tỷ">
            <input type="text" class="cs-stat-lbl w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-slate-300 text-xs" data-idx="${idx}" data-stat="stat1" value="${cs.stat1?.label || ''}" placeholder="vd: Doanh thu">
          </div>
        </div>
        <div>
          <label class="block text-[11px] text-emerald-400 mb-1 font-semibold">Chỉ số 2 (Giá trị / Tên nhãn)</label>
          <div class="grid grid-cols-2 gap-1.5">
            <input type="text" class="cs-stat-val w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs font-bold" data-idx="${idx}" data-stat="stat2" value="${cs.stat2?.value || ''}" placeholder="vd: 4.5x">
            <input type="text" class="cs-stat-lbl w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-slate-300 text-xs" data-idx="${idx}" data-stat="stat2" value="${cs.stat2?.label || ''}" placeholder="vd: ROAS">
          </div>
        </div>
        <div>
          <label class="block text-[11px] text-pink-400 mb-1 font-semibold">Chỉ số 3 (Giá trị / Tên nhãn)</label>
          <div class="grid grid-cols-2 gap-1.5">
            <input type="text" class="cs-stat-val w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs font-bold" data-idx="${idx}" data-stat="stat3" value="${cs.stat3?.value || ''}" placeholder="vd: -35%">
            <input type="text" class="cs-stat-lbl w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-slate-300 text-xs" data-idx="${idx}" data-stat="stat3" value="${cs.stat3?.label || ''}" placeholder="vd: Chi phí Lead">
          </div>
        </div>
      </div>

      <!-- Thách thức & Giải pháp trong Popup Modal -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/5">
        <div>
          <label class="block text-[11px] text-pink-400 mb-1 font-semibold">Thách thức ban đầu của doanh nghiệp (Modal)</label>
          <textarea rows="3" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}" data-field="challenge">${cs.challenge || ''}</textarea>
        </div>
        <div>
          <label class="block text-[11px] text-emerald-400 mb-1 font-semibold">Các giải pháp thực thi (Mỗi dòng một ý)</label>
          <textarea rows="3" class="cs-solutions-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}">${(cs.solution || []).join('\n')}</textarea>
        </div>
      </div>

      <!-- Chìa khóa bứt phá (Key Takeaway) -->
      <div>
        <label class="block text-[11px] text-amber-400 mb-1 font-semibold">Chìa khóa bứt phá & Bí quyết thành công (Key Takeaway trong Modal)</label>
        <textarea rows="2" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}" data-field="keyTakeaway" placeholder="Bí quyết cốt lõi mang lại thành công cho chiến dịch này...">${cs.keyTakeaway || ''}</textarea>
      </div>

      <!-- THƯ VIỆN ẢNH MINH HỌA & BẰNG CHỨNG SỐ LIỆU (PROOF GALLERY) -->
      <div class="p-4 rounded-2xl bg-slate-950 border border-indigo-500/20 space-y-3">
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h5 class="text-xs font-bold text-white flex items-center space-x-1.5">
              <i data-lucide="image" class="w-4 h-4 text-cyan-400"></i>
              <span>Hình ảnh minh chứng thực tế & Báo cáo đo lường (Minh họa cho lời nói)</span>
            </h5>
            <p class="text-[11px] text-slate-400">Thêm ảnh chụp màn hình Ads Manager, Dashboard doanh thu hoặc Creative mẫu. Khách hàng có thể bấm vào phóng to.</p>
          </div>
          <button type="button" class="btn-add-gallery-img px-3 py-1.5 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-[11px] font-bold border border-indigo-500/30 flex items-center space-x-1 transition-all" data-cs-idx="${idx}">
            <i data-lucide="plus" class="w-3.5 h-3.5"></i>
            <span>Thêm ảnh minh họa</span>
          </button>
        </div>

        <div class="space-y-3 pt-1">
          ${gallery.length === 0 ? `
            <div class="text-center py-3 text-slate-500 text-[11px] border border-dashed border-white/10 rounded-xl">
              Chưa có ảnh minh họa nào riêng. Dự án đang dùng các ảnh báo cáo mặc định. Bấm "Thêm ảnh minh họa" để tải ảnh chụp màn hình số liệu của bạn.
            </div>
          ` : gallery.map((img, imgIdx) => `
            <div class="cs-gallery-item p-3 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-3" data-cs-idx="${idx}" data-img-idx="${imgIdx}">
              <!-- Preview thumbnail -->
              <div class="w-16 h-12 rounded-lg bg-slate-900 border border-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                <img id="cs-gallery-prev-${idx}-${imgIdx}" src="${img.url || ''}" alt="Preview" class="w-full h-full object-cover ${img.url ? '' : 'hidden'}" onerror="this.classList.add('hidden')">
                <i data-lucide="image" class="w-4 h-4 text-slate-600 ${img.url ? 'hidden' : ''}"></i>
              </div>

              <!-- Input link & upload button -->
              <div class="flex-1 space-y-1.5 w-full">
                <div class="flex items-center space-x-2">
                  <input type="text" id="cs-gallery-url-${idx}-${imgIdx}" class="cs-gallery-url flex-1 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-[11px]" data-cs-idx="${idx}" data-img-idx="${imgIdx}" value="${img.url || ''}" placeholder="Dán link ảnh báo cáo / số liệu...">
                  <label class="shrink-0 px-2.5 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white text-[10px] font-semibold border border-indigo-500/30 cursor-pointer transition-colors flex items-center space-x-1">
                    <i data-lucide="upload" class="w-3 h-3"></i>
                    <span>Tải ảnh từ máy</span>
                    <input type="file" accept="image/*" class="cs-gallery-file-input hidden" data-cs-idx="${idx}" data-img-idx="${imgIdx}">
                  </label>
                </div>
                <!-- Caption input -->
                <input type="text" class="cs-gallery-caption w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-slate-300 text-[11px]" data-cs-idx="${idx}" data-img-idx="${imgIdx}" value="${img.caption || ''}" placeholder="Lời chú thích minh họa (vd: Ảnh chụp màn hình Trình quản lý quảng cáo Ads Manager ROAS 5.8x)...">
              </div>

              <!-- Delete image button -->
              <button type="button" class="btn-delete-gallery-img p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors shrink-0" data-cs-idx="${idx}" data-img-idx="${imgIdx}" title="Xóa ảnh minh họa này">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Đánh giá khách hàng -->
      <div>
        <label class="block text-[11px] text-amber-400 mb-1 font-semibold">Lời nhận xét của khách hàng cho chiến dịch này</label>
        <input type="text" class="cs-field w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" data-field="testimonial" value="${cs.testimonial || ''}">
      </div>
    </div>
  `}).join('');

  // Bật / Tắt trạng thái Nổi Bật (Toggle Featured Spotlight)
  container.querySelectorAll('.btn-toggle-featured').forEach(btn => {
    btn.addEventListener('click', () => {
      syncCaseStudiesInputs();
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      const isCurrentlyFeatured = (typeof currentData.caseStudies[idx].featured === 'boolean') 
        ? currentData.caseStudies[idx].featured 
        : (idx < 2);
      currentData.caseStudies[idx].featured = !isCurrentlyFeatured;
      renderCaseStudiesEditor();
      if (window.lucide) lucide.createIcons();
      showToast(
        currentData.caseStudies[idx].featured ? "★ Đã chọn làm Nổi Bật!" : "Đã chuyển vào Thanh xoay vòng!",
        `Dự án "${currentData.caseStudies[idx].title || ''}" đã chuyển sang ${currentData.caseStudies[idx].featured ? 'Thẻ lớn Spotlight' : 'Thanh trượt xoay vòng'}.`
      );
    });
  });

  // Di chuyển thứ tự Lên trên
  container.querySelectorAll('.btn-move-case-up').forEach(btn => {
    btn.addEventListener('click', () => {
      syncCaseStudiesInputs();
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      if (idx > 0) {
        const temp = currentData.caseStudies[idx];
        currentData.caseStudies[idx] = currentData.caseStudies[idx - 1];
        currentData.caseStudies[idx - 1] = temp;
        renderCaseStudiesEditor();
        if (window.lucide) lucide.createIcons();
      }
    });
  });

  // Di chuyển thứ tự Xuống dưới
  container.querySelectorAll('.btn-move-case-down').forEach(btn => {
    btn.addEventListener('click', () => {
      syncCaseStudiesInputs();
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      if (idx < currentData.caseStudies.length - 1) {
        const temp = currentData.caseStudies[idx];
        currentData.caseStudies[idx] = currentData.caseStudies[idx + 1];
        currentData.caseStudies[idx + 1] = temp;
        renderCaseStudiesEditor();
        if (window.lucide) lucide.createIcons();
      }
    });
  });

  // Delete event listeners
  container.querySelectorAll('.btn-delete-case').forEach(btn => {
    btn.addEventListener('click', () => {
      syncCaseStudiesInputs();
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      if (confirm(`Bạn có chắc chắn muốn xóa Case Study này không?`)) {
        currentData.caseStudies.splice(idx, 1);
        renderCaseStudiesEditor();
        if (window.lucide) lucide.createIcons();
      }
    });
  });

  // Thêm ảnh minh họa mới cho case study
  container.querySelectorAll('.btn-add-gallery-img').forEach(btn => {
    btn.addEventListener('click', () => {
      const csIdx = parseInt(btn.getAttribute('data-cs-idx'), 10);
      if (!currentData.caseStudies[csIdx].gallery) currentData.caseStudies[csIdx].gallery = [];
      currentData.caseStudies[csIdx].gallery.push({
        url: '',
        caption: 'Bằng chứng số liệu / Ảnh chụp màn hình kết quả chiến dịch'
      });
      renderCaseStudiesEditor();
      if (window.lucide) lucide.createIcons();
    });
  });

  // Xóa ảnh minh họa của case study
  container.querySelectorAll('.btn-delete-gallery-img').forEach(btn => {
    btn.addEventListener('click', () => {
      const csIdx = parseInt(btn.getAttribute('data-cs-idx'), 10);
      const imgIdx = parseInt(btn.getAttribute('data-img-idx'), 10);
      if (currentData.caseStudies[csIdx] && currentData.caseStudies[csIdx].gallery) {
        currentData.caseStudies[csIdx].gallery.splice(imgIdx, 1);
        renderCaseStudiesEditor();
        if (window.lucide) lucide.createIcons();
      }
    });
  });

  // Tải ảnh từ máy tính cho ảnh minh họa (Base64) - Tự động nén tối ưu
  container.querySelectorAll('.cs-gallery-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const csIdx = parseInt(input.getAttribute('data-cs-idx'), 10);
      const imgIdx = parseInt(input.getAttribute('data-img-idx'), 10);
      
      showToast("Đang nén & xử lý ảnh...", "Hệ thống đang tối ưu dung lượng ảnh minh họa.");
      const base64 = await compressImageFile(file, 1200, 900, 0.82);

      if (!currentData.caseStudies[csIdx].gallery) currentData.caseStudies[csIdx].gallery = [];
      if (!currentData.caseStudies[csIdx].gallery[imgIdx]) {
        currentData.caseStudies[csIdx].gallery[imgIdx] = { url: '', caption: '' };
      }
      currentData.caseStudies[csIdx].gallery[imgIdx].url = base64;
      const prev = document.getElementById(`cs-gallery-prev-${csIdx}-${imgIdx}`);
      const urlInp = document.getElementById(`cs-gallery-url-${csIdx}-${imgIdx}`);
      if (prev) {
        prev.src = base64;
        prev.classList.remove('hidden');
      }
      if (urlInp) urlInp.value = base64;
      showToast("Đã tải & tối ưu ảnh!", "Hình ảnh đã sẵn sàng, hãy bấm 'Lưu Thay Đổi'.");
    });
  });

  // Thay đổi URL trực tiếp cập nhật thumbnail ảnh minh họa
  container.querySelectorAll('.cs-gallery-url').forEach(input => {
    input.addEventListener('input', () => {
      const csIdx = input.getAttribute('data-cs-idx');
      const imgIdx = input.getAttribute('data-img-idx');
      const prev = document.getElementById(`cs-gallery-prev-${csIdx}-${imgIdx}`);
      if (prev) {
        prev.src = input.value;
        if (input.value) prev.classList.remove('hidden');
      }
    });
  });

  // Tải ảnh bìa đại diện Case Study từ máy tính (Base64) - Tự động nén tối ưu
  container.querySelectorAll('.cs-cover-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const idx = parseInt(input.getAttribute('data-idx'), 10);

      showToast("Đang nén & xử lý ảnh...", "Hệ thống đang tối ưu dung lượng ảnh bìa.");
      const base64 = await compressImageFile(file, 1200, 800, 0.82);

      if (currentData.caseStudies[idx]) {
        currentData.caseStudies[idx].image = base64;
      }
      const prev = document.getElementById(`cs-cover-prev-${idx}`);
      const urlInp = document.getElementById(`cs-cover-url-${idx}`);
      if (prev) {
        prev.src = base64;
        prev.classList.remove('hidden');
      }
      if (urlInp) {
        urlInp.value = base64;
      }
      showToast("Đã tải ảnh bìa lên!", "Ảnh bìa đại diện dự án đã sẵn sàng, hãy bấm 'Lưu Thay Đổi'.");
    });
  });

  // Thay đổi URL ảnh bìa trực tiếp cập nhật thumbnail
  container.querySelectorAll('.cs-cover-input').forEach(input => {
    input.addEventListener('input', () => {
      const idx = input.getAttribute('data-idx');
      const prev = document.getElementById(`cs-cover-prev-${idx}`);
      if (prev) {
        prev.src = input.value;
        if (input.value) prev.classList.remove('hidden');
      }
    });
  });

  if (window.lucide) {
    lucide.createIcons();
  }
}

/* ==========================================================================
   SERVICES EDITOR
   ========================================================================== */
function renderServicesEditor() {
  const container = document.getElementById('services-editor-list');
  if (!container) return;

  const services = currentData.services || [];
  container.innerHTML = services.map((svc, idx) => `
    <div class="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
      <div class="flex items-center justify-between">
        <h4 class="font-bold text-sm text-amber-400">Gói Dịch Vụ ${idx + 1}</h4>
        <label class="flex items-center space-x-1.5 text-xs text-slate-300">
          <input type="checkbox" class="svc-highlight-checkbox rounded bg-slate-950 border-white/10" data-idx="${idx}" ${svc.highlighted ? 'checked' : ''}>
          <span>Đánh dấu nổi bật (Best Value)</span>
        </label>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Tên dịch vụ</label>
          <input type="text" class="svc-title-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${svc.title || ''}">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Mô tả dịch vụ</label>
          <input type="text" class="svc-desc-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${svc.description || ''}">
        </div>
      </div>

      <div>
        <label class="block text-[11px] text-slate-400 mb-1">Các tính năng / quyền lợi (mỗi dòng một ý)</label>
        <textarea rows="3" class="svc-features-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}">${(svc.features || []).join('\n')}</textarea>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   TESTIMONIALS EDITOR (KÈM ẢNH CHỤP TIN NHẮN FEEDBACK)
   ========================================================================== */
function renderTestimonialsEditor() {
  const container = document.getElementById('testimonials-editor-list');
  if (!container) return;

  const list = currentData.testimonials || [];
  if (list.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-slate-500 text-xs">Chưa có đánh giá nào. Bấm "Thêm Đánh Giá Mới" để thêm.</div>
    `;
    return;
  }

  container.innerHTML = list.map((t, idx) => `
    <div class="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4 hover:border-rose-500/30 transition-all">
      <div class="flex items-center justify-between border-b border-white/5 pb-2">
        <div class="flex items-center space-x-2">
          <span class="w-2 h-2 rounded-full bg-rose-400"></span>
          <h4 class="font-bold text-xs text-rose-400">Đánh giá #${idx + 1}: ${t.name || 'Khách hàng'}</h4>
        </div>
        <button type="button" class="btn-delete-testi text-xs text-red-400 hover:text-red-300 font-semibold flex items-center space-x-1" data-idx="${idx}">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          <span>Xóa</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Họ tên người đánh giá</label>
          <input type="text" class="testi-name-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${t.name || ''}" placeholder="Nguyễn Văn A">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Chức danh / Công ty</label>
          <input type="text" class="testi-role-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${t.role || ''}" placeholder="Founder, ABC Brand">
        </div>
      </div>

      <div>
        <label class="block text-[11px] text-slate-400 mb-1">Nội dung nhận xét / đánh giá</label>
        <textarea rows="3" class="testi-quote-input w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-white/10 text-white text-xs resize-none" data-idx="${idx}">${t.quote || ''}</textarea>
      </div>

      <!-- Hai khung ảnh: Avatar & Ảnh chụp tin nhắn Feedback -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
        <!-- Ảnh đại diện khách hàng -->
        <div>
          <label class="block text-[11px] font-semibold text-slate-300 mb-1.5">Ảnh chân dung người đánh giá (Avatar)</label>
          <div class="flex items-center space-x-3">
            <img id="testi-avatar-preview-${idx}" src="${t.avatar || ''}" alt="Avatar" class="w-12 h-12 rounded-full object-cover border border-white/10 bg-slate-950 shrink-0 ${t.avatar ? '' : 'hidden'}" onerror="this.style.display='none'">
            <div class="flex-1 space-y-1.5">
              <input type="text" class="testi-avatar-input w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-white/10 text-white text-[11px]" data-idx="${idx}" value="${t.avatar || ''}" placeholder="Dán link ảnh online...">
              <label class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-[10px] font-semibold border border-white/10 cursor-pointer transition-colors">
                <i data-lucide="upload" class="w-3 h-3"></i>
                <span>Tải ảnh từ máy tính</span>
                <input type="file" accept="image/*" class="testi-avatar-file-input hidden" data-idx="${idx}">
              </label>
            </div>
          </div>
        </div>

        <!-- Ảnh chụp màn hình tin nhắn Feedback -->
        <div>
          <label class="block text-[11px] font-semibold text-indigo-400 mb-1.5 flex items-center space-x-1">
            <i data-lucide="message-square" class="w-3.5 h-3.5"></i>
            <span>Ảnh chụp màn hình tin nhắn / Feedback</span>
          </label>
          <div class="flex items-center space-x-3">
            <div class="w-14 h-14 rounded-xl border border-indigo-500/30 bg-slate-950 flex items-center justify-center overflow-hidden shrink-0">
              <img id="testi-chat-preview-${idx}" src="${t.chatImage || ''}" alt="Chat Preview" class="w-full h-full object-cover object-top ${t.chatImage ? '' : 'hidden'}" onerror="this.style.display='none'">
            </div>
            <div class="flex-1 space-y-1.5">
              <input type="text" class="testi-chat-input w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-white/10 text-white text-[11px]" data-idx="${idx}" value="${t.chatImage || ''}" placeholder="Dán link ảnh chụp tin nhắn...">
              <label class="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 hover:text-white text-indigo-300 text-[10px] font-semibold border border-indigo-500/30 cursor-pointer transition-colors">
                <i data-lucide="upload" class="w-3 h-3"></i>
                <span>Tải ảnh tin nhắn từ máy</span>
                <input type="file" accept="image/*" class="testi-chat-file-input hidden" data-idx="${idx}">
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Xóa đánh giá
  container.querySelectorAll('.btn-delete-testi').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      if (confirm('Bạn có chắc muốn xóa đánh giá này?')) {
        currentData.testimonials.splice(idx, 1);
        renderTestimonialsEditor();
        showToast("Đã xóa đánh giá!", "Nhấn 'Lưu Thay Đổi' để cập nhật lên trang web.");
      }
    });
  });

  // Avatar URL input update preview
  container.querySelectorAll('.testi-avatar-input').forEach(input => {
    input.addEventListener('input', (e) => {
      const idx = input.getAttribute('data-idx');
      const prev = document.getElementById(`testi-avatar-preview-${idx}`);
      if (prev) {
        prev.src = e.target.value;
        prev.style.display = e.target.value ? 'block' : 'none';
      }
    });
  });

  // Avatar file input upload
  container.querySelectorAll('.testi-avatar-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const idx = input.getAttribute('data-idx');
      const file = e.target.files[0];
      if (!file) return;

      const base64 = await compressImageFile(file, 600, 600, 0.85);
      const textIn = container.querySelector(`.testi-avatar-input[data-idx="${idx}"]`);
      const prev = document.getElementById(`testi-avatar-preview-${idx}`);
      if (textIn) textIn.value = base64;
      if (prev) {
        prev.src = base64;
        prev.style.display = 'block';
      }
      showToast("Đã tải ảnh đại diện!", "Ảnh người đánh giá đã được tối ưu & cập nhật.");
    });
  });

  // Chat Image URL input update preview
  container.querySelectorAll('.testi-chat-input').forEach(input => {
    input.addEventListener('input', () => {
      const idx = input.getAttribute('data-idx');
      const prev = document.getElementById(`testi-chat-preview-${idx}`);
      if (prev) {
        prev.src = input.value;
        prev.style.display = input.value ? 'block' : 'none';
      }
    });
  });

  // Chat Image file input upload
  container.querySelectorAll('.testi-chat-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const idx = input.getAttribute('data-idx');
      const file = e.target.files[0];
      if (!file) return;

      showToast("Đang nén ảnh feedback...", "Tối ưu hóa ảnh chụp màn hình.");
      const base64 = await compressImageFile(file, 1000, 1200, 0.82);

      const textIn = container.querySelector(`.testi-chat-input[data-idx="${idx}"]`);
      const prev = document.getElementById(`testi-chat-preview-${idx}`);
      if (textIn) textIn.value = base64;
      if (prev) {
        prev.src = base64;
        prev.style.display = 'block';
      }
      showToast("Đã tải ảnh tin nhắn!", "Ảnh chụp feedback đã được tải lên thành công.");
    });
  });

  if (window.lucide) lucide.createIcons();
}

/* ==========================================================================
   CERTIFICATIONS & DIPLOMAS EDITOR (BẰNG KHEN & CHỨNG CHỈ)
   ========================================================================== */
function renderCertificationsEditor() {
  const container = document.getElementById('certifications-editor-list');
  if (!container) return;

  const list = currentData.certifications || [];
  if (list.length === 0) {
    container.innerHTML = `
      <div class="text-center py-6 text-slate-500 text-xs">Chưa có bằng khen / chứng chỉ nào. Bấm "Thêm Bằng Khen / Chứng Chỉ" để thêm.</div>
    `;
    return;
  }

  container.innerHTML = list.map((c, idx) => `
    <div class="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4 hover:border-indigo-500/30 transition-all">
      <div class="flex items-center justify-between border-b border-white/5 pb-2">
        <div class="flex items-center space-x-2">
          <span class="w-2 h-2 rounded-full bg-indigo-400"></span>
          <h4 class="font-bold text-xs text-indigo-400">Bằng khen / Chứng chỉ #${idx + 1}: ${c.title || 'Chứng nhận'}</h4>
        </div>
        <button type="button" class="btn-delete-cert text-xs text-red-400 hover:text-red-300 font-semibold flex items-center space-x-1" data-idx="${idx}">
          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
          <span>Xóa</span>
        </button>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Tên Bằng Khen / Chứng chỉ</label>
          <input type="text" class="cert-title-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${c.title || ''}" placeholder="Học Viên Xuất Sắc, Google Ads...">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Chuyên ngành / Mô tả ngắn</label>
          <input type="text" class="cert-sub-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${c.sub || ''}" placeholder="Chuyên ngành Digital Marketing...">
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Đơn vị / Tổ chức cấp bằng</label>
          <input type="text" class="cert-issuer-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${c.issuer || ''}" placeholder="VTC Academy, Google Skillshop, Meta...">
        </div>
        <div>
          <label class="block text-[11px] text-slate-400 mb-1">Niên khóa / Thời hạn</label>
          <input type="text" class="cert-date-input w-full px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${c.date || ''}" placeholder="2024, 2024 - 2025...">
        </div>
      </div>

      <!-- Ảnh bằng khen / chứng nhận -->
      <div class="pt-2 border-t border-white/5">
        <label class="block text-[11px] font-semibold text-indigo-400 mb-1.5 flex items-center space-x-1">
          <i data-lucide="award" class="w-3.5 h-3.5"></i>
          <span>Ảnh chụp bằng khen / Giấy chứng nhận (Khách hàng có thể bấm xem lớn)</span>
        </label>
        <div class="flex items-center space-x-4">
          <div class="w-20 h-16 rounded-xl border border-indigo-500/30 bg-slate-950 flex items-center justify-center overflow-hidden shrink-0">
            <img id="cert-img-preview-${idx}" src="${c.image || ''}" alt="Certificate Preview" class="w-full h-full object-cover object-top ${c.image ? '' : 'hidden'}" onerror="this.style.display='none'">
          </div>
          <div class="flex-1 space-y-1.5">
            <input type="text" class="cert-image-input w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-white/10 text-white text-[11px]" data-idx="${idx}" value="${c.image || ''}" placeholder="Dán link ảnh bằng khen hoặc tải từ máy...">
            <label class="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 hover:text-white text-indigo-300 text-xs font-semibold border border-indigo-500/30 cursor-pointer transition-colors">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i>
              <span>Tải ảnh bằng khen từ máy tính</span>
              <input type="file" accept="image/*" class="cert-file-input hidden" data-idx="${idx}">
            </label>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  // Xóa chứng chỉ
  container.querySelectorAll('.btn-delete-cert').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      if (confirm('Bạn có chắc muốn xóa bằng khen / chứng chỉ này?')) {
        currentData.certifications.splice(idx, 1);
        renderCertificationsEditor();
        showToast("Đã xóa bằng khen!", "Nhấn 'Lưu Thay Đổi' để cập nhật lên trang web.");
      }
    });
  });

  // URL input update preview
  container.querySelectorAll('.cert-image-input').forEach(input => {
    input.addEventListener('input', (e) => {
      const idx = input.getAttribute('data-idx');
      const prev = document.getElementById(`cert-img-preview-${idx}`);
      if (prev) {
        prev.src = e.target.value;
        prev.style.display = e.target.value ? 'block' : 'none';
      }
    });
  });

  // File input upload
  container.querySelectorAll('.cert-file-input').forEach(input => {
    input.addEventListener('change', async (e) => {
      const idx = input.getAttribute('data-idx');
      const file = e.target.files[0];
      if (!file) return;

      showToast("Đang nén ảnh chứng chỉ...", "Tối ưu hóa hình ảnh.");
      const base64 = await compressImageFile(file, 1200, 900, 0.82);

      const textIn = container.querySelector(`.cert-image-input[data-idx="${idx}"]`);
      const prev = document.getElementById(`cert-img-preview-${idx}`);
      if (textIn) textIn.value = base64;
      if (prev) {
        prev.src = base64;
        prev.style.display = 'block';
      }
      showToast("Đã tải ảnh bằng khen!", "Ảnh bằng khen đã được tối ưu & cập nhật thành công.");
    });
  });

  if (window.lucide) lucide.createIcons();
}

/* ==========================================================================
   CHART EDITOR (12 MONTHS)
   ========================================================================== */
function renderChartEditor() {
  const container = document.getElementById('chart-months-editor');
  if (!container) return;

  const chart = currentData.chartData || {
    months: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
    revenue: [120, 145, 180, 240, 310, 390, 480, 590, 710, 850, 1020, 1250],
    roas: [2.1, 2.3, 2.8, 3.2, 3.8, 4.1, 4.5, 4.8, 5.2, 5.5, 5.8, 6.2]
  };

  container.innerHTML = chart.months.map((m, idx) => `
    <div class="p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2">
      <span class="text-xs font-bold text-cyan-400">${m}</span>
      <div>
        <label class="block text-[10px] text-slate-400">Doanh thu (Tr)</label>
        <input type="number" class="chart-rev-input w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${chart.revenue[idx] || 0}">
      </div>
      <div>
        <label class="block text-[10px] text-slate-400">ROAS (x)</label>
        <input type="number" step="0.1" class="chart-roas-input w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-white/10 text-white text-xs" data-idx="${idx}" value="${chart.roas[idx] || 0}">
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   ACTION BUTTONS & SAVE LOGIC
   ========================================================================== */
function initActionButtons() {
  // Thêm Case Study mới
  const btnAddCase = document.getElementById('btn-add-casestudy');
  if (btnAddCase) {
    btnAddCase.addEventListener('click', () => {
      syncCaseStudiesInputs();
      if (!currentData.caseStudies) currentData.caseStudies = [];
      const newId = String(Date.now());
      currentData.caseStudies.unshift({
        id: newId,
        featured: false,
        title: "Chiến dịch Tăng trưởng Mới",
        client: "Tên Thương Hiệu Mới",
        timeframe: "3 Tháng",
        budget: "50 Triệu VNĐ",
        category: "E-commerce",
        categorySlug: "ecommerce",
        industry: "Thương mại Điện tử / E-commerce",
        channels: "Meta Ads, TikTok Shop, Google Ads, GA4",
        targetAudience: "Khách hàng mua sắm trực tuyến 18-35 tuổi tại các đô thị lớn.",
        keyTakeaway: "Chìa khóa bứt phá: Tập trung sản xuất kịch bản Video ngắn UGC kết hợp tối ưu trang đích giúp nâng cao tỷ lệ chuyển đổi.",
        highlightMetric: "ROAS 4.5x",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        description: "Mô tả ngắn gọn về giải pháp và kết quả đạt được của chiến dịch.",
        stat1: { value: "1.5 Tỷ", label: "Doanh thu" },
        stat2: { value: "-30%", label: "Chi phí / Lead" },
        stat3: { value: "4.5x", label: "ROAS" },
        challenge: "Mô tả bài toán và khó khăn mà khách hàng gặp phải ban đầu...",
        gallery: [
          {
            url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
            caption: "Bằng chứng số liệu: Báo cáo tăng trưởng doanh thu thực tế đạt 1.5 Tỷ VNĐ"
          },
          {
            url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
            caption: "Ảnh chụp màn hình Trình quản lý quảng cáo Ads Manager duy trì ROAS 4.5x"
          }
        ],
        solution: [
          "Tái cấu trúc lại phễu chuyển đổi quảng cáo.",
          "Sản xuất kịch bản video sáng tạo dạng ngắn.",
          "Tối ưu lại trang thanh toán và kịch bản chăm sóc."
        ],
        results: [
          { label: "Doanh thu đạt", value: "1.5 Tỷ", note: "Trong 3 tháng" },
          { label: "ROAS", value: "4.5x", note: "Tối ưu chi phí" }
        ],
        testimonial: "Rất hài lòng với sự tận tâm và kết quả thực tế mà bạn mang lại!"
      });
      renderCaseStudiesEditor();
      if (window.lucide) lucide.createIcons();
      showToast("Đã thêm Case Study mới!", "Hãy điền thông tin và bấm 'Lưu Thay Đổi'.");
    });
  }

  // Nút Thêm Đối Tác Mới
  const btnAddPartner = document.getElementById('btn-add-partner');
  if (btnAddPartner) {
    btnAddPartner.addEventListener('click', () => {
      if (!currentData.partners) currentData.partners = [];
      currentData.partners.unshift({
        id: Date.now().toString(),
        name: "Thương hiệu mới",
        tag: "Đối tác chiến lược",
        logo: "",
        link: "#"
      });
      renderPartnersEditor();
      if (window.lucide) lucide.createIcons();
      showToast("Đã thêm đối tác mới!", "Hãy điền tên, logo và bấm 'Lưu Thay Đổi'.");
    });
  }

  // Nút Thêm Đánh Giá Mới
  const btnAddTesti = document.getElementById('btn-add-testimonial');
  if (btnAddTesti) {
    btnAddTesti.addEventListener('click', () => {
      if (!currentData.testimonials) currentData.testimonials = [];
      currentData.testimonials.unshift({
        id: Date.now().toString(),
        name: "Khách hàng mới",
        role: "CEO & Founder",
        avatar: "",
        quote: "Nội dung nhận xét tích cực về hiệu quả hợp tác...",
        chatImage: ""
      });
      renderTestimonialsEditor();
      if (window.lucide) lucide.createIcons();
      showToast("Đã thêm đánh giá mới!", "Hãy điền thông tin, tải ảnh tin nhắn và bấm 'Lưu Thay Đổi'.");
    });
  }

  // Nút Thêm Bằng Khen / Chứng Chỉ Mới
  const btnAddCert = document.getElementById('btn-add-certification');
  if (btnAddCert) {
    btnAddCert.addEventListener('click', () => {
      if (!currentData.certifications) currentData.certifications = [];
      currentData.certifications.unshift({
        id: Date.now().toString(),
        title: "Bằng khen mới",
        sub: "Chứng nhận chuyên môn",
        letter: "★",
        color: "indigo",
        issuer: "Đơn vị cấp",
        date: "2024",
        image: ""
      });
      renderCertificationsEditor();
      if (window.lucide) lucide.createIcons();
      showToast("Đã thêm chứng chỉ mới!", "Hãy điền thông tin, tải ảnh bằng khen và bấm 'Lưu Thay Đổi'.");
    });
  }

  // Nút Lưu Tất Cả (ở header)
  const btnSave = document.getElementById('btn-save-all');
  if (btnSave) {
    btnSave.addEventListener('click', async () => {
      const origHtml = btnSave.innerHTML;
      btnSave.disabled = true;
      btnSave.classList.add('opacity-80', 'cursor-wait');
      btnSave.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Đang lưu...</span>`;
      if (window.lucide) lucide.createIcons();

      try {
        await saveAllChanges(true);
        btnSave.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-300"></i><span>Đã lưu thành công!</span>`;
        if (window.lucide) lucide.createIcons();
      } catch (err) {
        console.error('Lỗi khi lưu dữ liệu:', err);
        alert('Lỗi khi lưu dữ liệu: ' + err.message);
      } finally {
        setTimeout(() => {
          btnSave.innerHTML = origHtml;
          btnSave.disabled = false;
          btnSave.classList.remove('opacity-80', 'cursor-wait');
          if (window.lucide) lucide.createIcons();
        }, 2200);
      }
    });
  }

  // Nút Lưu riêng trong tab Case Studies
  document.querySelectorAll('.btn-save-case-tab').forEach(btn => {
    btn.addEventListener('click', async () => {
      const origHtml = btn.innerHTML;
      btn.disabled = true;
      btn.classList.add('opacity-80', 'cursor-wait');
      btn.innerHTML = `<i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i><span>Đang lưu...</span>`;
      if (window.lucide) lucide.createIcons();

      try {
        await saveAllChanges(true);
        btn.innerHTML = `<i data-lucide="check" class="w-4 h-4 text-emerald-300"></i><span>Đã lưu thành công!</span>`;
        if (window.lucide) lucide.createIcons();
      } catch (err) {
        console.error('Lỗi khi lưu Case Studies:', err);
        alert('Lỗi khi lưu: ' + err.message);
      } finally {
        setTimeout(() => {
          btn.innerHTML = origHtml;
          btn.disabled = false;
          btn.classList.remove('opacity-80', 'cursor-wait');
          if (window.lucide) lucide.createIcons();
        }, 2200);
      }
    });
  });

  // Tự động lưu trước khi mở xem Portfolio (đảm bảo dữ liệu mới nhất luôn hiển thị)
  document.querySelectorAll('a[href="index.html"]').forEach(link => {
    link.addEventListener('click', async () => {
      try {
        await saveAllChanges(false);
      } catch (e) {}
    });
  });

  // Nút Xuất File JSON (Backup)
  const btnExport = document.getElementById('btn-export-json');
  if (btnExport) {
    btnExport.addEventListener('click', async () => {
      await saveAllChanges(false);
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(currentData, null, 2));
      const dlAnchorElem = document.createElement('a');
      dlAnchorElem.setAttribute("href", dataStr);
      dlAnchorElem.setAttribute("download", `portfolio-backup-${new Date().toISOString().slice(0,10)}.json`);
      dlAnchorElem.click();
      showToast("Đã tải file sao lưu!", "File JSON cấu hình đã được tải về máy của bạn.");
    });
  }

  // Nút Nhập File JSON (Restore)
  const inputImport = document.getElementById('input-import-json');
  if (inputImport) {
    inputImport.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          if (parsed && (parsed.profile || parsed.stats)) {
            currentData = parsed;
            window.PortfolioStore.save(currentData);
            loadDataIntoAdmin();
            showToast("Khôi phục thành công!", "Dữ liệu từ file JSON đã được áp dụng hoàn tất.");
          } else {
            alert("File JSON không hợp lệ hoặc không đúng cấu trúc Portfolio!");
          }
        } catch (err) {
          alert("Lỗi khi đọc file JSON: " + err.message);
        }
      };
      reader.readAsText(file);
    });
  }

  // Nút Khôi phục về Mặc định (Reset)
  const btnReset = document.getElementById('btn-reset-default');
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (confirm("CẢNH BÁO: Bạn có chắc chắn muốn xóa toàn bộ tùy biến và khôi phục lại dữ liệu mẫu gốc ban đầu không?")) {
        currentData = window.PortfolioStore.reset();
        loadDataIntoAdmin();
        showToast("Đã khôi phục mặc định!", "Trang web đã được đưa về mẫu thiết kế ban đầu.");
      }
    });
  }
}

async function saveAllChanges(showSuccessToast = true) {
  // 1. Profile
  currentData.profile = {
    ...currentData.profile,
    fullName: getVal('prof-fullName'),
    shortName: getVal('prof-shortName'),
    logoLetter: getVal('prof-logoLetter'),
    jobTitle: getVal('prof-jobTitle'),
    badgeText: getVal('prof-badgeText'),
    location: getVal('prof-location'),
    avatarUrl: getVal('prof-avatarUrl'),
    cvUrl: getVal('prof-cvUrl') || currentData.profile?.cvUrl || '',
    cvFileName: getVal('prof-cvFileName') || currentData.profile?.cvFileName || 'CV-Le-Mai-Quan.pdf',
    heroHeadline: getVal('prof-heroHeadline'),
    heroBio: getVal('prof-heroBio'),
    philosophy: getVal('prof-philosophy'),
    aboutHeading: getVal('about-heading-input'),
    aboutStory1: getVal('about-story1-input'),
    aboutStory2: getVal('about-story2-input'),
    aboutBadgeTitle: getVal('about-badge-title-input'),
    aboutBadgeValue: getVal('about-badge-value-input'),
    aboutImage: getVal('about-image-input')
  };

  // 2. Stats (bảo toàn cấu trúc dữ liệu nếu có)
  if (!currentData.stats) {
    currentData.stats = window.PortfolioStore?.defaults?.stats || {};
  }

  // 2.5 Partners
  document.querySelectorAll('.partner-name-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.partners && currentData.partners[idx]) currentData.partners[idx].name = input.value;
  });
  document.querySelectorAll('.partner-tag-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.partners && currentData.partners[idx]) currentData.partners[idx].tag = input.value;
  });
  document.querySelectorAll('.partner-logo-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.partners && currentData.partners[idx]) currentData.partners[idx].logo = input.value;
  });
  document.querySelectorAll('.partner-link-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.partners && currentData.partners[idx]) currentData.partners[idx].link = input.value;
  });

  // 3. Skills
  document.querySelectorAll('.skill-title-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.skills[idx]) currentData.skills[idx].title = input.value;
  });
  document.querySelectorAll('.skill-desc-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.skills[idx]) currentData.skills[idx].desc = input.value;
  });
  document.querySelectorAll('.skill-items-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.skills[idx]) {
      // Tách theo dòng mới (\n) để giữ nguyên vẹn các mục có dấu phẩy trong ngoặc
      currentData.skills[idx].items = input.value
        .split('\n')
        .map(s => s.trim())
        .filter(Boolean);
    }
  });

  // 4. Case Studies
  document.querySelectorAll('.cs-field').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    const field = input.getAttribute('data-field');
    if (currentData.caseStudies[idx]) {
      currentData.caseStudies[idx][field] = input.value;
    }
  });
  document.querySelectorAll('.cs-featured-checkbox').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.caseStudies[idx]) {
      currentData.caseStudies[idx].featured = input.checked;
    }
  });
  document.querySelectorAll('.cs-solutions-field').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.caseStudies[idx]) {
      currentData.caseStudies[idx].solution = input.value.split('\n').map(s => s.trim()).filter(Boolean);
    }
  });

  // Lưu 3 chỉ số thống kê của từng Case Study
  currentData.caseStudies.forEach((cs, csIdx) => {
    ['stat1', 'stat2', 'stat3'].forEach(stKey => {
      const valEl = document.querySelector(`.cs-stat-val[data-idx="${csIdx}"][data-stat="${stKey}"]`);
      const lblEl = document.querySelector(`.cs-stat-lbl[data-idx="${csIdx}"][data-stat="${stKey}"]`);
      if (valEl && lblEl) {
        cs[stKey] = {
          value: valEl.value.trim() || cs[stKey]?.value || '-',
          label: lblEl.value.trim() || cs[stKey]?.label || ''
        };
      }
    });

    // Đồng bộ kết quả đo lường (results) cho Modal Popup nếu cần
    if (cs.stat1 && cs.stat2) {
      cs.results = [
        { label: cs.stat1.label || 'Doanh thu đạt', value: cs.stat1.value || '-', note: 'Kết quả đo lường' },
        { label: cs.stat2.label || 'Hiệu suất', value: cs.stat2.value || '-', note: 'Chỉ số thực tế' },
        { label: cs.stat3?.label || 'Tối ưu', value: cs.stat3?.value || '-', note: 'Tăng trưởng' }
      ];
    }
  });

  // Lưu thư viện hình ảnh minh chứng của từng Case Study
  currentData.caseStudies.forEach((cs, csIdx) => {
    const galleryItems = [];
    document.querySelectorAll(`.cs-gallery-item[data-cs-idx="${csIdx}"]`).forEach(item => {
      const urlInput = item.querySelector('.cs-gallery-url');
      const capInput = item.querySelector('.cs-gallery-caption');
      const url = urlInput ? urlInput.value.trim() : '';
      const caption = capInput ? capInput.value.trim() : '';
      if (url) {
        galleryItems.push({ url, caption });
      }
    });
    if (galleryItems.length > 0 || cs.gallery) {
      cs.gallery = galleryItems;
    }
  });

  // 5. Services
  document.querySelectorAll('.svc-title-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.services[idx]) currentData.services[idx].title = input.value;
  });
  document.querySelectorAll('.svc-desc-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.services[idx]) currentData.services[idx].description = input.value;
  });
  document.querySelectorAll('.svc-features-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.services[idx]) {
      currentData.services[idx].features = input.value.split('\n').map(s => s.trim()).filter(Boolean);
    }
  });
  document.querySelectorAll('.svc-highlight-checkbox').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.services[idx]) currentData.services[idx].highlighted = input.checked;
  });

  // 6. Testimonials
  document.querySelectorAll('.testi-name-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.testimonials[idx]) currentData.testimonials[idx].name = input.value;
  });
  document.querySelectorAll('.testi-role-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.testimonials[idx]) currentData.testimonials[idx].role = input.value;
  });
  document.querySelectorAll('.testi-quote-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.testimonials[idx]) currentData.testimonials[idx].quote = input.value;
  });
  document.querySelectorAll('.testi-avatar-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.testimonials[idx]) currentData.testimonials[idx].avatar = input.value;
  });
  document.querySelectorAll('.testi-chat-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.testimonials[idx]) currentData.testimonials[idx].chatImage = input.value;
  });

  // 6.5 Certifications & Diplomas
  document.querySelectorAll('.cert-title-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.certifications[idx]) currentData.certifications[idx].title = input.value;
  });
  document.querySelectorAll('.cert-sub-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.certifications[idx]) currentData.certifications[idx].sub = input.value;
  });
  document.querySelectorAll('.cert-issuer-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.certifications[idx]) currentData.certifications[idx].issuer = input.value;
  });
  document.querySelectorAll('.cert-date-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.certifications[idx]) currentData.certifications[idx].date = input.value;
  });
  document.querySelectorAll('.cert-image-input').forEach(input => {
    const idx = parseInt(input.getAttribute('data-idx'), 10);
    if (currentData.certifications[idx]) currentData.certifications[idx].image = input.value;
  });

  // 7. Chart Data
  const chartRevs = [];
  const chartRoas = [];
  document.querySelectorAll('.chart-rev-input').forEach(input => {
    chartRevs.push(parseFloat(input.value) || 0);
  });
  document.querySelectorAll('.chart-roas-input').forEach(input => {
    chartRoas.push(parseFloat(input.value) || 0);
  });
  if (chartRevs.length === 12) currentData.chartData.revenue = chartRevs;
  if (chartRoas.length === 12) currentData.chartData.roas = chartRoas;

  // 8. Contact
  currentData.contact = {
    email: getVal('contact-email'),
    phone: getVal('contact-phone'),
    location: getVal('contact-location'),
    zaloUrl: getVal('contact-zalo'),
    linkedinUrl: getVal('contact-linkedin'),
    facebookUrl: getVal('contact-facebook')
  };

  // 9. Tự động kiểm tra và nén toàn bộ ảnh Base64 nếu dung lượng còn lớn để đảm bảo không bị quá tải
  if (currentData.caseStudies && Array.isArray(currentData.caseStudies)) {
    for (const cs of currentData.caseStudies) {
      if (cs.image && cs.image.startsWith('data:image')) {
        cs.image = await compressBase64(cs.image, 1200, 800, 0.82);
      }
      if (cs.gallery && Array.isArray(cs.gallery)) {
        for (const g of cs.gallery) {
          if (g.url && g.url.startsWith('data:image')) {
            g.url = await compressBase64(g.url, 1200, 900, 0.82);
          }
        }
      }
    }
  }

  if (currentData.profile) {
    if (currentData.profile.avatarUrl && currentData.profile.avatarUrl.startsWith('data:image')) {
      currentData.profile.avatarUrl = await compressBase64(currentData.profile.avatarUrl, 800, 800, 0.85);
    }
    if (currentData.profile.aboutImage && currentData.profile.aboutImage.startsWith('data:image')) {
      currentData.profile.aboutImage = await compressBase64(currentData.profile.aboutImage, 1200, 1000, 0.85);
    }
  }

  if (currentData.testimonials && Array.isArray(currentData.testimonials)) {
    for (const t of currentData.testimonials) {
      if (t.chatImage && t.chatImage.startsWith('data:image')) {
        t.chatImage = await compressBase64(t.chatImage, 1000, 1200, 0.82);
      }
    }
  }

  if (currentData.certifications && Array.isArray(currentData.certifications)) {
    for (const c of currentData.certifications) {
      if (c.image && c.image.startsWith('data:image')) {
        c.image = await compressBase64(c.image, 1200, 900, 0.82);
      }
    }
  }

  currentData.lastSaved = Date.now();
  // Lưu vào Store (Đồng bộ kép: localStorage + IndexedDB)
  const saved = await window.PortfolioStore.save(currentData);

  if (showSuccessToast) {
    showToast("Đã lưu tất cả thay đổi thành công!", "Dữ liệu & hình ảnh Case Studies đã được tối ưu và cập nhật hoàn tất. Bạn có thể mở xem Portfolio ngay!");
  }
}

function showToast(title, desc) {
  const toast = document.getElementById('admin-toast');
  const titleEl = document.getElementById('admin-toast-title');
  const descEl = document.getElementById('admin-toast-desc');

  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = desc;

  if (toast) {
    toast.classList.remove('translate-y-24', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    setTimeout(() => {
      toast.classList.add('translate-y-24', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 4000);
  }
}
