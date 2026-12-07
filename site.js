/*
  Site behavior: rotating banner, News page and the directions chooser.
  Content lives in news.js. This file normally never needs editing.
*/
(function () {
  var news = window.BOWL_ARENA_NEWS || [];
  var now = new Date();
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function endOfDay(ymd) { return new Date(ymd + "T23:59:59"); }

  // A game stays listed until 3 hours after tip-off.
  function upcomingGames(post) {
    return (post.games || []).filter(function (g) {
      return new Date(g.date).getTime() + 3 * 3600 * 1000 > now.getTime();
    });
  }

  function isActive(post) {
    if (post.expires && endOfDay(post.expires) < now) return false;
    if (post.games && post.games.length && !upcomingGames(post).length) return false;
    return true;
  }

  var active = news.filter(isActive);

  /* ---------- Rotating banner ---------- */
  var bar = document.querySelector(".notice-bar");
  if (bar) {
    var slides = active.filter(function (p) { return p.banner; }).map(function (p) {
      return "<strong>" + esc(p.banner.title) + "</strong>" +
        (p.banner.text ? "<span>" + esc(p.banner.text) + "</span>" : "") +
        '<a href="news.html#' + esc(p.id) + '">' + esc(p.banner.link || "Details") + "</a>";
    });
    if (slides.length) {
      slides.push(bar.innerHTML.trim()); // keep the page's own notice in the rotation
      bar.innerHTML = '<div class="notice-slide">' + slides[0] + "</div>";
      bar.classList.add("has-news");
      var slot = bar.firstChild, i = 0, paused = false;
      if (!reduceMotion && slides.length > 1) {
        bar.addEventListener("mouseenter", function () { paused = true; });
        bar.addEventListener("mouseleave", function () { paused = false; });
        bar.addEventListener("focusin", function () { paused = true; });
        bar.addEventListener("focusout", function () { paused = false; });
        setInterval(function () {
          if (paused || document.hidden) return;
          slot.classList.add("is-fading");
          setTimeout(function () {
            i = (i + 1) % slides.length;
            slot.innerHTML = slides[i];
            slot.classList.remove("is-fading");
          }, 350);
        }, 6000);
      }
    }
  }

  /* ---------- News page ---------- */
  var feed = document.getElementById("news-feed");
  if (feed) {
    var posts = active.slice().sort(function (a, b) {
      if (!!b.pinned !== !!a.pinned) return b.pinned ? 1 : -1;
      return (b.posted || "").localeCompare(a.posted || "");
    });

    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan.", "Feb.", "March", "April", "May", "June", "July", "Aug.", "Sept.", "Oct.", "Nov.", "Dec."];
    function gameWhen(d) {
      var h = d.getHours(), m = d.getMinutes();
      var time = h === 12 && m === 0 ? "Noon" : ((h % 12) || 12) + (m ? ":" + (m < 10 ? "0" : "") + m : "") + (h < 12 ? " AM" : " PM");
      return days[d.getDay()] + ", " + months[d.getMonth()] + " " + d.getDate() + ", " + time;
    }
    function postedDate(ymd) {
      var d = new Date(ymd + "T12:00");
      return months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
    }

    feed.innerHTML = posts.length ? posts.map(function (p) {
      var html = '<article class="news-card' + (p.pinned ? " news-card-pinned" : "") + '" id="' + esc(p.id) + '">';
      html += '<div class="news-meta"><span class="news-tag">' + esc(p.tag) + "</span>" +
        (p.posted ? "<time>" + postedDate(p.posted) + "</time>" : "") + "</div>";
      html += "<h3>" + esc(p.title) + "</h3>";
      (p.body || []).forEach(function (t) { html += "<p>" + esc(t) + "</p>"; });

      var games = upcomingGames(p);
      if (games.length) {
        html += '<div class="news-games">' + games.map(function (g) {
          return '<div class="rate-row"><div><strong>vs. ' + esc(g.opponent) + "</strong><span>" +
            gameWhen(new Date(g.date)) + (g.note ? ". " + esc(g.note) : "") +
            "</span></div><div><b>$" + esc(g.price) + "</b><small>per ticket</small></div></div>";
        }).join("") + "</div>";
      }
      if (p.notes && p.notes.length) {
        html += '<ul class="news-notes">' + p.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul>";
      }
      if (p.sections && p.sections.length) {
        html += '<div class="news-sections">' + p.sections.map(function (s) {
          return "<details><summary>" + esc(s.title) + "</summary>" +
            (s.text ? "<p>" + esc(s.text) + "</p>" : "") +
            (s.items && s.items.length ? "<ul>" + s.items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul>" : "") +
            "</details>";
        }).join("") + "</div>";
      }
      if (p.action) {
        html += '<a class="button ' + (p.pinned ? "button-primary" : "button-dark") + '" href="' + esc(p.action.href) + '">' + esc(p.action.label) + "</a>";
      }
      return html + "</article>";
    }).join("") : '<p class="news-empty">No announcements right now. Call (910) 455-8800 with any questions.</p>';

    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) setTimeout(function () { target.scrollIntoView(); }, 0);
    }
  }

  /* ---------- Directions chooser (Apple Maps or Google Maps) ---------- */
  var dirLinks = document.querySelectorAll("[data-directions]");
  if (dirLinks.length) {
    var box = document.createElement("dialog");
    if (typeof box.showModal === "function") {
      var dest = "433 Western Blvd, Jacksonville, NC 28546";
      box.className = "directions-dialog";
      box.setAttribute("aria-label", "Choose a maps app");
      box.innerHTML =
        "<h3>Get directions to<br />433 Western Blvd.</h3>" +
        '<div class="directions-options">' +
        '<a class="button button-dark" href="https://maps.apple.com/?daddr=' + encodeURIComponent(dest) + '" target="_blank" rel="noreferrer">Apple Maps</a>' +
        '<a class="button button-dark" href="https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(dest) + '" target="_blank" rel="noreferrer">Google Maps</a>' +
        "</div>" +
        '<button class="directions-close" type="button">Cancel</button>';
      document.body.appendChild(box);
      box.querySelector(".directions-close").addEventListener("click", function () { box.close(); });
      box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
      box.querySelectorAll(".directions-options a").forEach(function (a) {
        a.addEventListener("click", function () { box.close(); });
      });
      dirLinks.forEach(function (link) {
        link.addEventListener("click", function (e) { e.preventDefault(); box.showModal(); });
      });
    }
  }
})();
