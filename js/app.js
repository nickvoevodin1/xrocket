(function () {
  "use strict";

  const cfg = window.XROCKET_CONFIG || {
    tgUsername: "Tupikov_A",
    tgBotToken: "",
    tgChatId: "1317386923",
    web3formsKey: "",
    phoneDisplay: "+7 (916) 472-65-80",
    phoneHref: "tel:+79164726580",
    email: "ip_artemtupikov19@bk.ru",
    legalEntity: "Тупиков Артём Дмитриевич",
    guidePdfPath: "assets/docs/xrocket-reels-guide-2027.pdf"
  };

  function buildTgUrl(text) {
    const cleanUser = String(cfg.tgUsername || "").replace(/^@/, "");
    return "https://t.me/" + cleanUser + "?text=" + encodeURIComponent(text);
  }

  // Hydrate dynamic contacts & Telegram links
  document.querySelectorAll("[data-tg-text]").forEach((el) => {
    const text = el.getAttribute("data-tg-text") || "Здравствуйте! Хочу обсудить ИИ-аватары XRocket.";
    el.setAttribute("href", buildTgUrl(text));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-config-phone]").forEach((el) => {
    el.textContent = cfg.phoneDisplay;
    if (el.tagName === "A") el.setAttribute("href", cfg.phoneHref);
  });
  document.querySelectorAll("[data-config-email]").forEach((el) => {
    el.textContent = cfg.email;
    if (el.tagName === "A") el.setAttribute("href", "mailto:" + cfg.email);
  });
  document.querySelectorAll("[data-config-legal]").forEach((el) => {
    el.textContent = cfg.legalEntity;
  });

  // Smooth Scroll Reveal (IntersectionObserver — progressive enhancement)
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");
  }
  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Mobile Drawer
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      burgerBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        burgerBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Cases Horizontal Carousel Buttons
  const casesTrack = document.getElementById("casesTrack");
  const casesPrev = document.getElementById("casesPrev");
  const casesNext = document.getElementById("casesNext");
  if (casesTrack && casesPrev && casesNext) {
    const scrollStep = () => Math.max(320, casesTrack.clientWidth * 0.68);
    casesPrev.addEventListener("click", () => casesTrack.scrollBy({ left: -scrollStep(), behavior: "smooth" }));
    casesNext.addEventListener("click", () => casesTrack.scrollBy({ left: scrollStep(), behavior: "smooth" }));
  }

  // Custom Video Players (auto-pause others)
  const allShells = Array.from(document.querySelectorAll(".video-shell"));
  function pauseAllExcept(currentVideo) {
    allShells.forEach((shell) => {
      const v = shell.querySelector("video");
      if (v && v !== currentVideo && !v.paused) {
        v.pause();
        shell.classList.remove("is-playing");
      }
    });
  }

  allShells.forEach((shell) => {
    const video = shell.querySelector("video");
    const overlayBtn = shell.querySelector(".video-overlay-play");
    const playToggle = shell.querySelector("[data-vc-play]");
    const muteToggle = shell.querySelector("[data-vc-mute]");
    const progressWrap = shell.querySelector(".vc-progress");
    const progressBar = shell.querySelector(".vc-progress-bar");
    if (!video) return;

    function updateIcons() {
      if (playToggle) {
        playToggle.setAttribute("aria-label", video.paused ? "Воспроизвести" : "Пауза");
        playToggle.innerHTML = video.paused
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'
          : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
      }
      if (muteToggle) {
        muteToggle.setAttribute("aria-label", video.muted ? "Включить звук" : "Выключить звук");
        muteToggle.innerHTML = video.muted
          ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>'
          : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
      }
    }

    function togglePlay() {
      if (video.paused) {
        pauseAllExcept(video);
        video.muted = false;
        const p = video.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            shell.classList.add("is-playing");
            shell.classList.remove("has-error");
            updateIcons();
          }).catch(() => shell.classList.add("has-error"));
        }
      } else {
        video.pause();
        shell.classList.remove("is-playing");
        updateIcons();
      }
    }

    if (overlayBtn) overlayBtn.addEventListener("click", togglePlay);
    if (playToggle) playToggle.addEventListener("click", togglePlay);
    video.addEventListener("click", togglePlay);
    if (muteToggle) muteToggle.addEventListener("click", (e) => { e.stopPropagation(); video.muted = !video.muted; updateIcons(); });
    video.addEventListener("timeupdate", () => {
      if (progressBar && video.duration) progressBar.style.width = ((video.currentTime / video.duration) * 100).toFixed(2) + "%";
    });
    video.addEventListener("ended", () => { shell.classList.remove("is-playing"); updateIcons(); });
    if (progressWrap) {
      progressWrap.addEventListener("click", (e) => {
        if (!video.duration) return;
        const rect = progressWrap.getBoundingClientRect();
        video.currentTime = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)) * video.duration;
      });
    }
    updateIcons();
  });

  // Pricing Toggle (Cash vs Non-cash +7%)
  const payToggleBtns = document.querySelectorAll("[data-pay-mode]");
  const tariffCards = document.querySelectorAll(".tariff-card");
  let currentPayMode = "cash";

  function updatePricingMode(mode) {
    currentPayMode = mode;
    payToggleBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-pay-mode") === mode));
    tariffCards.forEach((card) => {
      const priceEl = card.querySelector(".tariff-price");
      const noteEl = card.querySelector(".tariff-pay-note");
      const altEl = card.querySelector(".tariff-alt-price");
      const vol = card.getAttribute("data-volume");
      const cash = card.getAttribute("data-cash");
      const noncash = card.getAttribute("data-noncash");
      const selectBtn = card.querySelector("[data-select-tariff]");

      if (mode === "cash") {
        priceEl.textContent = cash;
        noteEl.textContent = "За наличный расчёт";
        altEl.textContent = "Безнал +7% — " + noncash;
      } else {
        priceEl.textContent = noncash;
        noteEl.textContent = "Безналичный расчёт (+7%)";
        altEl.textContent = "За наличный расчёт — " + cash;
      }
      if (selectBtn) {
        selectBtn.setAttribute("data-tariff-summary", vol + " (" + (mode === "cash" ? cash + ", наличный расчёт" : noncash + ", безнал +7%") + ")");
      }
    });
  }

  payToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => updatePricingMode(btn.getAttribute("data-pay-mode")));
  });

  // Click on Tariff -> smoothly scroll to Lead Form and preselect tariff
  document.querySelectorAll("[data-select-tariff]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-tariff-value");
      const selectEl = document.getElementById("leadTariff");
      if (selectEl && val) selectEl.value = val;
      const formSection = document.getElementById("request");
      if (formSection) formSection.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Real Lead Submission Helper (Telegram Bot API + Web3Forms Email)
  async function sendLeadPayload(payload) {
    const text =
      "🚀 Новая заявка с сайта XRocket\n" +
      "• Имя: " + payload.name + "\n" +
      "• Контакт: " + payload.contact + "\n" +
      "• Пакет: " + payload.tariff + "\n" +
      (payload.details ? "• Детали: " + payload.details + "\n" : "") +
      "• Способ оплаты: " + (currentPayMode === "cash" ? "Наличный расчёт" : "Безнал +7%");

    let sentAnywhere = false;

    // 1. Telegram Bot API
    if (cfg.tgBotToken && cfg.tgChatId) {
      try {
        const res = await fetch("https://api.telegram.org/bot" + cfg.tgBotToken + "/sendMessage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: cfg.tgChatId, text: text })
        });
        if (res.ok) sentAnywhere = true;
      } catch (e) {}
    }

    // 2. Web3Forms -> Email (ip_artemtupikov19@bk.ru)
    if (cfg.web3formsKey) {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: cfg.web3formsKey,
            subject: "Новая заявка XRocket: " + payload.tariff,
            from_name: "XRocket Landing",
            name: payload.name,
            contact: payload.contact,
            tariff: payload.tariff,
            message: text
          })
        });
        if (res.ok) sentAnywhere = true;
      } catch (e) {}
    }

    return { sentAnywhere, text };
  }

  // Main Lead Form Handler
  const leadForm = document.getElementById("leadForm");
  if (leadForm) {
    const statusEl = document.getElementById("leadFormStatus");
    const submitBtn = document.getElementById("leadSubmitBtn");

    leadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("leadName").value.trim();
      const contact = document.getElementById("leadContact").value.trim();
      const tariff = document.getElementById("leadTariff").value;
      const details = document.getElementById("leadComment").value.trim();

      if (!name || !contact) return;

      submitBtn.disabled = true;
      submitBtn.textContent = "Отправляем...";
      statusEl.className = "form-status";

      const { sentAnywhere, text } = await sendLeadPayload({ name, contact, tariff, details });

      submitBtn.disabled = false;
      submitBtn.textContent = "Отправить заявку";

      if (sentAnywhere) {
        statusEl.textContent = "Заявка отправлена! Мы свяжемся с вами в ближайшее время.";
        statusEl.classList.add("is-success");
        leadForm.reset();
      } else {
        // Graceful fallback to direct Telegram chat if bot/email keys are not yet configured
        statusEl.innerHTML = 'Перенаправляем в Telegram для мгновенной отправки заявки. <a href="' + buildTgUrl(text) + '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#fff;">Открыть чат вручную</a>';
        statusEl.classList.add("is-success");
        window.open(buildTgUrl(text), "_blank", "noopener,noreferrer");
      }
    });
  }

  // FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      btn.setAttribute("aria-expanded", String(item.classList.toggle("is-open")));
    });
  });

  // 4-Step Quiz Modal
  const modal = document.getElementById("quizModal");
  if (modal) {
    const steps = Array.from(modal.querySelectorAll(".quiz-step"));
    const progressFill = modal.querySelector(".quiz-progress-fill");
    const progressMeta = modal.querySelector(".quiz-progress-meta");
    const btnPrev = document.getElementById("quizPrev");
    const btnNext = document.getElementById("quizNext");
    const navWrap = document.getElementById("quizNav");
    const customNicheInput = document.getElementById("customNicheInput");

    const state = {
      step: 0,
      niche: "",
      tariffLabel: "30 видео — 180 000 ₽",
      tariffPrice: "180 000 ₽",
      tariffUnit: "За наличный расчёт (безнал +7% — 193 500 ₽)",
      platforms: [],
      blocker: ""
    };

    function openQuiz() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderStep();
    }
    function closeQuiz() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    function isCurrentStepValid() {
      if (state.step === 0) return Boolean(state.niche);
      if (state.step === 1) return Boolean(state.tariffLabel);
      if (state.step === 2) return state.platforms.length > 0;
      if (state.step === 3) return Boolean(state.blocker);
      return true;
    }
    function renderStep() {
      steps.forEach((s, idx) => s.classList.toggle("is-active", idx === state.step));
      if (state.step < 4) {
        progressMeta.textContent = "Шаг " + (state.step + 1) + " из 4";
        progressFill.style.width = ((state.step + 1) * 25) + "%";
        navWrap.style.display = "flex";
        btnPrev.style.visibility = state.step === 0 ? "hidden" : "visible";
        btnNext.textContent = state.step === 3 ? "Показать расчёт" : "Далее";
        btnNext.disabled = !isCurrentStepValid();
      } else {
        progressMeta.textContent = "Расчёт готов";
        progressFill.style.width = "100%";
        navWrap.style.display = "none";
        const finalNiche = state.niche === "Другая ниша" && customNicheInput.value.trim() ? customNicheInput.value.trim() : state.niche;
        document.getElementById("quizResultTariff").textContent = state.tariffLabel;
        document.getElementById("quizResultPrice").textContent = state.tariffPrice;
        document.getElementById("quizResultUnit").textContent = state.tariffUnit;
        const summary =
          "Здравствуйте! Прошёл(а) расчёт на сайте XRocket.\n" +
          "• Ниша: " + finalNiche + "\n" +
          "• Пакет: " + state.tariffLabel + "\n" +
          "• Площадки: " + state.platforms.join(", ") + "\n" +
          "• Главная задача: " + state.blocker + "\n" +
          "Хочу обсудить запуск.";
        document.getElementById("quizSendTg").setAttribute("href", buildTgUrl(summary));
      }
    }

    modal.querySelectorAll(".quiz-option").forEach((opt) => {
      opt.addEventListener("click", () => {
        const group = opt.getAttribute("data-group");
        const val = opt.getAttribute("data-value");
        if (group === "platforms") {
          opt.classList.toggle("is-selected");
          if (opt.classList.contains("is-selected")) {
            if (!state.platforms.includes(val)) state.platforms.push(val);
          } else {
            state.platforms = state.platforms.filter((p) => p !== val);
          }
        } else {
          modal.querySelectorAll('.quiz-option[data-group="' + group + '"]').forEach((b) => b.classList.remove("is-selected"));
          opt.classList.add("is-selected");
          if (group === "niche") {
            state.niche = val;
            customNicheInput.classList.toggle("is-visible", val === "Другая ниша");
          } else if (group === "tariff") {
            state.tariffLabel = val;
            state.tariffPrice = opt.getAttribute("data-price") || "";
            state.tariffUnit = opt.getAttribute("data-unit") || "";
          } else if (group === "blocker") {
            state.blocker = val;
          }
        }
        btnNext.disabled = !isCurrentStepValid();
      });
    });

    btnPrev.addEventListener("click", () => { if (state.step > 0) { state.step -= 1; renderStep(); } });
    btnNext.addEventListener("click", () => { if (isCurrentStepValid() && state.step < 4) { state.step += 1; renderStep(); } });
    document.querySelectorAll("[data-open-quiz]").forEach((t) => t.addEventListener("click", openQuiz));
    document.getElementById("quizClose").addEventListener("click", closeQuiz);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeQuiz(); });
    document.getElementById("quizDownloadPdf").setAttribute("href", cfg.guidePdfPath);
  }

  // Privacy Modal
  const privacyModal = document.getElementById("privacyModal");
  if (privacyModal) {
    const closePrivacy = () => { privacyModal.classList.remove("is-open"); privacyModal.setAttribute("aria-hidden", "true"); };
    document.querySelectorAll("[data-open-privacy]").forEach((b) => b.addEventListener("click", () => {
      privacyModal.classList.add("is-open"); privacyModal.setAttribute("aria-hidden", "false");
    }));
    document.getElementById("privacyClose").addEventListener("click", closePrivacy);
    privacyModal.addEventListener("click", (e) => { if (e.target === privacyModal) closePrivacy(); });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("is-open")) { modal.classList.remove("is-open"); document.body.style.overflow = ""; }
      if (privacyModal && privacyModal.classList.contains("is-open")) privacyModal.classList.remove("is-open");
    }
  });

  // Sticky CTA on mobile
  const stickyCta = document.getElementById("mobileStickyCta");
  const heroSection = document.querySelector(".hero");
  if (stickyCta && heroSection && "IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      const visible = !entries[0].isIntersecting;
      stickyCta.classList.toggle("is-visible", visible);
      document.body.classList.toggle("has-sticky-cta", visible);
    }, { threshold: 0.1 }).observe(heroSection);
  }

  // Interactive Apple/Linear-style subtle cursor spotlight on glass cards
  document.querySelectorAll(".glass-panel").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
      card.style.setProperty("--my", (e.clientY - rect.top) + "px");
    });
  });
})();
