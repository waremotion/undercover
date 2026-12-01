"use strict";

function normalizeRestoredScreen(screenId) {
  if (screenId === "secretScreen") return "passScreen";
  if (["recallSelectScreen", "recallPassScreen", "recallSecretScreen"].includes(screenId)) return "playScreen";
  return screens.includes(screenId) ? screenId : null;
}

function isLanguageLocked() {
  return Boolean(game);
}

function syncLanguageLockUI() {
  const switcher = document.querySelector(".languageSwitch");
  if (!switcher) return;
  const locked = isLanguageLocked();
  switcher.classList.toggle("locked", locked);
  switcher.setAttribute("aria-disabled", locked ? "true" : "false");
  document.querySelectorAll("[data-lang]").forEach(button => {
    const active = button.dataset.lang === currentLanguage();
    button.disabled = locked;
    button.setAttribute("aria-disabled", locked ? "true" : "false");
    if (locked && !active) button.setAttribute("tabindex", "-1");
    else button.removeAttribute("tabindex");
  });
}

function restoreSession() {
  const session = getStoredSession();
  if (!session) {
    updateResumeCard();
    syncLanguageLockUI();
    return;
  }

  restoringSession = true;
  try {
    game = normalizeSessionGame(session.game);
    SketchyI18n.setLanguage(game.language, { persist: false, notify: false });
    settings = {
      players: game.players.length,
      under: Number(session.settings?.under) || game.players.filter(player => player.role === "under").length,
      white: Number(session.settings?.white) || game.players.filter(player => player.role === "white").length,
      category: ["all", "food", "objects", "places", "nature", "culture", "daily"].includes(session.settings?.category)
        ? session.settings.category
        : "all"
    };
    selectedPlayerId = Number.isInteger(session.selectedPlayerId) ? session.selectedPlayerId : null;
    recallPlayerId = null;
    groupDraft = Array.isArray(session.groupDraft) ? session.groupDraft : [];
    pendingNames = game.players.map(player => player.name);
    const requestedScreen = normalizeRestoredScreen(session.currentScreenId);
    if (requestedScreen === "groupManageScreen" && groupDraft.length) {
      renderGroupManager();
      showScreen("groupManageScreen");
    } else if (game.winner) {
      renderEndScreen();
    } else if (requestedScreen === "eliminationScreen" && game.eliminated) {
      renderEliminationScreen();
    } else if (game.revealIndex < game.revealOrder.length) {
      showPass();
    } else {
      renderPlayScreen();
    }
  } finally {
    restoringSession = false;
    saveSession();
    refreshLocalizedUI();
  }
}

function platformLabel() {
  const userAgent = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/i.test(userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (isIOS) return "iOS";
  if (/Android/i.test(userAgent)) return "Android";
  return t("common.web");
}

function updateFooterAndTitle() {
  const platform = platformLabel();
  document.title = `Sketchy! — ${platform}`;
  $("platformLabel").textContent = platform;
}

function refreshLocalizedUI() {
  refreshTrial();
  updateSettingsUI();
  updateResumeCard();
  updateFooterAndTitle();
  syncLanguageLockUI();

  if (currentScreenId === "nameEntryScreen") {
    renderNameEntryStep({ focus: false });
    if (!$("nameEntryError").classList.contains("hidden")) {
      $("nameEntryError").textContent = $("singleNameInput").value.trim()
        ? t("names.duplicateError")
        : t("names.emptyError");
    }
  } else if (currentScreenId === "orderReviewScreen") {
    renderOrderReview(pendingNames);
  }
}

function bindReliableTap(element, handler) {
  if (!element) return;
  let lastTouch = 0;
  let running = false;

  const invoke = event => {
    if (element.disabled) return;
    if (event && event.type === "touchend") {
      lastTouch = Date.now();
      if (event.cancelable) event.preventDefault();
    } else if (Date.now() - lastTouch < 700) {
      return;
    }
    if (running) return;
    running = true;

    const active = document.activeElement;
    if (active && /^(INPUT|SELECT|TEXTAREA)$/.test(active.tagName)) {
      try { active.blur(); } catch (error) {}
    }

    requestAnimationFrame(() => {
      try { handler(event); }
      finally { running = false; }
    });
  };

  element.addEventListener("touchend", invoke, { passive: false });
  element.addEventListener("click", invoke);
  element.addEventListener("keydown", event => {
    if (element.disabled) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      invoke(event);
    }
  });
}

function bindRecallHold() {
  const button = $("holdRecallBtn");
  const start = event => {
    if ("button" in event && event.button !== 0) return;
    if (event.cancelable) event.preventDefault();
    showRecallWord();
  };
  const end = event => {
    if (event && event.cancelable) event.preventDefault();
    hideRecallWord();
  };

  if ("PointerEvent" in window) {
    button.addEventListener("pointerdown", event => {
      start(event);
      try { button.setPointerCapture(event.pointerId); } catch (error) {}
    });
    ["pointerup", "pointercancel", "lostpointercapture", "pointerleave"].forEach(type =>
      button.addEventListener(type, end)
    );
  } else {
    button.addEventListener("touchstart", start, { passive: false });
    ["touchend", "touchcancel"].forEach(type =>
      button.addEventListener(type, end, { passive: false })
    );
    button.addEventListener("mousedown", start);
    ["mouseup", "mouseleave"].forEach(type => button.addEventListener(type, end));
  }
  const isHoldKey = event => event.key === "Enter" || event.key === " ";
  button.addEventListener("keydown", event => {
    if (!isHoldKey(event)) return;
    event.preventDefault();
    if (!event.repeat) showRecallWord();
  });
  button.addEventListener("keyup", event => { if (isHoldKey(event)) end(event); });
  button.addEventListener("blur", end);
  button.addEventListener("contextmenu", event => event.preventDefault());
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.warn));
  }
}

function bindClick(id, handler) {
  const element = $(id);
  if (element) element.onclick = handler;
}
