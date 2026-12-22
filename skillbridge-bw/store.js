/* =========================================================
   SkillBridge BW — Client-Side State Store & Business Rules
   Handles Guaranteed Service Bar math, STRICT verified-only
   review gating, booking lifecycle, subscriptions & boosts.
   ========================================================= */

(function () {
  const STORAGE_KEY = "skillbridge_bw_state_v1";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.providers) && Array.isArray(parsed.bookings)) {
          return parsed;
        }
      }
    } catch (e) {
      // Ignore storage errors and fall back to seed data
    }
    return {
      consumer: deepClone(window.SB_DATA.consumer),
      providers: deepClone(window.SB_DATA.providers),
      bookings: deepClone(window.SB_DATA.bookings),
      myProviderId: window.SB_DATA.myProviderId,
      studioAnalytics: deepClone(window.SB_DATA.studioAnalytics)
    };
  }

  let state = loadInitialState();
  const listeners = [];

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Storage unavailable (e.g. strict private mode)
    }
  }

  function emit() {
    save();
    listeners.forEach((fn) => fn(state));
  }

  function subscribe(fn) {
    listeners.push(fn);
  }

  function getState() {
    return state;
  }

  function getProviderById(id) {
    return state.providers.find((p) => p.id === id) || null;
  }

  function getMyProvider() {
    return getProviderById(state.myProviderId) || state.providers[0] || null;
  }

  function getCategory(id) {
    return window.SB_DATA.categories.find((c) => c.id === id) || { id, label: id, icon: "🛠️" };
  }

  function getPlan(id) {
    return window.SB_DATA.plans.find((p) => p.id === id) || window.SB_DATA.plans[0];
  }

  function getStats(provider) {
    const done = Math.max(0, Number(provider.stats?.done || 0));
    const inProgress = Math.max(0, Number(provider.stats?.inProgress || 0));
    const notDone = Math.max(0, Number(provider.stats?.notDone || 0));
    const total = done + inProgress + notDone;
    const resolved = done + notDone;

    const donePct = total > 0 ? Math.round((done / total) * 100) : 0;
    const progressPct = total > 0 ? Math.round((inProgress / total) * 100) : 0;
    const notDonePct = total > 0 ? Math.max(0, 100 - donePct - progressPct) : 0;

    const guaranteeScore = resolved > 0 ? Math.round((done / resolved) * 100) : null;
    const reviews = Array.isArray(provider.reviews) ? provider.reviews : [];
    const reviewCount = reviews.length;
    const avgRating =
      reviewCount > 0
        ? Number((reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) / reviewCount).toFixed(1))
        : null;

    let tier = "new";
    if (resolved >= 5 && guaranteeScore >= 90) tier = "top";
    else if (guaranteeScore !== null && guaranteeScore >= 80) tier = "good";
    else if (guaranteeScore !== null) tier = "watch";

    return {
      done,
      inProgress,
      notDone,
      total,
      resolved,
      donePct,
      progressPct,
      notDonePct,
      guaranteeScore,
      reviewCount,
      avgRating,
      tier
    };
  }

  function getGlobalMetrics() {
    let totalDone = 0;
    let totalResolved = 0;
    state.providers.forEach((p) => {
      const s = getStats(p);
      totalDone += s.done;
      totalResolved += s.resolved;
    });
    const avgGuarantee = totalResolved > 0 ? Math.round((totalDone / totalResolved) * 100) : 100;
    return {
      providersCount: state.providers.length,
      totalDone,
      avgGuarantee
    };
  }

  /* STRICT Exclusive Verified Review Rule:
     Only a customer with a COMPLETED, unreviewed booking from this exact provider
     can unlock and submit a review. */
  function getReviewEligibility(providerId) {
    const mine = state.bookings.filter(
      (b) => b.consumerId === state.consumer.id && b.providerId === providerId
    );
    const eligibleBooking = mine.find((b) => b.status === "completed" && !b.reviewed) || null;
    const activeBooking = mine.find((b) => b.status === "in_progress" || b.status === "requested") || null;
    const notDoneBooking = mine.find((b) => b.status === "not_done") || null;
    const alreadyReviewed = mine.filter((b) => b.reviewed);

    if (eligibleBooking) {
      return {
        canReview: true,
        eligibleBooking,
        activeBooking,
        alreadyReviewed,
        reason: "eligible"
      };
    }
    if (activeBooking) {
      return {
        canReview: false,
        eligibleBooking: null,
        activeBooking,
        alreadyReviewed,
        reason: "active_booking"
      };
    }
    if (alreadyReviewed.length > 0) {
      return {
        canReview: false,
        eligibleBooking: null,
        activeBooking: null,
        alreadyReviewed,
        reason: "already_reviewed"
      };
    }
    if (notDoneBooking) {
      return {
        canReview: false,
        eligibleBooking: null,
        activeBooking: null,
        alreadyReviewed: [],
        reason: "not_done_only"
      };
    }
    return {
      canReview: false,
      eligibleBooking: null,
      activeBooking: null,
      alreadyReviewed: [],
      reason: "no_booking"
    };
  }

  function getMyConsumerBookings() {
    return state.bookings.filter((b) => b.consumerId === state.consumer.id);
  }

  function getPendingReviewCount() {
    return getMyConsumerBookings().filter((b) => b.status === "completed" && !b.reviewed).length;
  }

  function createBooking({ providerId, serviceName, price, date, location, notes }) {
    const nextNum = 1052 + state.bookings.length;
    const today = new Date().toISOString().slice(0, 10);
    const booking = {
      id: "SB-" + nextNum,
      consumerId: state.consumer.id,
      consumerName: state.consumer.name,
      providerId,
      serviceName,
      price: Number(price || 0),
      date: date || today,
      location: location || state.consumer.city,
      notes: (notes || "").trim(),
      status: "requested",
      reviewed: false,
      createdAt: today
    };
    state.bookings.unshift(booking);
    if (providerId === state.myProviderId) {
      state.studioAnalytics.quoteClicks += 1;
    }
    emit();
    return booking;
  }

  function updateBookingStatus(bookingId, newStatus) {
    const booking = state.bookings.find((b) => b.id === bookingId);
    if (!booking) return null;
    const provider = getProviderById(booking.providerId);
    const oldStatus = booking.status;
    if (oldStatus === newStatus) return booking;

    if (provider) {
      // Remove previous bucket contribution
      if (oldStatus === "in_progress") provider.stats.inProgress = Math.max(0, provider.stats.inProgress - 1);
      if (oldStatus === "completed") provider.stats.done = Math.max(0, provider.stats.done - 1);
      if (oldStatus === "not_done") provider.stats.notDone = Math.max(0, provider.stats.notDone - 1);

      // Add new bucket contribution
      if (newStatus === "in_progress") provider.stats.inProgress += 1;
      if (newStatus === "completed") provider.stats.done += 1;
      if (newStatus === "not_done") provider.stats.notDone += 1;
    }

    booking.status = newStatus;
    emit();
    return booking;
  }

  function submitVerifiedReview({ providerId, bookingId, rating, comment, tags }) {
    const booking = state.bookings.find(
      (b) =>
        b.id === bookingId &&
        b.providerId === providerId &&
        b.consumerId === state.consumer.id &&
        b.status === "completed" &&
        !b.reviewed
    );
    if (!booking) {
      return { ok: false, error: "Only completed, unreviewed jobs from this provider can be reviewed." };
    }
    const provider = getProviderById(providerId);
    if (!provider) {
      return { ok: false, error: "Provider not found." };
    }

    const review = {
      id: "rev_" + Date.now(),
      author: state.consumer.name.split(" ")[0] + " " + (state.consumer.name.split(" ")[1]?.[0] || "") + ".",
      jobRef: `${booking.id} • ${booking.serviceName}`,
      date: new Date().toISOString().slice(0, 10),
      rating: Math.min(5, Math.max(1, Number(rating || 5))),
      comment: comment.trim(),
      tags: Array.isArray(tags) ? tags : []
    };

    provider.reviews.unshift(review);
    booking.reviewed = true;
    emit();
    return { ok: true, review };
  }

  function switchPlan(planId) {
    const p = getMyProvider();
    if (!p) return null;
    p.plan = planId;
    if (planId === "business_pro" && !p.promoted) {
      p.promoted = true;
      p.promotedUntil = "7 days (free Business Pro perk)";
    }
    emit();
    return p;
  }

  function activateBoost(boostId) {
    const p = getMyProvider();
    const pack = window.SB_DATA.boostPacks.find((b) => b.id === boostId);
    if (!p || !pack) return null;
    p.promoted = true;
    p.promotedUntil = `${pack.days} days left`;
    state.studioAnalytics.profileViews += Math.round(pack.days * 18);
    emit();
    return { provider: p, pack };
  }

  function removeBoost() {
    const p = getMyProvider();
    if (!p) return null;
    p.promoted = false;
    delete p.promotedUntil;
    emit();
    return p;
  }

  function saveProviderProfile(payload) {
    const typeObj = window.SB_DATA.providerTypes.find((t) => t.id === payload.providerType);
    const label = typeObj ? typeObj.label : "Independent Tech";

    if (payload.mode === "create") {
      const words = payload.name.trim().split(/\s+/);
      const initials = ((words[0]?.[0] || "S") + (words[1]?.[0] || "B")).toUpperCase();
      const newProv = {
        id: "prov_" + Date.now(),
        name: payload.name.trim(),
        initials,
        avatarBg: "linear-gradient(135deg, #0095da, #10b981)",
        skillTitle: payload.skillTitle.trim(),
        category: payload.category,
        providerType: payload.providerType,
        providerTypeLabel: label,
        city: payload.city,
        area: payload.area.trim() || payload.city,
        startingPrice: Number(payload.startingPrice || 150),
        yearsExp: Number(payload.yearsExp || 1),
        responseTime: "~30 mins",
        availability: payload.availability || "Available today",
        idVerified: true,
        plan: "starter",
        promoted: false,
        bio: payload.bio.trim(),
        stats: { done: 0, inProgress: 0, notDone: 0 },
        services: [
          { name: payload.skillTitle.trim(), desc: "Standard call-out / starter package", price: Number(payload.startingPrice || 150) }
        ],
        experiences: [
          {
            period: "2026 – Present",
            title: `${label} on SkillBridge BW`,
            detail: payload.bio.trim() || "Ready to serve customers locally."
          }
        ],
        reviews: []
      };
      state.providers.unshift(newProv);
      state.myProviderId = newProv.id;
      emit();
      return newProv;
    }

    const p = getMyProvider();
    if (!p) return null;
    p.name = payload.name.trim();
    p.skillTitle = payload.skillTitle.trim();
    p.category = payload.category;
    p.providerType = payload.providerType;
    p.providerTypeLabel = label;
    p.city = payload.city;
    p.area = payload.area.trim() || payload.city;
    p.startingPrice = Number(payload.startingPrice || p.startingPrice);
    p.yearsExp = Number(payload.yearsExp || 0);
    p.availability = payload.availability || p.availability;
    p.bio = payload.bio.trim();
    if (p.services.length > 0 && payload.startingPrice) {
      p.services[0].price = Math.min(p.services[0].price, Number(payload.startingPrice)) || Number(payload.startingPrice);
    }
    emit();
    return p;
  }

  function addExperience({ period, title, detail }) {
    const p = getMyProvider();
    if (!p) return null;
    p.experiences.unshift({
      period: period.trim() || "2026",
      title: title.trim(),
      detail: detail.trim()
    });
    emit();
    return p;
  }

  function resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    state = {
      consumer: deepClone(window.SB_DATA.consumer),
      providers: deepClone(window.SB_DATA.providers),
      bookings: deepClone(window.SB_DATA.bookings),
      myProviderId: window.SB_DATA.myProviderId,
      studioAnalytics: deepClone(window.SB_DATA.studioAnalytics)
    };
    emit();
  }

  window.SB_STORE = {
    getState,
    subscribe,
    getProviderById,
    getMyProvider,
    getCategory,
    getPlan,
    getStats,
    getGlobalMetrics,
    getReviewEligibility,
    getMyConsumerBookings,
    getPendingReviewCount,
    createBooking,
    updateBookingStatus,
    submitVerifiedReview,
    switchPlan,
    activateBoost,
    removeBoost,
    saveProviderProfile,
    addExperience,
    resetAll
  };
})();
