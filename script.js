/* TB Water Technologies — site behavior
   Mobile menu, sticky header state, scroll reveal,
   hero video controls, mailto form composer. */

/* ---------- How the visitor found the site (2026-12-28, Christian: "figure out where everyone came from") ----------
   Read once per visit from the link they arrived on (utm tags, fbclid, gclid) or the page they came from, and kept in
   this browser only (localStorage, 120 days) so a visitor who clicks an ad today and fills the form next week is still
   counted for the ad. Both forms send it to Dave as "Found us through"; the console's Stats counts leads and new
   customers by it. Nothing here goes to Meta or anywhere else. Ads tag their link with utm_source=meta&utm_medium=paid
   (the Ads Guide); the Google listing's website link with utm_source=google&utm_medium=listing. */
const tbwFoundUs = (() => {
  const KEY = "tbw-found", DAYS = 120;
  const label = (s) => {
    const src = (s.src || "").toLowerCase(), med = (s.med || "").toLowerCase(), ref = (s.ref || "").toLowerCase();
    const paid = /paid|cpc|ad/.test(med);
    let out;
    if (/^(meta|facebook|fb|instagram|ig)$/.test(src)) out = paid ? "Facebook or Instagram ad" : "Facebook or Instagram";
    else if (src === "google" && med === "listing") out = "Google listing (Maps)";
    else if (src === "google") out = paid ? "Google ad" : "Google";
    else if (s.gclid) out = "Google ad";
    else if (s.fbclid) out = "Facebook or Instagram (a post or link)";
    else if (/yelp/.test(src)) out = "Yelp";
    else if (/chatgpt|openai/.test(src + " " + ref)) out = "ChatGPT";      /* ChatGPT adds utm_source=chatgpt.com to its links */
    else if (src) out = src + (med ? " (" + med + ")" : "");
    else if (/(^|\.)google\./.test(ref)) out = "Google search";
    else if (/(^|\.)(facebook|instagram|fb)\.(com|me)$/.test(ref)) out = "Facebook or Instagram (a post or link)";
    else if (/(^|\.)(bing|yahoo|duckduckgo)\./.test(ref)) out = "Other search engine";
    else if (/perplexity|gemini|copilot|claude/.test(ref)) out = "An AI assistant";
    else if (/(^|\.)yelp\./.test(ref)) out = "Yelp";
    else if (ref) out = "A link on " + ref;
    else out = "Typed the address, a saved link or a text";
    return out + (s.camp ? ", " + s.camp : "") + (s.ad ? ", " + s.ad : "");
  };
  let first = null, now = null;
  try {
    const q = new URLSearchParams(location.search);
    let ref = "";
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch (e) {}
    if (/(^|\.)tbwater\.com$|christianaibuilder\.github\.io|^127\.|^localhost$/.test(ref)) ref = "";
    now = { src: q.get("utm_source") || "", med: q.get("utm_medium") || "", camp: q.get("utm_campaign") || "", ad: q.get("utm_content") || "",
            fbclid: q.has("fbclid"), gclid: q.has("gclid") || q.has("gbraid") || q.has("wbraid"), ref, at: Date.now() };
    const tagged = now.src || now.fbclid || now.gclid || now.ref;
    try { first = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { first = null; }
    if (first && Date.now() - (first.at || 0) > DAYS * 864e5) first = null;
    if (!first && tagged) { first = now; localStorage.setItem(KEY, JSON.stringify(first)); }
  } catch (e) {}
  return () => {
    const a = first ? label(first) : now ? label(now) : "Unknown";
    const b = now && (now.src || now.fbclid || now.gclid || now.ref) ? label(now) : "";
    return b && b !== a ? a + " (came back through " + b + ")" : a;
  };
})();

/* ---------- Form screen (2026-12-02, Christian) ----------
   Sales pitches, scams, bots and fake details never reach Formspree: they used up the 50 free
   submissions a month and wasted Dave's time (a lead-finder ad, a cleaning company, a "contractor"
   asking for brochures and PDFs, "jane Doe" with a keyboard-mash email). Everything runs in the
   visitor's browser and nothing is stored. A real person who trips a rule is told why and given the
   phone number, so nobody genuine is lost silently.
   To teach it a new pattern: add the phrase (lower case) to STRONG or MEDIUM, then run
   website/scripts/test-form-screen.js, which replays every past spam and every real message. */
window.TBW_SCREEN = (() => {
  "use strict";
  const LOADED = Date.now();
  // 6 points refuses a message. A phrase here is 4 points, so it needs one more sign to refuse.
  const STRONG = [
    "free trial", "try it free", "plans start", "/month", "/mo ", "commercial cleaning", "janitorial",
    "seo ", "seo,", "seo.", "search engine optim", "google ranking", "first page of google", "top of google", "lead generation",
    "backlink", "guest post", "virtual assistant", "business loan", "merchant services", "credit card processing",
    "crypto", "bitcoin", "unsubscribe", "reply stop", "businesses in your area", "appointment setting",
    "company profile", "product catalogue", "product catalog", "brochure", "quotation", "tender", "procurement",
    "vendor registration", "supplier registration", "project specifications", "apartment complex", "multi-building",
    "multi-family project", "monitor up to", "screenshot proof", "start here:"
  ];
  // Common in pitches, rare from homeowners (2 points each).
  const MEDIUM = [
    "your website", "our system", "our services", "our team", "our company", "our agency", "we offer", "we provide",
    "we specialize", "currently offering", "grow your business", "boost your", "more customers", "new customers",
    "marketing", "social media", "web design", "website design", "partnership", "collaborat", "sponsor",
    "i came across", "i noticed your", "your business", "your company", "your facility", "pdf", "whatsapp",
    "telegram", "no obligation", "limited time", "special offer", "opportunit", "per month"
  ];
  const PITCH_RE = [/\bthis is \w+ (from|with) /, /\bmy name is \w+( \w+)? (from|with) /, /\$\s?\d+\s?(\/|per )\s?(mo|month)/];
  const WATER = /water|soften|soft\b|hard|filter|osmosis|\bro\b|\bwell\b|chlor|smell|taste|iron|sulfur|spot|scale|salt|tank|install|system|leak|drink|faucet|sink|fridge|pressure|price|cost|service|repair|house|home|bill|appointment/;
  const DISPOSABLE = /@(guerrillamail\.|sharklasers\.|grr\.la|mailinator\.|yopmail\.|10minutemail\.|temp-?mail\.|tempmail|trashmail\.|getnada\.|dispostable\.|maildrop\.cc|throwawaymail\.|fakeinbox\.|mailnesia\.|spam4\.me|mohmal\.|emailondeck\.|minuteinbox\.)/i;
  const FAKE_NAMES = new Set(["john doe", "jane doe", "john smith", "jane smith", "test test", "test", "asdf", "asdf asdf",
    "qwerty", "first last", "firstname lastname", "your name", "name name", "abc", "abc abc", "xyz", "none", "n/a", "na na",
    "no name", "anonymous", "fake", "fake name", "aaa", "aa aa", "a a", "x x", "first name last name"]);
  const FL = new Set(["239", "305", "321", "324", "352", "386", "407", "448", "561", "645", "656", "689", "727", "728", "754",
    "772", "786", "813", "850", "863", "904", "941", "954"]);

  const lower = (s) => String(s || "").toLowerCase();
  const gibberish = (w) => {
    const s = lower(w).replace(/[^a-z]/g, "");
    return s.length >= 4 && (!/[aeiouy]/.test(s) || /[bcdfghjklmnpqrstvwxz]{6,}/.test(s));
  };

  // Returns "" when the name looks real, else the reason.
  const nameProblem = (first, last) => {
    const f = lower(first).trim(), l = lower(last).trim(), full = `${f} ${l}`.trim();
    if (!full) return "";
    if (FAKE_NAMES.has(full) || FAKE_NAMES.has(f) || (f && f === l && f.length > 1)) return "placeholder name";
    if (/\d|https?:|www\.|@/.test(full) || full.length > 60) return "not a name";
    if ([f, l].some((p) => p && gibberish(p))) return "keyboard mash";
    return "";
  };

  // Returns "" for a believable US phone (or an empty one), else the reason.
  const phoneProblem = (phone) => {
    let d = String(phone || "").replace(/\D/g, "");
    if (!d) return "";
    if (d.length === 11 && d[0] === "1") d = d.slice(1);
    if (d.length !== 10) return "not 10 digits";
    const area = d.slice(0, 3), exch = d.slice(3, 6), line = d.slice(6);
    if (/^[01]/.test(area) || /^[01]/.test(exch) || area === "555") return "not a real number";
    if (/^(\d)\1{9}$/.test(d) || d === "1234567890" || d === "0123456789" || d === "9876543210") return "not a real number";
    if (exch === "555" && /^01/.test(line)) return "a TV-show number";
    return "";
  };

  const emailProblem = (email) => {
    const e = lower(email).trim();
    if (!e) return "";
    if (DISPOSABLE.test(e)) return "throwaway inbox";
    const local = e.split("@")[0] || "";
    if (gibberish(local.replace(/\d/g, "")) && !/[._-]/.test(local)) return "keyboard mash";
    return "";
  };

  /* check({form: "contact"|"water", first, last, email, phone, message, honeypot})
     -> {verdict: "ok" | "bot" | "fake" | "pitch", field, reason, score, hits} */
  const check = (x) => {
    const out = { verdict: "ok", field: "", reason: "", score: 0, hits: [] };
    if (String(x.honeypot || "").trim()) return { ...out, verdict: "bot", reason: "hidden field filled" };
    if (Date.now() - LOADED < 3000) return { ...out, verdict: "bot", reason: "sent within 3 seconds of the page opening" };
    const n = nameProblem(x.first, x.last);
    if (n) return { ...out, verdict: "fake", field: "name", reason: n };
    const p = phoneProblem(x.phone);
    if (p) return { ...out, verdict: "fake", field: "phone", reason: p };
    const m = emailProblem(x.email);
    if (m) return { ...out, verdict: "fake", field: "email", reason: m };
    if (x.form !== "contact") return out;

    const msg = lower(x.message).replace(/\s+/g, " ");
    const add = (pts, why) => { out.score += pts; out.hits.push(why); };
    STRONG.forEach((s) => { if (msg.includes(s)) add(4, s.trim()); });
    MEDIUM.forEach((s) => { if (msg.includes(s)) add(2, s); });
    PITCH_RE.forEach((r) => { if (r.test(msg)) add(2, String(r)); });
    const links = msg.match(/https?:\/\/\S+|www\.\S+|\b[a-z0-9-]+\.(com|net|org|io|co|ai|app|biz|info|xyz|site|online)\/\S*/g) || [];
    if (links.some((u) => !/tbwater\.com/.test(u))) add(4, "a link");
    if (msg.length > 80 && !WATER.test(msg)) add(2, "nothing about water");
    if (/^(admin|info|sales|marketing|seo|support|contact|office|team)\d{3,}@/.test(lower(x.email).trim())) add(3, "numbered company inbox");
    let d = String(x.phone || "").replace(/\D/g, "");
    if (d.length === 11) d = d.slice(1);
    if (d.length === 10 && !FL.has(d.slice(0, 3))) add(1, "out-of-state phone");
    if (out.score >= 6) { out.verdict = "pitch"; out.reason = out.hits.join(", "); }
    return out;
  };

  return { check, nameProblem, phoneProblem, emailProblem };
})();

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Pricing layout variants (?layout=a|b|c, default a) ---------- */
  const layoutParam = new URLSearchParams(window.location.search).get("layout");
  const layout = ["a", "b", "c"].includes(layoutParam) ? layoutParam : "a";
  document.body.classList.add(`layout-${layout}`);

  /* ---------- Mobile menu ----------
     2026-12-25 (Christian: "the menus are always needed, for easy mobile use"): while open the page stays
     still (html.menu-open, overflow on html only, or the sticky bar scrolls away), the menu scrolls itself if
     it is taller than the screen, and a link, the X, Esc or widening past 1100 px closes it. */
  const menuToggle = document.querySelector(".menu-toggle");
  const siteMenu = document.querySelector("#site-menu");

  if (menuToggle && siteMenu) {
    const root = document.documentElement;
    const bar = menuToggle.closest(".site-header") || document.querySelector(".site-header");
    const menuIsOpen = () => siteMenu.classList.contains("is-open");
    const setMenu = (open, refocus) => {
      if (open && bar) siteMenu.style.setProperty("--mtop", Math.max(0, Math.round(bar.getBoundingClientRect().bottom)) + "px");
      siteMenu.classList.toggle("is-open", open);
      root.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      if (!open && refocus) menuToggle.focus({ preventScroll: true });
    };

    menuToggle.addEventListener("click", () => setMenu(!menuIsOpen()));
    siteMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuIsOpen()) setMenu(false, true);
    });
    matchMedia("(min-width: 1101px)").addEventListener("change", (e) => {
      if (e.matches && menuIsOpen()) setMenu(false);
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

    // EWG still prints the PFOA and PFOS limits as "proposed". EPA made 4 ppt final in April 2024; utilities have until
    // April 2029 to meet it (epa.gov/sdwa, read 2026-12-29).
    const legalText = (c) => (/PFO[AS]\b/.test(c.name) && /proposed/.test(c.legal || "")
      ? "4 ppt, which utilities must meet by 2029" : c.legal);

    const contaminantCard = (c, isExceed) => `
      <article class="wr-card">
        <h4>${esc(c.name)}</h4>
        ${c.effect ? `<p class="wr-effect">Potential effect: ${esc(c.effect)}</p>` : ""}
        <div class="wr-chips">
          <span>This utility: ${esc(c.level)}</span>
          <span>${c.legal ? `Legal limit: ${esc(legalText(c))}` : "No legal limit"}</span>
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
      // Each utility states its own test years and its own EPA status (2026-12-28): not every one is in compliance.
      const src = waterData.source, newSet = u.set === 2026;
      const status = u.violation ? src.violation2026 : newSet ? src.compliance2026 : src.compliance;

      waterReport.innerHTML = `
        <div class="wr-head">
          <h3>${esc(u.name)}</h3>
          <span class="wr-pop">Serves about ${esc(u.pop)} people &middot; ZIP ${esc(zip)}</span>
        </div>
        <p class="wr-well"><b>On a private well?</b> This report is for city water. Call Dave and tell him what your well water is doing: a smell, stains or scale.</p>
        ${(waterData.splitZips || {})[zip] ? `<p class="wr-well"><b>More than one utility serves ${esc(zip)}.</b> This is the report for ${esc(u.name)}. If your water bill names a different one, call Dave and he&rsquo;ll go over yours.</p>` : ""}
        <p class="wr-overview">${esc(status)}</p>
        <div class="wr-summary">
          <strong>${u.exceed.length}</strong>
          <span>contaminants detected above EWG health guidelines in this utility's water${u.violation ? "." : " &mdash; all while staying legally compliant."}</span>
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
        <p class="wr-foot">Source: <a href="${ewgUrl}" target="_blank" rel="noopener noreferrer">EWG Tap Water Database &mdash; ${esc(u.name)}</a>. ${esc(newSet ? src.period2026 : src.period)}</p>`;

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
        text: "Sorry, we can't do a water report for this area. TB Water serves Pinellas, Pasco, Hillsborough and Hernando counties, plus Manatee, Sarasota, Charlotte, Hardee, Polk, Orlando and Kissimmee. Typed the wrong ZIP? Fix it above and check again.",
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
      // Since 2026-12-05 it works in any box and forgives "TB Water" / "tbwater.com", and on an iPhone, whose phone
      // box is a number pad, the same word typed by its letters (T-B-W-A-T-E-R = 8292837) counts too.
      const isCode = (v) => { const t = v.toLowerCase().replace(/[\s.]/g, "").replace(/com$/, ""); return t === "tbwater" || v.replace(/\D/g, "") === "8292837" && !/[a-z]/i.test(v); };
      const demo = [first, last, phone, email].some(isCode);

      // Phone required, email optional (2026-11-24, Christian): every water lead
      // is one Dave can call; an email only adds the emailed copy of the report.
      const digits = phone.replace(/\D/g, "");
      const phoneOk = demo || (digits.length === 10 || (digits.length === 11 && digits[0] === "1"));
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const emailOk = demo || !email || isEmail;

      // Fake details are turned back at the field (2026-12-02): a "jane Doe" with a keyboard-mash email is not a lead
      // Dave can call, and each one used up a Formspree submission.
      const scr = window.TBW_SCREEN;
      const fakeName = !demo && scr && first && last ? scr.nameProblem(first, last) : "";
      const fakePhone = !demo && scr && phoneOk ? scr.phoneProblem(phone) : "";
      const fakeEmail = !demo && scr && isEmail ? scr.emailProblem(email) : "";

      // One message under each field that needs fixing.
      const problems = [
        ["#check-first", "#first-error", !demo && (!first || !!fakeName),
          first ? "Please use your real name. Dave calls every report himself." : "Add your first name."],
        ["#check-last", "#last-error", !demo && !last, "Add your last name."],
        ["#check-phone", "#phone-error", !phoneOk || !!fakePhone,
          fakePhone ? "That doesn't look like a real phone number. Dave needs one he can call or text."
            : phone ? "That phone number looks incomplete. Use all 10 digits." : "Add your phone number."],
        ["#check-email", "#email-error", !emailOk || !!fakeEmail,
          fakeEmail ? "Use an email you check, or leave it blank." : "That doesn't look like an email. Fix it or leave it blank."],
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
      // A bot (hidden field filled, or sent within 3 s of the page opening) still sees the report, but nothing is sent.
      const bot = !demo && scr && scr.check({
        form: "water", honeypot: (waterForm.querySelector('[name="_gotcha"]') || {}).value
      }).verdict === "bot";
      const endpoint = demo || bot || outcome === "outside" ? null : waterForm.dataset.leadEndpoint;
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
        lead["Found us through"] = tbwFoundUs();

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

      // Screen before anything is sent (2026-12-02): bots get a normal-looking thank-you and nothing is sent; fake
      // details are pointed at the field; a sales pitch is refused with the phone number in case we got it wrong.
      const note0 = contactForm.querySelector(".form-note");
      const scr = window.TBW_SCREEN ? window.TBW_SCREEN.check({
        form: "contact", first, last, email, phone, message: val("Message"),
        honeypot: (contactForm.querySelector('[name="_gotcha"]') || {}).value
      }) : { verdict: "ok" };
      const thanks = (how) =>
        `<div class="contact-sent" role="status">` +
        `<span class="contact-sent-mark" aria-hidden="true">&#10003;</span>` +
        `<h3>Sent &mdash; thanks, ${first.replace(/[<>&"]/g, "")}.</h3>` +
        `<p>Dave will get back to you ${how}. Need him sooner? Call <a href="tel:+17275858686">(727) 585-8686</a>.</p>` +
        `</div>`;
      if (scr.verdict === "bot") { contactForm.innerHTML = thanks("soon"); return; }
      if (scr.verdict === "fake") {
        const where = { name: "#first-name", phone: "#phone", email: "#email" }[scr.field] || "#first-name";
        reachError.textContent = scr.field === "name" ? "Please use your real name so Dave knows who he's calling."
          : scr.field === "phone" ? "That doesn't look like a real phone number. Fix it, or use an email instead."
          : "Use an email you check, or a phone number instead.";
        reachError.hidden = false;
        contactForm.querySelector(where).focus();
        return;
      }
      if (scr.verdict === "pitch") {
        if (note0) note0.innerHTML = "This wasn&rsquo;t sent: it reads like a sales offer, and this form is only for " +
          "homeowners with water questions. If we got that wrong, call or text Dave at " +
          '<a href="tel:+17275858686">(727) 585-8686</a>.';
        note0 && note0.classList.add("is-refused");
        return;
      }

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
      lead["Found us through"] = tbwFoundUs();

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
        contactForm.innerHTML = thanks(how);
      } catch (err) {
        button.disabled = false;
        button.textContent = label;
        if (note) note.innerHTML = 'That didn&rsquo;t go through. Please call Dave at <a href="tel:+17275858686">(727) 585-8686</a>.';
      }
    });
  }
})();
/* Services page photos (.zoom): the picture leans a few pixels toward the cursor while the CSS moves it in. On a
   phone the first tap moves it in toward the finger; a second tap, or a tap anywhere else, puts it back. */
(() => {
  const frames = [...document.querySelectorAll(".zoom")];
  if (!frames.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lean = (el, e) => {
    const r = el.getBoundingClientRect();
    const at = (p, start, size) => (((p - start) / size - 0.5) * -0.07 * size).toFixed(1) + "px";
    el.style.setProperty("--zx", at(e.clientX, r.left, r.width));
    el.style.setProperty("--zy", at(e.clientY, r.top, r.height));
  };
  const back = (el) => {
    el.classList.remove("is-in");
    el.style.removeProperty("--zx");
    el.style.removeProperty("--zy");
  };
  frames.forEach((el) => {
    el.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") lean(el, e); });
    el.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") back(el); });
  });
  /* pointerup, not click: a scroll cancels it, so only a real tap counts */
  document.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    const el = e.target.closest && e.target.closest(".zoom"), was = el && el.classList.contains("is-in");
    frames.forEach((f) => { if (f.classList.contains("is-in")) back(f); });
    if (el && !was) { lean(el, e); el.classList.add("is-in"); }
  });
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
