(function () {
  "use strict";
  function showReactionUsers(feedback, emoji, esc, handoffNewsModalToPlayer) {
    var rows = (Array.isArray(feedback && feedback.reactors) ? feedback.reactors : []).filter(function (row) {
      return row && row.emoji === emoji;
    });
    var old = document.querySelector(".profile-reaction-users");
    if (old) old.remove();
    var overlay = document.createElement("div");
    overlay.className = "profile-reaction-users profile-reaction-users--news";
    overlay.innerHTML = '<div class="profile-reaction-users__dialog" role="dialog" aria-modal="true" aria-label="Кто поставил реакцию">' +
      '<button type="button" class="profile-reaction-users__close" aria-label="Закрыть">×</button>' +
      '<h3>' + esc(emoji) + ' Кто поставил реакцию</h3><div class="profile-reaction-users__list">' +
      (rows.length ? rows.map(function (row) {
        var name = String(row.name || "Игрок");
        return '<button type="button" class="profile-reaction-users__person" data-reaction-profile-id="' + esc(row.profileId || "") +
          '" data-reaction-profile-name="' + esc(name) + '" data-reaction-profile-avatar="' + esc(row.avatar || "") + '">' +
          (row.avatar ? '<img src="' + esc(row.avatar) + '" alt="">' : '<span>' + esc(name.charAt(0).toUpperCase()) + "</span>") +
          "<strong>" + esc(name) + "</strong></button>";
      }).join("") : '<p class="profile-reaction-users__empty">Пока никого</p>') +
      "</div></div>";
    document.body.appendChild(overlay);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay || event.target.closest(".profile-reaction-users__close")) {
        overlay.remove();
        return;
      }
      var person = event.target.closest("[data-reaction-profile-id]");
      if (!person) return;
      var profileId = person.getAttribute("data-reaction-profile-id");
      overlay.remove();
      if (profileId) handoffNewsModalToPlayer(profileId, person.getAttribute("data-reaction-profile-name") || "Игрок", person.getAttribute("data-reaction-profile-avatar") || "");
    });
  }
  function openReactionPicker(onSelect, reactions, esc, resetLongPress) {
    var old = document.querySelector(".profile-reaction-picker");
    if (old) old.remove();
    var picker = document.createElement("div");
    picker.className = "profile-reaction-picker profile-reaction-picker--news";
    picker.innerHTML = '<div class="profile-reaction-picker__panel" role="dialog" aria-label="Выберите реакцию">' +
      reactions.map(function (emoji) {
        return '<button type="button" data-picker-reaction="' + esc(emoji) + '">' + esc(emoji) + "</button>";
      }).join("") + "</div>";
    document.body.appendChild(picker);
    picker.addEventListener("click", function (event) {
      var button = event.target.closest("[data-picker-reaction]");
      if (button) {
        var emoji = button.getAttribute("data-picker-reaction");
        resetLongPress();
        picker.remove();
        onSelect(emoji);
      } else if (event.target === picker) {
        resetLongPress();
        picker.remove();
      }
    });
  }
  window.pokerNewsReactionDialogs = { showUsers: showReactionUsers, openPicker: openReactionPicker };
})();
