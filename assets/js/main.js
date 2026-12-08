/* ==========================================================================
   LINKURA WEBSITE - MASTER INTERACTIVE & MOTION ENGINE
   Creative Capsule Stickers, 3D Fan-Deck, Animated Widgets & Pure Bilingual Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  let currentLang = 'ar';

  // 1. Language Switcher
  const langToggleBtn = document.getElementById('langToggleBtn');
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      updateLanguage(currentLang);
    });
  }

  function updateLanguage(lang) {
    document.body.className = lang === 'en' ? 'lang-en' : '';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    
    if (langToggleBtn) {
      langToggleBtn.innerHTML = `<span>🌐</span> ${linkuraData[lang].nav.langSwitch}`;
    }

    renderNav(lang);
    renderHero(lang);
    renderManifesto(lang);
    renderAbout(lang);
    renderSectors(lang);
    renderModels(lang);
    renderComparison(lang);
    renderServices(lang);
    renderPricing(lang);
    renderAuditRoadmap(lang);
    renderProcess(lang);
    renderFAQ(lang);
    renderFooter(lang);
    renderModal(lang);
    
    updateCommissionCalc();
    initScrollReveal();
  }

  // 2. Render Navigation
  function renderNav(lang) {
    const d = linkuraData[lang].nav;
    document.querySelector('[data-nav="about"]').textContent = d.about;
    document.querySelector('[data-nav="services"]').textContent = d.services;
    document.querySelector('[data-nav="sectors"]').textContent = d.sectors;
    document.querySelector('[data-nav="models"]').textContent = d.models;
    document.querySelector('[data-nav="comparison"]').textContent = d.comparison;
    document.querySelector('[data-nav="pricing"]').textContent = d.pricing;
    document.querySelector('[data-nav="process"]').textContent = d.process;
    document.querySelector('[data-nav="clients"]').textContent = d.clients;
    document.querySelector('[data-nav="faq"]').textContent = d.faq;
    document.querySelector('[data-nav="freeAuditBtn"]').textContent = d.freeAuditBtn;
  }

  // 3. Render Hero Section
  function renderHero(lang) {
    const d = linkuraData[lang].hero;
    document.getElementById('heroBadgeText').textContent = d.badge;
    document.getElementById('heroTitle').textContent = d.title;
    document.getElementById('heroSubtitle').textContent = d.subtitle;
    document.getElementById('heroCtaPrimary').textContent = d.ctaPrimary;
    document.getElementById('heroCtaSecondary').textContent = d.ctaSecondary;

    // Render Stats Strip
    const statsContainer = document.getElementById('heroStatsContainer');
    if (statsContainer) {
      statsContainer.innerHTML = d.stats.map(s => `
        <div class="stat-item">
          <span class="stat-number">${s.num}</span>
          <span class="stat-label">${s.label}</span>
        </div>
      `).join('');
    }
  }

  // 3.5 Render Dedicated Manifesto & Capsules Showcase Section
  function renderManifesto(lang) {
    const d = linkuraData[lang].manifesto;
    if (!d) return;
    const tagEl = document.getElementById('manifestoTag');
    if (tagEl) tagEl.textContent = d.tag;
    const titleEl = document.getElementById('manifestoTitle');
    if (titleEl) titleEl.textContent = d.title;

    const container = document.getElementById('manifestoCapsulesContainer');
    if (container && d.capsules) {
      container.innerHTML = d.capsules.map(c => `
        <div class="sticker-capsule ${c.theme} reveal-on-scroll">
          <span>${c.text}</span>
        </div>
      `).join('');
    }
  }

  // 4. Render About & Core Values
  function renderAbout(lang) {
    const d = linkuraData[lang].about;
    document.getElementById('aboutTag').textContent = d.tag;
    document.getElementById('aboutTitle').textContent = d.title;
    document.getElementById('aboutSubtitle').textContent = d.subtitle;
    document.getElementById('aboutDesc1').textContent = d.desc1;
    document.getElementById('aboutDesc2').textContent = d.desc2;
    document.getElementById('visionTitle').textContent = d.visionTitle;
    document.getElementById('visionDesc').textContent = d.visionDesc;
    document.getElementById('missionTitle').textContent = d.missionTitle;
    document.getElementById('missionDesc').textContent = d.missionDesc;
    document.getElementById('valuesTitle').textContent = d.valuesTitle;

    const valuesContainer = document.getElementById('valuesContainer');
    if (valuesContainer) {
      valuesContainer.innerHTML = d.values.map(v => `
        <div class="value-card reveal-on-scroll">
          <div class="value-icon-box">
            <img src="assets/icons3d/${v.icon}.png" alt="${v.title}" />
          </div>
          <h4>${v.title}</h4>
          <p>${v.desc}</p>
        </div>
      `).join('');
    }
  }

  // 5. Render Specialized Sectors
  function renderSectors(lang) {
    const d = linkuraData[lang].sectors;
    document.getElementById('sectorsTag').textContent = d.tag;
    document.getElementById('sectorsTitle').textContent = d.title;
    document.getElementById('sectorsSubtitle').textContent = d.subtitle;

    const container = document.getElementById('sectorsContainer');
    if (container) {
      container.innerHTML = d.list.map(sec => `
        <div class="sector-card reveal-on-scroll">
          <div>
            <div class="sector-icon">
              <img src="assets/icons3d/${sec.icon}.png" alt="${sec.name}" />
            </div>
            <h3>${sec.name}</h3>
            <p>${sec.desc}</p>
          </div>
          <div>
            <span class="sector-stats-badge">🔥 ${sec.stats}</span>
          </div>
        </div>
      `).join('');
    }
  }

  // 6. Render Delivery Models
  function renderModels(lang) {
    const d = linkuraData[lang].models;
    document.getElementById('modelsTag').textContent = d.tag;
    document.getElementById('modelsTitle').textContent = d.title;
    document.getElementById('modelsSubtitle').textContent = d.subtitle;

    const container = document.getElementById('modelsContainer');
    if (container) {
      container.innerHTML = d.list.map(m => `
        <div class="model-card reveal-on-scroll">
          <div>
            <span class="model-badge">${m.badge}</span>
            <div style="width: 56px; height: 56px; margin-bottom: 20px;">
              <img src="assets/icons3d/${m.icon}.png" alt="${m.title}" style="width:100%; height:100%; object-fit:contain;" />
            </div>
            <h3>${m.title}</h3>
            <p>${m.desc}</p>
          </div>
        </div>
      `).join('');
    }
  }

  // 7. Render Comparison Section (Battle Grid + 6 Criteria Cards)
  function renderComparison(lang) {
    const d = linkuraData[lang].comparison;
    document.getElementById('compTag').textContent = d.tag;
    document.getElementById('compTitle').textContent = d.title;
    document.getElementById('compSubtitle').textContent = d.subtitle;

    // Render Battle Arena Grid
    const battleContainer = document.getElementById('comparisonBattleContainer');
    if (battleContainer && d.battle) {
      battleContainer.innerHTML = `
        <div class="battle-card traditional reveal-on-scroll">
          <div>
            <div class="battle-badge traditional-badge">${d.battle.traditional.badge}</div>
            <h3 class="battle-title text-gradient" style="font-size: 1.5rem;">${d.battle.traditional.title}</h3>
            <p class="battle-subtitle">${d.battle.traditional.subtitle}</p>
            <ul class="battle-items-list">
              ${d.battle.traditional.items.map(item => `
                <li class="battle-item">
                  <span class="battle-item-icon">${item.icon}</span>
                  <div class="battle-item-content">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                  </div>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="battle-vs-divider">
          <div class="battle-vs-circle">VS</div>
        </div>

        <div class="battle-card linkura-card reveal-on-scroll">
          <div>
            <div class="battle-badge linkura-badge">${d.battle.linkura.badge}</div>
            <h3 class="battle-title text-gradient" style="font-size: 1.5rem;">${d.battle.linkura.title}</h3>
            <p class="battle-subtitle">${d.battle.linkura.subtitle}</p>
            <ul class="battle-items-list">
              ${d.battle.linkura.items.map(item => `
                <li class="battle-item">
                  <span class="battle-item-icon">${item.icon}</span>
                  <div class="battle-item-content">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                  </div>
                </li>
              `).join('')}
            </ul>
          </div>
          <div style="margin-top: 28px;">
            <button class="btn-primary open-modal-btn" style="width: 100%; font-size: 1.05rem; padding: 14px;">
              ${lang === 'ar' ? 'ابدأ الشراكة مع لينكورا الآن 🚀' : 'Start Your Linkura Partnership 🚀'}
            </button>
          </div>
        </div>
      `;
    }

    // Render 6 Criteria Cards
    const criteriaContainer = document.getElementById('comparisonCriteriaContainer');
    if (criteriaContainer && d.criteriaCards) {
      criteriaContainer.innerHTML = d.criteriaCards.map(c => `
        <div class="criteria-card reveal-on-scroll">
          <div>
            <div class="criteria-header">
              <div class="criteria-icon-box">
                <img src="assets/icons3d/${c.icon}.png" alt="${c.title}" />
              </div>
              <span class="criteria-advantage-chip">${c.advantage}</span>
            </div>
            <h4 class="criteria-title">${c.title}</h4>
            <div class="criteria-split">
              <div class="criteria-side traditional-side">
                <div class="side-label traditional-label"><span>❌</span> ${lang === 'ar' ? 'الإدارة التقليدية:' : 'In-House HR:'}</div>
                <div class="side-text">${c.traditional}</div>
              </div>
              <div class="criteria-side linkura-side">
                <div class="side-label linkura-label"><span>⚡</span> ${lang === 'ar' ? 'شريك لينكورا:' : 'Linkura Partner:'}</div>
                <div class="side-text">${c.linkura}</div>
              </div>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  // 8. Render Services Bento Grid (With Animated Soundwave & Avatar Widget Ref 3)
  function renderServices(lang) {
    const d = linkuraData[lang].services;
    document.getElementById('servicesTag').textContent = d.tag;
    document.getElementById('servicesTitle').textContent = d.title;
    document.getElementById('servicesSubtitle').textContent = d.subtitle;

    const container = document.getElementById('bentoGridContainer');
    if (container) {
      container.innerHTML = d.list.map((s, idx) => {
        if (s.featured) {
          return `
            <div class="bento-card bento-col-8 reveal-on-scroll">
              <div class="bento-header">
                <img src="assets/icons3d/${s.icon}.png" alt="${s.title}" class="bento-3d-icon" />
                <span class="bento-timeframe-tag">⏱ ${s.timeframe}</span>
              </div>
              <div class="bento-featured">
                <div class="bento-body">
                  <h3>${s.title}</h3>
                  <p>${s.desc}</p>
                  <ul class="bento-feature-bullet-list">
                    ${s.features.map(f => `<li>${f}</li>`).join('')}
                  </ul>
                </div>
                <div class="bento-featured-media">
                  <img src="assets/images/strategic_meeting.jpg" alt="${s.title}" />
                  <span class="bento-featured-badge">${s.badge}</span>
                </div>
              </div>
            </div>
          `;
        } else {
          // Add animated soundwave or avatar widget on specific bento cards
          let extraWidget = '';
          if (idx === 1) {
            extraWidget = `
              <div style="margin-top: 15px; display: flex; align-items: center; justify-content: space-between;">
                <span style="font-size: 0.78rem; color: var(--primary); font-weight: 700;">${lang === 'ar' ? 'دقة حسابية 100%' : '100% Accuracy'}</span>
                <div class="soundwave-bars-widget">
                  <div class="soundwave-bar"></div>
                  <div class="soundwave-bar"></div>
                  <div class="soundwave-bar"></div>
                  <div class="soundwave-bar"></div>
                  <div class="soundwave-bar"></div>
                  <div class="soundwave-bar"></div>
                </div>
              </div>
            `;
          } else if (idx === 2) {
            extraWidget = `
              <div style="margin-top: 15px;">
                <div class="team-avatars-glow-stack">
                  <div class="avatar-ring-item ring-orange"><img src="assets/images/hero_leader.jpg" alt="Recruiter" /></div>
                  <div class="avatar-ring-item ring-cyan"><img src="assets/images/workspace_founder.jpg" alt="Strategist" /></div>
                  <div class="avatar-ring-item ring-green"><img src="assets/images/team_collaborating.jpg" alt="Advisor" /></div>
                  <div class="avatar-ring-item ring-purple"><img src="assets/images/founders_discussing.jpg" alt="Partner" /></div>
                </div>
              </div>
            `;
          }

          return `
            <div class="bento-card bento-col-${s.col} reveal-on-scroll">
              <div>
                <div class="bento-header">
                  <img src="assets/icons3d/${s.icon}.png" alt="${s.title}" class="bento-3d-icon" />
                  <span class="bento-timeframe-tag">⏱ ${s.timeframe}</span>
                </div>
                <div class="bento-body">
                  <h3>${s.title}</h3>
                  <p>${s.desc}</p>
                  <ul class="bento-feature-bullet-list">
                    ${s.features.map(f => `<li>${f}</li>`).join('')}
                  </ul>
                  ${extraWidget}
                </div>
              </div>
            </div>
          `;
        }
      }).join('');
    }
  }

  // 9. Render Pricing & Fan-Deck Showcase
  function renderPricing(lang) {
    const d = linkuraData[lang].pricing;
    document.getElementById('pricingTag').textContent = d.tag;
    document.getElementById('pricingTitle').textContent = d.title;
    document.getElementById('pricingSubtitle').textContent = d.subtitle;
    document.getElementById('pricingTab1Btn').textContent = d.tab1;
    document.getElementById('pricingTab2Btn').textContent = d.tab2;
    document.getElementById('sliderLabelText').textContent = d.sliderLabel;
    document.getElementById('sliderNoteText').textContent = d.sliderNote;
    document.getElementById('commissionLabelText').textContent = d.commissionLabel;
    document.getElementById('commissionDescText').textContent = d.commissionDesc;
    document.getElementById('tiersTableTitle').textContent = d.tiersTableTitle;

    // Render 3D Fan-Deck Package Cards (Direct Hiring)
    const fandeckStage = document.getElementById('fandeckStage');
    if (fandeckStage && d.fandeckPackages) {
      fandeckStage.innerHTML = d.fandeckPackages.map(pkg => `
        <div class="fandeck-card card-theme-${pkg.theme} reveal-on-scroll" data-hires="${pkg.hiresCount}">
          <div>
            <div class="fandeck-top-bar">
              <div class="fandeck-icon-circle">
                <img src="assets/icons3d/${pkg.icon}.png" alt="${pkg.title}" />
              </div>
              <span class="fandeck-badge-pill">${pkg.badge}</span>
            </div>
            <h4 class="fandeck-title">${pkg.title}</h4>
            <p class="fandeck-hires-target">${pkg.target}</p>
            <div class="fandeck-rate-box">
              <div class="fandeck-rate-label">${pkg.rateLabel}</div>
              <div class="fandeck-rate-num">${pkg.rate}</div>
            </div>
            <ul class="fandeck-features-list">
              ${pkg.features.map(f => `
                <li>
                  <span class="check-icon">✓</span>
                  <span>${f}</span>
                </li>
              `).join('')}
            </ul>
          </div>
          <button class="fandeck-btn open-modal-btn" data-service="${pkg.title} (${pkg.target})">
            ${lang === 'ar' ? 'اختر هذه الباقة ↗' : 'Select Package ↗'}
          </button>
        </div>
      `).join('');

      // Click card to sync with slider
      document.querySelectorAll('.fandeck-card').forEach(card => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('.open-modal-btn')) return;
          const count = card.getAttribute('data-hires');
          if (hiresSlider && count) {
            hiresSlider.value = count;
            updateCommissionCalc();
          }
        });
      });
    }

    // Render Monthly Tiers
    const tiersContainer = document.getElementById('pricingTiersContainer');
    if (tiersContainer) {
      tiersContainer.innerHTML = d.tiers.map(tier => `
        <div class="tier-card ${tier.popular ? 'featured' : ''} reveal-on-scroll">
          ${tier.popular ? `<span class="tier-popular-tag">${lang === 'ar' ? 'الأكثر طلباً وتوسعاً' : 'Most Popular & Scaling'}</span>` : ''}
          <div>
            <div class="tier-header">
              <h3 class="tier-name">${tier.name}</h3>
              <p class="tier-target">${tier.target}</p>
              <div class="tier-price">${tier.price} <span>${lang === 'ar' ? 'ج.م / شهرياً' : 'EGP / month'}</span></div>
              <p class="tier-desc">${tier.desc}</p>
            </div>
            <ul class="tier-features">
              ${tier.features.map(f => `
                <li class="tier-feature-item">
                  <span class="check">✓</span>
                  <span>${f}</span>
                </li>
              `).join('')}
            </ul>
          </div>
          <button class="btn-primary open-modal-btn" style="width: 100%;" data-service="${tier.name}">
            ${tier.btnText}
          </button>
        </div>
      `).join('');
    }
  }

  // 10. Render Free Audit Roadmap
  function renderAuditRoadmap(lang) {
    const d = linkuraData[lang].auditRoadmap;
    document.getElementById('auditTag').textContent = d.tag;
    document.getElementById('auditTitle').textContent = d.title;
    document.getElementById('auditSubtitle').textContent = d.subtitle;

    const container = document.getElementById('auditRoadmapContainer');
    if (container) {
      container.innerHTML = d.steps.map(s => `
        <div class="audit-step-card reveal-on-scroll">
          <div class="audit-step-num">${s.step}</div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
      `).join('');
    }
  }

  // 11. Render Process Steps
  function renderProcess(lang) {
    const d = linkuraData[lang].process;
    document.getElementById('processTag').textContent = d.tag;
    document.getElementById('processTitle').textContent = d.title;
    document.getElementById('processSubtitle').textContent = d.subtitle;

    const container = document.getElementById('processContainer');
    if (container) {
      container.innerHTML = d.steps.map(step => `
        <div class="process-card reveal-on-scroll">
          <span class="process-step-num">${step.num}</span>
          <div class="process-icon-wrapper">
            <img src="assets/icons3d/${step.icon}.png" alt="${step.title}" />
          </div>
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
        </div>
      `).join('');
    }
  }

  // 12. Render FAQ Accordion
  function renderFAQ(lang) {
    const d = linkuraData[lang].faq;
    document.getElementById('faqTag').textContent = d.tag;
    document.getElementById('faqTitle').textContent = d.title;
    document.getElementById('faqSubtitle').textContent = d.subtitle;

    const container = document.getElementById('faqContainer');
    if (container) {
      container.innerHTML = d.items.map((item, idx) => `
        <div class="faq-item ${idx === 0 ? 'active' : ''} reveal-on-scroll">
          <div class="faq-question">
            <span>${item.q}</span>
            <span class="faq-toggle-icon">+</span>
          </div>
          <div class="faq-answer">
            <p>${item.a}</p>
          </div>
        </div>
      `).join('');

      document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
          const parent = q.parentElement;
          const wasActive = parent.classList.contains('active');
          document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
          if (!wasActive) {
            parent.classList.add('active');
          }
        });
      });
    }
  }

  // 13. Render Footer
  function renderFooter(lang) {
    const d = linkuraData[lang].footer;
    document.getElementById('footerCtaTitle').textContent = d.ctaTitle;
    document.getElementById('footerCtaSubtitle').textContent = d.ctaSubtitle;
    document.getElementById('footerCtaBtn').textContent = d.ctaBtn;
    document.getElementById('footerBrandDesc').textContent = d.brandDesc;
    document.getElementById('footerQuickLinksTitle').textContent = d.quickLinks;
    document.getElementById('footerContactTitle').textContent = d.contactTitle;
    document.getElementById('footerAddress').textContent = d.address;
    document.getElementById('footerPhone').textContent = d.phone;
    document.getElementById('footerEmail').textContent = d.email;
    document.getElementById('footerRights').textContent = d.rights;
  }

  // 14. Render Modal
  function renderModal(lang) {
    const d = linkuraData[lang].modal;
    document.getElementById('modalTitle').textContent = d.title;
    document.getElementById('modalSubtitle').textContent = d.subtitle;
    document.getElementById('modalNameLabel').textContent = d.nameLabel;
    document.getElementById('modalPhoneLabel').textContent = d.phoneLabel;
    document.getElementById('modalCompanyLabel').textContent = d.companyLabel;
    document.getElementById('modalServiceLabel').textContent = d.serviceLabel;
    document.getElementById('modalNotesLabel').textContent = d.notesLabel;
    document.getElementById('modalSubmitBtn').textContent = d.submitBtn;

    const selectEl = document.getElementById('modalServiceSelect');
    if (selectEl) {
      selectEl.innerHTML = d.serviceOptions.map(opt => `<option value="${opt}">${opt}</option>`).join('');
      renderCustomServiceDropdown(d.serviceOptions, selectEl.value);
    }
  }

  function renderCustomServiceDropdown(options, selectedValue) {
    const menuEl = document.getElementById('modalServiceMenu');
    const triggerTextEl = document.getElementById('modalServiceTriggerText');
    if (!menuEl || !triggerTextEl || !options.length) return;

    const activeVal = options.includes(selectedValue) ? selectedValue : options[0];
    triggerTextEl.textContent = activeVal;

    menuEl.innerHTML = options.map(opt => `
      <li class="custom-select-option ${opt === activeVal ? 'selected' : ''}" role="option" aria-selected="${opt === activeVal}" data-value="${opt.replace(/"/g, '&quot;')}">
        <span>${opt}</span>
        <span class="option-check">✓</span>
      </li>
    `).join('');
  }

  function syncCustomServiceDropdown(value) {
    const selectEl = document.getElementById('modalServiceSelect');
    const menuEl = document.getElementById('modalServiceMenu');
    const triggerTextEl = document.getElementById('modalServiceTriggerText');
    if (!selectEl || !menuEl || !triggerTextEl) return;

    const options = Array.from(selectEl.options).map(o => o.value);
    let matched = options.find(o => o === value) || options.find(o => value && o.includes(value));
    if (!matched && options.length) matched = options[0];

    if (matched) {
      selectEl.value = matched;
      triggerTextEl.textContent = matched;
      menuEl.querySelectorAll('.custom-select-option').forEach(li => {
        const isSelected = li.getAttribute('data-value') === matched;
        li.classList.toggle('selected', isSelected);
        li.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      });
    }
  }

  // 15. Client Marquee
  function initClientMarquee() {
    const track = document.getElementById('marqueeTrack');
    if (!track) return;
    
    const allLogos = [...clientLogos, ...clientLogos];
    track.innerHTML = allLogos.map(c => `
      <div class="client-logo-item" title="${c.name} (${c.category})">
        <img src="assets/clients/${c.file}" alt="${c.name}" loading="lazy" />
      </div>
    `).join('');
  }

  // 16. Commission Calculator Logic
  const hiresSlider = document.getElementById('hiresSlider');
  const sliderValDisplay = document.getElementById('sliderValDisplay');
  const commissionRateDisplay = document.getElementById('commissionRateDisplay');
  const commissionTierDesc = document.getElementById('commissionTierDesc');

  function updateCommissionCalc() {
    if (!hiresSlider) return;
    const count = parseInt(hiresSlider.value, 10);
    if (sliderValDisplay) {
      sliderValDisplay.textContent = count >= 500 ? '+500' : count;
    }

    const tier = commissionRates.find(r => count >= r.min && count <= r.max) || commissionRates[0];
    if (commissionRateDisplay) {
      commissionRateDisplay.textContent = tier.rate;
    }
    if (commissionTierDesc) {
      commissionTierDesc.textContent = currentLang === 'ar' 
        ? `باقة ${tier.labelAr}`
        : `Tier: ${tier.labelEn}`;
    }
  }

  if (hiresSlider) {
    hiresSlider.addEventListener('input', updateCommissionCalc);
  }

  // 17. Pricing Tabs
  const pricingTab1Btn = document.getElementById('pricingTab1Btn');
  const pricingTab2Btn = document.getElementById('pricingTab2Btn');
  const tabContent1 = document.getElementById('pricingTabContent1');
  const tabContent2 = document.getElementById('pricingTabContent2');

  if (pricingTab1Btn && pricingTab2Btn) {
    pricingTab1Btn.addEventListener('click', () => {
      pricingTab1Btn.classList.add('active');
      pricingTab2Btn.classList.remove('active');
      tabContent1.style.display = 'block';
      tabContent2.style.display = 'none';
    });

    pricingTab2Btn.addEventListener('click', () => {
      pricingTab2Btn.classList.add('active');
      pricingTab1Btn.classList.remove('active');
      tabContent1.style.display = 'none';
      tabContent2.style.display = 'block';
    });
  }

  // 18. Header Scroll Glass
  const header = document.querySelector('.header-glass');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // 19. Modal Controls
  const modalOverlay = document.getElementById('consultationModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const serviceWrapper = document.getElementById('modalServiceWrapper');
  const serviceTrigger = document.getElementById('modalServiceTrigger');
  const serviceMenu = document.getElementById('modalServiceMenu');

  function closeServiceDropdown() {
    serviceWrapper?.classList.remove('open');
    serviceTrigger?.setAttribute('aria-expanded', 'false');
  }

  serviceTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = serviceWrapper?.classList.toggle('open');
    serviceTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  serviceMenu?.addEventListener('click', (e) => {
    const optionEl = e.target.closest('.custom-select-option');
    if (!optionEl) return;
    const val = optionEl.getAttribute('data-value') || '';
    syncCustomServiceDropdown(val);
    closeServiceDropdown();
  });

  document.addEventListener('click', (e) => {
    if (serviceWrapper && !serviceWrapper.contains(e.target)) {
      closeServiceDropdown();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeServiceDropdown();
  });

  function openModal(defaultService = '') {
    if (modalOverlay) {
      closeServiceDropdown();
      modalOverlay.classList.add('active');
      if (defaultService) {
        syncCustomServiceDropdown(defaultService);
      }
    }
  }

  function closeModal() {
    closeServiceDropdown();
    modalOverlay?.classList.remove('active');
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('.open-modal-btn')) {
      e.preventDefault();
      const btn = e.target.closest('.open-modal-btn');
      const service = btn.getAttribute('data-service') || '';
      openModal(service);
    }
  });

  modalCloseBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // 20. WhatsApp Form Submission
  const consultationForm = document.getElementById('consultationForm');
  if (consultationForm) {
    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalNameInput').value;
      const phone = document.getElementById('modalPhoneInput').value;
      const company = document.getElementById('modalCompanyInput').value;
      const service = document.getElementById('modalServiceSelect').value;
      const notes = document.getElementById('modalNotesInput').value;

      const message = `*طلب استشارة مجانية من موقع LINKURA*%0A%0A` +
        `👤 *الاسم:* ${name}%0A` +
        `📱 *الهاتف:* ${phone}%0A` +
        `🏢 *الشركة:* ${company}%0A` +
        `🎯 *الخدمة المطلوبة:* ${service}%0A` +
        `📝 *ملاحظات:* ${notes || 'لا يوجد'}`;

      const whatsappUrl = `https://wa.me/201043473207?text=${message}`;
      window.open(whatsappUrl, '_blank');
      closeModal();
      consultationForm.reset();
      syncCustomServiceDropdown('');
    });
  }

  // 21. Mouse Glow Aura Cursor Light
  const cursorGlow = document.createElement('div');
  cursorGlow.className = 'cursor-glow-aura';
  document.body.appendChild(cursorGlow);

  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  // 22. Interactive 3D Tilt on Cards & Hero 3D Logo Parallax
  const hero3dLogo = document.getElementById('hero3dLogo');
  const tiltElements = document.querySelectorAll('.calc-card, .model-card, .sector-card, .criteria-card, .fandeck-card, .tier-card');
  
  tiltElements.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 23. Scroll Reveal Observer
  function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
      observer.observe(el);
    });
  }

  // Initialize
  initClientMarquee();
  updateLanguage('ar');
});
