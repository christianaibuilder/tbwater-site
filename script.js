/* TB Water Technologies — site behavior
   Mobile menu, sticky header state, scroll reveal,
   hero video controls, mailto form composer. */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Pricing layout variants (?layout=a|b|c, default a) ---------- */
  const layoutParam = new URLSearchParams(window.location.search).get("layout");
  const layout = ["a", "b", "c"].includes(layoutParam) ? layoutParam : "a";
  document.body.classList.add(`layout-${layout}`);

  /* ---------- Mobile menu ---------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const siteMenu = document.querySelector("#site-menu");

  if (menuToggle && siteMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Sticky header state ---------- */
  const header = document.querySelector(".site-header");

  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll("[data-reveal]");

  if (revealTargets.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-revealed"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        // Fire when the block reaches the reading zone rather than the instant it
        // clips the bottom edge — a 40px margin meant a section had finished
        // animating before anyone looked at it. Threshold stays tiny so tall
        // blocks still qualify.
        { threshold: 0.02, rootMargin: "0px 0px -24% 0px" }
      );
      revealTargets.forEach((el) => observer.observe(el));
    }
  }

  /* ---------- Hero headline: the words arrive one at a time ----------
     Same pass as Waterline. <em>your</em> keeps its emphasis by being treated as
     one word rather than being split through. */
  const heroTitle = document.querySelector("#hero-title");
  if (heroTitle && !prefersReducedMotion) {
    const splitWords = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const w = document.createElement("span");
          w.className = "w";
          w.textContent = part;
          frag.appendChild(w);
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        if (node.tagName === "EM" || node.tagName === "STRONG") { node.classList.add("w"); return; }
        Array.from(node.childNodes).forEach(splitWords);
      }
    };
    Array.from(heroTitle.childNodes).forEach(splitWords);
    heroTitle.querySelectorAll(".w").forEach((w, i) => w.style.setProperty("--i", i));
    heroTitle.classList.add("words-ready");
  }

  /* ---------- Hero video controls ---------- */
  const heroVideo = document.querySelector(".hero-video");
  const mediaFrame = document.querySelector(".media-frame");
  const playButton = document.querySelector(".video-play-button");
  const muteButton = document.querySelector(".video-mute-button");
  const fullscreenButton = document.querySelector(".video-fullscreen-button");
  const progressInput = document.querySelector(".video-progress");
  const progressFill = document.querySelector(".video-progress-fill");

  if (heroVideo && mediaFrame && playButton) {
    mediaFrame.classList.add("is-muted");

    const setPlayingState = (playing) => {
      mediaFrame.classList.toggle("is-playing", playing);
      playButton.setAttribute("aria-pressed", String(playing));
      playButton.setAttribute("aria-label", playing ? "Pause video" : "Play video");
    };

    const togglePlay = () => {
      if (heroVideo.paused || heroVideo.ended) {
        heroVideo.play();
      } else {
        heroVideo.pause();
      }
    };

    playButton.addEventListener("click", togglePlay);
    heroVideo.addEventListener("click", togglePlay);
    heroVideo.addEventListener("play", () => setPlayingState(true));
    heroVideo.addEventListener("pause", () => setPlayingState(false));
    heroVideo.addEventListener("ended", () => setPlayingState(false));

    if (muteButton) {
      muteButton.addEventListener("click", () => {
        heroVideo.muted = !heroVideo.muted;
        mediaFrame.classList.toggle("is-muted", heroVideo.muted);
        muteButton.setAttribute("aria-pressed", String(heroVideo.muted));
        muteButton.setAttribute("aria-label", heroVideo.muted ? "Unmute video" : "Mute video");
      });
    }

    if (fullscreenButton) {
      fullscreenButton.addEventListener("click", () => {
        if (heroVideo.requestFullscreen) {
          heroVideo.requestFullscreen();
        } else if (heroVideo.webkitEnterFullscreen) {
          heroVideo.webkitEnterFullscreen();
        }
      });
    }

    if (progressInput && progressFill) {
      let isScrubbing = false;

      const paintProgress = (percent) => {
        progressFill.style.width = `${percent}%`;
      };

      heroVideo.addEventListener("timeupdate", () => {
        if (isScrubbing || !heroVideo.duration) return;
        const percent = (heroVideo.currentTime / heroVideo.duration) * 100;
        progressInput.value = String(percent);
        paintProgress(percent);
      });

      progressInput.addEventListener("input", () => {
        isScrubbing = true;
        paintProgress(progressInput.value);
      });

      progressInput.addEventListener("change", () => {
        if (heroVideo.duration) {
          heroVideo.currentTime = (Number(progressInput.value) / 100) * heroVideo.duration;
        }
        isScrubbing = false;
      });
    }
  }

  /* ---------- "Watch how it works" player ----------
     One <dialog> shared by every "Watch how it works" button. A button with data-how-video="file" plays that
     file (the twin tank videos, 2026-11-14); an empty one plays the softener video the dialog starts with. */
  const howDialog = document.getElementById("how-video");
  if (howDialog && typeof howDialog.showModal === "function") {
    const howVideo = howDialog.querySelector("video");
    const howSource = howVideo.querySelector("source");
    const howDefault = { src: howSource.getAttribute("src"), poster: howVideo.getAttribute("poster"), label: howDialog.getAttribute("aria-label") };
    const closeHow = () => { howVideo.pause(); howDialog.close(); };
    document.querySelectorAll("[data-how-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.howVideo || howDefault.src;
        if (howSource.getAttribute("src") !== src) {
          howSource.setAttribute("src", src);
          howVideo.setAttribute("poster", btn.dataset.howPoster || howDefault.poster);
          howVideo.load();
        }
        howDialog.setAttribute("aria-label", btn.dataset.howLabel || howDefault.label);
        howDialog.showModal();
        const played = howVideo.play();
        if (played && played.catch) played.catch(() => {});
      });
    });
    howDialog.querySelector(".how-close").addEventListener("click", closeHow);
    howDialog.addEventListener("click", (e) => { if (e.target === howDialog) closeHow(); });  // tap outside
    howDialog.addEventListener("close", () => howVideo.pause());                          // Esc key
  } else {
    document.querySelectorAll("[data-how-video]").forEach((btn) => { btn.hidden = true; });
  }

  /* ---------- Product photo carousels ----------
     Slides live in HTML. To swap in a real photo, set
     data-image-src="public/images/approved/<file>" (and data-alt)
     on the .carousel-slide — the placeholder is replaced automatically. */
  document.querySelectorAll("[data-carousel]").forEach((media) => {
    const track = media.querySelector(".carousel-track");
    const slides = Array.from(media.querySelectorAll(".carousel-slide"));
    const dotsWrap = media.querySelector(".carousel-dots");
    if (!track || !slides.length) return;

    // Inject real images where a path has been provided (lazy-loaded).
    slides.forEach((slide) => {
      const src = slide.dataset.imageSrc;
      if (src) {
        const img = document.createElement("img");
        img.src = src;
        img.alt = slide.dataset.alt || "";
        img.loading = "lazy";
        const placeholder = slide.querySelector(".slide-placeholder");
        if (placeholder) placeholder.remove();
        slide.prepend(img); // prepend keeps any .slide-caption overlay intact
      }
    });

    // A single-photo card still needs its image, but no arrows or dots.
    if (slides.length < 2) {
      media.querySelectorAll(".carousel-arrow").forEach((btn) => btn.remove());
      if (dotsWrap) dotsWrap.remove();
      return;
    }

    let index = 0;
    const dots = slides.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Go to photo ${i + 1} of ${slides.length}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    const goTo = (i) => {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, d) => {
        dot.classList.toggle("is-active", d === index);
        dot.setAttribute("aria-current", d === index ? "true" : "false");
      });
    };

    media.querySelector(".carousel-prev").addEventListener("click", () => goTo(index - 1));
    media.querySelector(".carousel-next").addEventListener("click", () => goTo(index + 1));

    // Keyboard support on the carousel region.
    media.tabIndex = 0;
    media.setAttribute("role", "group");
    media.setAttribute("aria-roledescription", "carousel");
    media.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); goTo(index - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); goTo(index + 1); }
    });

    // Swipe support (pointer events cover touch + mouse drags).
    let startX = null;
    media.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      startX = event.clientX;
    });
    media.addEventListener("pointerup", (event) => {
      if (startX === null) return;
      const dx = event.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? index + 1 : index - 1);
    });
    media.addEventListener("pointercancel", () => { startX = null; });

    goTo(0);
  });

  /* ---------- Product card tabs (Overview / What's Inside) ----------
     Progressive enhancement: without JS the Overview panel is
     visible via its is-active class in the markup. */
  document.querySelectorAll(".product-card").forEach((card, cardIndex) => {
    const tablist = card.querySelector(".card-tabs");
    const tabs = Array.from(card.querySelectorAll(".card-tab"));
    if (!tablist || !tabs.length) return;

    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-label", "Product details");

    const panelFor = (tab) => card.querySelector(`.card-panel-${tab.dataset.tab}`);

    tabs.forEach((tab) => {
      const panel = panelFor(tab);
      tab.id = `product-${cardIndex}-tab-${tab.dataset.tab}`;
      panel.id = `product-${cardIndex}-panel-${tab.dataset.tab}`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);

      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
          t.tabIndex = active ? 0 : -1;
          const p = panelFor(t);
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-hidden", String(!active));
        });
      });

      tab.setAttribute("aria-selected", String(tab.classList.contains("is-active")));
      tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;
      panel.setAttribute("aria-hidden", String(!panel.classList.contains("is-active")));
    });

    tablist.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const current = tabs.findIndex((t) => t.classList.contains("is-active"));
      const next = tabs[(current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });

  /* ---------- Check My Water: ZIP -> EWG-style contaminant report ----------
     Data lives in public/data/water-data.js (window.TB_WATER_DATA), scraped
     from the EWG Tap Water Database. No backend: the report renders locally
     and the CTA carries the lead to Dave through the existing mailto flow. */
  const waterForm = document.querySelector("#water-check-form");
  const waterReport = document.querySelector("#water-report");
  const waterData = window.TB_WATER_DATA;

  if (waterForm && waterReport && waterData) {
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
    const timesNum = (t) => parseFloat(String(t).replace(/,/g, "")) || 0;

    const contaminantCard = (c, isExceed) => `
      <article class="wr-card">
        <h4>${esc(c.name)}</h4>
        ${c.effect ? `<p class="wr-effect">Potential effect: ${esc(c.effect)}</p>` : ""}
        <div class="wr-chips">
          <span>This utility: ${esc(c.level)}</span>
          <span>${c.legal ? `Legal limit: ${esc(c.legal)}` : "No legal limit"}</span>
        </div>
        ${isExceed && c.times ? `
        <div class="wr-times">
          <strong>${esc(c.times)}x</strong>
          <small>EWG's health guideline${c.guideline ? `: ${esc(c.guideline)}` : ""}</small>
        </div>` : (c.guideline ? `
        <div class="wr-times"><small>EWG's health guideline: ${esc(c.guideline)}</small></div>` : "")}
      </article>`;

    const renderReport = (key, zip) => {
      const u = waterData.utilities[key];
      const ewgUrl = `https://www.ewg.org/tapwater/system.php?pws=${u.pws}`;
      const exceed = [...u.exceed].sort((a, b) => timesNum(b.times) - timesNum(a.times));

      waterReport.innerHTML = `
        <div class="wr-head">
          <h3>${esc(u.name)}</h3>
          <span class="wr-pop">Serves about ${esc(u.pop)} people &middot; ZIP ${esc(zip)}</span>
        </div>
        <p class="wr-well"><b>On a private well?</b> This report is for city water. Call Dave and tell him what your well water is doing: a smell, stains or scale.</p>
        <p class="wr-overview">${esc(waterData.source.compliance)}</p>
        <div class="wr-summary">
          <strong>${u.exceed.length}</strong>
          <span>contaminants detected above EWG health guidelines in this utility's water &mdash; all while staying legally compliant.</span>
        </div>
        <div class="wr-tabs" role="tablist" aria-label="Contaminant lists">
          <button class="wr-tab is-active" type="button" data-wr-tab="exceed" role="tab" aria-selected="true">Exceed guidelines (${u.exceed.length})</button>
          <button class="wr-tab" type="button" data-wr-tab="other" role="tab" aria-selected="false">Other detected (${u.other.length})</button>
        </div>
        <div class="wr-grid" data-wr-panel="exceed" role="tabpanel">
          ${exceed.map((c) => contaminantCard(c, true)).join("")}
        </div>
        <div class="wr-grid" data-wr-panel="other" role="tabpanel" hidden>
          ${u.other.map((c) => contaminantCard(c, false)).join("")}
        </div>
        <div class="wr-cta">
          <p>This is exactly what our systems are built to remove.
            <small>Upfront pricing, honest recommendations, and a system matched to your exact water &mdash; no pushy pitch.</small>
          </p>
          <div class="wr-cta-actions">
            <a class="button button-primary" href="#products">See Systems &amp; Pricing</a>
            <a class="button button-outline" href="tel:+17275858686">Call (727) 585-8686</a>
          </div>
        </div>
        <p class="wr-foot">Source: <a href="${ewgUrl}" target="_blank" rel="noopener noreferrer">EWG Tap Water Database &mdash; ${esc(u.name)}</a>. ${esc(waterData.source.period)}</p>`;

      waterReport.hidden = false;
      waterReport.querySelectorAll(".wr-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          waterReport.querySelectorAll(".wr-tab").forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          waterReport.querySelectorAll("[data-wr-panel]").forEach((p) => {
            p.hidden = p.dataset.wrPanel !== tab.dataset.wrTab;
          });
        });
      });
      waterReport.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    };

    // No report we can stand behind (2026-11-13, Christian): a ZIP in Dave's area whose utility isn't in the
    // data, or a ZIP outside the area. Each gets a plain message, never a report for someone else's water, and
    // the report email never goes out for these (auto_send.py checks the same data). The city-or-well question
    // came out again on 2026-11-15 (Christian): the report itself carries the well line instead.
    const callBtn = `<a class="button button-outline" href="tel:+17275858686">Call (727) 585-8686</a>`;
    const NOTICES = {
      nodata: (zip) => ({
        title: `We don't have a report for ZIP ${esc(zip)} yet.`,
        text: "Our reports come from the test results each city utility publishes, and yours isn't one we have on file. Dave serves your area, so call him and tell him what you're noticing at the tap. He'll tell you straight what fits.",
        actions: `<a class="button button-primary" href="#products">See Systems &amp; Pricing</a>${callBtn}`,
      }),
      outside: (zip) => ({
        title: `ZIP ${esc(zip)} is outside our service area.`,
        text: "Sorry, we can't do a water report for this area. TB Water serves Pinellas, Pasco, Hillsborough and Hernando counties, plus Manatee, Sarasota, Polk, Orlando and Kissimmee. Typed the wrong ZIP? Fix it above and check again.",
        actions: "",
      }),
    };
    const renderNotice = (kind, zip) => {
      const n = NOTICES[kind](zip);
      waterReport.innerHTML = `
        <div class="wr-empty" data-wr-notice="${kind}">
          <h3>${n.title}</h3>
          <p>${esc(n.text)}</p>
          ${n.actions ? `<div class="wr-cta-actions" style="justify-content:center">${n.actions}</div>` : ""}
        </div>`;
      waterReport.hidden = false;
      waterReport.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
    };
    const serviceZips = new Set(waterData.serviceZips || []);

    // Hide a field's error as soon as the person starts fixing it.
    [["#check-first", "#first-error"], ["#check-last", "#last-error"],
     ["#check-phone", "#phone-error"], ["#check-email", "#email-error"],
     ["#zip-code", "#zip-error"], ["#check-consent", "#consent-error"]].forEach(([f, e]) => {
      const field = waterForm.querySelector(f), err = waterForm.querySelector(e);
      if (!field || !err) return;
      const clear = () => { err.hidden = true; field.removeAttribute("aria-invalid"); field.closest(".consent")?.classList.remove("is-invalid"); };
      field.addEventListener("input", clear);
      field.addEventListener("change", clear);
    });

    waterForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const first = (waterForm.querySelector("#check-first")?.value || "").trim();
      const last = (waterForm.querySelector("#check-last")?.value || "").trim();
      const phone = (waterForm.querySelector("#check-phone")?.value || "").trim();
      const email = (waterForm.querySelector("#check-email")?.value || "").trim();
      const zip = (waterForm.querySelector("#zip-code")?.value || "").trim();

      // Demo code: Christian and Dave type "tbwater" in the email (or phone) to
      // show someone the tool. Report only - no name needed, nothing is sent,
      // so demos don't use up the monthly Formspree submissions.
      const demo = [phone, email].some((v) => v.toLowerCase() === "tbwater");

      // Phone required, email optional (2026-11-24, Christian): every water lead
      // is one Dave can call; an email only adds the emailed copy of the report.
      const digits = phone.replace(/\D/g, "");
      const phoneOk = demo || (digits.length === 10 || (digits.length === 11 && digits[0] === "1"));
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const emailOk = demo || !email || isEmail;

      // One message under each field that needs fixing.
      const problems = [
        ["#check-first", "#first-error", !demo && !first, "Add your first name."],
        ["#check-last", "#last-error", !demo && !last, "Add your last name."],
        ["#check-phone", "#phone-error", !phoneOk,
          phone ? "That phone number looks incomplete. Use all 10 digits." : "Add your phone number."],
        ["#check-email", "#email-error", !emailOk, "That doesn't look like an email. Fix it or leave it blank."],
        ["#zip-code", "#zip-error", !/^\d{5}$/.test(zip), zip ? "ZIP codes are 5 digits." : "Add your 5-digit ZIP code."],
        ["#check-consent", "#consent-error", !demo && !waterForm.querySelector("#check-consent")?.checked, "Tick the box to see your report."],
      ];
      let firstBad = null;
      problems.forEach(([fieldSel, errSel, bad, msg]) => {
        const field = waterForm.querySelector(fieldSel), err = waterForm.querySelector(errSel);
        if (!field || !err) return;
        err.hidden = !bad;
        if (bad) { err.textContent = msg; field.setAttribute("aria-invalid", "true"); firstBad = firstBad || field; }
        else field.removeAttribute("aria-invalid");
        if (field.type === "checkbox") field.closest(".consent")?.classList.toggle("is-invalid", bad);
      });
      if (firstBad) { firstBad.focus(); return; }

      // A ZIP gets a report only when the data names its utility (no 3-digit guessing since 2026-11-13).
      const key = waterData.zipMap[zip] || null;
      const utility = key && waterData.utilities[key] ? waterData.utilities[key] : null;
      const outcome = utility ? "report" : serviceZips.has(zip) ? "nodata" : "outside";

      // Silent lead capture. Fire-and-forget; never blocks the report, and a
      // failure here is invisible to the visitor - they still get their report.
      // Nothing is sent for a ZIP outside Dave's area: he can't serve it.
      const consentBox = waterForm.querySelector("#check-consent");
      const consentOK = !!(consentBox && consentBox.checked);
      const endpoint = demo || outcome === "outside" ? null : waterForm.dataset.leadEndpoint;
      if (endpoint) {
        const topConcerns = utility
          ? [...utility.exceed].sort((a, b) => timesNum(b.times) - timesNum(a.times))
              .slice(0, 3).map((c) => `${c.name} (${c.times}x)`).join(", ")
          : "";
        // Field NAMES become the labels in the notification email, and the
        // order here is the order Dave reads them - so put what he acts on
        // first. `_subject` makes each email self-triaging in the inbox, and
        // `email` (when given) is what makes Reply go to the customer.
        const who = `${first} ${last}`.trim();
        const where = utility ? utility.name : "(no report on file)";
        const lead = {
          _subject: `New water lead: ${who} - ${zip} ${where}${isEmail ? "" : " (phone - call or text)"}`,
          "Name": who,
          "Phone": phone,                             // always there since 2026-11-24
        };
        if (isEmail) lead.email = email;              // also sets Reply-To; the report email goes here
        lead["ZIP"] = zip;
        lead["Their water utility"] = utility ? utility.name : "(not in our database)";
        lead["Worst in their water"] = topConcerns || "(no report generated)";
        lead["OK for Dave to reach out once"] = consentOK ? "Yes - they ticked the box" : "No - they did not tick the box";
        lead["Came from"] = "tbwater.com water report";

        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(lead)
        }).catch(() => {});
      }

      if (outcome === "report") renderReport(key, zip);
      else renderNotice(outcome, zip);
    });
  }

  /* ---------- Review rotator ----------
     All reviews live in the markup, so without JS the section is
     simply the full list. JS pages through them three at a time. */
  const rotator = document.querySelector("[data-review-rotator]");

  if (rotator) {
    const grid = rotator.querySelector(".review-grid");
    const cards = Array.from(grid.querySelectorAll(".review-card"));
    const dotsWrap = rotator.querySelector(".review-dots");
    const perPage = 3;
    const pageCount = Math.ceil(cards.length / perPage);

    if (cards.length > perPage) {
      rotator.classList.add("is-enhanced");
      rotator.setAttribute("aria-roledescription", "carousel");

      let page = 0;
      let timer = null;

      // The final page wraps back to the start so it is always full.
      const indicesFor = (p) =>
        Array.from({ length: perPage }, (_, i) => (p * perPage + i) % cards.length);

      const dots = Array.from({ length: pageCount }, (_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "review-dot";
        dot.setAttribute("aria-label", `Show reviews ${i + 1} of ${pageCount}`);
        dot.addEventListener("click", () => {
          goTo(i);
          restart();
        });
        dotsWrap.appendChild(dot);
        return dot;
      });

      const render = (p) => {
        const visible = indicesFor(p);
        cards.forEach((card, i) => {
          const pos = visible.indexOf(i);
          card.hidden = pos === -1;
          if (pos !== -1) card.style.order = String(pos);
        });
        dots.forEach((dot, i) => {
          dot.classList.toggle("is-active", i === p);
          dot.setAttribute("aria-current", i === p ? "true" : "false");
        });
      };

      const goTo = (p) => {
        page = (p + pageCount) % pageCount;
        if (prefersReducedMotion) {
          render(page);
          return;
        }
        grid.classList.add("is-fading");
        window.setTimeout(() => {
          render(page);
          grid.classList.remove("is-fading");
        }, 260);
      };

      const stop = () => {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      };

      // Auto-rotate is a motion effect: skip it entirely when reduced
      // motion is requested and leave the arrows/dots as the way through.
      const start = () => {
        if (prefersReducedMotion) return;
        stop();
        timer = window.setInterval(() => goTo(page + 1), 6500);
      };

      const restart = () => { stop(); start(); };

      rotator.querySelector(".review-prev").addEventListener("click", () => {
        goTo(page - 1);
        restart();
      });
      rotator.querySelector(".review-next").addEventListener("click", () => {
        goTo(page + 1);
        restart();
      });

      rotator.addEventListener("mouseenter", stop);
      rotator.addEventListener("mouseleave", start);
      rotator.addEventListener("focusin", stop);
      rotator.addEventListener("focusout", start);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stop(); else start();
      });

      render(0);
      start();
    }
  }

  /* ---------- Contact form -> Formspree ----------
     Same Formspree form as the water report. Email OR phone is enough;
     names are required by the markup. The email field becomes Reply-To. */
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;          // names + email format

      const val = (name) => ((contactForm.querySelector(`[name="${name}"]`) || {}).value || "").trim();
      const first = val("First name"), last = val("Last name");
      const email = val("Email"), phone = val("Phone");
      const reachError = contactForm.querySelector("#reach-error");
      const phoneDigits = phone.replace(/\D/g, "");

      if (!email && !phone) {
        reachError.textContent = "Add an email or a phone number so Dave can get back to you.";
        reachError.hidden = false;
        contactForm.querySelector("#email").focus();
        return;
      }
      if (phone && (phoneDigits.length < 10 || phoneDigits.length > 11)) {
        reachError.textContent = "That phone number looks incomplete - check it, or use an email instead.";
        reachError.hidden = false;
        contactForm.querySelector("#phone").focus();
        return;
      }
      reachError.hidden = true;

      const consentBox = contactForm.querySelector("#contact-consent");
      const who = `${first} ${last}`.trim();
      const lead = {
        _subject: `New website message: ${who}${email ? "" : " (phone only - call or text)"}`,
        "Name": who,
      };
      if (email) lead.email = email;                       // also sets Reply-To
      if (phone) lead["Phone"] = phone;
      lead["How to reach them"] = email && phone ? "Email or phone" : email ? "Email only" : "Phone only - call or text them";
      lead["Water type"] = val("Water type");
      lead["Their message"] = val("Message") || "(no message)";
      lead["OK to contact later"] = consentBox && consentBox.checked ? "Yes - they ticked the box" : "Not given";
      lead["Came from"] = "tbwater.com contact form";

      const button = contactForm.querySelector('button[type="submit"]');
      const note = contactForm.querySelector(".form-note");
      button.disabled = true;
      const label = button.textContent;
      button.textContent = "Sending...";

      try {
        const res = await fetch(contactForm.dataset.leadEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(lead)
        });
        if (!res.ok) throw new Error(`Formspree ${res.status}`);
        const how = email && phone ? "by email or phone" : email ? "by email" : "by phone";
        contactForm.innerHTML =
          `<div class="contact-sent" role="status">` +
          `<span class="contact-sent-mark" aria-hidden="true">&#10003;</span>` +
          `<h3>Sent &mdash; thanks, ${first.replace(/[<>&"]/g, "")}.</h3>` +
          `<p>Dave will get back to you ${how}. Need him sooner? Call <a href="tel:+17275858686">(727) 585-8686</a>.</p>` +
          `</div>`;
      } catch (err) {
        button.disabled = false;
        button.textContent = label;
        if (note) note.innerHTML = 'That didn&rsquo;t go through. Please call Dave at <a href="tel:+17275858686">(727) 585-8686</a>.';
      }
    });
  }
})();
/* tbw-meta-pixel:begin hooks */
/* Meta pixel events, added by meta-pixel/apply_pixel.py (it can take this block out again).
   Event names only: "Contact" when a phone number is tapped, "Lead" when the water report or the
   contact form reaches Formspree. Nothing typed into a form is passed to Meta, and if the pixel is
   missing or blocked this does nothing. */
(() => {
  "use strict";
  const track = (name) => {
    try {
      if (typeof window.fbq === "function") window.fbq("track", name);
    } catch (err) { /* ad measurement must never break the page */ }
  };

  /* Contact: one per tap on any tel: link, including the ones the report and the thank-you note add later. */
  let lastTap = 0;
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest('a[href^="tel:"]') : null;
    if (!link) return;
    const now = Date.now();
    if (now - lastTap < 1000) return;  // a double tap is still one call
    lastTap = now;
    track("Contact");
  }, true);

  /* Lead: once per form per page view, and only after Formspree answers OK. The demo code, an
     out-of-area ZIP and a failed send never reach Formspree, so they never count. */
  let submitting = "";
  document.addEventListener("submit", (event) => {
    submitting = (event.target && event.target.id) || "form";
  }, true);
  const counted = new Set();
  const nativeFetch = window.fetch;
  if (typeof nativeFetch === "function") {
    window.fetch = function (input, init) {
      const pending = nativeFetch.apply(window, arguments);
      try {
        const url = input && typeof input === "object" && "url" in input ? input.url : String(input);
        const method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
        if (method === "POST" && url.indexOf("https://formspree.io/f/") === 0) {
          const form = submitting || "form";
          pending.then((res) => {
            if (res && res.ok && !counted.has(form)) { counted.add(form); track("Lead"); }
          }, () => {});
        }
      } catch (err) { /* measurement only */ }
      return pending;
    };
  }
})();
/* tbw-meta-pixel:end hooks */
