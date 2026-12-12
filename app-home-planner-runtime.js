// Home planner: Roman task planner modal and delegated open bridge.

function pokerInitHomePlanner() {
  function closeHeaderMoreMenu() {
    var menu = document.getElementById("headerMoreMenu");
    var toggle = document.getElementById("headerMoreMenuBtn");
    if (menu) menu.hidden = true;
    if (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Открыть меню");
    }
  }
  function initRomanGazetteTaskPlanner() {
    var plannerModal = document.getElementById("romanTaskPlannerModal");
    var plannerBackdrop = document.getElementById("romanTaskPlannerModalBackdrop");
    var plannerClose = document.getElementById("romanTaskPlannerModalClose");
    var openBtn = document.getElementById("romanTaskPlannerOpenBtn");
    var boardEl = document.getElementById("romanTaskPlannerBoard");
    var listAll = document.getElementById("romanTaskListAll");
    var form = document.getElementById("romanTaskAddForm");
    var input = document.getElementById("romanTaskInput");
    var importantCheckbox = document.getElementById("romanTaskImportantCheckbox");
    if (!openBtn) return;
    /** Общий планер двух Романов. */
    var PLANNER_ROMAN_SHARED_USERNAMES = { roman1787443: true, roman1_matvienko: true };
    /** Отдельный список задач (не общий с Романами). */
    var PLANNER_SOLO_USERNAMES = { polyapineapple: true };
    /**
     * Доступ по числовому Telegram id, если username в WebApp пустой (скрыт в настройках).
     * Штатные админы тоже видят общий планер: это важно для контроля задач без отдельной выдачи роли.
     * Для @polyapineapple при скрытом username задайте тот же id, что в env GAZETTE_EDITOR_PLANNER_POLY_TELEGRAM_ID на сервере.
     */
    var PLANNER_ALLOWED_TELEGRAM_IDS = { 388008256: true, 2144406710: true, 1897001087: true };
    /** Числовой id Telegram для @polyapineapple, если username скрыт (должен совпадать с серверным env). */
    var PLANNER_POLY_TELEGRAM_ID = null;
    var LEGACY_PLANNER_STORAGE_KEY = "poker_roman1787443_planner_v1";
    var PLANNER_SHARED_STORAGE_KEY = "poker_gazette_editor_planner_shared_v1";
    var PLANNER_OLD_KEYS_TO_MIGRATE = [
      LEGACY_PLANNER_STORAGE_KEY,
      "poker_gazette_editor_planner_v1_roman1787443",
      "poker_gazette_editor_planner_v1_roman1_matvienko",
    ];
    var plannerAccessRuntime = typeof initHomePlannerAccessRuntime === "function"
      ? initHomePlannerAccessRuntime({
        allowedTelegramIds: PLANNER_ALLOWED_TELEGRAM_IDS,
        polyTelegramId: PLANNER_POLY_TELEGRAM_ID,
        sharedStorageKey: PLANNER_SHARED_STORAGE_KEY,
        sharedUsernames: PLANNER_ROMAN_SHARED_USERNAMES,
        soloUsernames: PLANNER_SOLO_USERNAMES,
      })
      : {};
    var isPlannerAllowedUser = plannerAccessRuntime.isPlannerAllowedUser || function () { return false; };
    var plannerStorageKey = plannerAccessRuntime.plannerStorageKey || function () { return null; };
    function syncPlannerOpenButtonAccessOnly() {
      var visible = isPlannerAllowedUser();
      openBtn.classList.toggle("welcome-planner-icon--hidden", !visible);
      openBtn.toggleAttribute("disabled", !visible);
      openBtn.setAttribute("aria-hidden", visible ? "false" : "true");
      if (visible) openBtn.setAttribute("data-planner-access", "allowed");
      else openBtn.removeAttribute("data-planner-access");
      document.documentElement.classList.toggle("home-planner-access-granted", !!visible);
      if (!visible && plannerModal) plannerModal.setAttribute("aria-hidden", "true");
      return visible;
    }
    if (plannerModal && plannerModal.dataset.romanTaskPlannerBound === "1") return;
    window.__pokerSyncRomanTaskPlanner = syncPlannerOpenButtonAccessOnly;
    syncPlannerOpenButtonAccessOnly();
    if (!plannerModal || !boardEl || !listAll || !form || !input) return;
    if (!isPlannerAllowedUser() || !window.pokerBindPlannerEditor) return;
    window.pokerBindPlannerEditor(
      plannerModal, plannerBackdrop, plannerClose, openBtn, boardEl, listAll, form, input,
      importantCheckbox, isPlannerAllowedUser, plannerStorageKey,
      PLANNER_OLD_KEYS_TO_MIGRATE, PLANNER_SHARED_STORAGE_KEY
    );
  }
  window.pokerInitRomanGazetteTaskPlanner = initRomanGazetteTaskPlanner;
  initRomanGazetteTaskPlanner();
  if (!window.__pokerRomanPlannerDelegatedOpenBound) {
    window.__pokerRomanPlannerDelegatedOpenBound = true;
    document.addEventListener(
      "click",
      function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest("#romanTaskPlannerOpenBtn") : null;
        if (!btn) return;
        ev.preventDefault();
        ev.stopPropagation();
        if (btn.disabled || btn.dataset.plannerAccess !== "allowed") return;
        closeHeaderMoreMenu();
        var ensure =
          typeof window.pokerEnsureGlobalModalsHtml === "function"
            ? window.pokerEnsureGlobalModalsHtml()
            : Promise.resolve(true);
        Promise.all([ensure, window.pokerEnsureLazyDomains(["editor-planner"])])
          .then(function () {
            if (typeof window.pokerInitRomanGazetteTaskPlanner === "function") {
              window.pokerInitRomanGazetteTaskPlanner();
            }
            if (typeof window.pokerOpenRomanTaskPlanner === "function") {
              window.pokerOpenRomanTaskPlanner();
            }
          })
          .catch(function () { window.alert("Не удалось открыть планер. Попробуйте ещё раз."); });
      },
      true
    );
  }
}
