(function () {
  "use strict";
  function fitClubNewsShareText(clone, copyArea, signature) {
    if (!copyArea) return;
    var measure = document.createElement("div");
    measure.style.cssText = "position:fixed;left:-20000px;top:0;visibility:hidden;pointer-events:none";
    measure.setAttribute("inert", "");
    measure.appendChild(clone);
    document.body.appendChild(measure);
    try {
      // Computed pixel widths from the live layout must not freeze text boxes
      // when the export removes controls or changes font sizes.
      var cardWidth = clone.getBoundingClientRect().width;
      var copyLeft = parseFloat(copyArea.dataset.shareLeft || signature.style.left) || 0;
      var copyFont = copyArea.style.font;
      var copyColor = copyArea.style.color;
      copyArea.style.cssText = "position:absolute;display:block;font:" + copyFont + ";color:" + copyColor;
      copyArea.style.position = "absolute";
      copyArea.style.left = copyLeft + "px";
      copyArea.style.right = "16px";
      copyArea.style.width = Math.max(1, cardWidth - copyLeft - 16) + "px";
      copyArea.style.minWidth = "0";
      copyArea.style.maxWidth = "none";
      copyArea.style.boxSizing = "border-box";
      copyArea.style.height = "auto";
      copyArea.style.top = "20px";
      copyArea.style.margin = "0";
      copyArea.style.padding = "0";
      copyArea.style.textAlign = "left";
      copyArea.querySelectorAll("[data-home-news-read-id], .home-friend-news-modal__player-title, .home-friend-news-modal__player-name, .home-friend-news-modal__event-lines, .home-friend-news-modal__event-lines strong").forEach(function (node) {
        node.style.width = "auto";
        node.style.minWidth = "0";
        node.style.maxWidth = "100%";
        node.style.height = "auto";
        node.style.whiteSpace = "normal";
        node.style.overflow = "visible";
        node.style.textOverflow = "clip";
        node.style.overflowWrap = "anywhere";
        node.style.flexShrink = "1";
      });
      var lines = copyArea.querySelector(".home-friend-news-modal__event-lines");
      if (lines) {
        lines.style.display = "flex";
        lines.style.flexDirection = "column";
        lines.style.gap = "8px";
        lines.style.margin = "12px 0 0";
        lines.style.padding = "0";
        Array.from(lines.children).forEach(function (line) {
          line.style.display = "block";
          line.style.margin = "0";
          line.style.padding = "0";
          line.style.textIndent = "0";
          line.style.lineHeight = "1.35";
          line.querySelectorAll("*").forEach(function (part) { part.style.lineHeight = "inherit"; });
        });
      }
      var title = copyArea.querySelector(".home-friend-news-modal__player-title");
      if (title) title.style.flexWrap = "wrap";
      var nodes = [copyArea].concat(Array.from(copyArea.querySelectorAll("*")));
      var sizes = nodes.map(function (node) {
        return { font: parseFloat(node.style.fontSize), line: /px$/.test(node.style.lineHeight) ? parseFloat(node.style.lineHeight) : 0 };
      });
      function apply(scale) {
        nodes.forEach(function (node, i) {
          if (sizes[i].font) node.style.fontSize = sizes[i].font * scale + "px";
          if (sizes[i].line) node.style.lineHeight = sizes[i].line * scale + "px";
        });
      }
      var right = copyArea.getBoundingClientRect().right;
      var bottom = signature.getBoundingClientRect().top - 12;
      function fits() {
        var walker = document.createTreeWalker(copyArea, NodeFilter.SHOW_TEXT);
        var node;
        while ((node = walker.nextNode())) {
          if (!node.textContent.trim()) continue;
          var range = document.createRange();
          range.selectNodeContents(node);
          if (Array.from(range.getClientRects()).some(function (r) { return r.right > right + 1 || r.bottom > bottom; })) return false;
        }
        return true;
      }
      // Grow short cards, keeping the footer and the original artwork clear.
      for (var scale = 1.35; scale > 1; scale -= .025) {
        apply(scale);
        if (fits()) return;
      }
      apply(1);
      // Long events need a taller image, not clipped text or an unreadable font.
      var textBottom = copyArea.getBoundingClientRect().bottom;
      var walker = document.createTreeWalker(copyArea, NodeFilter.SHOW_TEXT);
      var textNode;
      while ((textNode = walker.nextNode())) {
        var textRange = document.createRange();
        textRange.selectNodeContents(textNode);
        Array.from(textRange.getClientRects()).forEach(function (r) { textBottom = Math.max(textBottom, r.bottom); });
      }
      clone.style.height = Math.ceil(Math.max(clone.getBoundingClientRect().height,
        textBottom - clone.getBoundingClientRect().top + signature.getBoundingClientRect().height + 40)) + "px";
    } finally {
      clone.remove();
      measure.remove();
    }
  }

  async function shareClubNewsCard(button, sourceRow, newsModalMode, renderClubCard, clubNewsCardArt) {
    var card = button.closest("[data-home-news-share-token]");
    if (!card) return;
    button.disabled = true;
    var shareStage = null;
    var visibleCard = card;
    var sourceEventId = card.getAttribute("data-home-news-event-id");
    try {
      await document.fonts.ready;
      if (newsModalMode === "friends" && sourceRow) {
        // Render through the club card template and CSS so both exports share
        // typography, title/prize placement and responsive sizing.
        shareStage = document.createElement("div");
        shareStage.className = "home-friend-news-modal home-friend-news-modal--club";
        shareStage.style.cssText = "position:fixed;left:-20000px;top:0;display:block;visibility:hidden;pointer-events:none;width:" + Math.ceil(card.getBoundingClientRect().width) + "px";
        shareStage.setAttribute("inert", "");
        var clubMarkup = renderClubCard(sourceRow);
        shareStage.innerHTML = '<div class="home-friend-news-modal__day-events">' + clubMarkup + '</div>';
        document.body.appendChild(shareStage);
        card = shareStage.querySelector("[data-home-news-event-id]");
      }
      var rect = card.getBoundingClientRect();
      var width = Math.ceil(rect.width) || Math.ceil(visibleCard.getBoundingClientRect().width);
      var height = Math.ceil(rect.height) || Math.ceil(visibleCard.getBoundingClientRect().height);
      var clone = card.cloneNode(true);
      async function dataUrl(url) {
        var response = await fetch(url);
        if (!response.ok) throw new Error("asset");
        var blob = await response.blob();
        return new Promise(function (resolve, reject) {
          var reader = new FileReader(); reader.onload = function () { resolve(reader.result); }; reader.onerror = reject; reader.readAsDataURL(blob);
        });
      }
      var originals = [card].concat(Array.from(card.querySelectorAll("*")));
      var copies = [clone].concat(Array.from(clone.querySelectorAll("*")));
      await Promise.all(originals.map(async function (original, i) {
        var copy = copies[i], style = getComputedStyle(original);
        for (var j = 0; j < style.length; j++) copy.style.setProperty(style[j], style.getPropertyValue(style[j]));
        Array.from(copy.style).forEach(function (property) {
          if (/^(inset|margin|padding)-(inline|block)/.test(property)) copy.style.removeProperty(property);
        });
        copy.style.animation = "none"; copy.style.transition = "none";
        if (original.tagName === "IMG") {
          var imageSources = [original.currentSrc, original.src, original.getAttribute("data-news-image-fallback")];
          var visibleImage = visibleCard.querySelector(".home-friend-news-modal__icon img");
          if (original.closest(".home-friend-news-modal__icon") && visibleImage) imageSources.push(visibleImage.currentSrc || visibleImage.src);
          var embeddedImage = "";
          for (var imageSource of Array.from(new Set(imageSources.filter(Boolean)))) {
            try { embeddedImage = await dataUrl(new URL(imageSource, document.baseURI).href); break; } catch (_) {}
          }
          if (!embeddedImage) throw new Error("news_share_image_unavailable");
          copy.src = embeddedImage;
          copy.removeAttribute("srcset"); copy.removeAttribute("loading");
        }
        var background = style.backgroundImage;
        if (background && background.indexOf("url(") >= 0) {
          var matches = Array.from(background.matchAll(/url\(["']?([^"')]+)["']?\)/g));
          for (var match of matches) {
            try { background = background.replace(match[0], 'url("' + await dataUrl(new URL(match[1], location.href)) + '")'); }
            catch (_) { background = background.replace(match[0], "linear-gradient(transparent,transparent)"); }
          }
          copy.style.backgroundImage = background;
        }
      }));
      clone.querySelectorAll("[data-news-admin-telegram]").forEach(function (node) { node.textContent = ""; });
      clone.style.margin = "0"; clone.style.width = width + "px"; clone.style.height = height + "px";
      clone.style.transform = "none"; clone.style.position = "relative";
      clone.style.visibility = "visible";
      clone.querySelectorAll("*").forEach(function (node) { node.style.visibility = "visible"; });
      var copyArea = clone.querySelector(".home-friend-news-modal__copy");
      var originalCopy = card.querySelector(".home-friend-news-modal__copy");
      var copyLeft = originalCopy ? originalCopy.getBoundingClientRect().left - rect.left : width * .34;
      var eventId = sourceEventId;
      var shareRow = sourceRow;
      if (newsModalMode === "friends" || clone.querySelector(".home-friend-news__avatar--personal-art")) {
        var avatarIcon = clone.querySelector(".home-friend-news-modal__icon");
        if (avatarIcon) {
          avatarIcon.style.cssText = "display:block;position:absolute;left:8px;top:12px;bottom:12px;margin:0;width:31%;height:auto;overflow:hidden;border:0;border-radius:0;background:none;box-shadow:none";
          var avatarImage = avatarIcon.querySelector("img");
          if (avatarImage) {
            var shareArt = shareRow && clubNewsCardArt(shareRow.actorNick, 0);
            if (shareArt) {
              try { avatarImage.src = await dataUrl(new URL(shareArt, document.baseURI).href); } catch (_) {}
            }
            avatarImage.style.cssText = "display:block;position:absolute;inset:0;margin:0;padding:0;width:100%;height:100%;min-width:0;min-height:0;max-width:none;max-height:none;object-fit:contain;object-position:center center;border:0;border-radius:0;background:none;filter:drop-shadow(0 7px 6px rgba(0,0,0,.45))";
          }
          copyLeft = Math.round(width * .34);
        }
      }
      var date = shareRow && shareRow.at ? new Date(shareRow.at) : null;
      var dateLabel = "";
      if (date && Number.isFinite(date.getTime())) {
        var parts = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Moscow" }).formatToParts(date);
        function part(type) { return (parts.find(function (p) { return p.type === type; }) || {}).value || ""; }
        dateLabel = part("day") + "-е " + part("month") + " " + part("year");
      }
      var hero = clone.querySelector(".home-friend-news-modal__day-hero");
      clone.querySelectorAll(".home-friend-news-modal__action-row, .home-friend-news-modal__player-meta, .chat-user-modal__news-comments, [data-news-admin-telegram]").forEach(function (node) { node.remove(); });
      if (copyArea) {
        copyArea.dataset.shareLeft = String(copyLeft);
        Array.from(copyArea.children).forEach(function (node) { if (node.tagName === "SMALL") node.remove(); });
        copyArea.style.height = "auto";
      }
      if (hero) {
        hero.remove();
        var heroLabel = document.createElement("span");
        heroLabel.textContent = "ГЕРОЙ ДНЯ";
        heroLabel.style.cssText = "position:absolute;left:3%;bottom:7%;max-width:27%;box-sizing:border-box;padding:8px 12px;border:1px solid #efc76d;border-radius:12px;background:linear-gradient(135deg,#674615,#211b10);color:#ffe5a3;font:800 " + Math.max(10, width * .016) + "px/1.2 Arial,sans-serif;text-align:center;z-index:5;white-space:nowrap";
        clone.appendChild(heroLabel);
      }
      var signature = document.createElement("span");
      signature.textContent = "♠ Poker21   •   Клуб Два туза" + (dateLabel ? "   •   " + dateLabel : "");
      signature.style.cssText = "position:absolute;left:" + Math.max(20, Math.ceil(copyLeft)) + "px;right:20px;bottom:20px;text-align:left;white-space:normal;overflow-wrap:anywhere;color:#cdbb94;font:600 " + Math.max(12, width * .018) + "px/1.4 Arial,sans-serif;letter-spacing:.02em";
      clone.appendChild(signature);
      fitClubNewsShareText(clone, copyArea, signature);
      height = Math.ceil(parseFloat(clone.style.height)) || height;
      var fontCss = "";
      async function collectFonts(rules, base) {
        for (var rule of Array.from(rules || [])) {
          if (rule.type === 3) { try { await collectFonts(rule.styleSheet.cssRules, rule.href); } catch (_) {} }
          if (rule.type !== 5) continue;
          var css = rule.cssText;
          for (var match of Array.from(css.matchAll(/url\(["']?([^"')]+)["']?\)/g))) {
            css = css.replace(match[0], 'url("' + await dataUrl(new URL(match[1], base || location.href)) + '")');
          }
          fontCss += css;
        }
      }
      for (var sheet of Array.from(document.styleSheets)) { try { await collectFonts(sheet.cssRules, sheet.href); } catch (_) {} }
      var footerHeight = 0;
      var wrapper = document.createElement("div");
      wrapper.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
      wrapper.style.cssText = "background:#10151d;width:" + width + "px;";
      var fonts = document.createElement("style"); fonts.textContent = fontCss; wrapper.appendChild(fonts);
      wrapper.appendChild(clone);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + (height + footerHeight) + '"><foreignObject width="100%" height="100%">' + new XMLSerializer().serializeToString(wrapper) + '</foreignObject></svg>';
      var rendered = new Image();
      await new Promise(function (resolve, reject) { rendered.onload = resolve; rendered.onerror = reject; rendered.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg); });
      var canvas = document.createElement("canvas"); canvas.width = width * 2; canvas.height = (height + footerHeight) * 2;
      var ctx = canvas.getContext("2d"); ctx.scale(2, 2); ctx.drawImage(rendered, 0, 0);
      var blob = await new Promise(function (resolve) { canvas.toBlob(resolve, "image/png"); });
      if (!blob) throw new Error("image");
      var url = URL.createObjectURL(blob);
      var dialog = document.createElement("dialog");
      dialog.className = "news-share-preview";
      dialog.style.cssText = "max-width:700px;width:90vw;background:#111821;color:#fff0cf;border:1px solid #efb85b;border-radius:18px;padding:16px";
      dialog.innerHTML = '<button type="button" data-close aria-label="Закрыть" title="Закрыть">×</button><h3>Поделиться карточкой</h3><img style="width:100%" alt="Превью карточки"><button type="button" data-send>Поделиться</button> <button type="button" data-download>Скачать картинку</button><p role="status"></p>';
      dialog.querySelector("img").src = url;
      function downloadNewsImage(event) {
        if (event) { event.preventDefault(); event.stopPropagation(); }
        var status = dialog.querySelector("p");
        var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
        if (isIOS) {
          // iOS cannot silently write to Photos. Keep the actual PNG available
          // for the native image context menu instead of navigating to a blob URL.
          var preview = dialog.querySelector("img");
          preview.style.webkitTouchCallout = "default";
          preview.style.webkitUserSelect = "auto";
          status.textContent = "Чтобы сохранить в Фото, зажмите картинку выше и выберите «Сохранить в Фото» или «Сохранить изображение».";
          return;
        }
        var download = document.createElement("a");
        download.href = url;
        download.download = "poker21-news.png";
        download.hidden = true;
        download.addEventListener("click", function (e) { e.stopPropagation(); });
        dialog.appendChild(download);
        download.click();
        download.remove();
        status.textContent = "Картинка скачивается в PNG. Если её нет в галерее, откройте папку «Загрузки».";
      }
      dialog.querySelector("[data-download]").onclick = downloadNewsImage;
      dialog.querySelector("[data-close]").onclick = function () { dialog.close(); };
      var sharingNewsImage = false;
      dialog.onclose = function () {
        if (sharingNewsImage) return;
        URL.revokeObjectURL(url);
        dialog.remove();
      };
      dialog.querySelector("[data-send]").onclick = async function () {
        try {
          var file = new File([blob], "poker21-news.png", { type: "image/png" });
          if (sharingNewsImage) return;
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            // Release the modal top layer before the host opens its share UI.
            // Otherwise a DOM-based host picker can remain inert, including ×.
            sharingNewsImage = true;
            dialog.close();
            try {
              await navigator.share({ files: [file] });
              if(typeof window.pokerTrackEngagement==="function")window.pokerTrackEngagement("news_shared",{entity:eventId,source:newsModalMode});
            } finally {
              // close events are queued: reopen only after that event was handled.
              await new Promise(function (resolve) { setTimeout(resolve, 0); });
              if (dialog.isConnected) dialog.showModal();
              sharingNewsImage = false;
            }
          } else { downloadNewsImage(); }
        } catch (error) { if (error.name !== "AbortError") dialog.querySelector("p").textContent = "Не удалось отправить. Можно скачать картинку."; }
      };
      document.body.appendChild(dialog); dialog.showModal();
    } catch (error) { console.error("[news-share]", error); window.alert("Не удалось подготовить картинку. Попробуйте ещё раз."); }
    finally { if (shareStage) shareStage.remove(); button.disabled = false; }
  }

  window.pokerExportNewsCard = shareClubNewsCard;
})();
