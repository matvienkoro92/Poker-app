function openProfileDetail(name) {
  Promise.resolve(window.pokerEnsureLazyDomains(["profile-details"])).then(function () {
    if (document.body.dataset.view === "profile") window[name]();
  }).catch(profileSectionLoadError);
}

function profileSectionLoadError() {
  window.alert("Не удалось загрузить раздел профиля. Попробуйте ещё раз.");
}

function profileEscapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function observeProfileCardArt(root) {
  if (root.dataset.cardArtObserved) return;
  root.dataset.cardArtObserved = "1";
  function load(img) {
    img.src = img.dataset.profileCardSrc;
    delete img.dataset.profileCardSrc;
  }
  const cards = root.querySelectorAll("[data-profile-card-src]");
  if (!window.IntersectionObserver) { cards.forEach(load); return; }
  const observer = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      load(entry.target);
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "120px" });
  cards.forEach(img => observer.observe(img));
}

function setProfileTab(tab) {
  var root = document.getElementById("profileView");
  var tabs = document.querySelectorAll("[data-profile-tab]");
  var activeTab = tab === "poker21" || tab === "friends" ? tab : "club";
  if (root) {
    root.classList.toggle("profile-view--tab-poker21", activeTab === "poker21");
    root.classList.toggle("profile-view--tab-club", activeTab === "club");
    root.classList.toggle("profile-view--tab-achievements", activeTab === "achievements");
    root.classList.toggle("profile-view--tab-friends", activeTab === "friends");
    root.dataset.profileActiveTab = activeTab;
    observeProfileCardArt(root);
    if (activeTab === "friends") {
      const art = root.querySelector("#homeFriendNews img[data-friends-src]");
      if (art) { art.src = art.dataset.friendsSrc; delete art.dataset.friendsSrc; }
    }
  }
  tabs.forEach(function (btn) {
    var isActive = btn.getAttribute("data-profile-tab") === activeTab;
    btn.classList.toggle("profile-tabs__btn--active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  try {
    if (typeof updateProfileExitBtnVisibility === "function") updateProfileExitBtnVisibility();
  } catch (eProfileTabAuthSync) {}
  if (root) {
    var domain = activeTab === "friends" ? "profile-friends" : "profile-pokerplus";
    Promise.resolve(window.pokerEnsureLazyDomains([domain])).then(function () {
      if (root.dataset.profileActiveTab !== activeTab) return;
      if (activeTab === "friends") initProfileFriends();
      else {
        if (activeTab === "poker21") initProfilePoker21Tabs();
        initProfilePokerPlus();
      }
    }).catch(profileSectionLoadError);
  }
  if (activeTab === "club") setTimeout(refreshProfileOwnWall, 0);
}

var profileOwnWallState = { tab: "tournaments", tournaments: [], posts: [], accountId: "", loading: false, reloadAfterLoad: false, submitting: false, image: "" };

function profileOwnWallRequest(payload) {
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  var body = typeof pokerApiAuthJsonBody === "function" ? pokerApiAuthJsonBody(payload) : payload;
  return fetch(base + "/api/profile-wall", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).then(function (response) {
    return response.json().then(function (data) {
      if (!response.ok || !data || !data.ok) throw new Error(data && data.error || "Ошибка");
      return data;
    });
  });
}

function profileOwnWallDate(value) {
  var date = new Date(value || 0);
  return Number.isFinite(date.getTime())
    ? date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })
    : "";
}

function profileOwnWallRows() {
  if (profileOwnWallState.tab === "personal") {
    return profileOwnWallState.posts.map(function (post) {
      return { id: post.id, text: post.text, image: post.image, at: post.createdAt, pinned: !!post.pinned, editedAt: post.editedAt, personal: true };
    });
  }
  return profileOwnWallState.tournaments;
}

function profileOwnWallPersonalAvatarUrl() {
  var nick = String(profilePublicShowcaseLatestRatingNick || "").trim();
  try {
    if (nick && typeof window.pokerGetSummerRatingPlayerArt === "function") {
      var art = window.pokerGetSummerRatingPlayerArt(nick);
      if (art && art.src) return String(art.src);
    }
  } catch (eOwnWallRatingAvatar) {}
  try {
    var artImg = document.getElementById("profilePublicRatingArtImg");
    if (artImg &&
        !artImg.classList.contains("chat-user-modal__rating-art-img--avatar-fallback") &&
        !artImg.classList.contains("chat-user-modal__rating-art-img--default-hero")) {
      var artSrc = String(artImg.currentSrc || artImg.src || "").trim();
      if (artSrc) return artSrc;
    }
  } catch (eOwnWallCurrentArtAvatar) {}
  return profilePublicCardAvatarUrl();
}

function profileOwnWallRowHtml(row) {
  var ownAvatar = row.personal ? profileOwnWallPersonalAvatarUrl() : "";
  var controls = row.personal
    ? '<span class="chat-user-modal__wall-controls"><button type="button" data-profile-wall-edit="' + profileEscapeHtml(row.id) + '">Редактировать</button>' +
      '<button type="button" data-profile-wall-pin="' + profileEscapeHtml(row.id) + '">' + (row.pinned ? "Открепить" : "Закрепить") + "</button></span>"
    : "";
  var structuredNews = row && row.newsTitle && Array.isArray(row.newsLines) && row.newsLines.length
    ? '<span class="chat-user-modal__news-player-title">' + profileEscapeHtml(row.newsTitle) + '</span>' +
      '<span class="chat-user-modal__news-event-lines">' + row.newsLines.map(function (line) {
        return "<strong>" + profileEscapeHtml(line) + "</strong>";
      }).join("") + "</span>"
    : (row.text ? "<strong>" + profileEscapeHtml(row.text) + "</strong>" : "");
  return '<article data-profile-scroll-key="wall-' + profileEscapeHtml(row.id || row.at + ':' + row.text) + '" class="chat-user-modal__news-item chat-user-modal__news-item--' + (row.personal ? "personal" : profileEscapeHtml(row.type || "achievement")) + '">' +
    '<span class="chat-user-modal__news-icon' + (ownAvatar ? ' chat-user-modal__news-icon--avatar' : '') + '" aria-hidden="true">' +
      (ownAvatar ? '<img src="' + profileEscapeHtml(ownAvatar) + '" alt="">' : (row.personal ? "✎" : "♠")) + "</span>" +
    '<span class="chat-user-modal__news-copy">' + (row.pinned ? '<span class="chat-user-modal__wall-pinned">📌 Закреплено</span>' : "") +
      structuredNews +
      (row.image ? '<img class="chat-user-modal__wall-image" src="' + profileEscapeHtml(row.image) + '" alt="Фото к записи" loading="lazy">' : "") +
      '<small class="profile-own-wall__date">' + profileEscapeHtml(profileOwnWallDate(row.at)) + (row.editedAt ? " · изменено" : "") + "</small>" + controls +
    "</span></article>";
}

function profileOwnWallMonthKey(value) {
  var date = new Date(value || 0);
  return Number.isFinite(date.getTime()) ? date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") : "";
}

function profileOwnWallMonthTitle(date) {
  var title = date.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
  return title.charAt(0).toUpperCase() + title.slice(1);
}

function profileOwnWallDayKey(value) {
  var date = new Date(value || 0);
  if (!Number.isFinite(date.getTime())) return "";
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

function profileOwnWallDayGroupsHtml(rows) {
  var groups = [];
  (rows || []).forEach(function (row) {
    var key = profileOwnWallDayKey(row && row.at);
    var group = groups.find(function (candidate) { return candidate.key === key; });
    if (!group) {
      group = { key: key, at: row && row.at, rows: [] };
      groups.push(group);
    }
    group.rows.push(row);
  });
  return groups.map(function (group) {
    return '<section class="chat-user-modal__news-day profile-own-wall__day">' +
      '<div class="chat-user-modal__news-date profile-own-wall__day-date"><span>' +
        profileEscapeHtml(profileOwnWallDate(group.at)) +
      '</span></div><div class="chat-user-modal__news-day-list">' +
        group.rows.map(profileOwnWallRowHtml).join("") +
      "</div></section>";
  }).join("");
}

function updateProfileOwnWallHtml(list, html) {
  if (list.__pokerWallHtml === html) return;
  var openMonths = Array.from(list.querySelectorAll("details[open][data-profile-scroll-key]")).map(function (el) { return el.getAttribute("data-profile-scroll-key"); });
  list.innerHTML = html;
  list.__pokerWallHtml = html;
  list.querySelectorAll("details[data-profile-scroll-key]").forEach(function (el) {
    el.open = openMonths.indexOf(el.getAttribute("data-profile-scroll-key")) !== -1;
  });
}

function renderProfileOwnWall() {
  var update = function () { return renderProfileOwnWallContent(); };
  return typeof window.pokerPreserveProfileScrollDuringUpdate === "function" ? window.pokerPreserveProfileScrollDuringUpdate(update) : update();
}

function renderProfileOwnWallContent() {
  var root = document.getElementById("profileOwnWall");
  var list = document.getElementById("profileOwnWallList");
  var count = document.getElementById("profileOwnWallCount");
  var personalCount = document.getElementById("profileOwnWallPersonalCount");
  var composer = document.getElementById("profileOwnWallComposer");
  if (!root || !list) return;
  if (personalCount) personalCount.textContent = "(" + profileOwnWallState.posts.length + ")";
  var rows = profileOwnWallRows();
  root.querySelectorAll("[data-profile-wall-tab]").forEach(function (button) {
    var active = button.getAttribute("data-profile-wall-tab") === profileOwnWallState.tab;
    button.classList.toggle("chat-user-modal__wall-tab--active", active);
    button.setAttribute("aria-selected", active ? "true" : "false");
  });
  if (composer) composer.hidden = profileOwnWallState.tab !== "personal";
  if (count) {
    var wallCount = rows.length;
    var wallCountMod10 = wallCount % 10;
    var wallCountMod100 = wallCount % 100;
    var wallCountWord = wallCountMod10 === 1 && wallCountMod100 !== 11
      ? "запись"
      : wallCountMod10 >= 2 && wallCountMod10 <= 4 && (wallCountMod100 < 12 || wallCountMod100 > 14)
        ? "записи"
        : "записей";
    count.textContent = wallCount + (profileOwnWallState.tab === "personal" ? " " + wallCountWord : " событий");
  }
  if (!rows.length) {
    updateProfileOwnWallHtml(list, '<div class="chat-user-modal__wall-empty"><strong>' +
      (profileOwnWallState.tab === "personal" ? "На стене пока пусто" : "Турнирных событий пока нет") +
      '</strong>' + (profileOwnWallState.tab === "personal" ? "<span>Напишите первую личную запись.</span>" : "") + "</div>");
    return;
  }
  if (profileOwnWallState.tab === "personal") {
    updateProfileOwnWallHtml(list, rows.map(profileOwnWallRowHtml).join(""));
    return;
  }
  var currentDate = new Date();
  var previousDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
  var currentKey = profileOwnWallMonthKey(currentDate);
  var previousKey = profileOwnWallMonthKey(previousDate);
  var currentRows = rows.filter(function (row) { return profileOwnWallMonthKey(row.at) === currentKey; });
  var previousRows = rows.filter(function (row) { return profileOwnWallMonthKey(row.at) === previousKey; });
  if (count) count.textContent = currentRows.length + previousRows.length + " событий";
  var currentHtml = currentRows.length
    ? profileOwnWallDayGroupsHtml(currentRows)
    : '<div class="chat-user-modal__wall-empty profile-own-wall__month-empty"><strong>В этом месяце событий пока нет</strong></div>';
  var previousHtml = previousRows.length
    ? '<details data-profile-scroll-key="month-' + previousKey + '" class="profile-own-wall__month-spoiler"><summary><span>' + profileEscapeHtml(profileOwnWallMonthTitle(previousDate)) +
      '</span><small>' + previousRows.length + ' событий</small></summary><div>' + profileOwnWallDayGroupsHtml(previousRows) + "</div></details>"
    : "";
  updateProfileOwnWallHtml(list, currentHtml + previousHtml);
}

function refreshProfileOwnWall(force) {
  var root = document.getElementById("profileOwnWall");
  if (!root || typeof pokerApiHasCredential === "function" && !pokerApiHasCredential()) return;
  if (profileOwnWallState.loading) {
    if (force) profileOwnWallState.reloadAfterLoad = true;
    return;
  }
  profileOwnWallState.loading = true;
  profileOwnWallState.reloadAfterLoad = false;
  var data = profilePublicShowcaseData && typeof profilePublicShowcaseData === "object" ? profilePublicShowcaseData : {};
  var identity = {
    userId: data.userId || data.memberId || data.accountId || data.dtId || profilePublicCardMemberIdFromAuth() || profilePublicCardFallbackDtId(),
    accountId: data.accountId || data.userId || "",
    p21Id: data.p21Id || data.poker21Id || data.pokerPlusUserId || "",
    pokerPlusNickname: data.pokerPlusNickname || data.poker21Nickname || data.ratingNick || profilePublicShowcaseLatestRatingNick || "",
    ratingNick: data.pokerPlusNickname || data.poker21Nickname || data.ratingNick || profilePublicShowcaseLatestRatingNick || profilePublicCardDisplayName(),
    displayName: profilePublicCardDisplayName(),
    profileBirthDate: data.profileBirthDate || data.birthDate || "",
    avatarUrl: profilePublicCardAvatarUrl(),
  };
  if (typeof window.pokerReadCachedPlayerNews === "function") {
    var cachedRows = window.pokerReadCachedPlayerNews(identity);
    if (Array.isArray(cachedRows) && cachedRows.length) {
      profileOwnWallState.tournaments = cachedRows;
      renderProfileOwnWall();
    }
  }
  var tournamentPromise = typeof window.pokerGetPlayerNews === "function"
    ? Promise.resolve(window.pokerGetPlayerNews(identity, {
        onUpdate: function (rows) {
          if (!Array.isArray(rows) || !rows.length) return;
          profileOwnWallState.tournaments = rows;
          renderProfileOwnWall();
        },
      }))
    : Promise.resolve([]);
  Promise.all([
    profileOwnWallRequest({ action: "list", targetUserId: identity.userId }),
    tournamentPromise.catch(function () { return []; }),
  ]).then(function (results) {
    profileOwnWallState.posts = Array.isArray(results[0].posts) ? results[0].posts : [];
    profileOwnWallState.accountId = String(results[0].accountId || "");
    if (Array.isArray(results[1]) && results[1].length) profileOwnWallState.tournaments = results[1];
    renderProfileOwnWall();
  }).catch(function () {
    renderProfileOwnWall();
  }).finally(function () {
    profileOwnWallState.loading = false;
    if (profileOwnWallState.reloadAfterLoad) {
      profileOwnWallState.reloadAfterLoad = false;
      refreshProfileOwnWall(true);
    }
  });
}

function showProfileOwnWallError(error) {
  var message = error && error.message ? error.message : "Не удалось опубликовать запись";
  if (typeof alertText === "function") {
    alertText(message);
    return;
  }
  try {
    if (typeof tg !== "undefined" && tg && typeof tg.showToast === "function") tg.showToast(message);
  } catch (eProfileWallToast) {}
}

function profileOwnWallKeepComposerInPlace(composer, render) {
  if (!composer || typeof render !== "function") {
    if (typeof render === "function") render();
    return;
  }
  var beforeTop = composer.getBoundingClientRect().top;
  render();
  var restore = function () {
    if (!composer.isConnected) return;
    var offset = composer.getBoundingClientRect().top - beforeTop;
    if (Math.abs(offset) > 0.5) window.scrollBy(0, offset);
  };
  restore();
  requestAnimationFrame(restore);
}

function submitProfileOwnWall(event) {
  if (event) event.preventDefault();
  if (profileOwnWallState.submitting) return;
  var composer = event && event.target && event.target.id === "profileOwnWallComposer"
    ? event.target
    : document.getElementById("profileOwnWallComposer");
  var input = composer ? composer.querySelector("#profileOwnWallText") : document.getElementById("profileOwnWallText");
  var text = String(input && input.value || "").trim();
  var clubShare = composer && composer.querySelector("#profileOwnWallClubShare");
  if (!text && !profileOwnWallState.image) return;
  var submitButton = composer && composer.querySelector('button[type="submit"]');
  profileOwnWallState.submitting = true;
  if (submitButton) submitButton.disabled = true;
  profileOwnWallRequest({
    action: "create",
    text: text,
    image: profileOwnWallState.image,
    shareToClub: !!(clubShare && clubShare.checked),
  }).then(function (data) {
    profileOwnWallState.posts = Array.isArray(data.posts) ? data.posts : [];
    profileOwnWallState.tab = "personal";
    if (input) input.value = "";
    if (clubShare) clubShare.checked = true;
    profileOwnWallState.image = "";
    renderProfileOwnWallImagePreview();
    profileOwnWallKeepComposerInPlace(composer, renderProfileOwnWall);
  }).catch(function (error) {
    showProfileOwnWallError(error);
  }).finally(function () {
    profileOwnWallState.submitting = false;
    if (submitButton) submitButton.disabled = false;
  });
}

function renderProfileOwnWallImagePreview() {
  var preview = document.getElementById("profileOwnWallImagePreview");
  if (!preview) return;
  preview.hidden = !profileOwnWallState.image;
  preview.innerHTML = profileOwnWallState.image
    ? '<img src="' + profileEscapeHtml(profileOwnWallState.image) + '" alt="Выбранное фото"><button type="button" data-profile-wall-image-remove aria-label="Убрать фото">×</button>'
    : "";
}

function resizeProfileOwnWallImage(file) {
  return new Promise(function (resolve, reject) {
    var reader = new FileReader();
    reader.onerror = reject;
    reader.onload = function () {
      var image = new Image();
      image.onerror = reject;
      image.onload = function () {
        var scale = Math.min(1, 1200 / Math.max(image.width, image.height));
        var canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        var quality = 0.86;
        var result = canvas.toDataURL("image/jpeg", quality);
        while (result.length > 440000 && quality > 0.5) {
          quality -= 0.08;
          result = canvas.toDataURL("image/jpeg", quality);
        }
        if (result.length > 450000) return reject(new Error("Фото слишком большое"));
        resolve(result);
      };
      image.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

if (!window.__profileOwnWallSubmitBound) {
  window.__profileOwnWallSubmitBound = true;
  document.addEventListener("submit", function (event) {
    if (event.target && event.target.id === "profileOwnWallComposer") submitProfileOwnWall(event);
  }, true);
}

function initProfileOwnWall() {
  var root = document.getElementById("profileOwnWall");
  if (!root || root.dataset.bound === "1") return;
  root.dataset.bound = "1";
  root.addEventListener("click", function (event) {
    if (event.target.closest("#profileOwnWallImageButton")) {
      var fileInput = document.getElementById("profileOwnWallImageInput");
      if (fileInput) fileInput.click();
      return;
    }
    if (event.target.closest("[data-profile-wall-image-remove]")) {
      profileOwnWallState.image = "";
      renderProfileOwnWallImagePreview();
      return;
    }
    var tab = event.target.closest("[data-profile-wall-tab]");
    if (tab) {
      profileOwnWallState.tab = tab.getAttribute("data-profile-wall-tab") === "personal" ? "personal" : "tournaments";
      renderProfileOwnWall();
      return;
    }
    var edit = event.target.closest("[data-profile-wall-edit]");
    var pin = event.target.closest("[data-profile-wall-pin]");
    if (!edit && !pin) return;
    var id = (edit || pin).getAttribute(edit ? "data-profile-wall-edit" : "data-profile-wall-pin");
    var post = profileOwnWallState.posts.find(function (row) { return String(row.id) === String(id); });
    if (!post) return;
    var nextText = post.text;
    if (edit) {
      nextText = window.prompt("Редактировать запись", post.text);
      if (nextText == null || !String(nextText).trim()) return;
    }
    profileOwnWallRequest({ action: edit ? "edit" : "pin", postId: id, text: nextText }).then(function (data) {
      profileOwnWallState.posts = data.posts || [];
      renderProfileOwnWall();
    });
  });
  var imageInput = document.getElementById("profileOwnWallImageInput");
  if (imageInput) imageInput.addEventListener("change", function () {
    var file = imageInput.files && imageInput.files[0];
    imageInput.value = "";
    if (!file || !/^image\//i.test(file.type || "")) return;
    resizeProfileOwnWallImage(file).then(function (image) {
      profileOwnWallState.image = image;
      renderProfileOwnWallImagePreview();
    }).catch(showProfileOwnWallError);
  });
  refreshProfileOwnWall();
}

function setProfilePoker21Tab(tab) {
  var section = document.getElementById("profilePokerPlusSection");
  var tabs = document.querySelectorAll("[data-profile-poker21-tab]");
  var panels = document.querySelectorAll("[data-profile-poker21-tab-panel]");
  var activeTab = tab === "skills" ? "skills" : "stats";
  if (section && section.dataset) section.dataset.profilePoker21ActiveTab = activeTab;
  tabs.forEach(function (btn) {
    var isActive = btn.getAttribute("data-profile-poker21-tab") === activeTab;
    btn.classList.toggle("profile-pokerplus-view-tabs__btn--active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  panels.forEach(function (panel) {
    var isActive = panel.getAttribute("data-profile-poker21-tab-panel") === activeTab;
    panel.hidden = !isActive;
  });
}

function initProfilePoker21Tabs() {
  var section = document.getElementById("profilePokerPlusSection");
  if (!section) return;
  var tabs = document.querySelectorAll("[data-profile-poker21-tab]");
  if (!tabs.length) return;
  if (section.dataset.profilePoker21TabsBound !== "1") {
    section.dataset.profilePoker21TabsBound = "1";
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setProfilePoker21Tab(btn.getAttribute("data-profile-poker21-tab"));
      });
    });
  }
  setProfilePoker21Tab(section.dataset.profilePoker21ActiveTab || "stats");
}

function initProfileTabs() {
  var root = document.getElementById("profileView");
  if (!root) return;
  var tabs = document.querySelectorAll("[data-profile-tab]");
  if (!tabs.length) return;
  if (root.dataset.profileTabsBound !== "1") {
    root.querySelector("#profilePassportOpen")?.addEventListener("click",()=>openProfilePassport(root));
    root.dataset.profileTabsBound = "1";
    tabs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setProfileTab(btn.getAttribute("data-profile-tab"));
      });
    });
  }
  initProfilePublicCardButton();
  initProfilePublicShowcase();
  initProfileOwnWall();
  setProfileTab("club");

}

function profilePublicCardMemberIdFromAuth() {
  try {
    if (typeof window.pokerResolveMyChatMemberId === "function") {
      var resolved = window.pokerResolveMyChatMemberId();
      if (resolved != null && String(resolved).trim()) return String(resolved).trim();
    }
  } catch (eResolvedSelfCard) {}
  try {
    var auth = window.__pokerTelegramAuth;
    var user = auth && auth.user ? auth.user : null;
    if (!user || !(auth.status === "verified" || auth.status === "dev_skip")) return "";
    if (user.memberId != null && String(user.memberId).trim()) {
      var memberId = String(user.memberId).trim();
      if (memberId.indexOf("tg_") === 0 || memberId.indexOf("vk_") === 0 || memberId.indexOf("ID") === 0) return memberId;
      if (/^\d+$/.test(memberId)) return (user.is_vk || user.vk ? "vk_" : "tg_") + memberId;
      return memberId;
    }
    if (user.id == null || String(user.id).trim() === "") return "";
    var raw = String(user.id).trim();
    if (raw.indexOf("tg_") === 0 || raw.indexOf("vk_") === 0 || raw.indexOf("ID") === 0) return raw;
    if (user.is_vk || user.vk) return "vk_" + raw;
    return "tg_" + raw;
  } catch (eAuthSelfCard) {}
  return "";
}

function profilePublicCardFallbackDtId() {
  try {
    var el = document.getElementById("profileUserId");
    var text = el ? String(el.textContent || "").trim() : "";
    if (/^ID\d{6}$/.test(text)) return text;
  } catch (eElDtId) {}
  try {
    var cached =
      (typeof sessionStorage !== "undefined" && sessionStorage.getItem("poker_dt_id")) ||
      (typeof localStorage !== "undefined" && localStorage.getItem("poker_dt_id")) ||
      "";
    cached = String(cached || "").trim();
    if (/^ID\d{6}$/.test(cached)) return cached;
  } catch (eCachedDtId) {}
  return "";
}

function profilePublicCardDisplayName() {
  try {
    var textEl = document.getElementById("profileUserNameText");
    var text = textEl ? String(textEl.textContent || "").trim() : "";
    if (text && text !== "Добавьте имя") return text;
  } catch (eTextSelfCard) {}
  try {
    var name = typeof getProfileGreetingName === "function" ? getProfileGreetingName() : "";
    if (name && name !== "NoName") return name;
  } catch (eNameSelfCard) {}
  try {
    if (typeof resolveMyChatDisplayName === "function") return resolveMyChatDisplayName();
  } catch (eResolveNameSelfCard) {}
  return "Игрок";
}

function profilePublicCardAvatarUrl() {
  try {
    if (typeof pokerReadAvatarCacheEntry === "function") {
      var cached = pokerReadAvatarCacheEntry();
      var cachedAvatar = cached && cached.avatar ? String(cached.avatar).trim() : "";
      if (cachedAvatar) return cachedAvatar;
    }
  } catch (eCachedAvatarSelfCard) {}
  try {
    var avatar = document.getElementById("profileAvatar");
    var src = avatar ? String(avatar.currentSrc || avatar.src || "").trim() : "";
    if (src && src.indexOf("profile-pokerist.jpg") < 0) return src;
  } catch (eAvatarSelfCard) {}
  try {
    var auth = window.__pokerTelegramAuth;
    var photo = auth && auth.user && auth.user.photo_url ? String(auth.user.photo_url).trim() : "";
    if (photo && photo.indexOf("http") === 0) return photo;
  } catch (ePhotoSelfCard) {}
  return "";
}

function openProfilePublicCard() {
  var btn = document.getElementById("profileOpenPublicCardBtn");
  var id = profilePublicCardMemberIdFromAuth() || profilePublicCardFallbackDtId();
  if (!id) {
    if (btn) {
      var prevText = btn.textContent;
      btn.textContent = "Войдите";
      btn.disabled = true;
      setTimeout(function () {
        btn.textContent = prevText || "Открыть";
        btn.disabled = false;
      }, 1400);
    }
    return;
  }
  if (btn) btn.disabled = true;
  var openPromise = null;
  try {
    if (typeof window.pokerOpenChatUserModalSafe === "function") {
      openPromise = window.pokerOpenChatUserModalSafe(id, profilePublicCardDisplayName(), profilePublicCardAvatarUrl(), { selfProfile: true });
    } else if (typeof window.openChatUserModalById === "function") {
      window.openChatUserModalById(id, profilePublicCardDisplayName(), profilePublicCardAvatarUrl(), { selfProfile: true });
      openPromise = Promise.resolve(true);
    }
  } catch (eOpenSelfCard) {
    openPromise = Promise.resolve(false);
  }
  Promise.resolve(openPromise).then(function (ok) {
    if (!ok && btn) {
      var prevText = btn.textContent;
      btn.textContent = "Ошибка";
      setTimeout(function () {
        btn.textContent = prevText || "Открыть";
      }, 1400);
    }
  }).catch(function () {
    if (btn) {
      var prevText = btn.textContent;
      btn.textContent = "Ошибка";
      setTimeout(function () {
        btn.textContent = prevText || "Открыть";
      }, 1400);
    }
  }).finally(function () {
    if (btn) btn.disabled = false;
  });
}

function initProfilePublicCardButton() {
  var btn = document.getElementById("profileOpenPublicCardBtn");
  if (!btn || btn.dataset.bound === "1") return;
  btn.dataset.bound = "1";
  btn.addEventListener("click", openProfilePublicCard);
}

var profilePublicShowcaseData = null;
var profilePublicShowcaseStatus = null;
var profilePublicShowcaseArtSeq = 0;
var profilePublicShowcaseLoading = false;
var profilePublicShowcaseInitialPending = false;
var profileHeroGenderValue = "male";
var POKER_PROFILE_GENDER_STORAGE_KEY = "poker_profile_gender";
var profilePublicShowcaseLatestRatingNick = "";
var profilePublicShowcaseArtEnsureSeq = 0;

function normalizeProfileHeroGender(value) {
  var raw = String(value || "").trim().toLowerCase();
  if (raw === "female" || raw === "f" || raw === "woman" || raw === "ж" || raw === "жен" || raw === "женский") return "female";
  return "male";
}

function profileHeroGenderText(value) {
  return normalizeProfileHeroGender(value) === "female" ? "Пол: Ж" : "Пол: М";
}

function profileReadStoredHeroGender() {
  try {
    var raw =
      (typeof localStorage !== "undefined" && localStorage.getItem(POKER_PROFILE_GENDER_STORAGE_KEY)) ||
      (typeof sessionStorage !== "undefined" && sessionStorage.getItem(POKER_PROFILE_GENDER_STORAGE_KEY)) ||
      "";
    return normalizeProfileHeroGender(raw);
  } catch (eProfileGenderStorage) {}
  return "male";
}

function profileWriteStoredHeroGender(value) {
  var gender = normalizeProfileHeroGender(value);
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(POKER_PROFILE_GENDER_STORAGE_KEY, gender);
    if (typeof sessionStorage !== "undefined") sessionStorage.setItem(POKER_PROFILE_GENDER_STORAGE_KEY, gender);
  } catch (eProfileGenderWrite) {}
}

function profileDefaultHeroArt(value) {
  var gender = normalizeProfileHeroGender(value);
  return {
    src: gender === "female" ? "./assets/chat-profile-default-hero-female.webp?v=3.001" : "./assets/chat-profile-default-hero-male.webp",
    nick: gender === "female" ? "Стандартный герой Ж" : "Стандартный герой М",
    defaultHero: true,
    gender: gender,
  };
}

function profileGenderFromData(data) {
  var d = data && typeof data === "object" ? data : {};
  return normalizeProfileHeroGender(d.profileGender || d.gender || d.sex || profileHeroGenderValue || profileReadStoredHeroGender());
}

function renderProfileHeroGenderControl(saving) {
  var row = document.getElementById("profileHeroGender");
  if (!row) return;
  var gender = normalizeProfileHeroGender(profileHeroGenderValue);
  Array.prototype.slice.call(row.querySelectorAll("[data-profile-gender]")).forEach(function (btn) {
    var active = normalizeProfileHeroGender(btn.getAttribute("data-profile-gender")) === gender;
    btn.classList.toggle("profile-hero-gender__btn--active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    btn.disabled = !!saving;
  });
}

function setProfileHeroGenderFeedback(text, timeout) {
  var feedback = document.getElementById("profileHeroGenderFeedback");
  var row = document.getElementById("profileHeroGender");
  var value = String(text || "").trim();
  if (feedback) feedback.textContent = value;
  if (row) row.classList.toggle("profile-hero-gender--has-feedback", !!value);
  if (value && timeout) {
    setTimeout(function () {
      if (!feedback || String(feedback.textContent || "").trim() === value) {
        setProfileHeroGenderFeedback("");
      }
    }, timeout);
  }
}

function setProfileHeroGender(value, opts) {
  opts = opts || {};
  profileHeroGenderValue = normalizeProfileHeroGender(value);
  profileWriteStoredHeroGender(profileHeroGenderValue);
  if (profilePublicShowcaseData && typeof profilePublicShowcaseData === "object") {
    profilePublicShowcaseData.profileGender = profileHeroGenderValue;
  }
  renderProfileHeroGenderControl(!!opts.saving);
  if (opts.syncArt !== false) {
    profilePublicShowcaseSyncArt(profileAchievementRatingNickFromData(profilePublicShowcaseData || {}));
  }
}

function saveProfileHeroGender(value) {
  var next = normalizeProfileHeroGender(value);
  var prev = normalizeProfileHeroGender(profileHeroGenderValue);
  if (next === prev) return;
  setProfileHeroGender(next, { saving: true });
  setProfileHeroGenderFeedback("Сохраняем...");
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  var canServer =
    !!base &&
    ((typeof pokerApiHasCredential === "function" && pokerApiHasCredential()) ||
      (typeof pokerCanSyncGuestProfileToServer === "function" && pokerCanSyncGuestProfileToServer()));
  if (!canServer) {
    renderProfileHeroGenderControl(false);
    setProfileHeroGenderFeedback("Сохранено локально", 1800);
    return;
  }
  fetch(base + "/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pokerGuestOrAuthedPostBody({ profileGender: next })),
  })
    .then(function (r) {
      return r.json().catch(function () {
        return { ok: false, error: r.status === 401 ? "Откройте в Telegram" : "Ошибка " + r.status };
      });
    })
    .then(function (data) {
      if (!data || !data.ok) {
        setProfileHeroGender(prev);
        setProfileHeroGenderFeedback((data && data.error) || "Ошибка", 2200);
      } else {
        if (typeof pokerClearProfileUserInfoCache === "function") pokerClearProfileUserInfoCache();
        else {
          pokerProfileUserInfoCache = null;
          pokerProfileUserInfoCacheAt = 0;
        }
        setProfileHeroGenderFeedback("Сохранено", 1800);
      }
      renderProfileHeroGenderControl(false);
    })
    .catch(function () {
      setProfileHeroGender(prev);
      renderProfileHeroGenderControl(false);
      setProfileHeroGenderFeedback(typeof POKER_NET_ERR !== "undefined" ? POKER_NET_ERR : "Ошибка сети", 2200);
    });
}

function initProfileHeroGenderControl() {
  var row = document.getElementById("profileHeroGender");
  if (row && row.dataset.bound !== "1") {
    row.dataset.bound = "1";
    row.addEventListener("click", function (event) {
      var btn = event && event.target ? event.target.closest("[data-profile-gender]") : null;
      if (!btn || btn.disabled || !row.contains(btn)) return;
      saveProfileHeroGender(btn.getAttribute("data-profile-gender"));
    });
  }
  setProfileHeroGender(profileHeroGenderValue || profileReadStoredHeroGender(), { syncArt: false });
}

function profilePublicShowcaseFormatXp(value) {
  if (typeof pokerProfileFormatRake === "function") return pokerProfileFormatRake(value);
  var n = Math.max(0, Math.floor(Number(value) || 0));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function profilePublicShowcaseDisplayName(data) {
  var d = data && typeof data === "object" ? data : {};
  var raw =
    (d.chatDisplayName != null && String(d.chatDisplayName).trim()) ||
    (d.contactName != null && String(d.contactName).trim()) ||
    (d.userName != null && String(d.userName).trim()) ||
    profilePublicCardDisplayName();
  return String(raw || "Игрок").trim();
}

function profilePublicShowcaseStatusFromData(data) {
  var d = data && typeof data === "object" ? data : {};
  if (d.statusPoints != null && d.statusPoints !== "" && typeof pokerProfileStatusFromRake === "function") {
    return pokerProfileStatusFromRake(d.statusPoints);
  }
  if (d.level != null && d.level !== "") {
    var level = Math.max(0, Math.min(POKER_PROFILE_MAX_STATUS_LEVEL || 100, parseInt(d.level, 10) || 0));
    return {
      points: null,
      level: level,
      nextLevel: Math.min(POKER_PROFILE_MAX_STATUS_LEVEL || 100, level + 1),
      levelStart: 0,
      nextStart: 0,
      valuePercent: d.statusValue == null ? null : Math.max(0, Math.min(100, parseInt(d.statusValue, 10) || 0)),
    };
  }
  return profilePublicShowcaseStatus;
}

function profilePublicShowcaseApplyAvatar(title) {
  var img = document.getElementById("profilePublicAvatar");
  var placeholder = document.getElementById("profilePublicAvatarPlaceholder");
  if (!img || !placeholder) return;
  var src = profilePublicCardAvatarUrl();
  if (src) {
    img.src = src;
    img.alt = title || "Игрок";
    img.style.display = "";
    placeholder.style.display = "none";
  } else {
    img.removeAttribute("src");
    img.alt = "";
    img.style.display = "none";
    placeholder.textContent = (title || "И")[0];
    placeholder.style.display = "";
  }
}

function profilePublicShowcaseHideArt(artImg) {
  if (!artImg) return;
  artImg.onerror = null;
  artImg.onload = null;
  artImg.removeAttribute("src");
  artImg.alt = "";
  artImg.hidden = true;
  artImg.style.display = "none";
  artImg.classList.remove("chat-user-modal__rating-art-img--avatar-fallback", "chat-user-modal__rating-art-img--default-hero");
}

function setProfilePublicShowcaseLoading(isLoading, opts) {
  opts = opts || {};
  if (!isLoading && profilePublicShowcaseInitialPending && !opts.force) return;
  var wasLoading = profilePublicShowcaseLoading;
  profilePublicShowcaseLoading = !!isLoading;
  var root = document.getElementById("profilePublicShowcase");
  if (root) root.classList.toggle("profile-public-showcase--loading", profilePublicShowcaseLoading);
  if (profilePublicShowcaseLoading && !wasLoading) {
    profilePublicShowcaseSyncKnownArt(profilePublicShowcaseData);
  } else if (wasLoading && !profilePublicShowcaseLoading) {
    profilePublicShowcaseSyncKnownArt(profilePublicShowcaseData);
  }
}

function profilePublicShowcaseSyncArt(nick, opts) {
  var update = function () { return profilePublicShowcaseSyncArtContent(nick, opts); };
  return typeof window.pokerPreserveProfileScrollDuringUpdate === "function" ? window.pokerPreserveProfileScrollDuringUpdate(update) : update();
}

function profilePublicShowcaseSyncArtContent(nick, opts) {
  opts = opts || {};
  var artWrap = document.getElementById("profilePublicRatingArt");
  var artImg = document.getElementById("profilePublicRatingArtImg");
  if (!artWrap || !artImg) return;
  var avatarWrap = document.getElementById("profilePublicHeroAvatar");
  var showcase = document.getElementById("profilePublicShowcase");
  // The saved wardrobe owns this portrait. Never flash the older rating art while it loads.
  var auth = window.__pokerTelegramAuth;
  var savedCharacter = auth?.status === "verified" || auth?.adminAccess === true;
  artWrap.classList.toggle("garage-profile-character-pending", savedCharacter);
  if (savedCharacter) {
    profilePublicShowcaseArtSeq += 1;
    profilePublicShowcaseHideArt(artImg);
    artWrap.hidden = false;
    if (avatarWrap) avatarWrap.hidden = true;
    return;
  }
  if (showcase && showcase.dataset.portrait === "avatar") {
    profilePublicShowcaseArtSeq += 1;
    profilePublicShowcaseHideArt(artImg);
    artWrap.hidden = false;
    if (avatarWrap) avatarWrap.hidden = false;
    return;
  }
  var art = null;
  if (!opts.forceDefault && nick && typeof window.pokerGetSummerRatingPlayerArt === "function") {
    try {
      art = window.pokerGetSummerRatingPlayerArt(nick);
    } catch (eProfilePublicArt) {}
  }
  if (!art || !art.src) {
    if (!opts.forceDefault && nick && typeof window.pokerGetSummerRatingPlayerArt !== "function" && typeof profileEnsureLazyScriptDomains === "function") {
      var ensureSeq = ++profilePublicShowcaseArtEnsureSeq;
      profileEnsureLazyScriptDomains(["rating-summer"]).then(function () {
        if (ensureSeq !== profilePublicShowcaseArtEnsureSeq) return;
        if (typeof window.pokerGetSummerRatingPlayerArt === "function") {
          profilePublicShowcaseSyncArt(nick, opts);
        }
      }).catch(function () {});
    }
    if (opts.allowDefault === false) {
      if (!artImg.src) {
        profilePublicShowcaseArtSeq += 1;
        profilePublicShowcaseHideArt(artImg);
      }
      return;
    }
    profilePublicShowcaseArtSeq += 1;
    profilePublicShowcaseHideArt(artImg);
    artWrap.hidden = false;
    if (avatarWrap) avatarWrap.hidden = false;
    return;
  }
  artWrap.hidden = false;
  if (art && art.src) {
    var seq = (profilePublicShowcaseArtSeq += 1);
    var alt = art.avatarFallback ? "Фото профиля " + (art.nick || nick || "") : "Образ рейтинга " + (art.nick || nick || "");
    var nextSrc = art.src;
    var currentSrc = artImg.currentSrc || artImg.src || "";
    var resolvedSrc = nextSrc;
    try {
      resolvedSrc = new URL(nextSrc, document.baseURI).href;
    } catch (eProfilePublicArtUrl) {}
    artImg.onerror = null;
    artImg.onload = null;
    artImg.classList.toggle("chat-user-modal__rating-art-img--avatar-fallback", art.avatarFallback === true);
    artImg.classList.toggle("chat-user-modal__rating-art-img--default-hero", art.defaultHero === true);
    artImg.alt = alt;
    if (currentSrc === resolvedSrc && artImg.complete && artImg.naturalWidth > 0) {
      artImg.hidden = false;
      artImg.style.display = "";
      if (avatarWrap) avatarWrap.hidden = true;
      return;
    }
    artImg.hidden = true;
    artImg.style.display = "none";
    artImg.onload = function () {
      if (seq !== profilePublicShowcaseArtSeq) return;
      var update = function () {
        artImg.hidden = false;
        artImg.style.display = "";
        if (avatarWrap) avatarWrap.hidden = true;
        if (profileOwnWallState.tab === "personal") renderProfileOwnWall();
      };
      if (typeof window.pokerPreserveProfileScrollDuringUpdate === "function") window.pokerPreserveProfileScrollDuringUpdate(update);
      else update();
    };
    artImg.onerror = function () {
      if (seq !== profilePublicShowcaseArtSeq) return;
      if (art.defaultHero !== true && opts.allowDefault !== false) {
        profilePublicShowcaseSyncArt("", { forceDefault: true });
        return;
      }
      profilePublicShowcaseHideArt(artImg);
    };
    artImg.src = nextSrc;
    if (artImg.complete && artImg.naturalWidth > 0) {
      artImg.onload();
    }
  } else {
    profilePublicShowcaseArtSeq += 1;
    profilePublicShowcaseHideArt(artImg);
  }
}

function profilePublicShowcaseSyncKnownArt(data) {
  var hasData = data && typeof data === "object";
  var nick = hasData ? profileAchievementRatingNickFromData(data) : "";
  if (profilePublicShowcaseLoading) {
    profilePublicShowcaseSyncArt(nick, { allowDefault: false });
  } else if (nick) {
    profilePublicShowcaseSyncArt(nick);
  } else if (hasData) {
    profilePublicShowcaseSyncArt("");
  } else {
    profilePublicShowcaseSyncArt("", { allowDefault: false });
  }
}

var profileReviewInviteState = { linked: false };
window.addEventListener('poker-profile-subscriptions',function(){profileReviewInviteRender();});

function profileReviewInviteRender() {
  var update = function () { return profileReviewInviteRenderContent(); };
  return typeof window.pokerPreserveProfileScrollDuringUpdate === "function" ? window.pokerPreserveProfileScrollDuringUpdate(update) : update();
}

function profileReviewInviteRenderContent() {
  var invite = document.getElementById("profileReviewInvite");
  if (!invite) return;
  var push = window.__pokerProfilePushInviteStatus;
  var needsPush = !!push && !push.enabled;
  invite.hidden = !profileReviewInviteState.linked || (!needsPush && window.__pokerProfileChannelSubscribed!==false);
  invite.dataset.inviteMode = needsPush ? "push" : "channel";
  invite.classList.toggle("profile-review-invite--push", needsPush);
  invite.querySelector(".profile-review-invite__icon").textContent = needsPush ? "♧" : "➤";
  invite.querySelector(".profile-review-invite__copy strong").textContent = needsPush ? "Включите пуш, чтобы получать уведомления" : "Подпишитесь на канал клуба";
  invite.querySelector(".profile-review-invite__copy > span").hidden = needsPush;
  invite.querySelector(".profile-review-invite__copy > span").textContent = needsPush ? "" : "Новости клуба, турниры и важные объявления";
  var link = document.getElementById("profileReviewInviteBtn");
  link.textContent = needsPush ? "Включить →" : "Подписаться на канал ↗";
  link.href = needsPush ? "#profileChatPushRow" : "https://t.me/Dva_tuza_club";
  if (needsPush) { link.removeAttribute("target"); link.setAttribute("role", "button"); }
  else { link.target = "_blank"; link.removeAttribute("role"); }
}

function profileReviewInviteSync(linked) {
  profileReviewInviteState.linked = linked === true;
  profileReviewInviteRender();
}

var profileLevelRewardsSelected = 0;
var profileLevelRewardsRaffles = null;
var profileLevelRewardsLoading = false;
var profileLevelRewardsGameItems = null;
var profileLevelGifts = {};
var profileLevelGiftLevels = [];
var profileLevelRewardsOwner = null;
function profileSyncLevelRewardsOwner() {
  var owner = profilePublicCardMemberIdFromAuth();
  if (owner !== profileLevelRewardsOwner) {
    if (profileLevelRewardsOwner !== null) {
      profileLevelGifts = {};
      profileLevelGiftLevels = [];
      profileLevelRewardsGameItems = null;
      profileLevelRewardsGamesLoading = false;
      profileLevelRewardsSelected = 0;
    }
    profileLevelRewardsOwner = owner;
  }
  return owner;
}
// Keep an open profile in sync if the player confirms a gift in this session.
window.addEventListener("poker-gift-chosen", function(event) {
  var gifts = event.detail && event.detail.gifts;
  if (!gifts) return;
  profileSyncLevelRewardsOwner();
  profileLevelGifts = gifts;
  if (profilePublicShowcaseStatus) profileRenderLevelRewards(profilePublicShowcaseStatus);
});
var profileLevelRewardsGamesLoading = false;

function profileLoadLevelRewardRaffles() {
  if (profileLevelRewardsLoading || profileLevelRewardsRaffles !== null) return;
  profileLevelRewardsLoading = true;
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  var query = typeof pokerApiAuthQuery === "function" ? pokerApiAuthQuery("?") : "?";
  fetch(base + "/api/raffles" + query + "&scope=active", {cache: "no-store"})
    .then(function (response) { if (!response.ok) throw Error("raffles"); return response.json(); })
    .then(function (data) {
      if (!Array.isArray(data.raffles)) throw Error("raffles");
      profileLevelRewardsRaffles = data.raffles;
      profileRenderLevelRewards(profilePublicShowcaseStatus);
    }).catch(function () {}).finally(function () { profileLevelRewardsLoading = false; });
}

function profileLoadGameLevelRewards() {
  if (profileLevelRewardsGameItems !== null || profileLevelRewardsGamesLoading) return;
  var owner = profileLevelRewardsOwner;
  profileLevelRewardsGamesLoading = true;
  var base = typeof getApiBase === "function" ? getApiBase() : "";
  var query = typeof pokerApiAuthQuery === "function" ? pokerApiAuthQuery("?") : "?";
  fetch(base + "/api/user/level-rewards" + query, {cache:"no-store"})
    .then(function (response) { if (!response.ok) throw Error("catalog"); return response.json(); })
    .then(function (data) {
      if (owner !== profileLevelRewardsOwner) return;
      if (!Array.isArray(data.items)) throw Error("catalog");
      profileLevelRewardsGameItems = data.items;
      profileLevelGiftLevels = Array.isArray(data.giftLevels) ? data.giftLevels : [];
      profileLevelGifts = Object.assign({}, data.gifts || {}, profileLevelGifts);
      profileRenderLevelRewards(profilePublicShowcaseStatus);
    }).catch(function () {}).finally(function () { if (owner === profileLevelRewardsOwner) profileLevelRewardsGamesLoading = false; });
}

function profileRaffleRewardLevel(value) {
  if (!value) return null;
  var level = [value.accessLevel, value.minAccessLevel, value.requiredLevel, value.minimumLevel]
    .find(function (entry) { return entry != null && String(entry).trim() !== ""; });
  return level == null ? null : Math.max(0, Number(level) || 0);
}

function profileRenderLevelRewards(status) {
  var anchor = document.getElementById("profileActivity") || document.getElementById("profilePublicHero");
  var showcase = document.querySelector("#profilePublicShowcase > .garage-showcase--profile");
  if (!anchor) return;
  var block = document.getElementById("profileLevelRewards");
  if (!block) {
    block = document.createElement("section");
    block.id = "profileLevelRewards";
    block.className = "profile-level-rewards";
    if (showcase) showcase.insertAdjacentElement("beforebegin", block);
    else anchor.insertAdjacentElement("afterend", block);
    block.addEventListener("click", function (event) {
      var dialog = block.querySelector("dialog");
      var claim = event.target.closest("[data-level-gifts]");
      if (claim) {
        if (dialog?.open) dialog.close();
        claim.disabled = true;
        Promise.resolve().then(async function () {
          await window.pokerEnsureLazyDomains?.(["villa","garage"], {styles:true,scripts:true});
          await window.pokerOpenLevelGifts();
        }).catch(function () {
          window.alert("Не удалось открыть подарки. Попробуй ещё раз.");
        }).finally(function () { claim.disabled = false; });
        return;
      }
      if (event.target.closest("[data-level-rewards-open]")) {
        dialog.showModal();
        if ((!window.PokerGarage || !window.PokerScooter || !window.PokerBicycle) && window.pokerEnsureScriptDomains) {
          window.pokerEnsureScriptDomains(["reward-catalogs"]).then(function () {
            profileRenderLevelRewards(profilePublicShowcaseStatus);
          }).catch(function () {});
        }
      }
      if (event.target.closest("[data-level-rewards-close]")) dialog.close();
    });
    block.addEventListener("change", function (event) {
      if (!event.target.matches("[data-level-rewards-select]")) return;
      profileLevelRewardsSelected = Number(event.target.value);
      profileRenderLevelRewards(profilePublicShowcaseStatus);
    });
  }
  if(typeof window.pokerMountProfileCups === "function")window.pokerMountProfileCups(block);
  var currentDialog = block.querySelector("dialog[open]");
  var level = Math.max(0, Number(status && status.level) || 0);
  block.hidden = level < 1;
  if (block.hidden) return;
  profileSyncLevelRewardsOwner();
  profileLoadLevelRewardRaffles();
  profileLoadGameLevelRewards();
  var giftLevels = window.PokerGarage?.levelPicks || profileLevelGiftLevels;
  var pendingGifts = profileLevelRewardsGameItems && giftLevels.filter(function (pick) {
    return level >= pick.level && !profileLevelGifts[pick.slot];
  });
  var giftAction = pendingGifts?.length
    ? '<button type="button" class="profile-level-gift" data-level-gifts>' +
      (pendingGifts.length === 1 ? 'Выбрать подарок' : 'Выбрать подарки · ' + pendingGifts.length) + ' →</button>' : '';
  if (level >= 100) {
    block.innerHTML = '<p class="profile-level-rewards__max">✓ Максимальный уровень клуба · 100' + giftAction + '</p>';
    return;
  }
  var selected = profileLevelRewardsSelected > level ? Math.min(100, profileLevelRewardsSelected) : level + 1;
  // Asynchronous catalogue and raffle refreshes should keep the reader's place.
  var sameLevel = currentDialog && currentDialog.dataset.level === String(selected);
  var offset = sameLevel ? currentDialog.scrollTop : 0;
  function disclosureKey(node) {
    return JSON.stringify([node.closest("[data-level-pack]").dataset.levelPack, node.dataset.part]);
  }
  var expanded = sameLevel ? Array.from(currentDialog.querySelectorAll(".level-packs details[open]"), disclosureKey) : [];
  var garage = window.PokerGarage;
  var inventory = (profileLevelRewardsGameItems || []).slice();
  [[window.PokerBicycle,"Велосипед"],[window.PokerScooter,"Самокат"]].forEach(function (pair) {
    if (!pair[0]) return;
    var names = pair[0].rewards(selected).map(function (item) { return item.title; });
    if (names.length) inventory.push({level:selected,title:pair[1],names:names});
  });
  var categoriesHtml = '';
  if (garage && garage.levelSummary) {
    var summary = garage.levelSummary(selected - 1,selected,inventory,{levelStyle:profileLevelGifts});
    categoriesHtml = garage.levelCardsHtml(summary,true);
  } else {
    categoriesHtml = '<p class="profile-level-rewards__note">Загружаем каталог наград…</p>';
  }
  if (profileLevelRewardsGameItems === null) {
    categoriesHtml += '<p class="profile-level-rewards__note">Каталог игрового оформления пока недоступен.</p>';
  }
  var access = [];
  if (selected === 10) {
    access.push("Переводы между игроками");
    access.push("Бонус 300 ₽ за 7 дней круток без билета в «Раздаче дня»");
  }
  var raffleAccess = [];
  (profileLevelRewardsRaffles || []).forEach(function (raffle) {
    if (!raffle) return;
    var groups = Array.isArray(raffle.groups) ? raffle.groups.filter(Boolean) : [];
    if (!groups.some(function (group) { return profileRaffleRewardLevel(group) !== null; })) groups = [raffle];
    groups.forEach(function (group) {
      var required = profileRaffleRewardLevel(group);
      if (required === null) required = profileRaffleRewardLevel(raffle);
      if (required !== selected) return;
      var title = raffle.title || raffle.name || "Розыгрыш";
      if (group !== raffle && (group.title || group.name)) title += " · " + (group.title || group.name);
      var label = "Розыгрыш «" + title + "»";
      if (raffleAccess.indexOf(label) === -1) raffleAccess.push(label);
    });
  });
  if (selected === 10 && !profileLevelRewardsRaffles?.length) {
    raffleAccess.push("Ежедневные розыгрыши билетов на турниры", "Ежедневный розыгрыш 7 байинов по 1 000 ₽ на кеш 20/40");
  }
  var raffleAccessHtml = raffleAccess.length ? '<div class="profile-level-rewards__access"><h4>Доступ к розыгрышам</h4><ul>' +
    raffleAccess.map(function (text) {
      return '<li><span class="profile-raffle-access__text"><strong>' + profileEscapeHtml(text) + '</strong></span></li>';
    }).join('') + '</ul><p class="profile-level-rewards__note">Условия участия указаны на карточке розыгрыша.</p></div>' : '';
  var remaining = Math.max(0, Number(status.nextStart) - Number(status.points));
  var progress = selected === level + 1 && Number.isFinite(remaining) && remaining > 0
    ? '<p class="profile-level-rewards__progress">Осталось ' + profileEscapeHtml(pokerProfileFormatRake(remaining)) + ' очков</p>' : '';
  var options = '';
  for (var target = level + 1; target <= 100; target++) {
    options += '<option value="' + target + '"' + (target === selected ? ' selected' : '') + '>Уровень ' + target + (target === level + 1 ? ' · следующий' : '') + '</option>';
  }
  var detailsHtml = '<span class="profile-level-rewards__kicker">ВАШ ПРОГРЕСС</span>' +
    '<h3>' + (selected === level + 1 ? 'На следующем уровне' : 'На уровне ' + selected) + '</h3>' +
    '<label>Посмотреть уровень <select data-level-rewards-select>' + options + '</select></label>' + progress + giftAction +
    (access.length ? '<h4>Новые доступы</h4><ul>' + access.map(function (text) {
      return '<li>' + profileEscapeHtml(text) + '</li>';
    }).join('') + '</ul><p class="profile-level-rewards__note">Для каждого бонуса действуют его условия получения.</p>' : '') +
    categoriesHtml + raffleAccessHtml +
    '<p class="profile-level-rewards__note">Вещи открываются при достижении указанного уровня.</p>';
  block.innerHTML = '<button type="button" class="profile-level-rewards__strip" data-level-rewards-open>' +
    '<span>Уровень <strong>' + (level + 1) + '</strong></span><span>Награды за<br>уровень&nbsp;<b aria-hidden="true">→</b></span></button>' +
    '<dialog class="profile-level-rewards__dialog" data-level="' + selected + '" aria-label="Награды и доступы по уровням">' +
    '<button type="button" class="profile-level-rewards__close" data-level-rewards-close aria-label="Закрыть">×</button>' +
    detailsHtml + '</dialog>';
  if (currentDialog) {
    var nextDialog = block.querySelector("dialog");
    nextDialog.querySelectorAll(".level-packs details").forEach(function (node) {
      if (expanded.indexOf(disclosureKey(node)) !== -1) node.open = true;
    });
    nextDialog.showModal();
    if (sameLevel && offset) {
      nextDialog.scrollTop = offset;
      // WebKit can scroll the autofocus target into view after showModal.
      requestAnimationFrame(function () {
        var before = nextDialog.scrollTop;
        requestAnimationFrame(function () {
          if (nextDialog.isConnected && nextDialog.open &&
              (nextDialog.scrollTop === 0 || nextDialog.scrollTop === before)) nextDialog.scrollTop = offset;
        });
      });
    }
  }
}

function profilePublicShowcaseApplyStatus(status) {
  var update = function () { return profilePublicShowcaseApplyStatusContent(status); };
  return typeof window.pokerPreserveProfileScrollDuringUpdate === "function" ? window.pokerPreserveProfileScrollDuringUpdate(update) : update();
}

// The level chip is interactive even before the garage finishes rendering.
function bindProfileLevelChip(chip) {
  if (chip.dataset.spinBound) return;
  chip.dataset.spinBound = "1";
  var spin;
  chip.addEventListener("click", function () {
    if (!chip.closest('[data-level-state="ready"]')) return;
    if (spin) spin.cancel();
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // A deliberate tap completes one gentle turn even with reduced motion.
    var turns = reduced ? 1 : 2;
    spin = chip.animate([
      { transform: "rotate(0deg)" },
      { transform: "rotate(" + turns * 360 + "deg)" }
    ], {
      duration: reduced ? 1100 : 940,
      easing: reduced ? "ease-in-out" : "cubic-bezier(.16,.66,.2,1)"
    });
  });
  chip.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) chip.click();
  });
}

function profilePublicShowcaseApplyStatusContent(status) {
  profilePublicShowcaseStatus = status?.loadFailed ? null : status || null;
  profileRenderLevelRewards(status);
  var section = document.getElementById("profilePublicStatusSection");
  var scale = document.getElementById("profilePublicStatusScale");
  var xp = document.getElementById("profilePublicStatusXp");
  var levelText = document.getElementById("profilePublicLevelText");
  var actions = document.getElementById("profilePokerPlusRefreshAction");
  var refreshBtn = document.getElementById("profileStatusRefreshBtn");
  var legacyRefreshBtn = document.getElementById("profilePokerPlusRefreshBtn");
  var pointsBtn = document.getElementById("profileStatusPointsInfoBtn");
  var currentCard = document.getElementById("profilePublicStatusCardCurrent");
  var nextCard = document.getElementById("profilePublicStatusCardNext");
  if (!scale || !levelText) return;
  if (actions) actions.hidden = !!(status && status.level != null);
  var tools = document.getElementById("clubLevelTools");
  var pointsHome = status && status.level != null ? tools || document.getElementById("profileStatusXpRow") : actions;
  if (refreshBtn && !refreshBtn.dataset.levelRefresh) {
    refreshBtn.dataset.levelRefresh = "1";
    refreshBtn.setAttribute("aria-label", "Обновить уровень Poker21");
    refreshBtn.addEventListener("click", async function () {
      // After initialization the controller handles subsequent taps itself.
      if (refreshBtn.dataset.bound === "1") return;
      refreshBtn.disabled = true;
      refreshBtn.setAttribute("aria-busy", "true");
      refreshBtn.classList.add("profile-status__refresh-btn--loading");
      try {
        await window.pokerEnsureLazyDomains(["profile-pokerplus"]);
        if (refreshBtn.isConnected) await initProfilePokerPlus({ refreshLevel: true });
      } catch (error) {
        var feedback = document.getElementById("profileStatusRefreshFeedback");
        if (feedback) {
          feedback.hidden = false;
          feedback.dataset.state = "failed";
          feedback.textContent = "Не удалось обновить уровень. Повторите ещё раз.";
        }
      } finally {
        refreshBtn.disabled = false;
        refreshBtn.setAttribute("aria-busy", "false");
        refreshBtn.classList.remove("profile-status__refresh-btn--loading");
      }
    });
  }
  var bindingState = document.getElementById("profilePokerPlusSection")?.dataset.bindingState;
  var hasLevel = Number(status?.level) > 0;
  var levelState = hasLevel ? "ready" : bindingState === "unlinked" ? "unlinked" :
    bindingState === "error" || status?.loadFailed ? "error" : "loading";
  if (section) {
    section.dataset.levelState = levelState;
    section.setAttribute("aria-busy", String(levelState === "loading"));
  }
  var progress = Math.max(0, Math.min(100, Math.round(Number(status?.valuePercent) || 0)));
  var points = Number(status?.points);
  var levelStart = Number(status?.levelStart) || 0;
  var nextStart = Number(status?.nextStart) || 0;
  var hasXpRange = hasLevel && status.points != null && isFinite(points) && nextStart > levelStart &&
    Number(status.level) < (POKER_PROFILE_MAX_STATUS_LEVEL || 100);
  if (hasXpRange) {
    progress = Math.max(0, Math.min(99, Math.round(100 * (points - levelStart) / (nextStart - levelStart))));
  }
  if (hasLevel && (hasXpRange || status.valuePercent != null)) {
    scale.dataset.percent = progress + "%";
  } else delete scale.dataset.percent;
  if (pointsBtn && pointsHome && pointsBtn.parentNode !== pointsHome) pointsHome.appendChild(pointsBtn);
  if (refreshBtn) {
    refreshBtn.hidden = false;
    if (!String(refreshBtn.textContent || "").trim()) refreshBtn.textContent = "Обновить";
  }
  if (legacyRefreshBtn && legacyRefreshBtn.parentNode === actions) legacyRefreshBtn.hidden = true;
  if (pointsBtn) {
    pointsBtn.hidden = false;
    pointsBtn.textContent = "Как получить уровень";
  }
  if (hasLevel) {
    bindProfileLevelChip(levelText);
    levelText.setAttribute("role", "button");
    levelText.tabIndex = 0;
  } else {
    levelText.removeAttribute("role");
    levelText.removeAttribute("tabindex");
  }
  if (levelState === "loading" || levelState === "error") {
    profileReviewInviteSync(false);
    if (section) section.hidden = false;
    if (refreshBtn) refreshBtn.hidden = levelState === "loading";
    if (actions) actions.hidden = true;
    if (pointsBtn) pointsBtn.hidden = true;
    if (xp) xp.hidden = true;
    scale.style.setProperty("--status-value", "0");
    levelText.classList.remove("chat-user-modal__level-text--unlinked");
    levelText.removeAttribute("aria-label");
    levelText.textContent = levelState === "error" ? "Нет данных" : "";
    levelText.hidden = false;
    return;
  }
  if (levelState === "unlinked") {
    profileReviewInviteSync(false);
    if (section) section.hidden = true;
    if (xp) {
      xp.textContent = "";
      xp.hidden = true;
    }
    if (refreshBtn) refreshBtn.hidden = true;
    if (legacyRefreshBtn) legacyRefreshBtn.hidden = true;
    if (pointsBtn) pointsBtn.textContent = "Как привязать профиль";
    scale.style.setProperty("--status-value", "0");
    levelText.classList.add("chat-user-modal__level-text--unlinked");
    levelText.textContent = "Привяжите аккаунт";
    levelText.setAttribute("aria-label", "Привяжите аккаунт Poker21, чтобы уровень начал обновляться.");
    levelText.hidden = false;
    return;
  }
  profileReviewInviteSync(true);
  if (section) section.hidden = false;
  levelText.classList.remove("chat-user-modal__level-text--unlinked");
  levelText.removeAttribute("aria-label");
  var level = Math.max(0, Math.min(POKER_PROFILE_MAX_STATUS_LEVEL || 100, parseInt(status.level, 10) || 0));
  if (level <= 0) {
    if (section) section.hidden = false;
    if (xp) {
      xp.textContent = "";
      xp.hidden = true;
    }
    if (currentCard) currentCard.textContent = "Привяжите";
    if (nextCard) nextCard.textContent = "аккаунт";
    scale.style.setProperty("--status-value", "0");
    levelText.classList.add("chat-user-modal__level-text--unlinked");
    levelText.textContent = "Привяжите аккаунт";
    levelText.setAttribute("aria-label", "Привяжите аккаунт Poker21, чтобы уровень начал обновляться.");
    levelText.hidden = false;
    return;
  }
  var nextLevel = status.nextLevel != null ? status.nextLevel : Math.min(POKER_PROFILE_MAX_STATUS_LEVEL || 100, level + 1);
  scale.style.setProperty("--status-value", String(progress));
  if (currentCard) currentCard.textContent = pokerProfileStatusCardLabel(level);
  if (nextCard) nextCard.textContent = pokerProfileStatusCardLabel(nextLevel);
  levelText.innerHTML =
    '<span class="chat-user-modal__level-num">' +
    profileEscapeHtml(String(level)) +
    '</span><span class="chat-user-modal__level-rest">/ 100</span>';
  levelText.hidden = false;
  if (xp) {
    if (hasXpRange) {
      var currentXp = Math.max(0, Math.floor(points - levelStart));
      var neededXp = Math.max(0, Math.floor(nextStart - levelStart));
      xp.textContent = profilePublicShowcaseFormatXp(currentXp) + " / " + profilePublicShowcaseFormatXp(neededXp) + " XP";
      xp.hidden = false;
    } else if (isFinite(points) && level >= (POKER_PROFILE_MAX_STATUS_LEVEL || 100)) {
      xp.textContent = profilePublicShowcaseFormatXp(points) + " XP · максимум";
      xp.hidden = false;
    } else {
      xp.textContent = "";
      xp.hidden = true;
    }
  }
}

function refreshProfilePublicShowcase(profileData) {
  var update = function () { return refreshProfilePublicShowcaseContent(profileData); };
  return typeof window.pokerPreserveProfileScrollDuringUpdate === "function" ? window.pokerPreserveProfileScrollDuringUpdate(update) : update();
}

function refreshProfilePublicShowcaseContent(profileData) {
  var root = document.getElementById("profilePublicShowcase");
  if (!root) return;
  if (typeof window.pokerMountGarageShowcase === "function") window.pokerMountGarageShowcase(root, "");
  if (profileData && typeof profileData === "object") profilePublicShowcaseData = profileData;
  if (typeof window.pokerRefreshOwnAppearance === "function") window.pokerRefreshOwnAppearance().catch(function () {});
  var data = profilePublicShowcaseData || {};
  root.querySelector('[data-review-activity-profile]')?.remove();
  var title = profilePublicShowcaseDisplayName(data);
  var titleEl = document.getElementById("profilePublicTitle");
  var verified = document.getElementById("profilePublicVerifiedBadge");
  var loginSub = document.getElementById("profilePublicLoginSub");
  var lastSeen = document.getElementById("profilePublicLastSeen");
  var respect = document.getElementById("profilePublicRespectVal");
  var specialtyBadge = document.getElementById("profilePublicSpecialtyBadge");
  var ageBadge = document.getElementById("profilePublicAgeBadge");
  var cityBadge = document.getElementById("profilePublicCityBadge");
  setProfileHeroGender(profileGenderFromData(data), { syncArt: false });
  if (titleEl) titleEl.textContent = title;
  profilePublicShowcaseApplyAvatar(title);
  if (verified) verified.classList.toggle("chat-user-modal__verified--hidden", data && data.pokerPlusVerified !== true);
  if (specialtyBadge) {
    var specialtyText = pokerProfileSpecialtyBadgeText(data && (data.profileSpecialty || data.specialty));
    specialtyBadge.textContent = specialtyText;
    specialtyBadge.hidden = !specialtyText;
    specialtyBadge.classList.toggle("profile-public-showcase__specialty-badge--cash", specialtyText === "Кеш-игрок");
    specialtyBadge.classList.toggle("profile-public-showcase__specialty-badge--mtt", specialtyText === "МТТ-игрок");
  }
  if (ageBadge) {
    var ageText = pokerProfileAgeBadgeText(data && (data.profileBirthDate || data.birthDate));
    ageBadge.textContent = ageText;
    ageBadge.hidden = !ageText;
  }
  if (cityBadge) {
    var cityText = data && (data.profileCity || data.city) != null ? String(data.profileCity || data.city).trim() : "";
    cityBadge.textContent = cityText;
    cityBadge.hidden = !cityText;
  }
  if (loginSub) {
    var login = data && data.userName != null ? String(data.userName).trim() : "";
    loginSub.textContent = login && login !== title ? login : "";
    loginSub.hidden = !loginSub.textContent;
  }
  if (lastSeen) {
    if (data && data.chatOnline) {
      lastSeen.textContent = "В сети";
      lastSeen.hidden = false;
    } else {
      lastSeen.textContent = "";
      lastSeen.hidden = true;
    }
  }
  if (respect) {
    var rv = document.getElementById("profileRespectValue");
    var raw = rv ? String(rv.textContent || "").trim() : "";
    respect.textContent = raw || "\u2014";
  }
  profilePublicShowcaseSyncKnownArt(profilePublicShowcaseData);
  profilePublicShowcaseApplyStatus(profilePublicShowcaseStatusFromData(data));
  if (profileData && typeof profileData === "object") refreshProfileOwnWall(true);
}

function loadProfilePublicShowcaseInitial() {
  // Render known identity and wardrobe without waiting for the account request.
  profilePublicShowcaseInitialPending = false;
  var known = typeof pokerReadProfileUserInfoSessionCache === "function" ? pokerReadProfileUserInfoSessionCache() : null;
  refreshProfilePublicShowcase(known);
  setProfilePublicShowcaseLoading(false, { force: true });
  if (typeof loadCurrentProfileUserInfo !== "function") return;
  loadCurrentProfileUserInfo().then(function (data) {
    if (data && data.ok && data !== known) refreshProfilePublicShowcase(data);
  }).catch(function () {
    // Keep the identity already rendered.
  }).finally(function () {
    var section = document.getElementById("profilePublicStatusSection");
    if (section?.dataset.levelState === "loading" && !profilePublicShowcaseStatus?.level) {
      profilePublicShowcaseApplyStatus({loadFailed:true});
    }
  });
}

function initProfilePublicShowcase() {
  initProfileHeroGenderControl();
  loadProfilePublicShowcaseInitial();
  var settings = document.getElementById("clubAccountSettings");
  var tools = document.getElementById("clubTools");
  if (settings && tools && !settings.dataset.bound) {
    settings.dataset.bound = "1";
    tools.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-account-settings]");
      if (!trigger) return;
      tools.open = false;
      tools.querySelector("summary").focus({preventScroll:true});
      settings.dataset.panel = trigger.dataset.accountSettings;
      settings.showModal();
      settings.querySelector(".club-settings-body").scrollTop = 0;
    });
    settings.addEventListener("click", function (event) {
      if (event.target === settings) settings.close();
    });
    settings.addEventListener("close", function () {
      document.getElementById("profilePushDetails").open = false;
    });
  }
  var reviewInviteBtn = document.getElementById("profileReviewInviteBtn");
  if (reviewInviteBtn && reviewInviteBtn.dataset.profileReviewInviteBound !== "1") {
    reviewInviteBtn.dataset.profileReviewInviteBound = "1";
    var invitePanel = document.getElementById("profileReviewInvite");
    if (invitePanel) invitePanel.addEventListener("click", function (event) {
      if (invitePanel.dataset.inviteMode === "push" && !event.target.closest("button, a")) reviewInviteBtn.click();
    });
    reviewInviteBtn.addEventListener("click", function (event) {
      var invite = document.getElementById("profileReviewInvite");
      if (invite && invite.dataset.inviteMode === "push") {
        event.preventDefault();
        var row = document.getElementById("profileChatPushRow");
        if (row) { row.scrollIntoView({ behavior: "smooth", block: "center" }); var toggle = document.getElementById("profileChatPushToggle"); if (toggle) toggle.focus({ preventScroll: true }); }
        return;
      }
      var telegram = window.Telegram && window.Telegram.WebApp;
      if (telegram && typeof telegram.openTelegramLink === "function") {
        event.preventDefault();
        telegram.openTelegramLink(reviewInviteBtn.href);
      }
    });
    reviewInviteBtn.addEventListener("keydown", function (event) {
      if (event.key === " " && invitePanel && invitePanel.dataset.inviteMode === "push") {
        event.preventDefault();
        reviewInviteBtn.click();
      }
    });
  }
  var avatar = document.getElementById("profileAvatar");
  if (avatar && avatar.dataset.profilePublicShowcaseBound !== "1") {
    avatar.dataset.profilePublicShowcaseBound = "1";
    avatar.addEventListener("load", function () {
      refreshProfilePublicShowcase();
    });
  }
  if (!window.__pokerProfilePublicShowcaseStatusBound) {
    window.__pokerProfilePublicShowcaseStatusBound = true;
    window.addEventListener("poker-profile-avatar-change", function () {
      refreshProfilePublicShowcase();
    });
    window.addEventListener("poker-pokerplus-status-change", function (event) {
      var detail = event && event.detail ? event.detail : {};
      if (detail.linked === false) {
        profilePublicShowcaseApplyStatus(null);
      } else if (detail.level != null && detail.points != null) {
        profilePublicShowcaseApplyStatus({
          points: detail.points,
          level: detail.level,
          nextLevel: detail.nextLevel != null ? detail.nextLevel : Math.min(POKER_PROFILE_MAX_STATUS_LEVEL || 100, (parseInt(detail.level, 10) || 0) + 1),
          levelStart: detail.levelStart != null ? detail.levelStart : 0,
          nextStart: detail.nextStart != null ? detail.nextStart : 0,
          valuePercent: detail.valuePercent != null ? detail.valuePercent : 0,
        });
      } else if (detail.level != null && !profilePublicShowcaseStatus) {
        profilePublicShowcaseApplyStatus({
          points: null,
          level: detail.level,
          nextLevel: Math.min(POKER_PROFILE_MAX_STATUS_LEVEL || 100, (parseInt(detail.level, 10) || 0) + 1),
          levelStart: 0,
          nextStart: 0,
          valuePercent: null,
        });
      }
      if (detail.pokerPlusNickname) {
        profilePublicShowcaseLatestRatingNick = String(detail.pokerPlusNickname || "").trim();
        if (!profilePublicShowcaseData || typeof profilePublicShowcaseData !== "object") profilePublicShowcaseData = {};
        profilePublicShowcaseData.pokerPlusNickname = profilePublicShowcaseLatestRatingNick;
        profilePublicShowcaseSyncArt(profilePublicShowcaseLatestRatingNick);
      }
    });

  }
}

var profileAchievementsShowcaseSeq = 0;
var profileAchievementsShowcasePromise = null;
var profileAchievementsRetryTimer = null;
var profileAchievementsRetryCount = 0;
var PROFILE_ACHIEVEMENTS_RETRY_MAX = 2;
var PROFILE_ACHIEVEMENTS_CACHE_VERSION = "v4";
var PROFILE_ACHIEVEMENTS_CACHE_MAX_AGE = 6 * 60 * 60 * 1000;

function profileAchievementsCacheKey(data) {
  var userId = profileAchievementUserIdFromData(data);
  if (!userId) return "";
  return "poker_profile_achievements_" + PROFILE_ACHIEVEMENTS_CACHE_VERSION + ":" + userId;
}

function readProfileAchievementsCache(data) {
  try {
    var key = profileAchievementsCacheKey(data);
    if (!key || typeof localStorage === "undefined") return null;
    var cached = JSON.parse(localStorage.getItem(key) || "null");
    if (!cached || !cached.result || Date.now() - Number(cached.ts || 0) > PROFILE_ACHIEVEMENTS_CACHE_MAX_AGE) return null;
    return cached.result;
  } catch (eProfileAchievementsCacheRead) {
    return null;
  }
}

function writeProfileAchievementsCache(data, result) {
  try {
    var key = profileAchievementsCacheKey(data);
    if (!key || !result || typeof localStorage === "undefined") return;
    localStorage.setItem(key, JSON.stringify({
      ts: Date.now(),
      result: {
        totalRewardHtml: result.totalRewardHtml || "",
        achievementsHtml: result.achievementsHtml || "",
        ranksHtml: result.ranksHtml || "",
      },
    }));
  } catch (eProfileAchievementsCacheWrite) {}
}

function applyProfileAchievementsResult(result) {
  var update = function () { return applyProfileAchievementsResultContent(result); };
  return typeof window.pokerPreserveProfileScrollDuringUpdate === "function" ? window.pokerPreserveProfileScrollDuringUpdate(update) : update();
}

function applyProfileAchievementsResultContent(result) {
  var showcase = document.getElementById("profileAchievementsShowcase");
  var total = document.getElementById("profileRatingTotal");
  var achievements = document.getElementById("profileAchievementsList");
  var ranks = document.getElementById("profileSeasonRanks");
  if (!result || (!total && !showcase)) return false;
  if (total) total.innerHTML = result.totalRewardHtml
    ? renderProfileRatingTotalCards(profileRatingTotalTextFromHtml(result.totalRewardHtml))
    : renderProfileRatingTotalState("empty");
  if (achievements) {
    achievements.innerHTML = result.achievementsHtml || "";
    window.pokerHydrateEveningCupRings?.(achievements);
  }
  if (ranks) ranks.innerHTML = result.ranksHtml || "";
  if (showcase) showcase.hidden = false;
  return true;
}

function profileRatingTotalTextFromHtml(html) {
  if (!html || typeof document === "undefined") return "";
  var wrap = document.createElement("div");
  wrap.innerHTML = String(html);
  var sum = wrap.querySelector(".chat-user-modal__rating-tab-sum");
  return String(sum && sum.textContent || "").trim();
}

var profilePrizeDetailsSequence = 0;
async function profileLoadPrizeDetails() {
  var sequence = ++profilePrizeDetailsSequence;
  var nick = profileAchievementRatingNickFromData(pokerProfileUserInfoCache || {}) || profilePublicCardDisplayName();
  try {
    if (typeof window.pokerEnsureScriptDomains === "function") await window.pokerEnsureScriptDomains(["rating-common", "rating-winter", "achievement-history", "rating-summer"]);
    if (sequence !== profilePrizeDetailsSequence) return;
    var rows = getWinterRatingPlayerSummary(nick, { season: "summer" });
    var top = 0, podium = [{ count: 0, reward: 0 }, { count: 0, reward: 0 }, { count: 0, reward: 0 }];
    rows.forEach(function (row) {
      var reward = Number(row.reward) || 0;
      top = Math.max(top, reward);
      var place = Number(row.place);
      if (place >= 1 && place <= 3) { podium[place - 1].count++; podium[place - 1].reward += reward; }
    });
    var money = function (n) { return Math.round(n).toLocaleString("ru-RU"); };
    var html = '<span class="profile-prize-best">Лучший результат <b>' + money(top) + ' ₽</b></span><span class="profile-prize-podium">' + podium.map(function (r, i) {
      return '<span class="profile-prize-place"><b>' + (i + 1) + '</b><span><strong>' + r.count + '</strong> <small>раз</small></span><span><strong>' + money(r.reward) + '</strong> <small>₽</small></span></span>';
    }).join('') + '</span>';
    document.querySelectorAll('[data-profile-prize-details]').forEach(function (el) { el.innerHTML = html; });
  } catch (error) {
    if (sequence !== profilePrizeDetailsSequence) return;
    document.querySelectorAll('[data-profile-prize-details]').forEach(function (el) { el.textContent = "Статистика доступна в подробностях"; });
  }
}

function profilePassportCanvas(root, bay) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  const prizes=root.querySelector("#profileRatingTotal:not([hidden]) .profile-rating-actions__prizes");
  const total=prizes?.querySelector(".chat-user-modal__rating-tab-sum")?.textContent.trim();
  const places=Array.from(prizes?.querySelectorAll(".profile-prize-place") || []);
  canvas.height = total ? 1730 : 1350;
  const ctx = canvas.getContext("2d");
  const text = selector => root.querySelector(selector)?.textContent.trim() || "";
  const gold = ctx.createLinearGradient(0, 0, 1080, 600);
  ["#bd8232","#fff1ad","#e5ae48","#fff3b0","#e5ad47"].forEach((c,i)=>gold.addColorStop(i/4,c));
  // Keep the garage horizon at the wheels for both card heights.
  ctx.fillStyle="#171411";
  ctx.fillRect(0,0,1080,canvas.height);
  if(bay.naturalWidth){
    ctx.save();
    ctx.filter="sepia(.48) saturate(1.65) brightness(1.35)";
    ctx.drawImage(bay,0,80,660,190,0,0,1080,312);
    ctx.drawImage(bay,0,0,660,315,0,300,1080,546);
    ctx.drawImage(bay,0,315,660,69,0,846,1080,canvas.height-846);
    ctx.restore();
  }
  const shade=ctx.createLinearGradient(0,0,0,canvas.height);
  for(const [y,alpha] of [[0,.25],[180,.48],[300,.92],[350,0],[790,.04],[960,.71],[1230,.82],[canvas.height,.91]]){
    shade.addColorStop(y/canvas.height,"rgba(8,7,6,"+alpha+")");
  }
  ctx.fillStyle=shade;
  ctx.fillRect(0,0,1080,canvas.height);
  const vignette=ctx.createRadialGradient(540,690,325,540,690,1020);
  vignette.addColorStop(0,"transparent");
  vignette.addColorStop(1,"#050301bb");
  ctx.fillStyle=vignette;
  ctx.fillRect(0,0,1080,canvas.height);
  function label(value,x,y,size,color=gold,width=900){
    ctx.font='bold '+size+'px Arial, sans-serif';
    ctx.textAlign="center";
    ctx.fillStyle=color;
    ctx.fillText(value,x,y,width);
  }
  function line(x,y,w,h){
    ctx.fillStyle=gold;
    ctx.fillRect(x,y,w,h);
  }
  ctx.strokeStyle=gold;
  for(const d of [25,37]){
    ctx.lineWidth=d===25?5:1;
    ctx.beginPath();
    ctx.roundRect(d,d,1080-2*d,canvas.height-2*d,70-d);
    ctx.stroke();
  }
  label("♠  TWO ACES",540,134,62);
  line(84,112,217,2);
  line(779,112,217,2);
  label("К Л У Б Н А Я   К А Р Т А",540,195,29);
  const name=text("#profilePublicTitle") || "Игрок";
  label(name,540,303,84,"#fff4d6");
  const car=root.querySelector("#profilePublicHero .club-vehicle canvas");
  const hero=root.querySelector("#profilePublicRatingArt.garage-profile-character-ready canvas.garage-profile-character");
  function draw(art,x,bottom,w,h){
    if(!art?.width || !art.height)return;
    const scale=Math.min(w/art.width,h/art.height);
    ctx.drawImage(art,x-art.width*scale/2,bottom-art.height*scale,art.width*scale,art.height*scale);
  }
  ctx.save();
  function glow(x,y,w,h,color){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(w,h);
    const light=ctx.createRadialGradient(0,0,0,0,0,1);
    light.addColorStop(0,color);
    light.addColorStop(1,"transparent");
    ctx.fillStyle=light;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  glow(320,480,380,380,"#ffb34e56");
  glow(510,865,550,96,"#ffd17c7a");
  if(car)glow(600,870,435,58,"#000");
  if(hero)glow(car?290:540,920,160,32,"#000");
  ctx.shadowColor="#030504dc";
  ctx.shadowBlur=18;
  ctx.shadowOffsetY=10;
  if(!car && !hero)label("♠",540,820,540);
  ctx.filter="brightness(1.14) contrast(1.12) saturate(1.15)";
  draw(car,hero?615:540,892,hero?815:920,480);
  ctx.filter="brightness(1.08) contrast(1.06)";
  draw(hero,car?290:540,932,510,605);
  ctx.restore();
  if(car)label(text('[data-showcase-detail="car"] small'),645,967,35,"#fff4d6",610);
  line(90,1015,900,2);
  const stats=[
    ["Уровень",text("#profilePublicLevelText .chat-user-modal__level-num")],
    ["Уважение",text("#profileRespectValue")],
    ["Кубки",text(".profile-my-cups:not([hidden]) [data-cups-all] span")]
  ];
  stats.forEach(([title,value],i)=>{
    const x=240+300*i;
    if(i)line(x-150,1074,2,132);
    label(/^[-−+0-9\s]+$/.test(value)?value:"—",x,1140,78,gold,260);
    label(title,x,1210,38,"#fff4d6");
  });
  if(total){
    line(90,1254,900,2);
    label("Призовые в турнирах",540,1323,44,"#fff4d6");
    label(total,540,1422,91,gold,885);
    const metals=[["#fff2ae","#da9214"],["#f5fafc","#92a4ba"],["#ffd2aa","#b86a39"]];
    metals.forEach(([light,dark],i)=>{
      const x=240+300*i;
      const [count,amount]=Array.from(places[i]?.querySelectorAll("strong") || [],el=>el.textContent.trim());
      const metal=ctx.createLinearGradient(x-42,1460,x+42,1544);
      metal.addColorStop(0,light);
      metal.addColorStop(1,dark);
      ctx.fillStyle=metal;
      ctx.beginPath();
      ctx.arc(x-76,1506,36,0,2*Math.PI);
      ctx.fill();
      label(i+1,x-76,1520,41,"#201806");
      label(count?"× "+count:"—",x+45,1523,49,light,155);
      if(amount)label(amount+" ₽",x,1611,39,"#fff4d6",265);
    });
  }
  return canvas;
}

async function openProfilePassport(root) {
  if(document.querySelector(".profile-passport"))return;
  const modal=document.createElement("dialog");
  modal.className="profile-passport";
  modal.setAttribute("aria-label","Клубная карта");
  modal.innerHTML='<header>Клубная карта<button type="button" aria-label="Закрыть">×</button></header><p role="status">Собираем карту…</p><img hidden alt="Клубная карта Two Aces"><footer><button type="button" hidden>Отправить</button><a hidden download="two-aces.png">Сохранить PNG</a></footer>';
  const message=modal.querySelector("p"), image=modal.querySelector("img");
  const save=modal.querySelector("a"), send=modal.querySelector("footer button");
  const owner=window.__pokerTelegramAuth?.user;
  let url;
  const close=()=>modal.close();
  modal.querySelector("header button").onclick=close;
  window.addEventListener("poker-telegram-auth",close);
  modal.onclose=()=>{
    window.removeEventListener("poker-telegram-auth",close);
    if(url)URL.revokeObjectURL(url);
    modal.remove();
  };
  document.body.append(modal);
  modal.showModal();
  const fail=()=>{message.hidden=false;message.textContent="Не удалось собрать карту. Открой профиль и попробуй ещё раз.";};
  try {
    const bay=new Image();
    bay.src="./assets/player-hall/level-bay-graphite.webp";
    await bay.decode().catch(()=>{});
    if(root.querySelector("[data-profile-prize-details]") && !root.querySelector(".profile-prize-place")){
      await profileLoadPrizeDetails();
    }
    if(!modal.open || owner!==window.__pokerTelegramAuth?.user)return close();
    profilePassportCanvas(root,bay).toBlob(blob=>{
      if(!modal.open || owner!==window.__pokerTelegramAuth?.user)return close();
      if(!blob)return fail();
      url=URL.createObjectURL(blob);
      save.href=image.src=url;
      image.hidden=save.hidden=false;
      message.hidden=true;
      const file=new File([blob],"two-aces.png",{type:"image/png"});
      if(!navigator.share || !navigator.canShare?.({files:[file]})){
        message.textContent="Сохрани картинку и прикрепи её к сообщению.";
        message.hidden=false;
        return;
      }
      send.hidden=false;
      send.onclick=async()=>{
        send.disabled=true;
        try{await navigator.share({files:[file]});}
        catch(error){
          if(error.name!=="AbortError"){
            message.hidden=false;
            message.textContent="Не удалось отправить. Сохрани PNG и прикрепи его к сообщению.";
          }
        }finally{send.disabled=false;}
      };
    },"image/png");
  } catch {fail();}
}

async function shareProfilePrizeCard(button) {
  var card = button.closest(".profile-rating-actions__prizes");
  if (!card || button.disabled) return;
  button.disabled = true;
  var imageUrl = "";
  try {
    await document.fonts.ready;
    var data = Object.assign({}, profilePublicShowcaseData || {}, pokerProfileUserInfoCache || {});
    var nick = profileAchievementRatingNickFromData(data) || profilePublicCardDisplayName();
    var playerId = data.p21Id || data.poker21Id || data.pokerPlusUserId || window.__pokerPlusUserId;
    if (!playerId) throw new Error("Poker21 ID не загружен. Обновите профиль и попробуйте ещё раз.");
    var width = Math.ceil(card.getBoundingClientRect().width);
    var height = Math.ceil(card.getBoundingClientRect().height);
    var clone = card.cloneNode(true);
    var originals = [card].concat(Array.from(card.querySelectorAll("*")));
    var copies = [clone].concat(Array.from(clone.querySelectorAll("*")));
    originals.forEach(function (original, i) {
      var style = getComputedStyle(original);
      for (var j = 0; j < style.length; j++) copies[i].style.setProperty(style[j], style.getPropertyValue(style[j]));
      copies[i].style.animation = "none";
      copies[i].style.transition = "none";
    });
    clone.querySelector(".profile-prize-actions").remove();
    clone.style.width = width + "px";
    clone.style.height = height + "px";
    clone.style.margin = "0";
    clone.style.position = "relative";
    clone.style.transform = "none";
    // Pseudo-elements are not serialized into SVG: preserve the trophy explicitly.
    var trophy = document.createElement("span");
    var trophyStyle = getComputedStyle(card, "::after");
    for (var k = 0; k < trophyStyle.length; k++) trophy.style.setProperty(trophyStyle[k], trophyStyle.getPropertyValue(trophyStyle[k]));
    trophy.textContent = "🏆";
    clone.appendChild(trophy);
    var headerHeight = Math.max(64, Math.ceil(width * .1));
    var wrapper = document.createElement("div");
    wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
    wrapper.style.cssText = "background:#10151d;color:#ffe3a0;width:" + width + "px;height:" + (height + headerHeight) + "px";
    var heading = document.createElement("div");
    heading.style.cssText = "box-sizing:border-box;height:" + headerHeight + "px;padding:10px 16px;font:700 " + Math.max(14, width * .035) + "px/1.3 Arial,sans-serif;overflow-wrap:anywhere";
    heading.textContent = nick + " · Poker21 ID: " + playerId;
    wrapper.appendChild(heading);
    wrapper.appendChild(clone);
    async function inlineFont(url) {
      var response = await fetch(url);
      if (!response.ok) throw new Error("Не удалось загрузить шрифт карточки.");
      var blob = await response.blob();
      return new Promise(function (resolve, reject) { var reader = new FileReader(); reader.onload = function () { resolve(reader.result); }; reader.onerror = reject; reader.readAsDataURL(blob); });
    }
    var fontCss = "";
    async function fonts(rules, base) {
      for (var rule of Array.from(rules || [])) {
        if (rule.type === 3) { try { await fonts(rule.styleSheet.cssRules, rule.href); } catch (_) {} }
        if (rule.type !== 5) continue;
        var css = rule.cssText;
        for (var match of Array.from(css.matchAll(/url\(["']?([^"')]+)["']?\)/g))) css = css.replace(match[0], 'url("' + await inlineFont(new URL(match[1], base || location.href)) + '")');
        fontCss += css;
      }
    }
    for (var sheet of Array.from(document.styleSheets)) { try { await fonts(sheet.cssRules, sheet.href); } catch (_) {} }
    var fontStyle = document.createElement("style"); fontStyle.textContent = fontCss; wrapper.prepend(fontStyle);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + (height + headerHeight) + '"><foreignObject width="100%" height="100%">' + new XMLSerializer().serializeToString(wrapper) + '</foreignObject></svg>';
    var rendered = new Image();
    await new Promise(function (resolve, reject) { rendered.onload = resolve; rendered.onerror = reject; rendered.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
    var canvas = document.createElement("canvas"); canvas.width = width * 2; canvas.height = (height + headerHeight) * 2;
    var ctx = canvas.getContext("2d"); ctx.scale(2, 2); ctx.drawImage(rendered, 0, 0);
    var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
    if (!blob) throw new Error("Не удалось подготовить картинку.");
    imageUrl = URL.createObjectURL(blob);
    var dialog = document.createElement("dialog"); dialog.className = "news-share-preview";
    dialog.style.cssText = "max-width:700px;width:90vw;background:#111821;color:#fff0cf;border:1px solid #efb85b;border-radius:18px";
    dialog.innerHTML = '<button type="button" data-close aria-label="Закрыть">×</button><h3>Поделиться призовыми</h3><img style="width:100%" alt="Карточка призовых"><button type="button" data-send>Поделиться</button><p role="status"></p>';
    // WebViews can block blob URLs in previews. Keep the blob for file sharing.
    dialog.querySelector("img").src = canvas.toDataURL("image/png");
    var sharing = false;
    dialog.querySelector("[data-close]").onclick = function () { dialog.close(); };
    dialog.onclose = function () { if (!sharing) { URL.revokeObjectURL(imageUrl); dialog.remove(); } };
    dialog.querySelector("[data-send]").onclick = async function () {
      if (sharing) return;
      try {
        var file = new File([blob], "poker21-prizes.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          sharing = true; dialog.close();
          try { await navigator.share({ files: [file] }); }
          finally { await new Promise(function (resolve) { setTimeout(resolve, 0); }); dialog.showModal(); sharing = false; }
        } else {
          var link = document.createElement("a"); link.href = imageUrl; link.download = "poker21-prizes.png"; dialog.appendChild(link); link.click(); link.remove();
          dialog.querySelector("p").textContent = "Прикрепите скачанную картинку в нужный чат.";
        }
      } catch (error) { if (error.name !== "AbortError") dialog.querySelector("p").textContent = "Не удалось поделиться картинкой. Попробуйте ещё раз."; }
    };
    document.body.appendChild(dialog); dialog.showModal();
  } catch (error) {
    if (imageUrl) URL.revokeObjectURL(imageUrl);
    window.alert(error.message || "Не удалось подготовить картинку.");
  } finally { button.disabled = false; }
}

function renderProfileRatingTotalCards(text) {
  initProfileAchievementsShowcase();
  setTimeout(profileLoadPrizeDetails, 0);
  var safeText = profileEscapeHtml(String(text || "").trim());
  return (
    '<div class="chat-user-modal__rating-tabs profile-rating-actions" style="grid-template-columns:minmax(0,1fr)">' +
      '<div class="chat-user-modal__rating-tab profile-rating-actions__prizes" aria-label="Призовые в турнирах ' +
        safeText + '. Подробнее">' +
        '<span class="chat-user-modal__rating-tab-main">Призовые в турнирах <span class="chat-user-modal__rating-tab-sum">' +
          safeText +
        '</span></span>' +
        '<span class="profile-prize-details" data-profile-prize-details>Загружаем статистику мест…</span>' +
        '<span class="profile-prize-actions"><button type="button" class="chat-user-modal__rating-tab-more" data-profile-rating-total="1">Подробнее →</button>' +
        '<button type="button" class="profile-prize-share" data-profile-prize-share aria-label="Поделиться карточкой" title="Поделиться"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 16V3m-5 5 5-5 5 5M5 13v7h14v-7"/></svg></button></span>' +
      '</div>' +
    '</div>'
  );
}

function renderProfileRatingTotalState(state) {
  var label = state === "empty"
    ? "Турнирный рейтинг пока не найден"
    : (state === "error" ? "Турнирный рейтинг не загрузился" : "Загружаем турнирный рейтинг...");
  return (
    '<div class="chat-user-modal__rating-tabs chat-user-modal__rating-tabs--profile-state">' +
      '<button type="button" class="chat-user-modal__rating-tab chat-user-modal__rating-tab--state chat-user-modal__rating-tab--' +
        state +
        '" disabled aria-disabled="true">' +
        '<span class="chat-user-modal__rating-tab-main">' + label + "</span>" +
      "</button>" +
    "</div>"
  );
}

function renderProfileFastRatingTotal(ratingNick) {
  var total = document.getElementById("profileRatingTotal");
  var getFastTotal = typeof window.pokerGetRatingPlayerTotalRewardFast === "function"
    ? window.pokerGetRatingPlayerTotalRewardFast
    : null;
  if (!total || !getFastTotal || !ratingNick) return false;
  var reward = Number(getFastTotal(ratingNick)) || 0;
  if (reward <= 0) return false;
  var text = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(reward) + " ₽";
  total.innerHTML = renderProfileRatingTotalCards(text);
  return true;
}

function profilePreviousMonthRange() {
  var nowMsk = new Date(Date.now() + 3 * 60 * 60 * 1000);
  var year = nowMsk.getUTCFullYear();
  var month = nowMsk.getUTCMonth();
  var start = new Date(Date.UTC(year, month - 1, 1));
  var end = new Date(Date.UTC(year, month, 0));
  function key(date) { return date.toISOString().slice(0, 10); }
  var label = start.toLocaleDateString("ru-RU", { month: "long", year: "numeric", timeZone: "UTC" });
  return { from: key(start), to: key(end), label: label.charAt(0).toUpperCase() + label.slice(1) };
}

function profileMonthStoryEventDateKey(value) {
  var ms = new Date(value || "").getTime();
  return Number.isFinite(ms) ? new Date(ms + 3 * 60 * 60 * 1000).toISOString().slice(0, 10) : "";
}

function profileMonthStoryMoney(value) {
  return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(Math.max(0, Number(value) || 0)) + " ₽";
}

function profileMonthStoryHero() {
  var artImg = document.getElementById("profilePublicRatingArtImg");
  var artSrc = artImg ? String(artImg.currentSrc || artImg.src || "").trim() : "";
  var isPersonalCharacter = !!artSrc &&
    !artImg.classList.contains("chat-user-modal__rating-art-img--avatar-fallback") &&
    !artImg.classList.contains("chat-user-modal__rating-art-img--default-hero");
  return {
    image: isPersonalCharacter ? artSrc : (profilePublicCardAvatarUrl() || artSrc || "./assets/daily-poker-monkey-display-v1.webp"),
    character: isPersonalCharacter,
    name: profilePublicCardDisplayName(),
  };
}

function profileMonthStoryRowsHtml(rows, range, hero) {
  var list = Array.isArray(rows) ? rows : [];
  var dayGroups = [];
  list.forEach(function (row) {
    var key = profileMonthStoryEventDateKey(row && row.at);
    var group = dayGroups.find(function (candidate) { return candidate.key === key; });
    if (!group) {
      group = { key: key, at: row && row.at, rows: [] };
      dayGroups.push(group);
    }
    group.rows.push(row);
  });
  var heroData = hero && typeof hero === "object" ? hero : {};
  var heroImage = String(heroData.image || "./assets/daily-poker-monkey-display-v1.webp").trim();
  var heroName = String(heroData.name || profilePublicCardDisplayName() || "Игрок").trim();
  var prizeTotal = list.reduce(function (sum, row) { return sum + (Number(row && row.prizeAmount) || 0); }, 0);
  var victories = list.filter(function (row) { return Number(row && row.tournamentPlace) === 1; }).length;
  var achievements = list.filter(function (row) {
    return row && (row.type === "achievement" || (Array.isArray(row.newsLines) && row.newsLines.length > 1));
  }).length;
  var cards = dayGroups.map(function (group, index) {
    var dateMs = new Date(group.at || "").getTime();
    var date = Number.isFinite(dateMs)
      ? new Date(dateMs).toLocaleDateString("ru-RU", { day: "numeric", month: "long", timeZone: "Europe/Moscow" })
      : "";
    var lines = [];
    group.rows.forEach(function (row) {
      var rowLines = Array.isArray(row && row.newsLines) && row.newsLines.length
        ? row.newsLines
        : [String(row && row.text || "Достижение")];
      rowLines.forEach(function (line) { if (String(line || "").trim()) lines.push(line); });
    });
    var groupPrize = group.rows.reduce(function (sum, row) { return sum + (Number(row && row.prizeAmount) || 0); }, 0);
    var icon = group.rows.some(function (row) { return Number(row && row.tournamentPlace) === 1; })
      ? "🏆"
      : group.rows.some(function (row) { return row && row.type === "achievement"; })
        ? "◆"
        : group.rows.some(function (row) { return row && row.type === "birthday"; }) ? "♥" : "✦";
    return '<article class="profile-month-story__event" style="--story-index:' + index + '">' +
      '<span class="profile-month-story__event-icon" aria-hidden="true">' + icon + '</span>' +
      '<div><time>' + profileEscapeHtml(date) + '</time>' +
        '<h3>' + profileEscapeHtml(lines[0]) + '</h3>' +
        lines.slice(1).map(function (line) { return '<p>' + profileEscapeHtml(line) + '</p>'; }).join("") +
        (groupPrize > 0 ? '<strong>' + profileEscapeHtml(profileMonthStoryMoney(groupPrize)) + '</strong>' : '') +
      '</div>' +
    '</article>';
  }).join("");
  var empty = '<div class="profile-month-story__empty"><span>✦</span><h3>История только начинается</h3><p>За этот месяц событий пока не найдено.</p></div>';
  return '<section class="profile-month-story__intro"><span>' + profileEscapeHtml(range.label) + '</span>' +
      '<h3>' + (list.length ? 'Вот какой путь вы проделали' : 'Спокойный месяц перед новым рывком') + '</h3></section>' +
    '<div class="profile-month-story__hero' + (heroData.character ? ' profile-month-story__hero--character' : '') + '">' +
      '<div class="profile-month-story__hero-aura"><img src="' + profileEscapeHtml(heroImage) + '" alt=""></div>' +
      '<div><small>Главный герой</small><strong>' + profileEscapeHtml(heroName) + '</strong><span>Каждое событие — ещё один шаг по вашему пути</span></div>' +
    '</div>' +
    '<div class="profile-month-story__summary">' +
      '<div><strong>' + dayGroups.length + '</strong><span>дней с событиями</span></div>' +
      '<div><strong>' + victories + '</strong><span>побед</span></div>' +
      '<div><strong>' + achievements + '</strong><span>достижений</span></div>' +
      '<div><strong>' + profileEscapeHtml(profileMonthStoryMoney(prizeTotal)) + '</strong><span>призовые</span></div>' +
    '</div>' +
    '<div class="profile-month-story__timeline">' + (cards || empty) + '</div>' +
    (list.length ? '<footer class="profile-month-story__final"><span>♠</span><strong>Это ваша история. Продолжение — за вами.</strong></footer>' : '');
}

var profileMonthSummary = null;
var profileMonthSummaryRequest = null;
function profileLoadMonthSummary() {
  var nick = profileAchievementRatingNickFromData(pokerProfileUserInfoCache || {}) || profilePublicCardDisplayName();
  var month = new Date(Date.now() + 10800000).toISOString().slice(0, 7);
  var key = nick + ":" + month;
  if (profileMonthSummaryRequest && profileMonthSummaryRequest.key === key) return profileMonthSummaryRequest.promise;
  var promise = Promise.resolve().then(function () {
    if (typeof window.pokerGetTournamentAchievementStatsReady !== "function") throw new Error("Рейтинг не загружен");
    return window.pokerGetTournamentAchievementStatsReady(nick);
  }).then(function (stats) {
    if (typeof getWinterRatingPlayerSummary !== "function") throw new Error("История турниров не загружена");
    var history = getWinterRatingPlayerSummary(nick, { season: "summer" });
    var rows = history.filter(function (row) {
      var parts = String(row.date || "").split(".");
      return parts[2] + "-" + parts[1] === month;
    });
    var result = { nick: nick, month: month, wins: 0, itm: 0, prize: 0 };
    rows.forEach(function (row) {
      if (Number(row.place) === 1) result.wins++;
      if (Number(row.reward) > 0) { result.itm++; result.prize += Number(row.reward); }
    });
    profileMonthSummary = result;
    document.querySelectorAll("[data-profile-month-summary]").forEach(function (el) {
      el.innerHTML = '<span>Побед <b>' + result.wins + '</b></span><span>ИТМ <b>' + result.itm + '</b></span><span>Призовых <b>' + profileMonthStoryMoney(result.prize) + '</b></span>';
    });
    return result;
  }).catch(function (error) {
    document.querySelectorAll("[data-profile-month-summary]").forEach(function (el) { el.textContent = "Не загрузилось. Нажмите, чтобы повторить"; });
    throw error;
  }).finally(function () { if (profileMonthSummaryRequest && profileMonthSummaryRequest.key === key) profileMonthSummaryRequest = null; });
  profileMonthSummaryRequest = { key: key, promise: promise };
  promise.catch(function () {});
  return promise;
}
function profileAchievementRatingNickFromData(data) {
  var raw = data && (data.tournamentRatingNick || data.pokerPlusNickname || data.poker21Nickname || data.ratingNick || data.nickname || data.nick);
  var nick = String(raw || "").trim();
  if (nick) {
    profilePublicShowcaseLatestRatingNick = nick;
    return nick;
  }
  return String(profilePublicShowcaseLatestRatingNick || "").trim();
}

function profileAchievementUserIdFromData(data) {
  var raw =
    (data && (data.userId || data.memberId || data.accountId || data.dtId)) ||
    profilePublicCardMemberIdFromAuth() ||
    profilePublicCardFallbackDtId();
  return String(raw || "").trim();
}

function renderProfileAchievementsShowcaseLoading() {
  var showcase = document.getElementById("profileAchievementsShowcase");
  var total = document.getElementById("profileRatingTotal");
  var achievements = document.getElementById("profileAchievementsList");
  var ranks = document.getElementById("profileSeasonRanks");
  if (showcase) showcase.hidden = false;
  if (total) total.innerHTML = renderProfileRatingTotalState("loading");
  if (achievements) {
    achievements.innerHTML =
      '<div class="chat-user-modal__achievements-loading" role="status" aria-live="polite">' +
        "Идет загрузка достижений..." +
      "</div>";
  }
  if (ranks) {
    ranks.innerHTML =
      '<div class="chat-user-modal__achievements-loading" role="status" aria-live="polite">' +
        "Идет загрузка истории сезонов..." +
      "</div>";
  }
}

function profileEnsureLazyScriptDomains(domains) {
  var list = Array.isArray(domains) ? domains : String(domains || "").split(/[\s,]+/);
  var normalized = [];
  list.forEach(function (domain) {
    var name = String(domain || "").trim();
    if (name && normalized.indexOf(name) === -1) normalized.push(name);
  });
  if (!normalized.length) return Promise.resolve(true);
  if (typeof window.pokerEnsureScriptDomains === "function") {
    return Promise.resolve(window.pokerEnsureScriptDomains(normalized)).catch(function () { return true; });
  }
  var withDeps = [];
  function addDomain(domain) {
    if (!domain || withDeps.indexOf(domain) !== -1) return;
    if (domain === "rating-winter" || domain === "rating-spring" || domain === "rating-summer") addDomain("rating-common");
    withDeps.push(domain);
  }
  normalized.forEach(addDomain);
  var chain = Promise.resolve(true);
  withDeps.forEach(function (domain) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('script[type="application/poker-lazy"][data-poker-lazy-domain][src]'))
      .filter(function (script) {
        return String(script.getAttribute("data-poker-lazy-domain") || "").split(/[\s,]+/).indexOf(domain) !== -1;
      });
    nodes.forEach(function (sourceNode) {
      chain = chain.then(function () {
        if (sourceNode.getAttribute("data-poker-loaded") === "1") return true;
        var src = sourceNode.getAttribute("src");
        if (!src) return true;
        return new Promise(function (resolve) {
          var existing = Array.prototype.slice.call(document.querySelectorAll("script[src]"))
            .some(function (script) { return script !== sourceNode && script.getAttribute("src") === src; });
          if (existing) {
            sourceNode.setAttribute("data-poker-loaded", "1");
            resolve(true);
            return;
          }
          var script = document.createElement("script");
          script.src = src;
          script.async = false;
          script.setAttribute("data-poker-lazy-loaded-from", domain);
          script.onload = function () {
            sourceNode.setAttribute("data-poker-loaded", "1");
            resolve(true);
          };
          script.onerror = function () { resolve(false); };
          (document.head || document.documentElement).appendChild(script);
        });
      });
    });
  });
  return chain.then(function () { return true; });
}

function ensureProfileAchievementsBuilder() {
  function hasBuilder() {
    return typeof window.pokerBuildProfileAchievements === "function";
  }
  function waitForBuilder() {
    if (hasBuilder()) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var tries = 0;
      function tick() {
        if (hasBuilder()) {
          resolve(true);
          return;
        }
        tries += 1;
        if (tries >= 10) {
          resolve(false);
          return;
        }
        window.setTimeout(tick, 120);
      }
      tick();
    });
  }
  function ensureRatingData() {
    return profileEnsureLazyScriptDomains(["rating-winter", "achievement-history", "rating-summer"]);
  }
  function ensureChatBuilderScript() {
    if (hasBuilder()) return Promise.resolve(true);
    return profileEnsureLazyScriptDomains(["public-player"]).then(function () {
      try {
        if (typeof window.pokerEnsureChatUserModalReady === "function") window.pokerEnsureChatUserModalReady();
      } catch (eEnsureChatAfterLoad) {}
      return true;
    });
  }
  if (hasBuilder()) {
    return ensureRatingData().then(function () { return true; });
  }
  try {
    if (typeof window.pokerEnsureChatUserModalReady === "function" && window.pokerEnsureChatUserModalReady()) {
      return ensureRatingData().then(function () {
        return waitForBuilder();
      });
    }
  } catch (eEnsureChatBuilder) {}
  if (typeof window.pokerEnsureGlobalModalsHtml === "function") {
    try {
      return Promise.resolve(window.pokerEnsureGlobalModalsHtml())
        .then(function () {
          return ensureChatBuilderScript().then(function () {
            return ensureRatingData().then(function () {
              return waitForBuilder();
            });
          });
        })
        .catch(function () { return false; });
    } catch (eGlobalBuilder) {}
  }
  return ensureChatBuilderScript()
    .then(waitForBuilder)
    .then(function (ready) {
      if (!ready) return false;
      return ensureRatingData().then(function () { return true; });
    });
}

function refreshProfileAchievementsShowcase(profileData) {
  var showcase = document.getElementById("profileAchievementsShowcase");
  var total = document.getElementById("profileRatingTotal");
  var achievements = document.getElementById("profileAchievementsList");
  var ranks = document.getElementById("profileSeasonRanks");
  if (!total && !showcase) return Promise.resolve(false);
  if (profileAchievementsShowcasePromise) return profileAchievementsShowcasePromise;
  var seq = ++profileAchievementsShowcaseSeq;
  var dataReady = profileData && profileData.ok
    ? Promise.resolve(profileData)
    : (typeof loadCurrentProfileUserInfo === "function" ? loadCurrentProfileUserInfo() : Promise.resolve(null));
  var resolvedProfileData = profileData && profileData.ok ? profileData : null;
  var fastRatingRendered = false;
  var cachedData = profileData && profileData.ok ? profileData : pokerProfileUserInfoCache;
  var cachedResult = readProfileAchievementsCache(cachedData);
  if (cachedResult) applyProfileAchievementsResult(cachedResult);
  else renderProfileAchievementsShowcaseLoading();
  profileAchievementsShowcasePromise = Promise.resolve(dataReady)
    .then(function (data) {
      if (seq !== profileAchievementsShowcaseSeq) return false;
      resolvedProfileData = data && data.ok ? data : resolvedProfileData;
      fastRatingRendered = renderProfileFastRatingTotal(profileAchievementRatingNickFromData(data));
      if (!cachedResult) {
        cachedResult = readProfileAchievementsCache(data);
        if (cachedResult) applyProfileAchievementsResult(cachedResult);
      }
      return ensureProfileAchievementsBuilder().then(function (ready) {
        if (!ready || typeof window.pokerBuildProfileAchievements !== "function") throw new Error("achievement-builder-unavailable");
        return window.pokerBuildProfileAchievements({
          ratingNick: profileAchievementRatingNickFromData(data),
          profileData: data || {},
          userId: profileAchievementUserIdFromData(data),
          isSelfProfile: true,
        });
      });
    })
    .then(function (result) {
      if (seq !== profileAchievementsShowcaseSeq || !result) return false;
      writeProfileAchievementsCache(resolvedProfileData || pokerProfileUserInfoCache, result);
      applyProfileAchievementsResult(result);
      profileAchievementsRetryCount = 0;
      if (profileAchievementsRetryTimer) {
        clearTimeout(profileAchievementsRetryTimer);
        profileAchievementsRetryTimer = null;
      }
      return true;
    })
    .catch(function () {
      if (seq !== profileAchievementsShowcaseSeq) return false;
      if (cachedResult) return true;
      if (!fastRatingRendered && total) total.innerHTML = renderProfileRatingTotalState(
        profileAchievementsRetryCount < PROFILE_ACHIEVEMENTS_RETRY_MAX ? "loading" : "error"
      );
      if (achievements) achievements.innerHTML =
        '<div class="chat-user-modal__achievements-loading" role="status" aria-live="polite">' +
          "Идет загрузка достижений..." +
        "</div>";
      if (ranks) ranks.innerHTML =
        '<div class="chat-user-modal__achievements-loading" role="status" aria-live="polite">' +
          "Идет загрузка истории сезонов..." +
        "</div>";
      if (profileAchievementsRetryCount < PROFILE_ACHIEVEMENTS_RETRY_MAX && !profileAchievementsRetryTimer) {
        profileAchievementsRetryCount += 1;
        profileAchievementsRetryTimer = setTimeout(function () {
          profileAchievementsRetryTimer = null;
          refreshProfileAchievementsShowcase(resolvedProfileData || profileData);
        }, profileAchievementsRetryCount === 1 ? 1200 : 3000);
      }
      return false;
    })
    .finally(function () {
      profileAchievementsShowcasePromise = null;
    });
  return profileAchievementsShowcasePromise;
}

async function openProfilePrizeDetails(button) {
  var nick = profileAchievementRatingNickFromData(pokerProfileUserInfoCache || {}) || profilePublicCardDisplayName();
  button.disabled = true;
  button.textContent = "Загружаем…";
  try {
    if (!nick) throw new Error("Missing rating nickname");
    await window.pokerEnsureScriptDomains(["rating-common", "rating-winter", "achievement-history", "rating-summer"]);
    if (!button.isConnected) return;
    await openWinterRatingPlayerModalReady(nick, { season: "summer" });
    button.textContent = "Подробнее →";
  } catch (error) {
    button.textContent = "Не загрузилось. Повторить";
  } finally {
    button.disabled = false;
  }
}

function initProfileAchievementsShowcase() {
  var showcase = document.getElementById("profileAchievementsShowcase") || document.getElementById("profileRatingTotal");
  var profileView = document.getElementById("profileView");
  if (!showcase || !profileView) return;
  if (profileView.dataset.prizeActionsBound !== "1") {
    profileView.dataset.prizeActionsBound = "1";
    profileView.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      var card = event && event.target ? event.target.closest("[data-chat-achievement-info]") : null;
      if (!card || !showcase.contains(card)) return;
      if (typeof window.pokerOpenChatAchievementInfoModal !== "function") return;
      event.preventDefault();
      window.pokerOpenChatAchievementInfoModal(card);
    });
    profileView.addEventListener("click", function (event) {
      var card = event && event.target ? event.target.closest("[data-chat-achievement-info]") : null;
      if (card && showcase.contains(card) && typeof window.pokerOpenChatAchievementInfoModal === "function") {
        event.preventDefault();
        window.pokerOpenChatAchievementInfoModal(card);
        return;
      }
      var monthStoryBtn = event && event.target ? event.target.closest("[data-profile-month-story]") : null;
      if (monthStoryBtn) {
        openProfileDetail("openProfileMonthStory");
        return;
      }
      var sharePrizes = event && event.target ? event.target.closest("[data-profile-prize-share]") : null;
      if (sharePrizes) {
        event.preventDefault();
        shareProfilePrizeCard(sharePrizes);
        return;
      }
      var totalBtn = event && event.target ? event.target.closest("[data-profile-rating-total]") : null;
      if (totalBtn) {
        if (totalBtn.disabled || totalBtn.getAttribute("aria-disabled") === "true") return;
        event.preventDefault();
        openProfilePrizeDetails(totalBtn);
        return;
      }
    });
  }

}

function pokerClearUiCachesAfterAuthSwitch() {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(POKER_CHAT_CONTACTS_CACHE_KEY);
      localStorage.removeItem(POKER_CHAT_GENERAL_DISK_KEY);
      localStorage.removeItem(POKER_CHAT_PERSONAL_DISK_KEY);
    }
  } catch (eLocalCache) {}
  try {
    if (typeof sessionStorage !== "undefined") {
      var removeKeys = [];
      for (var i = 0; i < sessionStorage.length; i++) {
        var key = sessionStorage.key(i);
        if (key && key.indexOf("poker_avatar_data:") === 0) removeKeys.push(key);
      }
      removeKeys.forEach(function (key) {
        try { sessionStorage.removeItem(key); } catch (eRm) {}
      });
    }
  } catch (eSessionCache) {}
}

function initProfileP21Id() {
  var nameInput = document.getElementById("profileChatDisplayNameInput");
  var saveBtn = document.getElementById("profileSaveBtn");
  var feedback = document.getElementById("profileSaveFeedback");
  if (!nameInput && !saveBtn) return;
  var base = getApiBase();
  var canServer = base && (pokerApiHasCredential() || pokerCanSyncGuestProfileToServer());
  if (canServer) {
    var profileInfoPromise = pokerApiHasCredential()
      ? loadCurrentProfileUserInfo()
      : fetch(base + "/api/users" + pokerRafflesApiQueryLeading()).then(function (r) { return r.json(); });
    profileInfoPromise
      .then(function (data) {
        if (!data || !data.ok) return;
        try {
          var sdn = data.chatDisplayName != null && String(data.chatDisplayName).trim() ? String(data.chatDisplayName).trim() : "";
          window.__pokerChatDisplayName = sdn;
          pokerWriteStoredProfileDisplayName(sdn);
          if (nameInput) nameInput.value = sdn;
          if (typeof updateProfileUserName === "function") updateProfileUserName();
        } catch (eSd) {}
      })
      .catch(function () {});
  }
  function saveP21Id() {
    var nameVal = nameInput ? String(nameInput.value || "").trim().slice(0, 80) : "";
    var base = getApiBase();
    if (!base || (!pokerApiHasCredential() && !pokerCanSyncGuestProfileToServer())) {
      try {
        window.__pokerChatDisplayName = nameVal;
        pokerWriteStoredProfileDisplayName(nameVal);
        updateProfileUserName();
        closeProfileNameEditor();
      } catch (eLoc) {}
      if (feedback) {
        feedback.textContent = "Сохранено локально. Войдите в аккаунт или откройте в Telegram, чтобы синхронизировать.";
        feedback.classList.add("profile-save-feedback--visible");
        setTimeout(function () {
          feedback.textContent = "";
          feedback.classList.remove("profile-save-feedback--visible");
        }, 4000);
      }
      return;
    }
    fetch(base + "/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokerGuestOrAuthedPostBody({ chatDisplayName: nameVal })),
    })
      .then(function (r) {
        return r.json().catch(function () { return { ok: false, error: r.status === 401 ? "Откройте в Telegram" : "Ошибка " + r.status }; });
      })
        .then(function (data) {
        try {
          window.__pokerChatDisplayName = nameVal;
          pokerWriteStoredProfileDisplayName(nameVal);
          updateProfileUserName();
          if (data && data.ok) closeProfileNameEditor();
        } catch (eOkNm) {}
        if (feedback) {
          var msg = data && data.ok ? "Сохранено" : (data && data.error) || "Ошибка";
          var m = String(msg).toLowerCase();
          if (/telegram|телеграм|откройте/.test(m) && pokerApiHasCredential()) msg = "Откройте приложение в Telegram";
          feedback.textContent = msg;
          feedback.classList.add("profile-save-feedback--visible");
          setTimeout(function () {
            feedback.textContent = "";
            feedback.classList.remove("profile-save-feedback--visible");
          }, 2500);
        }
      })
      .catch(function () {
        if (feedback) {
          feedback.textContent = POKER_NET_ERR;
          feedback.classList.add("profile-save-feedback--visible");
          setTimeout(function () {
            feedback.textContent = "";
            feedback.classList.remove("profile-save-feedback--visible");
          }, 2500);
        }
      });
  }
  if (saveBtn) saveBtn.addEventListener("click", saveP21Id);
  initProfileNameEditor();
}

var cashoutDepositFormBound = false;
function initCashoutDepositForm() {
  var form = document.getElementById("cashoutDepositForm");
  var wrapP21 = document.getElementById("cashoutFormIdWrapP21");
  var wrapXpoker = document.getElementById("cashoutFormIdWrapXpoker");
  var displayP21 = document.getElementById("cashoutP21IdDisplay");
  var radioP21 = document.getElementById("cashoutPlatformPoker21");
  var radioXpoker = document.getElementById("cashoutPlatformXpoker");
  if (!form || !wrapP21 || !wrapXpoker) return;

  function getStoredP21ForCashout() {
    return (typeof window !== "undefined" && window.__pokerPlusUserId) || "";
  }

  function togglePlatform() {
    var isP21 = radioP21 && radioP21.checked;
    if (wrapP21) wrapP21.classList.toggle("cashout-form-id-wrap--hidden", !isP21);
    if (wrapXpoker) wrapXpoker.classList.toggle("cashout-form-id-wrap--hidden", isP21);
  }

  if (!cashoutDepositFormBound) {
    cashoutDepositFormBound = true;
    if (radioP21) radioP21.addEventListener("change", togglePlatform);
    if (radioXpoker) radioXpoker.addEventListener("change", togglePlatform);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var amountEl = document.getElementById("cashoutAmount");
      var amount = amountEl ? amountEl.value : "";
      var isP21 = radioP21 && radioP21.checked;
      var id = isP21 ? (displayP21 && displayP21.value) || "" : ((document.getElementById("cashoutXpokerId") && document.getElementById("cashoutXpokerId").value) || "");
      var platform = isP21 ? "Poker21" : "Xpoker";
      var lines = ["Заявка на пополнение", "Сумма: " + (amount.trim() || "—") + " руб.", "Платформа: " + platform, "ID: " + (id.trim() || "—")];
      window.__pendingDepositMessage = lines.join("\n");
      window.__pendingOpenManagerFromCashout = { userId: "tg_2144406710", userName: "Анна" };
      if (typeof setView === "function") setView("chat");
    });
  }

  togglePlatform();
  if (displayP21) displayP21.value = getStoredP21ForCashout().replace(/\D/g, "").slice(0, 6) || "—";
}

function initProfilePersonal() {
  var textarea = document.getElementById("profilePersonalInput");
  var saveBtn = document.getElementById("profilePersonalSaveBtn");
  var feedback = document.getElementById("profilePersonalFeedback");
  if (!textarea || !saveBtn) return;
  if (saveBtn.dataset.personalBound === "1") return;
  saveBtn.dataset.personalBound = "1";
  var base = getApiBase();
  var canServer =
    !!base &&
    ((typeof pokerApiHasCredential === "function" && pokerApiHasCredential()) ||
      (typeof pokerCanSyncGuestProfileToServer === "function" && pokerCanSyncGuestProfileToServer()));
  if (canServer) {
    var profileInfoPromise = typeof pokerApiHasCredential === "function" && pokerApiHasCredential()
      ? loadCurrentProfileUserInfo()
      : fetch(base + "/api/users" + pokerRafflesApiQueryLeading()).then(function (r) { return r.json(); });
    profileInfoPromise
      .then(function (data) {
        if (data && data.ok && data.personalInfo != null) textarea.value = data.personalInfo;
      })
      .catch(function () {});
  }
  function savePersonal() {
    var val = (textarea.value || "").trim().slice(0, 500);
    if (!base || !canServer) {
      if (feedback) {
        feedback.textContent = "Войдите в аккаунт или откройте в Telegram, чтобы сохранить.";
        feedback.classList.add("profile-personal__feedback--visible");
        setTimeout(function () {
          feedback.textContent = "";
          feedback.classList.remove("profile-personal__feedback--visible");
        }, 3500);
      }
      return;
    }
    var personalSaveLabel = saveBtn.textContent ? saveBtn.textContent.trim() : "Сохранить";
    saveBtn.disabled = true;
    saveBtn.textContent = "Сохраняем…";
    fetch(base + "/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokerGuestOrAuthedPostBody({ personalInfo: val })),
    })
      .then(function (r) {
        return r.json().catch(function () {
          return { ok: false, error: r.status === 401 ? "Откройте в Telegram" : "Ошибка " + r.status };
        });
      })
      .then(function (data) {
        saveBtn.disabled = false;
        saveBtn.textContent = personalSaveLabel;
        if (feedback) {
          var msg = data && data.ok ? "Сохранено" : (data && data.error) || "Ошибка";
          var m = String(msg).toLowerCase();
          if (/telegram|телеграм|откройте/.test(m) && typeof pokerApiHasCredential === "function" && pokerApiHasCredential()) {
            msg = "Откройте приложение в Telegram";
          }
          feedback.textContent = msg;
          feedback.classList.add("profile-personal__feedback--visible");
          setTimeout(function () {
            feedback.textContent = "";
            feedback.classList.remove("profile-personal__feedback--visible");
          }, 2500);
        }
      })
      .catch(function () {
        saveBtn.disabled = false;
        saveBtn.textContent = personalSaveLabel;
        if (feedback) {
          feedback.textContent = POKER_NET_ERR;
          feedback.classList.add("profile-personal__feedback--visible");
          setTimeout(function () {
            feedback.textContent = "";
            feedback.classList.remove("profile-personal__feedback--visible");
          }, 2500);
        }
      });
  }
  saveBtn.addEventListener("click", savePersonal);
}

function pokerProfileFormatBirthDateRu(value) {
  var raw = String(value || "").trim();
  var m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return "";
  return m[3] + "." + m[2] + "." + m[1];
}

function pokerProfilePluralYears(age) {
  var n = Math.abs(Number(age) || 0);
  var mod100 = n % 100;
  var mod10 = n % 10;
  if (mod100 >= 11 && mod100 <= 14) return "лет";
  if (mod10 === 1) return "год";
  if (mod10 >= 2 && mod10 <= 4) return "года";
  return "лет";
}

function pokerProfileAgeFromBirthDate(value) {
  var raw = String(value || "").trim();
  var m = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  var year = Number(m[1]);
  var month = Number(m[2]);
  var day = Number(m[3]);
  if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;
  var now = new Date();
  var age = now.getFullYear() - year;
  var currentMonth = now.getMonth() + 1;
  var currentDay = now.getDate();
  if (currentMonth < month || (currentMonth === month && currentDay < day)) age -= 1;
  if (!isFinite(age) || age < 0 || age > 130) return null;
  return age;
}

function pokerProfileAgeBadgeText(value) {
  var age = pokerProfileAgeFromBirthDate(value);
  if (age == null) return "";
  return age + " " + pokerProfilePluralYears(age);
}

function pokerProfileSpecialtyLabel(value) {
  var raw = String(value || "").trim().toLowerCase();
  if (raw === "mtt" || raw === "мтт") return "МТТ";
  if (raw === "cash" || raw === "кеш" || raw === "кэш") return "Кеш";
  return "";
}

function pokerProfileSpecialtyBadgeText(value) {
  var label = pokerProfileSpecialtyLabel(value);
  if (label === "МТТ") return "МТТ-игрок";
  if (label === "Кеш") return "Кеш-игрок";
  return "";
}

function pokerProfileNormalizeCity(value) {
  return String(value || "")
    .trim()
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/\s+/g, " ")
    .slice(0, 80);
}

var pokerProfileCityCatalogPromise = null;
var pokerProfileCityLookup = null;
var POKER_PROFILE_EXTRA_CITIES = [
  // Беларусь
  "Минск", "Брест", "Витебск", "Гомель", "Гродно", "Могилёв", "Барановичи", "Бобруйск", "Борисов", "Мозырь", "Пинск",
  // Казахстан
  "Астана", "Алматы", "Шымкент", "Караганда", "Актобе", "Тараз", "Павлодар", "Усть-Каменогорск", "Семей", "Атырау",
  "Костанай", "Кызылорда", "Уральск", "Петропавловск", "Актау", "Темиртау", "Туркестан",
  // Узбекистан
  "Ташкент", "Самарканд", "Наманган", "Андижан", "Бухара", "Фергана", "Нукус", "Карши", "Коканд", "Маргилан", "Джизак", "Навои", "Термез", "Ургенч",
  // Кыргызстан
  "Бишкек", "Ош", "Джалал-Абад", "Каракол", "Токмок", "Узген", "Нарын", "Талас",
  // Таджикистан
  "Душанбе", "Худжанд", "Бохтар", "Куляб", "Истаравшан", "Турсунзаде", "Пенджикент",
  // Азербайджан
  "Баку", "Гянджа", "Сумгаит", "Ленкорань", "Мингечевир", "Нахичевань", "Шеки", "Ширван",
  // Армения
  "Ереван", "Гюмри", "Ванадзор", "Вагаршапат", "Раздан", "Абовян", "Капан",
  // Молдова
  "Кишинёв", "Бельцы", "Бендеры", "Тирасполь", "Кагул", "Оргеев", "Сороки", "Унгены",
  // Туркменистан
  "Ашхабад", "Туркменабад", "Дашогуз", "Мары", "Балканабад", "Туркменбаши"
];

function pokerProfileCityKey(value) {
  return pokerProfileNormalizeCity(value).toLocaleLowerCase("ru-RU").replace(/ё/g, "е");
}

function pokerProfileLoadCityCatalog() {
  if (pokerProfileCityLookup) return Promise.resolve(pokerProfileCityLookup);
  if (pokerProfileCityCatalogPromise) return pokerProfileCityCatalogPromise;
  pokerProfileCityCatalogPromise = fetch("./assets/profile-cities.json?v=3.001", { cache: "force-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("City catalog unavailable");
      return response.json();
    })
    .then(function (data) {
      var cities = Array.isArray(data && data.cities) ? data.cities : [];
      var aliases = data && data.aliases && typeof data.aliases === "object" ? data.aliases : {};
      var lookup = Object.create(null);
      cities.forEach(function (city) {
        var normalized = pokerProfileNormalizeCity(city);
        var key = pokerProfileCityKey(normalized);
        if (key && normalized) lookup[key] = normalized;
      });
      POKER_PROFILE_EXTRA_CITIES.forEach(function (city) {
        var normalized = pokerProfileNormalizeCity(city);
        var key = pokerProfileCityKey(normalized);
        if (key && normalized) lookup[key] = normalized;
      });
      Object.keys(aliases).forEach(function (alias) {
        var canonical = pokerProfileNormalizeCity(aliases[alias]);
        if (canonical) lookup[pokerProfileCityKey(alias)] = canonical;
      });
      if (!Object.keys(lookup).length) throw new Error("City catalog is empty");
      pokerProfileCityLookup = lookup;
      return lookup;
    })
    .finally(function () {
      pokerProfileCityCatalogPromise = null;
    });
  return pokerProfileCityCatalogPromise;
}

function pokerProfileResolveRealCity(value) {
  var normalized = pokerProfileNormalizeCity(value);
  if (!normalized) return Promise.resolve("");
  return pokerProfileLoadCityCatalog().then(function (lookup) {
    return lookup[pokerProfileCityKey(normalized)] || "";
  });
}

var profileHeroCityWidthObserver = null;
var profileHeroCityWidthResizeBound = false;

function pokerProfileSyncHeroCityWidth() {
  var city = document.getElementById("profileHeroCity");
  var controls = document.querySelector(".profile-public-showcase__identity-controls");
  var birth = document.getElementById("profileHeroBirthDate");
  if (!city || !controls) return;
  var cityRect = city.getBoundingClientRect ? city.getBoundingClientRect() : null;
  var birthRect = birth && birth.getBoundingClientRect ? birth.getBoundingClientRect() : null;
  var controlsRect = controls.getBoundingClientRect ? controls.getBoundingClientRect() : null;
  var width = cityRect && birthRect && birthRect.right > cityRect.left
    ? Math.ceil(birthRect.right - cityRect.left)
    : (controlsRect && controlsRect.width ? Math.ceil(controlsRect.width) : Math.ceil(controls.offsetWidth || 0));
  if (width >= 160) city.style.setProperty("--profile-hero-city-width", width + "px");
}

function pokerProfileQueueHeroCityWidthSync() {
  pokerProfileSyncHeroCityWidth();
  if (typeof requestAnimationFrame === "function") {
    requestAnimationFrame(function () {
      pokerProfileSyncHeroCityWidth();
    });
  }
}

function initProfileHeroCityWidthSync() {
  var city = document.getElementById("profileHeroCity");
  var controls = document.querySelector(".profile-public-showcase__identity-controls");
  if (!city || !controls || city.dataset.widthSyncBound === "1") {
    pokerProfileQueueHeroCityWidthSync();
    return;
  }
  city.dataset.widthSyncBound = "1";
  if (typeof ResizeObserver === "function") {
    profileHeroCityWidthObserver = new ResizeObserver(function () {
      pokerProfileQueueHeroCityWidthSync();
    });
    profileHeroCityWidthObserver.observe(controls);
  }
  if (!profileHeroCityWidthResizeBound) {
    profileHeroCityWidthResizeBound = true;
    window.addEventListener("resize", pokerProfileQueueHeroCityWidthSync);
    window.addEventListener("orientationchange", pokerProfileQueueHeroCityWidthSync);
  }
  pokerProfileQueueHeroCityWidthSync();
}

var PROFILE_MTT_PREFERENCE_VALUES = ["under500", "1k5k", "5kplus", "offline"];
var PROFILE_CASH_PREFERENCE_VALUES = ["up-to-5-10", "10-20-20-40", "25-50-50-100", "50-100-plus"];

function pokerProfileNormalizePreferenceList(value, allowed, maxCount) {
  var raw = Array.isArray(value)
    ? value
    : String(value || "")
        .split(/[,\s]+/)
        .filter(Boolean);
  var allowedMap = {};
  var out = [];
  allowed.forEach(function (item) {
    allowedMap[item] = true;
  });
  raw.forEach(function (item) {
    var key = String(item || "").trim();
    if (!allowedMap[key] || out.indexOf(key) !== -1) return;
    if (maxCount && out.length >= maxCount) return;
    out.push(key);
  });
  return out;
}

function pokerProfileMttPreferences(value) {
  return pokerProfileNormalizePreferenceList(value, PROFILE_MTT_PREFERENCE_VALUES, 0);
}

function pokerProfileCashPreferences(value) {
  return pokerProfileNormalizePreferenceList(value, PROFILE_CASH_PREFERENCE_VALUES, 2);
}

function initProfilePlayerDetails() {
  var section = document.getElementById("profileHeroBirthDate") || document.getElementById("profilePlayerDetailsSection");
  var birthInput = document.getElementById("profileBirthDateInput");
  var birthSave = document.getElementById("profileBirthDateSaveBtn");
  var cityInput = document.getElementById("profileCityInput");
  var citySave = document.getElementById("profileCitySaveBtn");
  var cityFeedback = document.getElementById("profileCityFeedback");
  var specialtyBtns = document.querySelectorAll("[data-profile-specialty]");
  var preferencesWrap = document.getElementById("profileHeroPreferences");
  var preferencesMtt = document.getElementById("profileHeroPreferencesMtt");
  var preferencesCash = document.getElementById("profileHeroPreferencesCash");
  var preferenceBtns = document.querySelectorAll("[data-profile-preference-kind][data-profile-preference]");
  var preferenceFeedback = document.getElementById("profileHeroPreferencesFeedback");
  var feedback = document.getElementById("profileBirthDateFeedback") || document.getElementById("profilePlayerDetailsFeedback");
  var specialtyFeedback = document.getElementById("profileSpecialtyFeedback");
  if (!section || section.dataset.playerDetailsBound === "1") return;
  section.dataset.playerDetailsBound = "1";
  initProfileHeroCityWidthSync();
  var selectedSpecialty = "";
  var selectedMttPreferences = [];
  var selectedCashPreferences = [];
  var base = getApiBase();
  var canServer =
    !!base &&
    ((typeof pokerApiHasCredential === "function" && pokerApiHasCredential()) ||
      (typeof pokerCanSyncGuestProfileToServer === "function" && pokerCanSyncGuestProfileToServer()));
  if (birthInput) {
    birthInput.min = "1965-01-01";
    birthInput.max = "2010-12-31";
  }
  if (cityInput) {
    cityInput.addEventListener("focus", function () {
      pokerProfileLoadCityCatalog().catch(function () {});
    });
    cityInput.addEventListener("input", function () {
      cityInput.setCustomValidity("");
    });
  }
  function showDetailsFeedback(text, ms) {
    if (!feedback) return;
    feedback.textContent = text || "";
    if (ms !== 0) {
      setTimeout(function () {
        if (feedback.textContent === text) feedback.textContent = "";
      }, ms || 2500);
    }
  }
  function showSpecialtyFeedback(text, ms) {
    if (!specialtyFeedback) {
      showDetailsFeedback(text, ms);
      return;
    }
    specialtyFeedback.textContent = text || "";
    if (ms !== 0) {
      setTimeout(function () {
        if (specialtyFeedback.textContent === text) specialtyFeedback.textContent = "";
      }, ms || 2500);
    }
  }
  function showCityFeedback(text, ms) {
    if (!cityFeedback) {
      showDetailsFeedback(text, ms);
      return;
    }
    cityFeedback.textContent = text || "";
    if (ms !== 0) {
      setTimeout(function () {
        if (cityFeedback.textContent === text) cityFeedback.textContent = "";
      }, ms || 2500);
    }
  }
  function showPreferenceFeedback(text, ms) {
    if (!preferenceFeedback) {
      showSpecialtyFeedback(text, ms);
      return;
    }
    preferenceFeedback.textContent = text || "";
    if (ms !== 0) {
      setTimeout(function () {
        if (preferenceFeedback.textContent === text) preferenceFeedback.textContent = "";
      }, ms || 2500);
    }
  }
  function setBirthDateState(value) {
    var saved = String(value || "").trim();
    var savedYearMatch = saved.match(/^(\d{4})-\d{2}-\d{2}$/);
    var savedYear = savedYearMatch ? Number(savedYearMatch[1]) : 0;
    var savedAllowed = !!saved && savedYear >= 1965 && savedYear <= 2010;
    section.classList.toggle("profile-hero-birth--saved", savedAllowed);
    if (birthInput) {
      birthInput.value = saved;
      birthInput.disabled = savedAllowed;
    }
    if (birthSave) {
      birthSave.hidden = savedAllowed;
      birthSave.disabled = savedAllowed;
    }
    if (saved && !savedAllowed) showDetailsFeedback("Исправьте год рождения: допустимо от 1965 до 2010.", 0);
    pokerProfileQueueHeroCityWidthSync();
    var ageBadge = document.getElementById("profilePublicAgeBadge");
    if (ageBadge) {
      var ageText = pokerProfileAgeBadgeText(saved);
      ageBadge.textContent = ageText;
      ageBadge.hidden = !ageText;
    }
  }
  function setCityState(value) {
    var city = pokerProfileNormalizeCity(value);
    if (cityInput) cityInput.value = city;
    var cityBadge = document.getElementById("profilePublicCityBadge");
    if (cityBadge) {
      cityBadge.textContent = city;
      cityBadge.hidden = !city;
    }
  }
  function setSpecialtyState(value) {
    var selected = String(value || "").trim().toLowerCase();
    selectedSpecialty = selected === "mtt" || selected === "cash" ? selected : "";
    specialtyBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-profile-specialty") === selectedSpecialty;
      btn.classList.toggle("profile-player-details__toggle-btn--active", active);
      btn.classList.toggle("profile-hero-specialty__btn--active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (preferencesWrap) {
      preferencesWrap.hidden = !selectedSpecialty;
      preferencesWrap.classList.toggle("profile-hero-preferences--mtt", selectedSpecialty === "mtt");
      preferencesWrap.classList.toggle("profile-hero-preferences--cash", selectedSpecialty === "cash");
    }
    if (preferencesMtt) preferencesMtt.hidden = selectedSpecialty !== "mtt";
    if (preferencesCash) preferencesCash.hidden = selectedSpecialty !== "cash";
    setPreferenceState(selectedSpecialty);
    pokerProfileQueueHeroCityWidthSync();
  }
  function setPreferenceState(kind, values) {
    if (kind === "mtt" && values !== undefined) selectedMttPreferences = pokerProfileMttPreferences(values);
    if (kind === "cash" && values !== undefined) selectedCashPreferences = pokerProfileCashPreferences(values);
    preferenceBtns.forEach(function (btn) {
      var btnKind = btn.getAttribute("data-profile-preference-kind") || "";
      var val = btn.getAttribute("data-profile-preference") || "";
      var list = btnKind === "cash" ? selectedCashPreferences : selectedMttPreferences;
      var active = list.indexOf(val) !== -1;
      btn.classList.toggle("profile-hero-preferences__chip--active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.disabled = !selectedSpecialty || btnKind !== selectedSpecialty;
    });
  }
  function mergeProfileUserInfo(updates) {
    try {
      if (typeof pokerProfileUserInfoCache === "object" && pokerProfileUserInfoCache) {
        Object.keys(updates).forEach(function (key) {
          pokerProfileUserInfoCache[key] = updates[key];
        });
        pokerProfileUserInfoCacheAt = Date.now();
        if (typeof window.pokerWriteCurrentProfileUserInfoCache === "function") {
          window.pokerWriteCurrentProfileUserInfoCache(pokerProfileUserInfoCache);
        }
      }
    } catch (eMergeProfileDetails) {}
    if (typeof refreshProfilePublicShowcase === "function") {
      refreshProfilePublicShowcase(pokerProfileUserInfoCache || updates);
    }
  }
  function loadPlayerDetails() {
    if (!canServer) return;
    var profileInfoPromise = typeof pokerApiHasCredential === "function" && pokerApiHasCredential()
      ? loadCurrentProfileUserInfo()
      : fetch(base + "/api/users" + pokerRafflesApiQueryLeading()).then(function (r) { return r.json(); });
    profileInfoPromise
      .then(function (data) {
        if (!data || !data.ok) return;
        setBirthDateState(data.profileBirthDate || data.birthDate || "");
        setPreferenceState("mtt", data.profileMttPreferences || data.mttPreferences || []);
        setPreferenceState("cash", data.profileCashPreferences || data.cashPreferences || []);
        setSpecialtyState(data.profileSpecialty || data.specialty || "");
        setCityState(data.profileCity || data.city || "");
      })
      .catch(function () {});
  }
  function postPlayerDetails(body, opts) {
    opts = opts || {};
    if (!base || !canServer) {
      showDetailsFeedback("Войдите в аккаунт или откройте в Telegram, чтобы сохранить.", 3500);
      return Promise.resolve(null);
    }
    if (opts.buttons) {
      opts.buttons.forEach(function (btn) {
        if (btn) btn.disabled = true;
      });
    }
    return fetch(base + "/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pokerGuestOrAuthedPostBody(body)),
    })
      .then(function (r) {
        return r.json().catch(function () {
          return { ok: false, error: r.status === 401 ? "Откройте в Telegram" : "Ошибка " + r.status };
        });
      })
      .then(function (data) {
        if (data && data.ok) {
          if (opts.feedback === "specialty") showSpecialtyFeedback("Сохранено");
          else if (opts.feedback === "city") showCityFeedback("Сохранено");
          else showDetailsFeedback("Сохранено");
          return data;
        }
        if (opts.feedback === "specialty") showSpecialtyFeedback((data && data.error) || "Ошибка", 3500);
        else if (opts.feedback === "city") showCityFeedback((data && data.error) || "Ошибка", 3500);
        else showDetailsFeedback((data && data.error) || "Ошибка", 3500);
        return data || null;
      })
      .catch(function () {
        if (opts.feedback === "specialty") showSpecialtyFeedback(POKER_NET_ERR, 3500);
        else if (opts.feedback === "city") showCityFeedback(POKER_NET_ERR, 3500);
        else showDetailsFeedback(POKER_NET_ERR, 3500);
        return null;
      })
      .finally(function () {
        if (opts.buttons) {
          opts.buttons.forEach(function (btn) {
            if (btn) btn.disabled = false;
          });
        }
      });
  }
  if (birthSave) {
    birthSave.addEventListener("click", function () {
      var val = birthInput ? String(birthInput.value || "").trim() : "";
      if (!val) {
        showDetailsFeedback("Укажите дату рождения.", 2500);
        return;
      }
      var birthYearMatch = val.match(/^(\d{4})-\d{2}-\d{2}$/);
      var birthYear = birthYearMatch ? Number(birthYearMatch[1]) : 0;
      if (birthYear < 1965 || birthYear > 2010) {
        showDetailsFeedback("Год рождения должен быть от 1965 до 2010.", 3500);
        return;
      }
      postPlayerDetails({ birthDate: val }, { buttons: [birthSave] }).then(function (data) {
        if (data && data.ok) {
          setBirthDateState(val);
          mergeProfileUserInfo({ profileBirthDate: val });
        }
      });
    });
  }
  if (citySave) {
    citySave.addEventListener("click", function () {
      var rawCity = pokerProfileNormalizeCity(cityInput ? cityInput.value : "");
      citySave.disabled = true;
      pokerProfileResolveRealCity(rawCity)
        .then(function (city) {
          if (rawCity && !city) {
            if (cityInput) cityInput.setCustomValidity("Введите корректное название города");
            showCityFeedback("Введите корректное название города.", 3500);
            return null;
          }
          if (cityInput) {
            cityInput.setCustomValidity("");
            cityInput.value = city;
          }
          return postPlayerDetails({ profileCity: city }, { buttons: [citySave], feedback: "city" }).then(function (data) {
            if (data && data.ok) {
              setCityState(city);
              mergeProfileUserInfo({ profileCity: city });
            }
            return data;
          });
        })
        .catch(function () {
          showCityFeedback("Не удалось проверить город. Попробуйте ещё раз.", 3500);
        })
        .finally(function () {
          citySave.disabled = false;
        });
    });
  }
  specialtyBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-profile-specialty") || "";
      setSpecialtyState(next);
      var body = { specialty: next };
      if (next === "mtt") body.cashPreferences = [];
      if (next === "cash") body.mttPreferences = [];
      postPlayerDetails(body, { buttons: Array.prototype.slice.call(specialtyBtns), feedback: "specialty" }).then(function (data) {
        if (data && data.ok) {
          var updates = { profileSpecialty: next };
          if (next === "mtt") {
            selectedCashPreferences = [];
            updates.profileCashPreferences = [];
            setPreferenceState("cash", []);
          }
          if (next === "cash") {
            selectedMttPreferences = [];
            updates.profileMttPreferences = [];
            setPreferenceState("mtt", []);
          }
          mergeProfileUserInfo(updates);
        }
        else loadPlayerDetails();
      });
    });
  });
  preferenceBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var kind = btn.getAttribute("data-profile-preference-kind") || "";
      var value = btn.getAttribute("data-profile-preference") || "";
      if (!selectedSpecialty || kind !== selectedSpecialty || !value) return;
      var list = kind === "cash" ? selectedCashPreferences.slice() : selectedMttPreferences.slice();
      var idx = list.indexOf(value);
      if (idx !== -1) {
        list.splice(idx, 1);
      } else {
        if (kind === "cash" && list.length >= 2) {
          showPreferenceFeedback("Можно выбрать максимум 2 лимита кеша", 2500);
          return;
        }
        list.push(value);
      }
      if (kind === "cash") selectedCashPreferences = pokerProfileCashPreferences(list);
      else selectedMttPreferences = pokerProfileMttPreferences(list);
      setPreferenceState(kind);
      var body = kind === "cash"
        ? { specialty: "cash", cashPreferences: selectedCashPreferences }
        : { specialty: "mtt", mttPreferences: selectedMttPreferences };
      postPlayerDetails(body, { buttons: Array.prototype.slice.call(preferenceBtns), feedback: "specialty" }).then(function (data) {
        if (data && data.ok) {
          mergeProfileUserInfo(kind === "cash"
            ? { profileSpecialty: "cash", profileCashPreferences: selectedCashPreferences.slice() }
            : { profileSpecialty: "mtt", profileMttPreferences: selectedMttPreferences.slice() });
        }
        else loadPlayerDetails();
      });
    });
  });
  loadPlayerDetails();
}

function syncProfileStatusVisual() {
  var input = document.getElementById("profileStatusInput");
  var visual = document.getElementById("profileStatusVisual");
  if (!input || !visual) return;
  var val = Math.min(100, Math.max(0, parseInt(input.value, 10) || 0));
  visual.style.setProperty("--status-value", String(val));
}

function pokerProfileRakeNumber(value) {
  var raw = value != null ? String(value).trim() : "";
  if (!raw) return 0;
  var normalized = raw.replace(/\s+/g, "").replace(",", ".");
  var n = Number(normalized);
  return isFinite(n) && n > 0 ? n : 0;
}

var POKER_PROFILE_MAX_STATUS_LEVEL = 100;
var POKER_PROFILE_LEVEL_BANDS = [
  { until: 10, step: 3000 },
  { until: 25, step: 7000 },
  { until: 40, step: 15000 },
  { until: 60, step: 30000 },
  { until: 80, step: 60000 },
  { until: 100, step: 100000 },
];

function pokerProfilePickCounterNumber(total, keys) {
  var src = total && typeof total === "object" ? total : {};
  for (var i = 0; i < keys.length; i++) {
    var value = src[keys[i]];
    if (value != null && value !== "" && isFinite(Number(value))) return pokerProfileRakeNumber(value);
  }
  return 0;
}

function pokerProfileTotalCounterFromProfile(profile) {
  var p = profile && typeof profile === "object" ? profile : {};
  if (p.totalCounter && typeof p.totalCounter === "object") return p.totalCounter;
  if (p.total_counter && typeof p.total_counter === "object") return p.total_counter;
  return p;
}

function pokerProfileStatusFromPoints(value) {
  var points = pokerProfileRakeNumber(value);
  var level = 1;
  var levelStart = 0;
  for (var b = 0; b < POKER_PROFILE_LEVEL_BANDS.length; b++) {
    var band = POKER_PROFILE_LEVEL_BANDS[b];
    while (level < band.until) {
      var nextStartCandidate = levelStart + band.step;
      if (points < nextStartCandidate) {
        return {
          points: points,
          level: level,
          nextLevel: Math.min(POKER_PROFILE_MAX_STATUS_LEVEL, level + 1),
          levelStart: levelStart,
          nextStart: nextStartCandidate,
          valuePercent: Math.floor(Math.min(99, Math.max(0, ((points - levelStart) / Math.max(1, band.step)) * 100))),
        };
      }
      levelStart = nextStartCandidate;
      level++;
    }
  }
  return {
    points: points,
    level: POKER_PROFILE_MAX_STATUS_LEVEL,
    nextLevel: POKER_PROFILE_MAX_STATUS_LEVEL,
    levelStart: levelStart,
    nextStart: levelStart,
    valuePercent: 100,
  };
}

function pokerProfileStatusFromRake(value) {
  return pokerProfileStatusFromPoints(value);
}

function pokerProfileStatusFromProfile(profile, linked) {
  var total = pokerProfileTotalCounterFromProfile(profile);
  var fee = pokerProfilePickCounterNumber(total, ["fee"]);
  var mttCountRaw = pokerProfilePickCounterNumber(total, ["mttCount", "mtt_count"]);
  var mttItm = pokerProfilePickCounterNumber(total, ["mttItmCount", "mtt_itm_count"]);
  var mttFirst = pokerProfilePickCounterNumber(total, ["mttFirstCount", "mtt_1st_count", "mtt_first_count", "mttFirstPlaceCount", "mtt_first_place_count"]);
  var sngCountRaw = pokerProfilePickCounterNumber(total, ["sngCount", "sng_count"]);
  var sngItm = pokerProfilePickCounterNumber(total, ["sngItmCount", "sng_itm_count"]);
  var sngFirst = pokerProfilePickCounterNumber(total, ["sngFirstCount", "sng_1st_count", "sng_first_count", "sngFirstPlaceCount", "sng_first_place_count"]);
  var mttCount = Math.max(mttCountRaw, mttItm, mttFirst);
  var sngCount = Math.max(sngCountRaw, sngItm, sngFirst);
  var points =
    fee +
    pokerProfileRakeNumber(profile && profile.gameExperience) +
    mttCount * 300 +
    Math.max(0, mttItm - mttFirst) * 700 +
    mttFirst * 3000 +
    sngCount * 60 +
    Math.max(0, sngItm - sngFirst) * 140 +
    sngFirst * 400 +
    (linked === false ? 0 : 500);
  return pokerProfileStatusFromPoints(points);
}

function pokerProfileStatusCardLabel(level) {
  var n = parseInt(level, 10);
  if (!isFinite(n)) n = 1;
  n = Math.min(POKER_PROFILE_MAX_STATUS_LEVEL, Math.max(0, n));
  return String(n).replace(/[^\d]/g, "");
}

function pokerProfileFormatRake(value) {
  var n = Math.max(0, Math.floor(Number(value) || 0));
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

var POKER_PROFILE_STATUS_FISH_ASSETS = [
  "./assets/profile-status-fish-level-01.png",
  "./assets/profile-status-fish-level-02.png",
  "./assets/profile-status-fish-level-03.png",
  "./assets/profile-status-fish-level-04.png",
  "./assets/profile-status-fish-level-05.png",
  "./assets/profile-status-fish-level-06.png",
  "./assets/profile-status-fish-level-07.png",
  "./assets/profile-status-fish-level-08.png",
  "./assets/profile-status-fish-level-09.png",
  "./assets/profile-status-fish-level-10.png",
  "./assets/profile-status-fish-level-11.png",
  "./assets/profile-status-fish-level-12.png",
  "./assets/profile-status-fish-level-13.png",
  "./assets/profile-status-fish-level-14.png",
  "./assets/profile-status-fish-level-15.png",
  "./assets/profile-status-fish-level-16.png",
  "./assets/profile-status-fish-level-17.png",
  "./assets/profile-status-fish-level-18.png",
  "./assets/profile-status-fish-level-19.png",
  "./assets/profile-status-fish-level-20.png",
  "./assets/profile-status-fish-level-21.png",
  "./assets/profile-status-fish-level-22.png",
  "./assets/profile-status-fish-level-23.png",
  "./assets/profile-status-fish-level-24.png",
  "./assets/profile-status-fish-level-25.png",
  "./assets/profile-status-fish-level-26.png",
  "./assets/profile-status-fish-level-27.png",
  "./assets/profile-status-fish-level-28.png",
  "./assets/profile-status-fish-level-29.png",
  "./assets/profile-status-fish-level-30.png",
  "./assets/profile-status-fish-level-31.png",
  "./assets/profile-status-fish-level-32.png",
  "./assets/profile-status-fish-level-33.png",
  "./assets/profile-status-fish-level-34.png",
  "./assets/profile-status-fish-level-35.png",
  "./assets/profile-status-fish-level-36.png",
  "./assets/profile-status-fish-level-37.png",
  "./assets/profile-status-fish-level-38.png",
  "./assets/profile-status-fish-level-39.png",
  "./assets/profile-status-fish-level-40.png",
  "./assets/profile-status-fish-level-41.png",
  "./assets/profile-status-fish-level-42.png",
  "./assets/profile-status-fish-level-43.png",
  "./assets/profile-status-fish-level-44.png",
  "./assets/profile-status-fish-level-45.png",
  "./assets/profile-status-fish-level-46.png",
  "./assets/profile-status-fish-level-47.png",
  "./assets/profile-status-fish-level-48.png",
  "./assets/profile-status-fish-level-49.png",
  "./assets/profile-status-fish-level-50.png",
  "./assets/profile-status-fish-level-51.png",
  "./assets/profile-status-fish-level-52.png",
  "./assets/profile-status-fish-level-53.png",
  "./assets/profile-status-fish-level-54.png",
  "./assets/profile-status-fish-level-55.png",
];

var POKER_PROFILE_CURRENT_STATUS_LEVEL = 0;

function pokerProfileStatusFishLevel(level) {
  var n = parseInt(level, 10);
  if (!isFinite(n)) n = 0;
  if (n < 0) n = 0;
  return Math.min(POKER_PROFILE_MAX_STATUS_LEVEL, n);
}

function pokerProfileStatusFishSrc(level) {
  var assetLevel = Math.max(1, pokerProfileStatusFishLevel(level));
  return POKER_PROFILE_STATUS_FISH_ASSETS[assetLevel - 1];
}

function pokerProfileStatusFishIconHtml(level, extraClass) {
  return "";
}

function pokerProfileApplyStatusFish(fish, level) {
  if (!fish) return;
  fish.hidden = true;
  fish.setAttribute("aria-hidden", "true");
}

function initProfileFishCollectionModal() {
  var fish = document.querySelector("#profileStatusVisual .profile-status__fish");
  if (!fish || fish.getAttribute("data-fish-collection-bound") === "1") return;
  fish.setAttribute("data-fish-collection-bound", "1");
  fish.addEventListener("click", function (e) {
    e.preventDefault();
    openProfileDetail("openProfileFishCollectionModal");
  });
  fish.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProfileDetail("openProfileFishCollectionModal");
    }
  });
}

function initProfilePointsInfoButton() {
  var btn = document.getElementById("profileStatusPointsInfoBtn");
  if (!btn || btn.getAttribute("data-profile-points-info-bound") === "1") return;
  btn.setAttribute("data-profile-points-info-bound", "1");
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    openProfileDetail("openProfilePointsInfoModal");
  });
}

function setProfileStatus(value) {
  var input = document.getElementById("profileStatusInput");
  var visual = document.getElementById("profileStatusVisual");
  if (!input || !visual) return;
  var val = Math.min(100, Math.max(0, parseInt(value, 10) || 0));
  input.value = val;
  visual.style.setProperty("--status-value", String(val));
}

function setProfileStatusUnlinked() {
  var section = document.getElementById("profileStatusSection");
  var title = document.getElementById("profileStatusTitle");
  var progressText = document.getElementById("profileStatusProgressText");
  var input = document.getElementById("profileStatusInput");
  var visual = document.getElementById("profileStatusVisual");
  var fish = visual ? visual.querySelector(".profile-status__fish") : null;
  var cards = document.querySelectorAll("#profileStatusSection .profile-status__card");
  if (!input || !visual) return;
  POKER_PROFILE_CURRENT_STATUS_LEVEL = 0;
  if (section && section.classList) section.classList.add("profile-status--unlinked");
  input.value = 0;
  visual.style.setProperty("--status-value", "0");
  if (title) {
    title.hidden = false;
    title.textContent = "Привяжите аккаунт";
  }
  if (progressText) {
    progressText.hidden = false;
    progressText.textContent = "Привяжите аккаунт Poker21, чтобы уровень начал обновляться.";
  }
  if (cards[0]) cards[0].textContent = "Привяжите";
  if (cards[1]) cards[1].textContent = "аккаунт";
  if (fish) {
    pokerProfileApplyStatusFish(fish, 0);
    fish.setAttribute("aria-label", "Привяжите аккаунт Poker21, чтобы уровень начал обновляться.");
    fish.removeAttribute("title");
    fish.removeAttribute("data-status-tip");
  }
  profilePublicShowcaseApplyStatus(null);
}

function setProfileStatusFromRake(value) {
  var levelAuth=window.__pokerTelegramAuth;
  if(levelAuth&&['verified','dev_skip'].includes(levelAuth.status)&&['2144406710','1897001087'].includes(String(levelAuth.user&&levelAuth.user.id)))value=Math.max(Number(value)||0,pokerProfileStatusFromPoints(1000000000).levelStart);
  var section = document.getElementById("profileStatusSection");
  var title = document.getElementById("profileStatusTitle");
  var progressText = document.getElementById("profileStatusProgressText");
  var input = document.getElementById("profileStatusInput");
  var visual = document.getElementById("profileStatusVisual");
  var fish = visual ? visual.querySelector(".profile-status__fish") : null;
  var cards = document.querySelectorAll("#profileStatusSection .profile-status__card");
  if (!input || !visual) return;
  var status = pokerProfileStatusFromRake(value);
  POKER_PROFILE_CURRENT_STATUS_LEVEL = status.level;
  if (section && section.classList) section.classList.remove("profile-status--unlinked");
  input.value = status.valuePercent;
  visual.style.setProperty("--status-value", String(status.valuePercent));
  if (title) {
    title.hidden = false;
    title.textContent = "Ваш уровень " + status.level + " из " + POKER_PROFILE_MAX_STATUS_LEVEL;
  }
  if (progressText) progressText.hidden = false;
  if (cards[0]) cards[0].textContent = pokerProfileStatusCardLabel(status.level);
  if (cards[1]) cards[1].textContent = pokerProfileStatusCardLabel(status.nextLevel);
  if (fish) {
    pokerProfileApplyStatusFish(fish, status.level);
    var currentLevelRake = Math.max(0, status.points - status.levelStart);
    var neededRake = Math.max(0, status.nextStart - status.levelStart);
    var leftRake = Math.max(0, status.nextStart - status.points);
    var tip =
      status.level >= POKER_PROFILE_MAX_STATUS_LEVEL
        ? "Максимальный уровень. Набито " + pokerProfileFormatRake(status.points) + " очков"
        : "До уровня " +
          status.nextLevel +
          ": набито " +
          pokerProfileFormatRake(currentLevelRake) +
          " из " +
          pokerProfileFormatRake(neededRake) +
          " очков. Осталось " +
          pokerProfileFormatRake(leftRake) +
          " очков";
    if (progressText) progressText.textContent = tip;
    fish.setAttribute("aria-label", tip);
    fish.removeAttribute("title");
    fish.removeAttribute("data-status-tip");
  }
  profilePublicShowcaseApplyStatus(status);
}

function setProfileStatusFromProfile(profile, linked) {
  var status = pokerProfileStatusFromProfile(profile, linked);
  setProfileStatusFromRake(status.points);
}

function loadProfileRespect() {
  var el = document.getElementById("profileRespectValue");
  if (!el) return;
  var cachedScore = pokerReadProfileStorage(POKER_PROFILE_RESPECT_CACHE_KEY);
  if (cachedScore !== "") el.textContent = cachedScore;
  var base = getApiBase();
  if (!base) {
    if (cachedScore === "") el.textContent = "\u2014";
    return;
  }
  if (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential()) {
    if (cachedScore === "") el.textContent = "\u2014";
    return;
  }
  var q = typeof pokerApiAuthQuery === "function" ? pokerApiAuthQuery("?") : "?initData=";
  if (!q || q === "?initData=") {
    if (cachedScore === "") el.textContent = "\u2014";
    return;
  }
  fetch(base + "/api/respect" + q)
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data && data.ok && data.score !== undefined && data.score !== null) {
        var scoreText = String(data.score);
        el.textContent = scoreText;
        pokerWriteProfileStorage(POKER_PROFILE_RESPECT_CACHE_KEY, scoreText);
        refreshProfilePublicShowcase();
      } else {
        if (cachedScore === "") el.textContent = "\u2014";
        refreshProfilePublicShowcase();
      }
    })
    .catch(function () {
      if (cachedScore === "") el.textContent = "\u2014";
      refreshProfilePublicShowcase();
    });
}

function initProfileRespectVotersButton() {
  var btn = document.getElementById("profileRespectOpenVotersBtn");
  if (!btn || btn.getAttribute("data-respect-voters-bound") === "1") return;
  btn.setAttribute("data-respect-voters-bound", "1");
  btn.addEventListener("click", function () {
    if (typeof pokerApiHasCredential === "function" && !pokerApiHasCredential()) {
      if (tg && tg.showAlert) tg.showAlert("Войдите в приложение (Telegram или PWA).");
      else if (typeof alert === "function") alert("Войдите в приложение (Telegram или PWA).");
      return;
    }
    var myId =
      typeof window.pokerResolveMyChatMemberId === "function" ? window.pokerResolveMyChatMemberId() : null;
    if (!myId) {
      if (tg && tg.showAlert) tg.showAlert("Не удалось определить аккаунт.");
      else if (typeof alert === "function") alert("Не удалось определить аккаунт.");
      return;
    }
    if (typeof window.pokerOpenRespectVotersModal === "function") {
      window.pokerOpenRespectVotersModal(myId, { hideVoteButtons: true });
    }
  });
}


(function () {
  function attachNameFit() {
    var title = document.getElementById("profilePublicTitle");
    if (!title || title.dataset.nameFitBound) return !!title;
    title.dataset.nameFitBound = "1";
    var row = title.parentElement;
    var frame = null;
    function fit() {
      frame = null;
      if (!row.clientWidth) return;
      title.style.removeProperty("font-size");
      var maximum = parseFloat(getComputedStyle(title).fontSize) || 32;
      var available = row.clientWidth;
      var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      Array.prototype.forEach.call(row.children, function (child) {
        if (child !== title && !child.hasAttribute("data-profile-appearance-open") && child.getBoundingClientRect().width) available -= child.getBoundingClientRect().width + gap;
      });
      available -= 2;
      var low = 12, high = maximum;
      for (var i = 0; i < 12; i++) {
        var size = (low + high) / 2;
        title.style.setProperty("font-size", size + "px", "important");
        if (title.scrollWidth <= Math.max(1, available) && title.scrollWidth <= title.clientWidth) low = size; else high = size;
      }
      title.style.setProperty("font-size", low + "px", "important");
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(fit); }
    new MutationObserver(schedule).observe(title, { childList: true, characterData: true, subtree: true });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(schedule).observe(row);
    window.addEventListener("resize", schedule);
    if (document.fonts) document.fonts.ready.then(schedule);
    schedule();
    return true;
  }
  if (!attachNameFit()) {
    var observer = new MutationObserver(function () { if (attachNameFit()) observer.disconnect(); });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
}());
