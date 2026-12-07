"use client";

import { useEffect } from "react";
import { homeHtml } from "../content/homeHtml";

export default function VitastraHomeClient() {
  useEffect(() => {
    const cleanups = [];

    // Google Places: puan, toplam yorum sayısı ve Google'ın sunduğu yorumlar.
    // API anahtarı tarayıcıya gönderilmez; yalnızca sunucu tarafındaki route kullanır.
    const loadGoogleReviews = async () => {
      try {
        const response = await fetch("/api/google-reviews", { headers: { Accept: "application/json" } });
        if (!response.ok) return;
        const data = await response.json();

        const ratingEl = document.querySelector(".gscore .num");
        const countEl = document.querySelector(".gscore .cnt");
        if (ratingEl && typeof data.rating === "number") {
          ratingEl.textContent = data.rating.toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
        }
        if (countEl && typeof data.userRatingCount === "number") {
          const link = countEl.querySelector("a");
          countEl.textContent = `${data.userRatingCount} Google yorumu · `;
          if (link) countEl.appendChild(link);
        }

        const grid = document.querySelector(".review-grid");
        if (grid && Array.isArray(data.reviews) && data.reviews.length) {
          const fragment = document.createDocumentFragment();
          data.reviews.forEach((review) => {
            const card = document.createElement("div");
            card.className = "rev rv on";
            const paragraph = document.createElement("p");
            paragraph.textContent = review.text || "";
            const who = document.createElement("div");
            who.className = "who";
            const stars = document.createElement("span");
            stars.className = "stars";
            stars.textContent = "★".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)));
            const author = document.createElement("b");
            author.textContent = review.author || "Google kullanıcısı";
            const source = document.createElement("span");
            source.textContent = "Danışan · Google Yorumu";
            who.append(stars, author, source);
            card.append(paragraph, who);
            fragment.appendChild(card);
          });
          grid.replaceChildren(fragment);
        }
      } catch (error) {
        // API geçici olarak erişilemezse mevcut sabit içerik ekranda kalır.
        console.error("Google yorumları yüklenemedi:", error);
      }
    };
    loadGoogleReviews();

    // Sticky header
    const hdr = document.getElementById("hdr");
    const onScroll = () => hdr?.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // Mobile menu
    const burger = document.getElementById("burger");
    const mm = document.getElementById("mmenu");
    if (burger && mm) {
      const toggleMobile = () => {
        const open = mm.classList.toggle("open");
        burger.classList.toggle("x", open);
        burger.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("menu-open", open);
      };
      burger.addEventListener("click", toggleMobile);
      cleanups.push(() => burger.removeEventListener("click", toggleMobile));

      const mobileLinks = Array.from(mm.querySelectorAll("a"));
      const closeMobile = () => {
        mm.classList.remove("open");
        burger.classList.remove("x");
        burger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      };
      mobileLinks.forEach((a) => a.addEventListener("click", closeMobile));
      cleanups.push(() => mobileLinks.forEach((a) => a.removeEventListener("click", closeMobile)));
    }

    // Desktop dropdowns: hover CSS korunur, click/tap desteği de eklenir.
    const navItems = Array.from(document.querySelectorAll("nav.main > .nav-item"));
    navItems.forEach((item) => {
      const button = item.querySelector(":scope > button.nav-link");
      const dropdown = item.querySelector(":scope > .dropdown");
      if (!button || !dropdown) return;

      const toggleDropdown = (event) => {
        event.preventDefault();
        const willOpen = !item.classList.contains("is-open");
        navItems.forEach((other) => {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(":scope > button.nav-link");
          otherBtn?.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
        }
      };

      button.addEventListener("click", toggleDropdown);
      cleanups.push(() => button.removeEventListener("click", toggleDropdown));
    });

    const closeDropdowns = (event) => {
      if (!event.target.closest("nav.main > .nav-item")) {
        navItems.forEach((item) => {
          item.classList.remove("is-open");
          item.querySelector(":scope > button.nav-link")?.setAttribute("aria-expanded", "false");
        });
      }
    };
    document.addEventListener("click", closeDropdowns);
    cleanups.push(() => document.removeEventListener("click", closeDropdowns));

    // Smooth scroll: İletişim, Miray Ziylan ve Danışan Yorumları bağlantıları hedef bölüme hızlı ama yumuşak iner.
    const smoothAnchorLinks = Array.from(
      document.querySelectorAll('a[href="#iletisim"], a[href="#kurucu-miray-ziylan"], a[href="#danisan-yorumlari"], a[href="#kanada-rehberi"]')
    );

    const smoothScrollToSection = (event) => {
      const href = event.currentTarget.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();

      const headerHeight = document.getElementById("hdr")?.offsetHeight ?? 0;
      const startY = window.scrollY;
      const targetY = Math.max(0, target.getBoundingClientRect().top + startY - headerHeight - 10);
      const distance = targetY - startY;
      const duration = 700;
      const startTime = performance.now();

      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      const animate = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo(0, startY + distance * easeOutCubic(progress));

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          history.replaceState(null, "", href);
        }
      };

      requestAnimationFrame(animate);
    };

    smoothAnchorLinks.forEach((link) => link.addEventListener("click", smoothScrollToSection));
    cleanups.push(() =>
      smoothAnchorLinks.forEach((link) => link.removeEventListener("click", smoothScrollToSection))
    );

    // Scroll reveal
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("on");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll(".rv").forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      document.querySelectorAll(".rv").forEach((el) => el.classList.add("on"));
    }

    // Hero slider
    const track = document.getElementById("heroTrack");
    const slides = Array.from(document.querySelectorAll(".hero-slide"));
    const next = document.getElementById("heroNext");
    const prev = document.getElementById("heroPrev");
    const current = document.getElementById("heroCurrent");
    const progress = document.getElementById("heroProgress");
    const slider = document.getElementById("heroSlider");

    if (track && slides.length && next && prev) {
      let index = 0;
      const total = slides.length;
      let timer = null;
      const duration = 6500;
      let isAnimating = false;
      let unlockTimer = null;
      let startX = 0;

      const updateSlider = () => {
        if (isAnimating) return;
        isAnimating = true;
        track.style.transform = `translateX(-${index * 100}%)`;
        if (current) current.textContent = String(index + 1).padStart(2, "0");
        if (progress) progress.style.width = `${((index + 1) / total) * 100}%`;
        clearTimeout(unlockTimer);
        unlockTimer = window.setTimeout(() => { isAnimating = false; }, 800);
      };

      const startAuto = () => {
        if (timer) window.clearInterval(timer);
        timer = window.setInterval(() => {
          index = (index + 1) % total;
          updateSlider();
        }, duration);
      };

      const goNext = () => {
        index = (index + 1) % total;
        updateSlider();
        startAuto();
      };

      const goPrev = () => {
        index = (index - 1 + total) % total;
        updateSlider();
        startAuto();
      };

      const onKeydown = (event) => {
        if (event.key === "ArrowRight") goNext();
        if (event.key === "ArrowLeft") goPrev();
      };
      const onTouchStart = (event) => {
        startX = event.touches[0].clientX;
        if (timer) window.clearInterval(timer);
      };
      const onTouchEnd = (event) => {
        const endX = event.changedTouches[0].clientX;
        const difference = startX - endX;
        if (Math.abs(difference) > 50) difference > 0 ? goNext() : goPrev();
        else startAuto();
      };
      const onMouseEnter = () => timer && window.clearInterval(timer);
      const onMouseLeave = () => startAuto();

      next.addEventListener("click", goNext);
      prev.addEventListener("click", goPrev);
      document.addEventListener("keydown", onKeydown);
      track.addEventListener("touchstart", onTouchStart, { passive: true });
      track.addEventListener("touchend", onTouchEnd, { passive: true });
      slider?.addEventListener("mouseenter", onMouseEnter);
      slider?.addEventListener("mouseleave", onMouseLeave);

      updateSlider();
      startAuto();

      cleanups.push(() => {
        next.removeEventListener("click", goNext);
        prev.removeEventListener("click", goPrev);
        document.removeEventListener("keydown", onKeydown);
        track.removeEventListener("touchstart", onTouchStart);
        track.removeEventListener("touchend", onTouchEnd);
        slider?.removeEventListener("mouseenter", onMouseEnter);
        slider?.removeEventListener("mouseleave", onMouseLeave);
        if (timer) window.clearInterval(timer);
        if (unlockTimer) window.clearTimeout(unlockTimer);
      });
    }

    return () => {
      cleanups.reverse().forEach((cleanup) => cleanup());
      document.body.classList.remove("menu-open");
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: homeHtml }} />;
}
