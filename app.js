"use strict";

SketchyI18n.init();
migrateLegacyStorage();

const refreshTrial = bindTrial();

document.querySelectorAll("[data-lang]").forEach(button => {
  bindReliableTap(button, () => {
    if (isLanguageLocked()) return;
    SketchyI18n.setLanguage(button.dataset.lang);
  });
});

SketchyI18n.onChange(() => {
  if (isLanguageLocked() && game?.language && currentLanguage() !== game.language) {
    SketchyI18n.setLanguage(game.language, { persist: false, notify: false });
    refreshLocalizedUI();
    return;
  }
  refreshLocalizedUI();
  saveSession();
});

document.querySelectorAll("[data-counter]").forEach(button => button.addEventListener("click", () => {
  const kind = button.dataset.counter;
  const direction = Number(button.dataset.dir);

  if (kind === "players") {
    settings.players = clamp(settings.players + direction, 4, 20);
    settings.under = clamp(settings.under, 1, Math.max(1, settings.players - 3));
    settings.white = clamp(settings.white, 0, Math.max(0, settings.players - settings.under - 3));
  } else if (kind === "under") {
    settings.under = clamp(settings.under + direction, 1, Math.max(1, settings.players - settings.white - 3));
  } else {
    settings.white = clamp(settings.white + direction, 0, Math.max(0, settings.players - settings.under - 3));
  }
  updateSettingsUI();
}));

bindClick("newGameBtn", () => {
  pendingNames = [];
  groupDraft = [];
  updateSettingsUI();
  syncLanguageLockUI();
  showScreen("setupScreen");
});
bindClick("resumeSessionBtn", restoreSession);
bindClick("discardSessionBtn", () => {
  clearActiveSession();
  game = null;
  selectedPlayerId = null;
  recallPlayerId = null;
  groupDraft = [];
  syncLanguageLockUI();
  refreshLocalizedUI();
  $("newGameBtn").focus();
});
bindClick("backHomeBtn", () => showScreen("homeScreen"));

$("categorySelect").onchange = event => {
  settings.category = event.target.value;
  updatePoolStatus();
};

bindClick("resetWordsBtn", () => {
  safeStorage.removeItem(wordHistoryKey());
  updatePoolStatus();
  $("resetWordsBtn").textContent = t("setup.resetDone");
  setTimeout(() => {
    $("resetWordsBtn").textContent = t("setup.resetHistory");
  }, 1400);
});

bindReliableTap($("startNameEntryBtn"), beginNameEntry);
bindReliableTap($("saveNameAndPassBtn"), saveCurrentName);
bindReliableTap($("confirmOrderBtn"), () => {
  safeStartGameWithNames([...pendingNames]);
  syncLanguageLockUI();
});

$("singleNameInput").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    saveCurrentName();
  }
});
$("singleNameInput").addEventListener("input", clearNameEntryError);

bindClick("cancelNameEntryBtn", () => {
  pendingNames = [];
  nameEntryIndex = 0;
  showScreen("setupScreen");
});
bindClick("restartNameEntryBtn", beginNameEntry);

bindClick("revealBtn", revealSecret);
bindClick("hideAndPassBtn", hideAndPass);
bindClick("forgotWordBtn", openRecallSelect);
bindClick("cancelRecallBtn", () => renderPlayScreen());
bindClick("backRecallSelectBtn", openRecallSelect);
bindClick("openRecallBtn", openRecallSecret);
bindClick("finishRecallBtn", finishRecall);
bindClick("eliminateBtn", eliminateSelected);
bindClick("checkWhiteGuessBtn", checkWhiteGuess);
$("whiteGuessInput").addEventListener("input", clearWhiteGuessError);
$("whiteGuessInput").addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    checkWhiteGuess();
  }
});
bindClick("continueBtn", continueAfterElimination);
bindClick("samePlayersBtn", openGroupManager);
bindClick("startWithGroupBtn", startWithManagedGroup);
bindClick("backToResultsBtn", () => renderEndScreen());

bindClick("resetBtn", () => {
  clearActiveSession();
  game = null;
  selectedPlayerId = null;
  recallPlayerId = null;
  pendingNames = [];
  groupDraft = [];
  settings = { players: 13, under: 2, white: 1, category: "all" };
  updateSettingsUI();
  syncLanguageLockUI();
  showScreen("setupScreen");
});

function bindTrial() {
  const tickets = Array.from($("trial").querySelectorAll("[data-trial-word]"));
  const status = $("trialStatus");
  const reset = $("resetTrialBtn");
  const roundCount = 3;
  let round = 0;

  function render() {
    const intruderIndex = (round + 1) % tickets.length;
    const undercoverWord = t(`trial.under${round + 1}`);
    const civilWord = t(`trial.civil${round + 1}`);
    const complete = tickets.every(ticket => ticket.getAttribute("aria-pressed") === "true");
    tickets.forEach((ticket, index) => {
      const revealed = ticket.getAttribute("aria-pressed") === "true";
      const word = index === intruderIndex ? undercoverWord : civilWord;
      ticket.querySelector(".ticketWord").textContent = revealed
        ? word
        : t("trial.word", { number: index + 1 });
      ticket.classList.toggle("is-intruder", complete && index === intruderIndex);
    });

    const message = complete ? t("trial.complete", { word: undercoverWord }) : t("trial.incomplete");
    if (status.textContent !== message) status.textContent = message;
    reset.classList.toggle("hidden", !complete);
  }

  tickets.forEach(ticket => {
    ticket.onclick = () => {
      ticket.setAttribute("aria-pressed", String(ticket.getAttribute("aria-pressed") !== "true"));
      render();
    };
  });
  reset.onclick = () => {
    round = (round + 1) % roundCount;
    tickets.forEach(ticket => ticket.setAttribute("aria-pressed", "false"));
    render();
    tickets[0].focus();
  };
  return render;
}

bindRecallHold();

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    hideRecallWord();
    saveSession();
  }
});
addEventListener("pagehide", saveSession);
addEventListener("beforeunload", saveSession);
addEventListener("blur", hideRecallWord);
addEventListener("orientationchange", () => setTimeout(() => scrollTo(0, 0), 180));

refreshLocalizedUI();
syncLanguageLockUI();
registerServiceWorker();
