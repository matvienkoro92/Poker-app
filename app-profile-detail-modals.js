function ensureProfileMonthStoryModal() {
  var existing = document.getElementById("profileMonthStoryModal");
  if (existing) return existing;
  var modal = document.createElement("div");
  modal.id = "profileMonthStoryModal";
  modal.className = "profile-month-story";
  modal.hidden = true;
  modal.innerHTML =
    '<button type="button" class="profile-month-story__backdrop" data-profile-month-story-close aria-label="Закрыть историю"></button>' +
    '<section class="profile-month-story__panel" role="dialog" aria-modal="true" aria-labelledby="profileMonthStoryTitle">' +
      '<div class="profile-month-story__scenery" aria-hidden="true"></div>' +
      '<header class="profile-month-story__header">' +
        '<div><span>Месяц в Poker21</span><h2 id="profileMonthStoryTitle">Ваша история</h2></div>' +
        '<button type="button" data-profile-month-story-close aria-label="Закрыть">×</button>' +
      '</header>' +
      '<div class="profile-month-story__content" data-profile-month-story-content></div>' +
    '</section>';
  modal.addEventListener("click", function (event) {
    if (event.target && event.target.closest("[data-profile-month-story-close]")) closeProfileMonthStory();
  });
  document.body.appendChild(modal);
  return modal;
}

function closeProfileMonthStory() {
  var modal = document.getElementById("profileMonthStoryModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("profile-month-story-open");
}

function openProfileMonthStory() {
  var modal = ensureProfileMonthStoryModal();
  var content = modal.querySelector("[data-profile-month-story-content]");
  modal.hidden = false;
  document.body.classList.add("profile-month-story-open");
  document.getElementById("profileMonthStoryTitle").textContent = "Результаты месяца";
  content.textContent = "Готовим карточку…";
  profileLoadMonthSummary().then(function (r) {
    if (modal.hidden) return;
    var canvas = document.createElement("canvas"); canvas.width = 900; canvas.height = 900;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0d141b"; ctx.fillRect(0, 0, 900, 900);
    ctx.strokeStyle = "#d4aa55"; ctx.lineWidth = 4; ctx.strokeRect(25, 25, 850, 850);
    ctx.fillStyle = "#e8c16f"; ctx.font = "bold 30px sans-serif"; ctx.fillText("POKER21 • РЕЗУЛЬТАТЫ МЕСЯЦА", 65, 105);
    ctx.fillStyle = "#fff1ca"; ctx.font = "bold 60px sans-serif";
    while (ctx.measureText(r.nick).width > 770) { var size = parseInt(ctx.font.match(/\d+/)[0], 10); ctx.font = "bold " + (size - 1) + "px sans-serif"; }
    ctx.fillText(r.nick, 65, 210);
    var level = document.getElementById("profilePublicLevelText");
    ctx.font = "32px sans-serif"; ctx.fillText("Уровень " + (level ? level.textContent.trim() : "—"), 65, 275);
    ctx.fillStyle = "#a6b6c2"; ctx.fillText(r.month, 65, 335);
    [["Побед", r.wins], ["ИТМ", r.itm], ["Призовых", profileMonthStoryMoney(r.prize)]].forEach(function (row, i) {
      var y = 455 + i * 135; ctx.textAlign = "left"; ctx.font = "36px sans-serif"; ctx.fillStyle = "#dde2e6"; ctx.fillText(row[0], 65, y);
      ctx.textAlign = "right"; ctx.font = "bold 48px sans-serif"; ctx.fillStyle = "#ffd779"; ctx.fillText(String(row[1]), 835, y);
    });
    canvas.toBlob(function (blob) {
      if (!blob || modal.hidden) return;
      var url = URL.createObjectURL(blob);
      content.innerHTML = '<img alt="Результаты месяца" style="width:100%;border-radius:16px" /><button type="button" class="profile-month-share">Поделиться картинкой</button><a download="poker21-month.png">Скачать картинку</a><p role="status"></p>';
      var img = content.querySelector("img"); img.src = url;
      content.querySelector("a").href = url;
      content.querySelector("button").onclick = async function () {
        var file = new File([blob], "poker21-month.png", { type: "image/png" });
        try {
          if (navigator.canShare && navigator.canShare({ files: [file] })) await navigator.share({ files: [file] });
          else { content.querySelector("a").click(); content.querySelector("p").textContent = "Картинка сохранена — прикрепите её в нужный чат."; }
        } catch (err) { if (err.name !== "AbortError") content.querySelector("p").textContent = "Не удалось поделиться. Скачайте картинку и прикрепите в чат."; }
      };
      if (modal.dataset.previewUrl) URL.revokeObjectURL(modal.dataset.previewUrl);
      modal.dataset.previewUrl = url;
    }, "image/png");
  }).catch(function () { content.textContent = "Не удалось загрузить результаты. Закройте и попробуйте ещё раз."; });
}

function pokerProfileRenderFishCollection() {
  var grid = document.getElementById("profileFishCollectionGrid");
  if (!grid) return;
  var currentLevel = pokerProfileStatusFishLevel(POKER_PROFILE_CURRENT_STATUS_LEVEL);
  grid.innerHTML = POKER_PROFILE_STATUS_FISH_ASSETS.map(function (src, index) {
    var level = index + 1;
    var unlocked = level <= currentLevel;
    var classes =
      "profile-fish-collection__item" +
      (unlocked ? " profile-fish-collection__item--unlocked" : " profile-fish-collection__item--locked") +
      (level === currentLevel ? " profile-fish-collection__item--current" : "");
    return (
      '<div class="' +
      classes +
      '" role="listitem" aria-label="Уровень ' +
      profileEscapeHtml(String(level)) +
      (unlocked ? " открыт" : " закрыт") +
      '">' +
      '<span class="profile-fish-collection__level">' +
      profileEscapeHtml(String(level)) +
      "</span>" +
      '<img class="profile-fish-collection__img" src="' +
      profileEscapeHtml(src) +
      '" alt="" aria-hidden="true" loading="lazy" decoding="async" />' +
      "</div>"
    );
  }).join("");
}

function closeProfileFishCollectionModal() {
  var modal = document.getElementById("profileFishCollectionModal");
  if (!modal) return;
  modal.classList.remove("profile-fish-collection-modal--open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("profile-fish-collection-open");
}

function openProfileFishCollectionModal() {
  var modal = document.getElementById("profileFishCollectionModal");
  if (!modal) modal = createProfileFishCollectionModal();
  pokerProfileRenderFishCollection();
  modal.classList.add("profile-fish-collection-modal--open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("profile-fish-collection-open");
  var closeBtn = document.getElementById("profileFishCollectionClose");
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

function createProfileFishCollectionModal() {
  var modal = document.createElement("div");
  modal.className = "profile-fish-collection-modal";
  modal.id = "profileFishCollectionModal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML =
    '<div class="profile-fish-collection-modal__backdrop" data-profile-fish-collection-close></div>' +
    '<section class="profile-fish-collection-modal__panel" role="dialog" aria-modal="true" aria-labelledby="profileFishCollectionTitle">' +
    '<header class="profile-fish-collection-modal__header">' +
    '<h3 class="profile-fish-collection-modal__title" id="profileFishCollectionTitle">Рыбки статуса</h3>' +
    '<button type="button" class="profile-fish-collection-modal__close" id="profileFishCollectionClose" aria-label="Закрыть">×</button>' +
    "</header>" +
    '<div class="profile-fish-collection__grid" id="profileFishCollectionGrid" role="list"></div>' +
    "</section>";
  document.body.appendChild(modal);
  modal.addEventListener("click", function (e) {
    if (e.target && e.target.closest("[data-profile-fish-collection-close]")) {
      closeProfileFishCollectionModal();
    }
  });
  var closeBtn = modal.querySelector("#profileFishCollectionClose");
  if (closeBtn) closeBtn.addEventListener("click", closeProfileFishCollectionModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("profile-fish-collection-modal--open")) {
      closeProfileFishCollectionModal();
    }
  });
  return modal;
}

function closeProfilePointsInfoModal() {
  var modal = document.getElementById("profilePointsInfoModal");
  if (!modal) return;
  modal.classList.remove("profile-points-info-modal--open");
  modal.setAttribute("aria-hidden", "true");
}

function ensureProfilePointsInfoModal() {
  var modal = document.getElementById("profilePointsInfoModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.className = "profile-points-info-modal";
  modal.id = "profilePointsInfoModal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML =
    '<div class="profile-points-info-modal__backdrop" data-profile-points-info-close></div>' +
    '<section class="profile-points-info-modal__panel" role="dialog" aria-modal="true" aria-labelledby="profilePointsInfoTitle">' +
      '<header class="profile-points-info-modal__header">' +
        '<h3 class="profile-points-info-modal__title" id="profilePointsInfoTitle">За что дают очки</h3>' +
        '<button type="button" class="profile-points-info-modal__close" aria-label="Закрыть" data-profile-points-info-close>×</button>' +
      "</header>" +
      '<div class="profile-points-info-modal__body">' +
        '<p class="profile-points-info-modal__lead">Уровень складывается из опыта Poker21 и завершённых онлайн-партий в нарды, шахматы и бильярд.</p>' +
        '<ul class="profile-points-info-modal__list">' +
          "<li><strong>Кеш:</strong> 1 очко за 1 ₽ рейка.</li>" +
          "<li><strong>MTT:</strong> 300 очков за участие.</li>" +
          "<li><strong>MTT ITM:</strong> 700 очков, если попал в призы.</li>" +
          "<li><strong>Победа в MTT:</strong> 3000 очков вместо ITM-бонуса.</li>" +
          "<li><strong>SNG:</strong> 60 очков за участие.</li>" +
          "<li><strong>SNG ITM:</strong> 140 очков, если попал в призы.</li>" +
          "<li><strong>Победа в SNG:</strong> 400 очков вместо ITM-бонуса.</li>" +
          "<li><strong>Привязка Poker21:</strong> 500 очков.</li>" +
          "<li><strong>Бесплатные онлайн-игры:</strong> победа — 60 опыта, поражение или ничья — 30.</li>" +
          "<li><strong>Ставка до 499 фишек:</strong> победа — 200 опыта, поражение или ничья — 100.</li>" +
          "<li><strong>Ставка от 500 фишек:</strong> победа — 400 опыта, поражение или ничья — 200.</li>" +
          "<li>Берётся исходная ставка без брони и множителей. Опыт за итог матча или отдельной партии. Ничьи опыта не дают. Только игры между разными аккаунтами, в которых оба сделали игровые ходы. Тренировка, компьютер и отмена опыта не дают.</li>" +
        "</ul>" +
        '<h4 class="profile-points-info-modal__subtitle">Сколько очков нужно на уровень</h4>' +
        '<ul class="profile-points-info-modal__level-list">' +
          "<li><strong>1-10:</strong> +3 000 очков за уровень.</li>" +
          "<li><strong>10-25:</strong> +7 000 очков за уровень.</li>" +
          "<li><strong>25-40:</strong> +15 000 очков за уровень.</li>" +
          "<li><strong>40-60:</strong> +30 000 очков за уровень.</li>" +
          "<li><strong>60-80:</strong> +60 000 очков за уровень.</li>" +
          "<li><strong>80-100:</strong> +100 000 очков за уровень.</li>" +
        "</ul>" +
        '<p class="profile-points-info-modal__note">Участие считается всегда. Если есть победа, бонус ITM за эту игру отдельно не складывается.</p>' +
      "</div>" +
    "</section>";
  document.body.appendChild(modal);
  modal.addEventListener("click", function (e) {
    if (e.target && e.target.closest("[data-profile-points-info-close]")) {
      closeProfilePointsInfoModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("profile-points-info-modal--open")) {
      closeProfilePointsInfoModal();
    }
  });
  return modal;
}

function openProfilePointsInfoModal() {
  var modal = ensureProfilePointsInfoModal();
  modal.classList.add("profile-points-info-modal--open");
  modal.setAttribute("aria-hidden", "false");
}
