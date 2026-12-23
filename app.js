/* =========================================================
   SkillBridge BW — UI Rendering & Interactive Flows
   Connects Discover Marketplace, Guaranteed Service Stat Bars,
   STRICT Verified-Customer-Only Reviews, Bookings, and
   Provider Studio (Subscriptions & Promoted Profiles).
   ========================================================= */

(function () {
  const S = window.SB_STORE;
  const D = window.SB_DATA;

  const ui = {
    view: "discover",
    studioTab: "overview",
    profileFormMode: "edit", // "edit" | "create"
    filters: {
      query: "",
      city: "All Botswana",
      category: "all",
      providerType: "all",
      sort: "recommended"
    },
    activeProfileId: null,
    activeBookingProviderId: null,
    reviewDraft: {
      rating: 5,
      tags: ["On time", "Fair price"],
      comment: ""
    }
  };

  const REVIEW_TAGS = ["On time", "Fair price", "Clean work", "Great communication", "Would re-hire"];

  /* ---------- Safe HTML escaping ---------- */
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatBWP(amount) {
    return "P" + Number(amount || 0).toLocaleString("en-BW");
  }

  function starsText(rating) {
    const rounded = Math.round(Number(rating || 0));
    return "★".repeat(rounded) + "☆".repeat(Math.max(0, 5 - rounded));
  }

  function statusLabel(status) {
    const map = {
      requested: "Requested",
      in_progress: "In Progress",
      completed: "Work Done",
      not_done: "Work Not Done"
    };
    return map[status] || status;
  }

  function toast(message, type = "info") {
    const wrap = document.getElementById("toast-wrap");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  /* ---------- Signature Component: Guaranteed Service Stat Bar ---------- */
  function renderGuaranteeBar(provider, large = false) {
    const st = S.getStats(provider);
    let scoreText = "New Talent";
    let scoreClass = "new";
    if (st.guaranteeScore !== null) {
      scoreText = `${st.guaranteeScore}% Guaranteed`;
      scoreClass = st.guaranteeScore >= 85 ? "" : "warn";
    }

    const doneW = st.total > 0 ? st.donePct : 0;
    const progW = st.total > 0 ? st.progressPct : 0;
    const notW = st.total > 0 ? st.notDonePct : 0;
    const ratingStr = st.avgRating !== null ? `★ ${st.avgRating} (${st.reviewCount})` : "No reviews yet";

    if (large) {
      return `
        <div class="gsb gsb-lg">
          <div class="gsb-head">
            <span class="gsb-title">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--done-dark)" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              Guaranteed Service Stat Bar
            </span>
            <span class="gsb-score ${scoreClass}">${scoreText}</span>
          </div>
          <div class="gsb-track" role="img" aria-label="${st.done} work done, ${st.inProgress} in progress, ${st.notDone} work not done">
            <div class="gsb-seg done" style="width:${doneW}%" title="Work Done: ${st.done} (${doneW}%)"></div>
            <div class="gsb-seg progress" style="width:${progW}%" title="In Progress: ${st.inProgress} (${progW}%)"></div>
            <div class="gsb-seg notdone" style="width:${notW}%" title="Work Not Done: ${st.notDone} (${notW}%)"></div>
          </div>
          <div class="gsb-legend">
            <span class="gsb-stat"><i class="dot done"></i> Work Done: ${st.done} (${doneW}%)</span>
            <span class="gsb-stat"><i class="dot progress"></i> In Progress: ${st.inProgress} (${progW}%)</span>
            <span class="gsb-stat"><i class="dot notdone"></i> Work Not Done: ${st.notDone} (${notW}%)</span>
          </div>
          <div class="gsb-grid-stats">
            <div class="gsb-kpi done"><strong>${st.done}</strong><span>Work Done</span></div>
            <div class="gsb-kpi notdone"><strong>${st.notDone}</strong><span>Work Not Done</span></div>
            <div class="gsb-kpi rating"><strong>${st.avgRating !== null ? st.avgRating + "★" : "—"}</strong><span>${st.reviewCount} Verified Reviews</span></div>
            <div class="gsb-kpi exp"><strong>${provider.yearsExp} yr${provider.yearsExp === 1 ? "" : "s"}</strong><span>Past Experience</span></div>
          </div>
        </div>
      `;
    }

    return `
      <div class="gsb">
        <div class="gsb-head">
          <span class="gsb-title">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--done-dark)" stroke-width="2.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            Service Guarantee
          </span>
          <span class="gsb-score ${scoreClass}">${scoreText}</span>
        </div>
        <div class="gsb-track" role="img" aria-label="${st.done} done, ${st.inProgress} active, ${st.notDone} not done">
          <div class="gsb-seg done" style="width:${doneW}%"></div>
          <div class="gsb-seg progress" style="width:${progW}%"></div>
          <div class="gsb-seg notdone" style="width:${notW}%"></div>
        </div>
        <div class="gsb-legend">
          <span class="gsb-stat"><i class="dot done"></i> ${st.done} Done</span>
          <span class="gsb-stat"><i class="dot notdone"></i> ${st.notDone} Not Done</span>
          <span class="gsb-stat" style="color:var(--gold-dark);">${ratingStr}</span>
          <span class="gsb-stat">${provider.yearsExp}y exp</span>
        </div>
      </div>
    `;
  }

  /* ---------- Provider Card ---------- */
  function renderProviderCard(p) {
    const cat = S.getCategory(p.category);
    const elig = S.getReviewEligibility(p.id);
    const isPro = p.plan === "business_pro" || p.plan === "youth_pro";

    return `
      <article class="card ${p.promoted ? "promoted" : ""}">
        <div class="card-badges">
          ${p.promoted ? `<span class="badge badge-promoted">⚡ Promoted</span>` : ""}
          ${p.plan === "business_pro" ? `<span class="badge badge-pro">Business Pro</span>` : isPro ? `<span class="badge badge-youth">Pro Verified</span>` : ""}
          <span class="badge badge-type">${esc(cat.icon)} ${esc(p.providerTypeLabel)}</span>
          ${p.idVerified ? `<span class="badge badge-verified">✓ ID</span>` : ""}
        </div>

        <div class="card-head">
          <div class="avatar" style="background:${esc(p.avatarBg)};">
            ${esc(p.initials)}
            <span class="online-dot" title="${esc(p.availability)}"></span>
          </div>
          <div class="card-identity">
            <h3 class="card-name">${esc(p.name)}</h3>
            <p class="card-skill">${esc(p.skillTitle)}</p>
            <div class="card-meta">
              <span>📍 ${esc(p.city)}</span>
              <span>⏱ ${esc(p.responseTime)}</span>
            </div>
          </div>
          <div class="card-price-block">
            <small>From</small>
            <strong>${formatBWP(p.startingPrice)}</strong>
          </div>
        </div>

        <p class="card-bio">${esc(p.bio)}</p>

        ${renderGuaranteeBar(p, false)}

        <div class="review-hint-line">
          ${
            elig.canReview
              ? `<span class="unlocked">✓ Review unlocked (job completed!)</span>`
              : elig.reason === "active_booking"
              ? `<span>⏳ Job in progress — review locked</span>`
              : `<span>🔒 Verified customer reviews only</span>`
          }
          <span>${esc(p.availability)}</span>
        </div>

        <div class="card-footer">
          <button class="btn btn-outline btn-sm" data-open-profile="${esc(p.id)}">
            ${elig.canReview ? "Review & Profile" : "View Profile"}
          </button>
          <button class="btn btn-primary btn-sm" data-open-booking="${esc(p.id)}">Book Service</button>
        </div>
      </article>
    `;
  }

  /* ---------- Navigation ---------- */
  function switchView(viewName) {
    ui.view = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.nav === viewName);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
    renderAll();
  }

  function updateHeader() {
    const state = S.getState();
    const pending = S.getPendingReviewCount();
    const badge = document.getElementById("nav-review-badge");
    if (badge) {
      badge.textContent = pending;
      badge.hidden = pending === 0;
    }
    const initialsEl = document.getElementById("nav-user-initials");
    const nameEl = document.getElementById("nav-user-name");
    const bookingsName = document.getElementById("bookings-user-name");
    if (initialsEl) initialsEl.textContent = state.consumer.initials;
    if (nameEl) nameEl.textContent = state.consumer.name;
    if (bookingsName) bookingsName.textContent = state.consumer.name;
  }

  /* ---------- Render Discover View ---------- */
  function renderDiscover() {
    const state = S.getState();
    const metrics = S.getGlobalMetrics();

    // Hero metrics
    const heroMetricsEl = document.getElementById("hero-metrics");
    if (heroMetricsEl) {
      heroMetricsEl.innerHTML = `
        <div class="hero-metric"><strong>${metrics.totalDone}+</strong><span>Verified jobs done</span></div>
        <div class="hero-metric"><strong>${metrics.avgGuarantee}%</strong><span>Avg guarantee score</span></div>
        <div class="hero-metric"><strong>${metrics.providersCount}</strong><span>Active local pros</span></div>
        <div class="hero-metric"><strong>100%</strong><span>Verified-only reviews</span></div>
      `;
    }

    // Floating hero preview stat bar (uses Kabelo or top provider)
    const sample = S.getMyProvider() || state.providers[0];
    const floatEl = document.getElementById("hero-float-stat");
    if (floatEl && sample) {
      const st = S.getStats(sample);
      floatEl.innerHTML = `
        <div class="hero-float-top">
          <span>${esc(sample.name)} • ${esc(sample.city)}</span>
          <span class="gsb-score">${st.guaranteeScore ?? 100}% Guaranteed</span>
        </div>
        <div class="gsb-track">
          <div class="gsb-seg done" style="width:${st.donePct || 92}%"></div>
          <div class="gsb-seg progress" style="width:${st.progressPct || 4}%"></div>
          <div class="gsb-seg notdone" style="width:${st.notDonePct || 4}%"></div>
        </div>
        <div class="hero-float-note">
          <span style="color:var(--done-dark);font-weight:800;">✓ ${st.done} done</span>
          <span>•</span>
          <span style="color:var(--notdone-dark);font-weight:700;">${st.notDone} not done</span>
          <span>•</span>
          <span>🔒 Verified reviews</span>
        </div>
      `;
    }

    // City select
    const citySelect = document.getElementById("city-select");
    if (citySelect && citySelect.options.length === 0) {
      citySelect.innerHTML = D.cities
        .map((c) => `<option value="${esc(c)}">${esc(c)}</option>`)
        .join("");
    }
    if (citySelect) citySelect.value = ui.filters.city;

    // Category chips
    const chipsEl = document.getElementById("category-chips");
    if (chipsEl) {
      chipsEl.innerHTML = D.categories
        .map(
          (c) => `
          <button class="chip ${ui.filters.category === c.id ? "active" : ""}" data-cat="${esc(c.id)}">
            <span>${c.icon}</span> ${esc(c.label)}
          </button>`
        )
        .join("");
    }

    // Provider type pills
    const typesEl = document.getElementById("type-pills");
    if (typesEl) {
      typesEl.innerHTML = D.providerTypes
        .map(
          (t) => `
          <button class="type-pill ${ui.filters.providerType === t.id ? "active" : ""}" data-type="${esc(t.id)}">
            ${esc(t.label)}
          </button>`
        )
        .join("");
    }

    // Promoted spotlight
    const promoted = state.providers.filter((p) => p.promoted);
    const promotedSec = document.getElementById("promoted-section");
    const promotedGrid = document.getElementById("promoted-grid");
    if (promotedSec && promotedGrid) {
      if (promoted.length === 0) {
        promotedGrid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><p>No promoted profiles right now. Boost your profile in Provider Studio to appear first!</p></div>`;
      } else {
        promotedGrid.innerHTML = promoted.map(renderProviderCard).join("");
      }
    }

    // Filtered & sorted marketplace grid
    const q = ui.filters.query.trim().toLowerCase();
    let list = state.providers.filter((p) => {
      if (ui.filters.category !== "all" && p.category !== ui.filters.category) return false;
      if (ui.filters.providerType !== "all" && p.providerType !== ui.filters.providerType) return false;
      if (ui.filters.city !== "All Botswana" && p.city !== ui.filters.city) return false;
      if (q) {
        const hay = `${p.name} ${p.skillTitle} ${p.bio} ${p.city} ${p.area} ${p.providerTypeLabel} ${p.services.map((s) => s.name).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      const sa = S.getStats(a);
      const sb = S.getStats(b);
      if (ui.filters.sort === "guarantee") return (sb.guaranteeScore ?? -1) - (sa.guaranteeScore ?? -1);
      if (ui.filters.sort === "done") return sb.done - sa.done;
      if (ui.filters.sort === "rating") return (sb.avgRating ?? -1) - (sa.avgRating ?? -1);
      if (ui.filters.sort === "price_low") return a.startingPrice - b.startingPrice;
      // recommended: promoted first, then pro plans, then guarantee score
      const scoreA = (a.promoted ? 1000 : 0) + (a.plan === "business_pro" ? 120 : a.plan === "youth_pro" ? 60 : 0) + (sa.guaranteeScore ?? 50);
      const scoreB = (b.promoted ? 1000 : 0) + (b.plan === "business_pro" ? 120 : b.plan === "youth_pro" ? 60 : 0) + (sb.guaranteeScore ?? 50);
      return scoreB - scoreA;
    });

    const hasFilters =
      Boolean(q) ||
      ui.filters.city !== "All Botswana" ||
      ui.filters.category !== "all" ||
      ui.filters.providerType !== "all";
    const clearBtn = document.getElementById("btn-clear-filters");
    if (clearBtn) clearBtn.hidden = !hasFilters;

    const resultsCount = document.getElementById("results-count");
    if (resultsCount) {
      resultsCount.textContent = `Showing ${list.length} of ${state.providers.length} verified skill profile${state.providers.length === 1 ? "" : "s"}${ui.filters.city !== "All Botswana" ? " in " + ui.filters.city : " across Botswana"}`;
    }

    const grid = document.getElementById("all-providers-grid");
    if (grid) {
      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <div style="font-size:2rem;">🔍</div>
            <h3>No matching local pros found</h3>
            <p>Try clearing your filters or searching "All Botswana" for remote skills like web design &amp; maths tutoring.</p>
            <button class="btn btn-primary btn-sm" id="btn-empty-reset">Reset Filters</button>
          </div>
        `;
      } else {
        grid.innerHTML = list.map(renderProviderCard).join("");
      }
    }
  }

  /* ---------- Provider Profile Modal (With STRICT Verified Review Gate) ---------- */
  function openProfileModal(providerId) {
    const p = S.getProviderById(providerId);
    if (!p) return;
    ui.activeProfileId = providerId;
    ui.reviewDraft = { rating: 5, tags: ["On time", "Fair price"], comment: "" };
    renderProfileModal();
    document.getElementById("profile-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function renderProfileModal() {
    const p = S.getProviderById(ui.activeProfileId);
    if (!p) return;
    const cat = S.getCategory(p.category);
    const elig = S.getReviewEligibility(p.id);
    const body = document.getElementById("profile-modal-body");
    const title = document.getElementById("profile-modal-title");
    title.textContent = `${p.name} • ${cat.label}`;

    let reviewGateHtml = "";
    if (elig.canReview) {
      const jb = elig.eligibleBooking;
      reviewGateHtml = `
        <div class="review-gate unlocked">
          <div class="review-gate-head">
            <div class="gate-icon unlocked">✓</div>
            <div>
              <h4>Review Unlocked — Verified Customer!</h4>
              <p>You completed <strong>${esc(jb.id)} • ${esc(jb.serviceName)}</strong> on ${esc(jb.date)}. Share honest feedback to help other Botswana customers.</p>
            </div>
          </div>
          <form id="verified-review-form" style="margin-top:12px;">
            <label style="font-size:0.8rem;font-weight:700;color:var(--navy);">Your Rating</label>
            <div class="star-picker" id="star-picker">
              ${[1, 2, 3, 4, 5]
                .map(
                  (n) => `<button type="button" class="star-btn ${n <= ui.reviewDraft.rating ? "active" : ""}" data-star="${n}" aria-label="${n} stars">★</button>`
                )
                .join("")}
            </div>
            <label style="font-size:0.8rem;font-weight:700;color:var(--navy);">What stood out?</label>
            <div class="tag-choices" id="tag-choices">
              ${REVIEW_TAGS.map(
                (t) => `<button type="button" class="tag-btn ${ui.reviewDraft.tags.includes(t) ? "active" : ""}" data-rev-tag="${esc(t)}">${esc(t)}</button>`
              ).join("")}
            </div>
            <div class="field">
              <label for="rev-comment">Write your verified review</label>
              <textarea id="rev-comment" placeholder="How was the work quality, punctuality, and pricing?" required>${esc(ui.reviewDraft.comment)}</textarea>
            </div>
            <div style="margin-top:10px;display:flex;justify-content:flex-end;">
              <button type="submit" class="btn btn-success">Publish Verified Review</button>
            </div>
          </form>
        </div>
      `;
    } else if (elig.reason === "active_booking") {
      reviewGateHtml = `
        <div class="review-gate locked">
          <div class="review-gate-head">
            <div class="gate-icon locked">🔒</div>
            <div>
              <h4>Review Locked Until Work Is Completed</h4>
              <p>Your booking <strong>${esc(elig.activeBooking.id)} (${esc(elig.activeBooking.serviceName)})</strong> is currently <strong>${esc(statusLabel(elig.activeBooking.status))}</strong>. Once the job is marked <em>Work Done</em>, your verified review form will unlock automatically.</p>
              <div style="margin-top:10px;">
                <button class="btn btn-outline btn-sm" data-goto-bookings-close="1">Manage Booking in My Bookings</button>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (elig.reason === "already_reviewed") {
      reviewGateHtml = `
        <div class="review-gate locked">
          <div class="review-gate-head">
            <div class="gate-icon unlocked" style="background:var(--sky);">✓</div>
            <div>
              <h4>Thanks! You've reviewed your completed job.</h4>
              <p>Each completed booking unlocks one verified review to keep scores fair and spam-free. Book again for future work to add a new review.</p>
            </div>
          </div>
        </div>
      `;
    } else if (elig.reason === "not_done_only") {
      reviewGateHtml = `
        <div class="review-gate locked">
          <div class="review-gate-head">
            <div class="gate-icon locked">🔒</div>
            <div>
              <h4>Review Locked — No Completed Job</h4>
              <p>Your previous request was marked <strong>Work Not Done</strong>, which is already counted honestly on ${esc(p.name)}'s red Guaranteed Service bar above. Reviews require a completed service.</p>
            </div>
          </div>
        </div>
      `;
    } else {
      reviewGateHtml = `
        <div class="review-gate locked">
          <div class="review-gate-head">
            <div class="gate-icon locked">🔒</div>
            <div>
              <h4>Verified Customers Only — Review Locked</h4>
              <p>You haven't received help from <strong>${esc(p.name)}</strong> yet. To prevent fake reviews, only customers with a <strong>completed SkillBridge job</strong> from this person can leave a review.</p>
              <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" data-open-booking="${esc(p.id)}">Book ${esc(p.name.split(" ")[0])} to Unlock</button>
                <button class="btn btn-ghost btn-sm" data-goto-bookings-close="1">Check My Completed Jobs</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="profile-hero">
        <div class="avatar avatar-lg" style="background:${esc(p.avatarBg)};">
          ${esc(p.initials)}
          <span class="online-dot"></span>
        </div>
        <div class="profile-hero-info">
          <div class="card-badges" style="margin-bottom:6px;">
            ${p.promoted ? `<span class="badge badge-promoted">⚡ Promoted</span>` : ""}
            ${p.plan === "business_pro" ? `<span class="badge badge-pro">Business Pro</span>` : p.plan === "youth_pro" ? `<span class="badge badge-youth">Pro Verified</span>` : ""}
            <span class="badge badge-type">${esc(cat.icon)} ${esc(p.providerTypeLabel)}</span>
            <span class="badge badge-verified">✓ ID Verified</span>
          </div>
          <h2>${esc(p.name)}</h2>
          <p class="card-skill" style="font-size:0.96rem;">${esc(p.skillTitle)}</p>
          <div class="card-meta" style="margin-top:6px;">
            <span>📍 ${esc(p.city)} (${esc(p.area)})</span>
            <span>⏱ Replies ${esc(p.responseTime)}</span>
            <span>🟢 ${esc(p.availability)}</span>
          </div>
          <div class="profile-cta-row">
            <button class="btn btn-primary btn-sm" data-open-booking="${esc(p.id)}">Book Service (from ${formatBWP(p.startingPrice)})</button>
            <button class="btn btn-outline btn-sm" data-copy-contact="${esc(p.name)}">Contact After Booking</button>
          </div>
        </div>
      </div>

      <p style="margin:0;color:var(--ink-muted);font-size:0.93rem;">${esc(p.bio)}</p>

      ${renderGuaranteeBar(p, true)}

      <div class="sub-block">
        <h3>Transparent Services &amp; Pricing (BWP)</h3>
        <div class="service-list">
          ${p.services
            .map(
              (sv) => `
              <div class="service-row">
                <div>
                  <h4>${esc(sv.name)}</h4>
                  <p>${esc(sv.desc)}</p>
                </div>
                <div class="service-row-right">
                  <span class="service-price">${formatBWP(sv.price)}</span>
                  <button class="btn btn-primary btn-sm" data-open-booking="${esc(p.id)}" data-service-name="${esc(sv.name)}" data-service-price="${esc(sv.price)}">Book</button>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="sub-block">
        <h3>Past Experiences &amp; Background</h3>
        <div class="timeline">
          ${p.experiences
            .map(
              (exp) => `
              <div class="timeline-item">
                <span class="timeline-badge">${esc(exp.period)}</span>
                <div>
                  <h4>${esc(exp.title)}</h4>
                  <p>${esc(exp.detail)}</p>
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="sub-block" id="profile-reviews-section">
        <h3>Verified Customer Reviews (${p.reviews.length})</h3>
        ${reviewGateHtml}
        <div class="review-list" style="margin-top:14px;">
          ${
            p.reviews.length === 0
              ? `<div class="empty-state" style="padding:24px;"><p style="margin:0;">No verified reviews yet. Complete a booking with ${esc(p.name)} to be the first verified reviewer!</p></div>`
              : p.reviews
                  .map(
                    (r) => `
                  <article class="review-card">
                    <div class="review-card-top">
                      <div>
                        <strong>${esc(r.author)}</strong>
                        <span class="badge badge-verified" style="margin-left:6px;">✓ Verified Help</span>
                        <div class="review-job-ref">${esc(r.jobRef)} • ${esc(r.date)}</div>
                      </div>
                      <span class="review-stars" aria-label="${r.rating} out of 5 stars">${starsText(r.rating)}</span>
                    </div>
                    <p>${esc(r.comment)}</p>
                    <div class="review-tags">
                      ${(r.tags || []).map((t) => `<span class="review-tag">${esc(t)}</span>`).join("")}
                    </div>
                  </article>
                `
                  )
                  .join("")
          }
        </div>
      </div>
    `;
  }

  /* ---------- Booking Modal ---------- */
  function openBookingModal(providerId, prefillServiceName = "", prefillPrice = null) {
    const p = S.getProviderById(providerId);
    if (!p) return;
    closeModal("profile-modal");
    ui.activeBookingProviderId = providerId;

    const services = p.services.length > 0 ? p.services : [{ name: p.skillTitle, price: p.startingPrice }];
    const selectedService = prefillServiceName || services[0].name;
    const selectedPrice = prefillPrice !== null ? prefillPrice : services[0].price;
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

    document.getElementById("booking-modal-title").textContent = `Book ${p.name}`;
    document.getElementById("booking-modal-body").innerHTML = `
      <div style="display:flex;gap:12px;align-items:center;background:var(--surface-alt);padding:12px;border-radius:14px;border:1px solid var(--border);">
        <div class="avatar" style="background:${esc(p.avatarBg)};width:46px;height:46px;font-size:1rem;">${esc(p.initials)}</div>
        <div>
          <strong style="display:block;color:var(--navy);">${esc(p.name)}</strong>
          <span style="font-size:0.82rem;color:var(--ink-muted);">${esc(p.skillTitle)} • ${esc(p.city)}</span>
        </div>
      </div>

      <form id="booking-form" class="form-grid">
        <div class="field">
          <label for="bk-service">Select Service</label>
          <select id="bk-service" required>
            ${services
              .map(
                (s) =>
                  `<option value="${esc(s.name)}" data-price="${esc(s.price)}" ${s.name === selectedService ? "selected" : ""}>${esc(s.name)} — ${formatBWP(s.price)}</option>`
              )
              .join("")}
          </select>
        </div>

        <div class="form-row-2">
          <div class="field">
            <label for="bk-date">Preferred Date</label>
            <input type="date" id="bk-date" value="${tomorrow}" required />
          </div>
          <div class="field">
            <label for="bk-location">Neighbourhood / Area</label>
            <input type="text" id="bk-location" value="${esc(S.getState().consumer.city)} • e.g. Block 6" required />
          </div>
        </div>

        <div class="field">
          <label for="bk-notes">Describe what you need help with</label>
          <textarea id="bk-notes" placeholder="e.g. Gate camera cable needs replacing, or HP laptop won't turn on..."></textarea>
        </div>

        <div class="info-banner" style="padding:10px 12px;font-size:0.8rem;">
          <span>🛡️</span>
          <div>
            <strong>Protected Booking:</strong> Once this job is marked <strong>Work Done</strong>, your verified review unlocks automatically. No upfront card required to request.
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding-top:4px;">
          <div>
            <small style="display:block;font-size:0.72rem;color:var(--ink-soft);font-weight:700;">ESTIMATED LABOUR</small>
            <strong id="bk-price-display" style="font-size:1.25rem;color:var(--navy);">${formatBWP(selectedPrice)}</strong>
          </div>
          <button type="submit" class="btn btn-primary">Confirm Booking Request</button>
        </div>
      </form>
    `;

    const sel = document.getElementById("bk-service");
    sel.addEventListener("change", () => {
      const opt = sel.options[sel.selectedIndex];
      document.getElementById("bk-price-display").textContent = formatBWP(opt.dataset.price);
    });

    document.getElementById("booking-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  /* ---------- Render My Bookings View ---------- */
  function renderBookings() {
    const list = S.getMyConsumerBookings();
    const el = document.getElementById("bookings-list");
    if (!el) return;

    if (list.length === 0) {
      el.innerHTML = `
        <div class="empty-state">
          <div style="font-size:2rem;">📋</div>
          <h3>No bookings yet</h3>
          <p>Book a skilled pro from the marketplace to track progress and unlock verified reviews.</p>
          <button class="btn btn-primary btn-sm" data-nav="discover">Browse Skills</button>
        </div>
      `;
      return;
    }

    el.innerHTML = list
      .map((b) => {
        const p = S.getProviderById(b.providerId);
        const pName = p ? p.name : "Provider";
        const pInitials = p ? p.initials : "SB";
        const pBg = p ? p.avatarBg : "#0095da";

        return `
          <article class="booking-card">
            <div class="booking-top">
              <div style="display:flex;gap:12px;align-items:center;">
                <div class="avatar" style="background:${esc(pBg)};width:48px;height:48px;font-size:0.95rem;">${esc(pInitials)}</div>
                <div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="font-size:1.02rem;color:var(--navy);">${esc(pName)}</strong>
                    <span class="badge badge-status-${esc(b.status)}">${esc(statusLabel(b.status))}</span>
                    ${b.reviewed ? `<span class="badge badge-verified">✓ Reviewed</span>` : ""}
                  </div>
                  <div style="font-size:0.87rem;font-weight:600;color:var(--sky-dark);">${esc(b.serviceName)}</div>
                  <div class="card-meta">
                    <span>#${esc(b.id)}</span>
                    <span>📅 ${esc(b.date)}</span>
                    <span>📍 ${esc(b.location)}</span>
                  </div>
                </div>
              </div>
              <div style="text-align:right;">
                <strong style="font-size:1.15rem;color:var(--navy);">${formatBWP(b.price)}</strong>
                <div style="font-size:0.72rem;color:var(--ink-soft);">Agreed estimate</div>
              </div>
            </div>

            ${b.notes ? `<p style="margin:0;font-size:0.85rem;color:var(--ink-muted);background:var(--bg);padding:9px 12px;border-radius:10px;">“${esc(b.notes)}”</p>` : ""}

            <div class="booking-actions">
              ${
                b.status === "completed" && !b.reviewed
                  ? `<button class="btn btn-success btn-sm" data-open-profile="${esc(b.providerId)}" data-scroll-review="1">★ Leave Verified Review (Unlocked!)</button>`
                  : ""
              }
              ${
                b.status === "requested"
                  ? `
                    <button class="btn btn-primary btn-sm" data-set-booking-status="${esc(b.id)}" data-new-status="in_progress">Start Work (Demo)</button>
                    <button class="btn btn-danger-soft btn-sm" data-set-booking-status="${esc(b.id)}" data-new-status="not_done">Mark Not Done</button>
                  `
                  : ""
              }
              ${
                b.status === "in_progress"
                  ? `
                    <button class="btn btn-success btn-sm" data-set-booking-status="${esc(b.id)}" data-new-status="completed">✓ Mark Work Done (Unlocks Review)</button>
                    <button class="btn btn-danger-soft btn-sm" data-set-booking-status="${esc(b.id)}" data-new-status="not_done">✕ Mark Work Not Done</button>
                  `
                  : ""
              }
              ${
                b.status === "not_done"
                  ? `<span style="font-size:0.8rem;color:var(--notdone-dark);font-weight:600;">Counted in provider's Work Not Done bar. Review locked.</span>`
                  : ""
              }
              <button class="btn btn-ghost btn-sm" data-open-profile="${esc(b.providerId)}" style="margin-left:auto;">View Provider Profile</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------- Render Provider Studio View ---------- */
  function renderStudio() {
    document.querySelectorAll(".studio-tab").forEach((t) => {
      t.classList.toggle("active", t.dataset.studioTab === ui.studioTab);
    });

    const container = document.getElementById("studio-content");
    const myP = S.getMyProvider();
    const state = S.getState();
    const plan = S.getPlan(myP.plan);
    const st = S.getStats(myP);

    if (ui.studioTab === "overview") {
      const incoming = state.bookings.filter((b) => b.providerId === myP.id);
      const maxBar = Math.max(...state.studioAnalytics.viewsWeek, 1);

      container.innerHTML = `
        <div class="kpi-row">
          <div class="kpi-box">
            <small>Profile Views (7d)</small>
            <strong>${state.studioAnalytics.profileViews}</strong>
            <span>${myP.promoted ? "⚡ Boost active" : "Organic reach"}</span>
          </div>
          <div class="kpi-box">
            <small>Booking Requests</small>
            <strong>${state.studioAnalytics.quoteClicks}</strong>
            <span>${state.studioAnalytics.conversionRate}% conversion</span>
          </div>
          <div class="kpi-box">
            <small>Active Plan</small>
            <strong style="font-size:1.25rem;">${esc(plan.name)}</strong>
            <span>${formatBWP(plan.price)}${esc(plan.period)}</span>
          </div>
          <div class="kpi-box">
            <small>Guaranteed Score</small>
            <strong>${st.guaranteeScore !== null ? st.guaranteeScore + "%" : "New"}</strong>
            <span>${st.done} done • ${st.notDone} not done</span>
          </div>
        </div>

        <div class="panel" style="margin-bottom:18px;">
          <div class="section-head" style="margin-bottom:12px;">
            <div>
              <h3 style="margin:0;">Your Live Guaranteed Service Bar (${esc(myP.name)})</h3>
              <p>Updating job outcomes below changes this bar immediately across the marketplace.</p>
            </div>
            ${myP.promoted ? `<span class="badge badge-promoted">⚡ Promoted • ${esc(myP.promotedUntil || "Active")}</span>` : `<button class="btn btn-gold btn-sm" data-open-studio-tab="boost">Boost Visibility</button>`}
          </div>
          ${renderGuaranteeBar(myP, true)}
        </div>

        <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:18px;" class="studio-split">
          <div class="panel">
            <h3 style="margin:0 0 12px;">Incoming Jobs for ${esc(myP.name)}</h3>
            ${
              incoming.length === 0
                ? `<p style="color:var(--ink-soft);margin:0;">No jobs yet. Promote your profile or share your listing to get booked!</p>`
                : `<div class="service-list">
                    ${incoming
                      .map(
                        (jb) => `
                        <div class="service-row" style="flex-direction:column;align-items:stretch;">
                          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                            <div>
                              <h4>${esc(jb.serviceName)} <span class="badge badge-status-${esc(jb.status)}">${esc(statusLabel(jb.status))}</span></h4>
                              <p>Client: ${esc(jb.consumerName)} • ${esc(jb.date)} • ${formatBWP(jb.price)}</p>
                            </div>
                          </div>
                          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                            ${jb.status === "requested" ? `<button class="btn btn-primary btn-sm" data-set-booking-status="${esc(jb.id)}" data-new-status="in_progress">Accept &amp; Start</button>` : ""}
                            ${jb.status !== "completed" ? `<button class="btn btn-success btn-sm" data-set-booking-status="${esc(jb.id)}" data-new-status="completed">Mark Work Done</button>` : ""}
                            ${jb.status !== "not_done" ? `<button class="btn btn-danger-soft btn-sm" data-set-booking-status="${esc(jb.id)}" data-new-status="not_done">Mark Not Done</button>` : ""}
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>`
            }
          </div>

          <div class="panel">
            <h3 style="margin:0 0 4px;">Weekly Profile Views</h3>
            <p style="margin:0 0 10px;font-size:0.82rem;color:var(--ink-soft);">Youth &amp; consumer discovery trend</p>
            <div class="mini-bars">
              ${state.studioAnalytics.viewsWeek
                .map(
                  (val, idx) => `
                  <div class="mini-bar-col">
                    <div class="mini-bar" style="height:${Math.max(10, Math.round((val / maxBar) * 100))}%;" title="${val} views"></div>
                    <span>${esc(state.studioAnalytics.days[idx])}</span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    } else if (ui.studioTab === "profile") {
      const isCreate = ui.profileFormMode === "create";
      const val = isCreate
        ? {
            name: "",
            skillTitle: "",
            category: "computers",
            providerType: "student",
            city: "Gaborone",
            area: "",
            startingPrice: 200,
            yearsExp: 1,
            availability: "Available today",
            bio: ""
          }
        : myP;

      container.innerHTML = `
        <div class="panel">
          <div class="section-head" style="margin-bottom:16px;">
            <div>
              <h3 style="margin:0;">${isCreate ? "Create a Brand-New Youth Skill Profile" : `Edit Profile: ${esc(myP.name)}`}</h3>
              <p>${isCreate ? "Adds your new listing directly into the live Botswana marketplace!" : "Changes appear instantly on your card and public profile."}</p>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn ${!isCreate ? "btn-dark" : "btn-outline"} btn-sm" data-profile-mode="edit">Edit Current</button>
              <button class="btn ${isCreate ? "btn-dark" : "btn-outline"} btn-sm" data-profile-mode="create">+ Create New Profile</button>
            </div>
          </div>

          <form id="provider-profile-form" class="form-grid">
            <div class="form-row-2">
              <div class="field">
                <label for="pf-name">Full Name</label>
                <input id="pf-name" type="text" value="${esc(val.name)}" placeholder="e.g. Katlego Motsepe" required />
              </div>
              <div class="field">
                <label for="pf-skill">Main Skill Headline</label>
                <input id="pf-skill" type="text" value="${esc(val.skillTitle)}" placeholder="e.g. Solar Inverter &amp; CCTV Tech" required />
              </div>
            </div>

            <div class="form-row-2">
              <div class="field">
                <label for="pf-cat">Skill Category</label>
                <select id="pf-cat">
                  ${D.categories
                    .filter((c) => c.id !== "all")
                    .map((c) => `<option value="${esc(c.id)}" ${val.category === c.id ? "selected" : ""}>${c.icon} ${esc(c.label)}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label for="pf-type">Provider Type</label>
                <select id="pf-type">
                  ${D.providerTypes
                    .filter((t) => t.id !== "all")
                    .map((t) => `<option value="${esc(t.id)}" ${val.providerType === t.id ? "selected" : ""}>${esc(t.label)}</option>`)
                    .join("")}
                </select>
              </div>
            </div>

            <div class="form-row-2">
              <div class="field">
                <label for="pf-city">Town / City</label>
                <select id="pf-city">
                  ${D.cities
                    .filter((c) => c !== "All Botswana")
                    .map((c) => `<option value="${esc(c)}" ${val.city === c ? "selected" : ""}>${esc(c)}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label for="pf-area">Neighbourhood / Campus</label>
                <input id="pf-area" type="text" value="${esc(val.area)}" placeholder="e.g. Block 8 / UB Campus" />
              </div>
            </div>

            <div class="form-row-2">
              <div class="field">
                <label for="pf-price">Starting Price (BWP)</label>
                <input id="pf-price" type="number" min="20" step="10" value="${esc(val.startingPrice)}" required />
              </div>
              <div class="field">
                <label for="pf-exp">Years of Past Experience</label>
                <input id="pf-exp" type="number" min="0" max="40" value="${esc(val.yearsExp)}" required />
              </div>
            </div>

            <div class="field">
              <label for="pf-bio">Short Bio (simple, friendly, clear)</label>
              <textarea id="pf-bio" placeholder="Tell customers what you fix or build and why they can trust your work..." required>${esc(val.bio)}</textarea>
            </div>

            <div style="display:flex;justify-content:flex-end;gap:10px;">
              <button type="submit" class="btn btn-primary">${isCreate ? "Publish New Profile" : "Save Profile Changes"}</button>
            </div>
          </form>

          ${
            !isCreate
              ? `
              <div class="sub-block" style="margin-top:24px;">
                <h3>Add Past Experience Entry</h3>
                <form id="add-exp-form" class="form-grid">
                  <div class="form-row-2">
                    <div class="field">
                      <label for="exp-period">Period / Year</label>
                      <input id="exp-period" type="text" placeholder="e.g. 2025 – Present" required />
                    </div>
                    <div class="field">
                      <label for="exp-title">Role / Qualification / Project</label>
                      <input id="exp-title" type="text" placeholder="e.g. BQA Carpentry Certificate" required />
                    </div>
                  </div>
                  <div class="field">
                    <label for="exp-detail">What did you achieve?</label>
                    <input id="exp-detail" type="text" placeholder="e.g. Fitted 12 kitchen cupboards across Tlokweng" required />
                  </div>
                  <div style="display:flex;justify-content:flex-end;">
                    <button type="submit" class="btn btn-outline btn-sm">+ Add Experience to Profile</button>
                  </div>
                </form>
              </div>
            `
              : ""
          }
        </div>
      `;
    } else if (ui.studioTab === "plans") {
      container.innerHTML = `
        <div class="info-banner" style="margin-bottom:18px;">
          <span>💼</span>
          <div>
            <strong>SkillBridge BW Revenue Model — Business Subscriptions:</strong> Browsing is always 100% free for consumers, and youth can start free. Subscriptions unlock unlimited quotes, Pro trust badges, team/apprentice seats, and monthly profile boosts.
          </div>
        </div>
        <div class="plans-grid">
          ${D.plans
            .map((pl) => {
              const isCurrent = myP.plan === pl.id;
              return `
                <article class="plan-card ${pl.popular ? "popular" : ""} ${isCurrent ? "active-plan" : ""}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="badge ${pl.popular ? "badge-youth" : "badge-type"}">${esc(pl.badge)}</span>
                    ${isCurrent ? `<span class="badge badge-verified">Current Plan</span>` : ""}
                  </div>
                  <div>
                    <h3 style="margin:0 0 4px;font-size:1.22rem;color:var(--navy);">${esc(pl.name)}</h3>
                    <p style="margin:0;font-size:0.84rem;color:var(--ink-soft);">${esc(pl.tagline)}</p>
                  </div>
                  <div class="plan-price">
                    <strong>${formatBWP(pl.price)}</strong>
                    <span>${esc(pl.period)}</span>
                  </div>
                  <ul class="plan-features">
                    ${pl.features.map((f) => `<li>${esc(f)}</li>`).join("")}
                  </ul>
                  <button class="btn ${isCurrent ? "btn-outline" : pl.popular ? "btn-primary" : "btn-dark"}" data-select-plan="${esc(pl.id)}" ${isCurrent ? "disabled" : ""}>
                    ${isCurrent ? "Active on Your Profile" : `Choose ${pl.name}`}
                  </button>
                </article>
              `;
            })
            .join("")}
        </div>
      `;
    } else if (ui.studioTab === "boost") {
      container.innerHTML = `
        <div class="panel" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h3 style="margin:0 0 4px;">Promoted Profile Status for ${esc(myP.name)}</h3>
            <p style="margin:0;color:var(--ink-muted);font-size:0.9rem;">
              ${
                myP.promoted
                  ? `Your profile is currently <strong>LIVE in the Promoted Spotlight</strong> (${esc(myP.promotedUntil || "active")}).`
                  : `Your profile is not promoted right now. Pick a boost pack below to jump to the top of Discover Skills!`
              }
            </p>
          </div>
          ${
            myP.promoted
              ? `<button class="btn btn-outline btn-sm" id="btn-pause-boost">Pause Promotion</button>`
              : `<span class="badge badge-type">Not Promoted</span>`
          }
        </div>

        <div class="boost-grid">
          ${D.boostPacks
            .map(
              (bk) => `
              <article class="boost-card ${myP.promoted && String(myP.promotedUntil).includes(String(bk.days)) ? "active" : ""}">
                <span class="badge badge-promoted" style="align-self:flex-start;">⚡ ${bk.days}-Day Boost</span>
                <h3 style="margin:0;font-size:1.18rem;color:var(--navy);">${esc(bk.name)}</h3>
                <p style="margin:0;font-size:0.84rem;color:var(--ink-muted);">${esc(bk.tagline)}</p>
                <div class="plan-price">
                  <strong>${formatBWP(bk.price)}</strong>
                  <span>once-off</span>
                </div>
                <div style="font-size:0.78rem;font-weight:700;color:var(--sky-dark);">📈 Est. ${esc(bk.estViews)}</div>
                <button class="btn btn-gold btn-sm" data-select-boost="${esc(bk.id)}" style="margin-top:auto;">Activate Boost</button>
              </article>
            `
            )
            .join("")}
        </div>
      `;
    }
  }

  /* ---------- Checkout Preview Modal (Subscriptions & Boosts) ---------- */
  function openCheckoutModal({ kind, id, title, amount, summary }) {
    document.getElementById("checkout-modal-title").textContent = title;
    document.getElementById("checkout-modal-body").innerHTML = `
      <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:16px;padding:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>${esc(summary)}</strong>
          <strong style="font-size:1.25rem;color:var(--navy);">${formatBWP(amount)}</strong>
        </div>
        <p style="margin:6px 0 0;font-size:0.8rem;color:var(--ink-soft);">Interactive demo billing — no real money is charged.</p>
      </div>
      <div class="field">
        <label>Local Payment Method (Preview)</label>
        <div style="display:grid;gap:8px;">
          <label style="display:flex;align-items:center;gap:8px;padding:10px 12px;border:1.5px solid var(--sky);background:var(--sky-soft);border-radius:12px;font-weight:700;cursor:pointer;">
            <input type="radio" name="pay_method" checked /> Orange Money / MyZaka / Smega
          </label>
          <label style="display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid var(--border-strong);border-radius:12px;font-weight:600;cursor:pointer;">
            <input type="radio" name="pay_method" /> Debit Card / Instant EFT
          </label>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button class="btn btn-outline" data-close-modal="checkout-modal">Cancel</button>
        <button class="btn btn-primary" id="btn-confirm-checkout" data-kind="${esc(kind)}" data-item-id="${esc(id)}">Confirm &amp; Activate</button>
      </div>
    `;
    document.getElementById("checkout-modal").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove("open");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.style.overflow = "";
    }
  }

  function renderAll() {
    updateHeader();
    if (ui.view === "discover") renderDiscover();
    if (ui.view === "bookings") renderBookings();
    if (ui.view === "studio") renderStudio();
    if (document.getElementById("profile-modal").classList.contains("open")) {
      renderProfileModal();
    }
  }

  /* ---------- Event Delegation ---------- */
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      e.preventDefault();
      switchView(navBtn.dataset.nav);
      return;
    }

    const openStudioTab = e.target.closest("[data-open-studio-tab]");
    if (openStudioTab) {
      ui.studioTab = openStudioTab.dataset.openStudioTab;
      switchView("studio");
      return;
    }

    const studioTabBtn = e.target.closest("[data-studio-tab]");
    if (studioTabBtn) {
      ui.studioTab = studioTabBtn.dataset.studioTab;
      renderStudio();
      return;
    }

    const profileModeBtn = e.target.closest("[data-profile-mode]");
    if (profileModeBtn) {
      ui.profileFormMode = profileModeBtn.dataset.profileMode;
      renderStudio();
      return;
    }

    const catChip = e.target.closest("[data-cat]");
    if (catChip) {
      ui.filters.category = catChip.dataset.cat;
      renderDiscover();
      return;
    }

    const typePill = e.target.closest("[data-type]");
    if (typePill) {
      ui.filters.providerType = typePill.dataset.type;
      renderDiscover();
      return;
    }

    if (e.target.closest("#btn-clear-filters") || e.target.closest("#btn-empty-reset")) {
      ui.filters.query = "";
      ui.filters.city = "All Botswana";
      ui.filters.category = "all";
      ui.filters.providerType = "all";
      document.getElementById("search-input").value = "";
      renderDiscover();
      return;
    }

    const openProf = e.target.closest("[data-open-profile]");
    if (openProf) {
      openProfileModal(openProf.dataset.openProfile);
      if (openProf.dataset.scrollReview) {
        setTimeout(() => {
          document.getElementById("profile-reviews-section")?.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
      return;
    }

    const openBk = e.target.closest("[data-open-booking]");
    if (openBk) {
      openBookingModal(
        openBk.dataset.openBooking,
        openBk.dataset.serviceName || "",
        openBk.dataset.servicePrice ? Number(openBk.dataset.servicePrice) : null
      );
      return;
    }

    if (e.target.closest("[data-goto-bookings-close]")) {
      closeModal("profile-modal");
      switchView("bookings");
      return;
    }

    const copyContact = e.target.closest("[data-copy-contact]");
    if (copyContact) {
      toast(`For safety, ${copyContact.dataset.copyContact}'s phone & WhatsApp unlock after you request a booking.`, "info");
      return;
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains("modal-backdrop")) {
      closeModal(e.target.id);
      return;
    }

    // Star rating picker inside verified review form
    const starBtn = e.target.closest("[data-star]");
    if (starBtn) {
      ui.reviewDraft.rating = Number(starBtn.dataset.star);
      document.querySelectorAll("#star-picker .star-btn").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.star) <= ui.reviewDraft.rating);
      });
      return;
    }

    // Review outcome tags
    const tagBtn = e.target.closest("[data-rev-tag]");
    if (tagBtn) {
      const t = tagBtn.dataset.revTag;
      if (ui.reviewDraft.tags.includes(t)) {
        ui.reviewDraft.tags = ui.reviewDraft.tags.filter((x) => x !== t);
      } else {
        ui.reviewDraft.tags.push(t);
      }
      tagBtn.classList.toggle("active");
      return;
    }

    // Booking status updates (updates Guaranteed Service Stat Bar live!)
    const statusBtn = e.target.closest("[data-set-booking-status]");
    if (statusBtn) {
      const bookingId = statusBtn.dataset.setBookingStatus;
      const newStatus = statusBtn.dataset.newStatus;
      const updated = S.updateBookingStatus(bookingId, newStatus);
      if (updated) {
        if (newStatus === "completed") {
          toast("Job marked Work Done! Provider's green stat bar updated & verified review unlocked.", "success");
        } else if (newStatus === "not_done") {
          toast("Job marked Work Not Done. Recorded honestly on the provider's stat bar.", "danger");
        } else {
          toast(`Booking #${bookingId} moved to ${statusLabel(newStatus)}.`, "info");
        }
      }
      return;
    }

    // Plan selection
    const planBtn = e.target.closest("[data-select-plan]");
    if (planBtn) {
      const pl = D.plans.find((x) => x.id === planBtn.dataset.selectPlan);
      if (pl) {
        openCheckoutModal({
          kind: "plan",
          id: pl.id,
          title: `Switch to ${pl.name}`,
          amount: pl.price,
          summary: `${pl.name} Subscription (${pl.period.replace("/", "")})`
        });
      }
      return;
    }

    // Boost selection
    const boostBtn = e.target.closest("[data-select-boost]");
    if (boostBtn) {
      const bk = D.boostPacks.find((x) => x.id === boostBtn.dataset.selectBoost);
      if (bk) {
        openCheckoutModal({
          kind: "boost",
          id: bk.id,
          title: `Activate ${bk.name}`,
          amount: bk.price,
          summary: `${bk.name} — ${bk.days} days in Promoted Spotlight`
        });
      }
      return;
    }

    if (e.target.closest("#btn-confirm-checkout")) {
      const btn = e.target.closest("#btn-confirm-checkout");
      if (btn.dataset.kind === "plan") {
        S.switchPlan(btn.dataset.itemId);
        toast("Business subscription updated on your profile!", "success");
      } else {
        const res = S.activateBoost(btn.dataset.itemId);
        toast(`${res.provider.name} is now LIVE in the Promoted Spotlight!`, "warn");
      }
      closeModal("checkout-modal");
      renderAll();
      return;
    }

    if (e.target.closest("#btn-pause-boost")) {
      S.removeBoost();
      toast("Profile promotion paused.", "info");
      return;
    }

    if (e.target.closest("#btn-view-my-public-profile")) {
      openProfileModal(S.getMyProvider().id);
      return;
    }

    if (e.target.closest("#btn-user-info")) {
      toast("Demo consumer account: Lesego Molefe (Gaborone). Manage your bookings & unlocked reviews in My Bookings.", "info");
      return;
    }

    if (e.target.closest("#btn-reset-demo")) {
      S.resetAll();
      toast("Demo data restored to defaults.", "info");
      return;
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "hero-search-form") {
      e.preventDefault();
      ui.filters.query = document.getElementById("search-input").value;
      ui.filters.city = document.getElementById("city-select").value;
      renderDiscover();
      document.getElementById("browse-section")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (e.target.id === "booking-form") {
      e.preventDefault();
      const sel = document.getElementById("bk-service");
      const opt = sel.options[sel.selectedIndex];
      const booking = S.createBooking({
        providerId: ui.activeBookingProviderId,
        serviceName: sel.value,
        price: Number(opt.dataset.price || 0),
        date: document.getElementById("bk-date").value,
        location: document.getElementById("bk-location").value,
        notes: document.getElementById("bk-notes").value
      });
      closeModal("booking-modal");
      toast(`Booking #${booking.id} sent! Complete it in My Bookings to unlock your verified review.`, "success");
      switchView("bookings");
      return;
    }

    if (e.target.id === "verified-review-form") {
      e.preventDefault();
      const p = S.getProviderById(ui.activeProfileId);
      const elig = S.getReviewEligibility(ui.activeProfileId);
      if (!p || !elig.canReview) {
        toast("Review locked — only completed jobs can be reviewed.", "danger");
        return;
      }
      const comment = document.getElementById("rev-comment").value.trim();
      if (!comment) {
        toast("Please write a short comment about your experience.", "warn");
        return;
      }
      const res = S.submitVerifiedReview({
        providerId: p.id,
        bookingId: elig.eligibleBooking.id,
        rating: ui.reviewDraft.rating,
        comment,
        tags: ui.reviewDraft.tags
      });
      if (res.ok) {
        toast("Thank you! Your verified review is now live.", "success");
        renderProfileModal();
      } else {
        toast(res.error, "danger");
      }
      return;
    }

    if (e.target.id === "provider-profile-form") {
      e.preventDefault();
      const saved = S.saveProviderProfile({
        mode: ui.profileFormMode,
        name: document.getElementById("pf-name").value,
        skillTitle: document.getElementById("pf-skill").value,
        category: document.getElementById("pf-cat").value,
        providerType: document.getElementById("pf-type").value,
        city: document.getElementById("pf-city").value,
        area: document.getElementById("pf-area").value,
        startingPrice: document.getElementById("pf-price").value,
        yearsExp: document.getElementById("pf-exp").value,
        bio: document.getElementById("pf-bio").value
      });
      ui.profileFormMode = "edit";
      toast(
        `Profile "${saved.name}" saved and live in the Botswana marketplace!`,
        "success"
      );
      ui.studioTab = "overview";
      renderAll();
      return;
    }

    if (e.target.id === "add-exp-form") {
      e.preventDefault();
      S.addExperience({
        period: document.getElementById("exp-period").value,
        title: document.getElementById("exp-title").value,
        detail: document.getElementById("exp-detail").value
      });
      toast("Past experience added to your public profile!", "success");
      e.target.reset();
      return;
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "search-input") {
      ui.filters.query = e.target.value;
      renderDiscover();
    }
    if (e.target.id === "rev-comment") {
      ui.reviewDraft.comment = e.target.value;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "city-select") {
      ui.filters.city = e.target.value;
      renderDiscover();
    }
    if (e.target.id === "sort-select") {
      ui.filters.sort = e.target.value;
      renderDiscover();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
    }
  });

  // Hero image graceful fallback if missing
  const heroImg = document.getElementById("hero-photo");
  if (heroImg) {
    heroImg.addEventListener("error", () => {
      document.getElementById("hero-img-wrap").innerHTML = `
        <div class="hero-fallback-art">
          <div>
            <div style="font-size:2.6rem;margin-bottom:8px;">🇧🇼 🛠️ 💻</div>
            <strong style="font-size:1.3rem;">Botswana Youth Skills</strong>
            <p style="margin:6px 0 0;opacity:0.9;font-size:0.9rem;">Gaborone • Francistown • Maun • Palapye &amp; more</p>
          </div>
        </div>
      `;
    });
  }

  // Subscribe to store updates
  S.subscribe(() => renderAll());

  // Initial render
  renderAll();
})();
