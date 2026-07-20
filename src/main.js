import './style.css'
import './cv-styles.css'

// Default State
let cvData = {
  template: 'creative',
  personal: {
    name: 'M IRSAN',
    title: '',
    email: 'muhammad.irsan.dev@gmail.com',
    phone: '0815 6393 1259',
    location: 'Cianjur, Jawa Barat',
    portfolio: 'portofolio-irsandev.vercel.app',
    summary: '',
    photo: '/pp2.jpeg'
  },
  experience: [
    {
      id: 'exp1',
      title: 'Sales/Marketing',
      company: 'MSS BCA',
      date: 'Mei 2026 - Saat ini',
      desc: '- Melakukan negosiasi dan akuisisi klien (merchant) baru secara langsung di lapangan.\n- Membangun dan menjaga hubungan baik dengan mitra merchant untuk memastikan kepuasan layanan.\n- Mampu memenuhi target pertumbuhan merchant harian/bulanan yang ditetapkan.'
    },
    {
      id: 'exp2',
      title: 'Content Creator (IT Focus) & Independent Seller',
      company: 'Mandiri / Freelance',
      date: '2025 - Saat ini',
      desc: '- Mengelola kanal YouTube, TikTok, dan Instagram (@irsan_dev) dengan rutin merilis konten edukasi IT dan pemrograman.\n- Mengembangkan aplikasi mandiri (seperti Aplikasi Kasir 100% Offline dan Aplikasi Laundry) dari tahap perancangan hingga rilis.\n- Memasarkan produk digital secara independen melalui strategi digital marketing di media sosial.'
    },
    {
      id: 'exp3',
      title: 'Sales',
      company: 'PT Dika / Vendor BCA',
      date: 'Desember 2021 - Juli 2022',
      desc: '- Memasarkan dan mengedukasi calon nasabah mengenai berbagai produk perbankan BCA.\n- Mencari prospek pelanggan potensial dan membantu proses pendaftaran/pengajuan layanan keuangan.\n- Menyusun pencatatan laporan penjualan secara berkala.'
    },
    {
      id: 'exp4',
      title: 'Administrasi',
      company: 'Hotel Mitra OYO',
      date: 'Juli 2021 - November 2021',
      desc: '- Mengelola operasional harian hotel termasuk proses check-in, check-out, dan pencatatan data tamu.\n- Menangani administrasi perhotelan, pembukuan ringan, dan pengelolaan inventaris kamar.\n- Memberikan pelayanan pelanggan (customer service) yang responsif dan solutif.'
    }
  ],
  education: [
    {
      id: Date.now().toString() + 'e1',
      institution: 'Universitas Suryakancana',
      degree: 'S1 Teknik Informatika',
      date: '2022 - Sekarang',
      gpa: ''
    },
    {
      id: Date.now().toString() + 'e2',
      institution: 'SMK Negeri 1 Cikalongkulon',
      degree: 'Teknik Komputer dan Jaringan (TKJ)',
      date: 'Lulus 2021',
      gpa: ''
    }
  ],
  skills: {
    hard: 'Web & App Development\nNode.js, Aplikasi Kasir/Laundry.\n\nVideo Editing & Content\nCanva, CapCut, Premiere.\n\nDigital Marketing\nMedsos & Teks Promosi.\n\nMs Office & Admin\nWord, Excel, PPT.\n\nTroubleshooting Jaringan\nHardware & Networking.',
    soft: 'Direct Selling\nAkuisisi Klien Lapangan.\n\nPublic Speaking\nYouTube Live Streaming.\n\nAdaptasi Lapangan\nMobilitas Tinggi.\n\nTarget-Oriented\nMemenuhi Target Penjualan.\n\nTeliti & Tanggung Jawab\nAdministrasi Operasional.'
  },
  atsOnly: {
    certifications: '- Certified Legal Compliance Professional (CLCP)\n- Certified Contract Drafter Professional',
    awards: '- 1st place in the Constitutional Debate Competition\n- 2nd place in the ALSA Indonesia Legal Review'
  }
};

// DOM Elements
const els = {
  templateRadios: document.querySelectorAll('input[name="templateType"]'),
  sectionCert: document.getElementById('section-cert'),
  previewContainer: document.getElementById('cv-preview'),
  btnDownload: document.getElementById('btn-download'),
  
  // Personal inputs
  inpPhoto: document.getElementById('inp-photo'),
  inpName: document.getElementById('inp-name'),
  inpTitle: document.getElementById('inp-title'),
  inpEmail: document.getElementById('inp-email'),
  inpPhone: document.getElementById('inp-phone'),
  inpLocation: document.getElementById('inp-location'),
  inpPortfolio: document.getElementById('inp-portfolio'),
  inpSummary: document.getElementById('inp-summary'),
  
  // Skills
  inpHardskill: document.getElementById('inp-hardskill'),
  inpSoftskill: document.getElementById('inp-softskill'),
  
  // ATS
  inpCert: document.getElementById('inp-cert'),
  inpAward: document.getElementById('inp-award'),
  
  // Dynamic Lists
  expList: document.getElementById('experience-list'),
  btnAddExp: document.getElementById('btn-add-exp'),
  eduList: document.getElementById('education-list'),
  btnAddEdu: document.getElementById('btn-add-edu')
};

// Initialize App
function init() {
  bindEvents();
  renderDynamicForms();
  updatePreview();
}

function bindEvents() {
  els.templateRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      cvData.template = e.target.value;
      if(cvData.template === 'ats') {
        els.sectionCert.classList.remove('hidden');
      } else {
        els.sectionCert.classList.add('hidden');
      }
      updatePreview();
    });
  });

  const personalInputs = ['name', 'title', 'email', 'phone', 'location', 'portfolio', 'summary'];
  personalInputs.forEach(key => {
    const elName = 'inp' + key.charAt(0).toUpperCase() + key.slice(1);
    els[elName].addEventListener('input', (e) => {
      cvData.personal[key] = e.target.value;
      updatePreview();
    });
  });

  // Handle Photo Upload
  els.inpPhoto.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(event) {
        cvData.personal.photo = event.target.result;
        updatePreview();
      };
      reader.readAsDataURL(file);
    }
  });

  els.inpHardskill.addEventListener('input', (e) => { cvData.skills.hard = e.target.value; updatePreview(); });
  els.inpSoftskill.addEventListener('input', (e) => { cvData.skills.soft = e.target.value; updatePreview(); });
  els.inpCert.addEventListener('input', (e) => { cvData.atsOnly.certifications = e.target.value; updatePreview(); });
  els.inpAward.addEventListener('input', (e) => { cvData.atsOnly.awards = e.target.value; updatePreview(); });

  els.btnAddExp.addEventListener('click', () => {
    cvData.experience.push({ id: Date.now().toString(), title: '', company: '', date: '', desc: '' });
    renderDynamicForms();
    updatePreview();
  });

  els.btnAddEdu.addEventListener('click', () => {
    cvData.education.push({ id: Date.now().toString(), institution: '', degree: '', date: '', gpa: '' });
    renderDynamicForms();
    updatePreview();
  });

  els.btnDownload.addEventListener('click', () => {
    els.btnDownload.textContent = 'Memproses PDF...';
    els.btnDownload.disabled = true;

    const element = els.previewContainer;
    
    // Konfigurasi html2pdf
    const opt = {
      margin:       0,
      filename:     `CV_${cvData.personal.name.replace(/\s+/g, '_')}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // Hapus bayangan (shadow) sementara agar hasil PDF bersih
    const originalShadow = element.style.boxShadow;
    const originalMinHeight = element.style.minHeight;
    element.style.boxShadow = 'none';
    // Gunakan 296mm untuk mencegah bug pembulatan desimal yang membuat halaman ke-2 kosong
    element.style.minHeight = '296mm';

    html2pdf().set(opt).from(element).save().then(() => {
      // Kembalikan style
      element.style.boxShadow = originalShadow;
      element.style.minHeight = originalMinHeight;
      els.btnDownload.textContent = 'Download PDF';
      els.btnDownload.disabled = false;
    });
  });
}

function renderDynamicForms() {
  // Experience
  els.expList.innerHTML = cvData.experience.map((exp, index) => `
    <div class="dynamic-item">
      <button class="btn-remove" onclick="removeExp('${exp.id}')">Hapus</button>
      <div class="form-group">
        <label>Posisi Pekerjaan</label>
        <input type="text" value="${exp.title}" oninput="updateExp('${exp.id}', 'title', this.value)">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Perusahaan</label>
          <input type="text" value="${exp.company}" oninput="updateExp('${exp.id}', 'company', this.value)">
        </div>
        <div class="form-group">
          <label>Tahun</label>
          <input type="text" value="${exp.date}" placeholder="2021 - Sekarang" oninput="updateExp('${exp.id}', 'date', this.value)">
        </div>
      </div>
      <div class="form-group">
        <label>Deskripsi (Gunakan - untuk bullet list)</label>
        <textarea rows="3" oninput="updateExp('${exp.id}', 'desc', this.value)">${exp.desc}</textarea>
      </div>
    </div>
  `).join('');

  // Education
  els.eduList.innerHTML = cvData.education.map((edu, index) => `
    <div class="dynamic-item">
      <button class="btn-remove" onclick="removeEdu('${edu.id}')">Hapus</button>
      <div class="form-group">
        <label>Institusi</label>
        <input type="text" value="${edu.institution}" oninput="updateEdu('${edu.id}', 'institution', this.value)">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Gelar / Jurusan</label>
          <input type="text" value="${edu.degree}" oninput="updateEdu('${edu.id}', 'degree', this.value)">
        </div>
        <div class="form-group">
          <label>Tahun</label>
          <input type="text" value="${edu.date}" oninput="updateEdu('${edu.id}', 'date', this.value)">
        </div>
      </div>
      <div class="form-group">
        <label>Nilai / IPK (Opsional)</label>
        <input type="text" value="${edu.gpa}" oninput="updateEdu('${edu.id}', 'gpa', this.value)">
      </div>
    </div>
  `).join('');
}

// Global functions for inline event handlers
window.removeExp = (id) => {
  cvData.experience = cvData.experience.filter(e => e.id !== id);
  renderDynamicForms();
  updatePreview();
};
window.updateExp = (id, field, value) => {
  const exp = cvData.experience.find(e => e.id === id);
  if(exp) { exp[field] = value; updatePreview(); }
};
window.removeEdu = (id) => {
  cvData.education = cvData.education.filter(e => e.id !== id);
  renderDynamicForms();
  updatePreview();
};
window.updateEdu = (id, field, value) => {
  const edu = cvData.education.find(e => e.id === id);
  if(edu) { edu[field] = value; updatePreview(); }
};

// Markdown-like list parser
function parseList(text) {
  if (!text) return '';
  const lines = text.split('\n').filter(l => l.trim() !== '');
  const items = lines.map(l => {
    let content = l.trim();
    if(content.startsWith('-') || content.startsWith('•')) {
      content = content.substring(1).trim();
    }
    return `<li>${content}</li>`;
  }).join('');
  return items ? `<ul>${items}</ul>` : '';
}

function parseSkillList(text) {
  if (!text) return '';
  const blocks = text.split('\n\n').filter(b => b.trim() !== '');
  return blocks.map(block => {
    const lines = block.split('\n').map(l => l.trim()).filter(l => l !== '');
    if (lines.length > 1) {
      return `<li><strong>${lines[0]}</strong><br/>${lines.slice(1).join('<br/>')}</li>`;
    } else if (lines.length === 1) {
      return `<li>${lines[0]}</li>`;
    }
    return '';
  }).join('');
}

// Render Templates
function updatePreview() {
  if (cvData.template === 'creative') {
    els.previewContainer.innerHTML = renderCreativeTemplate();
  } else {
    els.previewContainer.innerHTML = renderAtsTemplate();
  }
}

function renderCreativeTemplate() {
  const { personal, experience, education, skills } = cvData;
  return `
    <div class="cv-creative">
      <aside class="cv-sidebar">
        <div class="photo-container">
          ${personal.photo 
            ? `<img src="${personal.photo}" alt="Profil Foto" />` 
            : `<svg viewBox="0 0 24 24" fill="#38bdf8" style="width:100%; height:100%; transform: scale(1.2) translateY(10%);">
                 <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
               </svg>`
          }
        </div>
        
        <div class="section-title">KONTAK</div>
        <ul class="contact-list">
          ${personal.location ? `<li>📍 ${personal.location}</li>` : ''}
          ${personal.portfolio ? `<li>🌐 ${personal.portfolio}</li>` : ''}
          ${personal.email ? `<li>✉️ ${personal.email}</li>` : ''}
          ${personal.phone ? `<li>📞 ${personal.phone}</li>` : ''}
        </ul>

        <div class="section-title">PENDIDIKAN</div>
        ${education.map(edu => `
          <div class="edu-item">
            <h4>${edu.institution}</h4>
            <p>${edu.degree}</p>
            ${edu.gpa ? `<p>${edu.gpa}</p>` : ''}
            <p>${edu.date}</p>
          </div>
        `).join('')}

        <div class="section-title">TOOLS & HARD SKILL</div>
        <ul class="skills-list">
          ${parseSkillList(skills.hard)}
        </ul>

        <div class="section-title">SOFT SKILL</div>
        <ul class="skills-list">
          ${parseSkillList(skills.soft)}
        </ul>
      </aside>

      <main class="cv-main">
        <div class="header-name">
          <h1>${personal.name || 'Nama Anda'}</h1>
        </div>

        ${personal.summary ? `
        <div class="section-title">RINGKASAN</div>
        <div class="summary-text">${personal.summary}</div>
        ` : ''}

        ${experience.length > 0 ? `
        <div class="section-title">PENGALAMAN KERJA</div>
        ${experience.map(exp => `
          <div class="exp-item">
            <h3>${exp.title}</h3>
            <div class="exp-meta">${exp.company} (${exp.date})</div>
            ${parseList(exp.desc)}
          </div>
        `).join('')}
        ` : ''}
      </main>
    </div>
  `;
}

function renderAtsTemplate() {
  const { personal, experience, education, skills, atsOnly } = cvData;
  
  const contacts = [
    personal.phone,
    personal.email,
    personal.portfolio,
    personal.location
  ].filter(c => c && c.trim() !== '').join(' | ');

  return `
    <div class="cv-ats">
      <h1>${personal.name || 'NAMA ANDA'}</h1>
      <div class="contact-info">
        ${contacts}
      </div>

      <div class="summary-text">
        ${personal.summary}
      </div>

      <div class="cv-section">
        <div class="section-title">EDUCATION</div>
        ${education.map(edu => `
          <div class="item-header">
            <span class="item-title">${edu.institution}</span>
            <span class="item-meta-right">${edu.date}</span>
          </div>
          <div class="item-subtitle">
            <span>${edu.degree}</span>
            ${edu.gpa ? `<span>GPA: ${edu.gpa}</span>` : ''}
          </div>
        `).join('')}
      </div>

      <div class="cv-section">
        <div class="section-title">WORK EXPERIENCE</div>
        ${experience.map(exp => `
          <div class="item-header">
            <span class="item-title">${exp.company}</span>
            <span class="item-meta-right">${exp.date}</span>
          </div>
          <div class="item-subtitle">
            <span>${exp.title}</span>
          </div>
          ${parseList(exp.desc)}
        `).join('')}
      </div>

      ${atsOnly.certifications ? `
      <div class="cv-section">
        <div class="section-title">CERTIFICATION</div>
        ${parseList(atsOnly.certifications)}
      </div>
      ` : ''}

      ${atsOnly.awards ? `
      <div class="cv-section">
        <div class="section-title">AWARD</div>
        ${parseList(atsOnly.awards)}
      </div>
      ` : ''}

      <div class="cv-section">
        <div class="section-title">SKILLS</div>
        <div class="skills-line"><span>Hard Skill:</span> ${skills.hard}</div>
        <div class="skills-line"><span>Soft Skill:</span> ${skills.soft}</div>
      </div>
    </div>
  `;
}

// Start App
init();
