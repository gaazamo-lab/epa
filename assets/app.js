/* ------------------------------------------------------------------
   Renders the page from data.js and handles tab routing.

   Deep links (what the QR codes point at):
     #register                    registration / attendance — also the tab
                                  the page opens on
     #program                     opening programme
     #schedule                    full timetable
     #schedule/w1-wed             timetable, scrolled to that day
     #schedule/w1-wed-s2          timetable, scrolled to and highlighting
                                  Session II of that day
     #about                       about the masterclass
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  var TABS = ['register', 'program', 'schedule', 'about'];
  var DEFAULT_TAB = 'register';

  var $ = function (sel) { return document.querySelector(sel); };

  /* --------------------------- Line drawings ----------------------------- */
  /* Redrawn from the flyer as vectors so they stay sharp at any size. */

  function svg(paths, extra) {
    return '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"' +
      (extra || '') + '>' + paths + '</svg>';
  }

  var ICONS = {
    welcome: svg(
      '<circle cx="11" cy="9" r="4"/>' +
      '<path d="M4 27v-3.2A7 7 0 0 1 11 17a7 7 0 0 1 4.3 1.5"/>' +
      '<circle cx="22.4" cy="11.6" r="3.4"/>' +
      '<path d="M16.6 27v-2.7a5.8 5.8 0 0 1 11.6 0V27"/>' +
      '<path d="M14.8 15.6l3.4-2.2"/>'
    ),
    mic: svg(
      '<rect x="12.5" y="3.5" width="7" height="12.5" rx="3.5"/>' +
      '<path d="M8.6 14.6a7.4 7.4 0 0 0 14.8 0"/>' +
      '<path d="M16 22v3.2"/>' +
      '<path d="M16 25.2c-3.4 0-4.4 2.2-7.4 2.2"/>'
    ),
    speaker: svg(
      '<circle cx="16" cy="7.6" r="3.6"/>' +
      '<path d="M10.6 18.8a5.4 5.4 0 0 1 10.8 0"/>' +
      '<rect x="5.6" y="18.8" width="20.8" height="3.6" rx="1.1"/>' +
      '<path d="M9 22.4v4.4M23 22.4v4.4"/>'
    ),
    presentation: svg(
      '<rect x="13.2" y="4.6" width="15.6" height="11" rx="1.2"/>' +
      '<path d="M21 15.6v3.2"/><path d="M16.8 26.6L21 18.8l4.2 7.8"/>' +
      '<circle cx="6.8" cy="9.4" r="3"/>' +
      '<path d="M2.4 26.6v-6.4a4.4 4.4 0 0 1 8.8 0v6.4"/>' +
      '<path d="M11 14.6l3.4 1.8"/>'
    ),
    lectern: svg(
      '<circle cx="16" cy="6.4" r="3.2"/>' +
      '<path d="M11.6 15.2a4.6 4.6 0 0 1 8.8 0"/>' +
      '<path d="M10.4 15.2h11.2l-1.8 11.2h-7.6z"/>' +
      '<path d="M13 19.8h6"/><path d="M6 26.4h20"/>'
    ),
    ribbon: svg(
      '<path d="M3 16h26"/>' +
      '<circle cx="7" cy="23.2" r="3"/><circle cx="7" cy="8.8" r="3"/>' +
      '<path d="M9.7 21.8L27.5 8.2M9.7 10.2L27.5 23.8"/>'
    ),
    camera: svg(
      '<rect x="3" y="8.6" width="26" height="17.4" rx="3"/>' +
      '<path d="M11.4 8.6L13.4 5h5.2l2 3.6"/>' +
      '<circle cx="16" cy="17.4" r="5"/>' +
      '<circle cx="24.6" cy="12.8" r="1.1" fill="currentColor" stroke="none"/>'
    ),
    group: svg(
      '<circle cx="16" cy="9" r="3.3"/>' +
      '<path d="M9.6 20.4a6.6 6.6 0 0 1 12.8 0"/>' +
      '<circle cx="6.2" cy="12.6" r="2.6"/>' +
      '<path d="M1.6 21.4v-1.8a4.6 4.6 0 0 1 6-4.3"/>' +
      '<circle cx="25.8" cy="12.6" r="2.6"/>' +
      '<path d="M30.4 21.4v-1.8a4.6 4.6 0 0 0-6-4.3"/>'
    ),
    calendar: svg(
      '<rect x="3.4" y="5.6" width="18.6" height="17.6" rx="2.6"/>' +
      '<path d="M3.4 11.2h18.6M8.6 3.2v4.6M16.8 3.2v4.6"/>' +
      '<circle cx="23" cy="22" r="6.6" fill="var(--navy)"/>' +
      '<path d="M23 18.2V22l2.6 1.7"/>'
    ),
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ------------------------------ Rendering ------------------------------ */

  function renderHeader() {
    $('#host').textContent = CONFIG.host;
    $('#tagline').textContent = CONFIG.tagline;
    $('#event-title').textContent = CONFIG.title;
    $('#event-edition').textContent = CONFIG.edition;
    $('#event-date').textContent = CONFIG.date ? 'Date: ' + CONFIG.date : '';
    $('#event-venue').textContent = CONFIG.venue ? 'Venue: ' + CONFIG.venue : '';
    document.title = CONFIG.title + ' — ' + CONFIG.host;

    $('#schedule-lead').textContent =
      CONFIG.dates + '. Three sessions a day, with coffee and lunch breaks.';
    $('#breaks').textContent = BREAKS.coffee + '   ·   ' + BREAKS.lunch;

    $('#footer-line').textContent = CONFIG.host + ' · ' + CONFIG.title;

    var tel = 'tel:' + CONFIG.contact.phone.replace(/\s/g, '');
    ['#contact-phone', '#footer-phone'].forEach(function (sel) {
      var el = $(sel);
      el.href = tel;
      el.textContent = CONFIG.contact.phone;
    });

    var web = $('#footer-web');
    web.href = CONFIG.contact.website;
    web.textContent = CONFIG.contact.websiteLabel;
  }

  function renderProgram() {
    $('#brief-icon').innerHTML = ICONS.group;
    $('#lineup-badge').innerHTML = ICONS.calendar;

    $('#lineup').innerHTML = PROGRAM.map(function (item) {
      var by = item.by ? '<span class="by">' + esc(item.by) + '</span>' : '';

      return '<li>' +
        '<span class="time">' + esc(item.time) + '</span>' +
        '<span class="row">' +
          '<span class="what">' +
            '<span class="title">' + esc(item.title) + (item.inline ? ' ' + by : '') + '</span>' +
            (item.inline ? '' : by) +
            (item.note ? '<span class="note">' + esc(item.note) + '</span>' : '') +
          '</span>' +
          '<span class="icon">' + (ICONS[item.icon] || '') + '</span>' +
        '</span>' +
      '</li>';
    }).join('');

    $('#guests').innerHTML = GUESTS.map(function (g) {
      return '<li>' + esc(g) + '</li>';
    }).join('');
  }

  function renderSchedule() {
    var romans = ['I', 'II', 'III'];
    var times = [SESSION_TIMES.s1, SESSION_TIMES.s2, SESSION_TIMES.s3];

    $('#schedule').innerHTML = SCHEDULE.map(function (week) {
      var days = week.days.map(function (day) {
        var sessions = day.sessions.map(function (topic, i) {
          return '<div class="session" id="' + day.id + '-s' + (i + 1) + '">' +
            '<span class="n">' + romans[i] + '</span>' +
            '<span class="t">Session ' + romans[i] + ' · ' + esc(times[i]) + '</span>' +
            '<span class="s">' + esc(topic) + '</span>' +
          '</div>';
        }).join('');

        return '<article class="day" id="' + day.id + '">' +
          '<div class="day-head">' +
            '<h4>' + esc(day.day) + '</h4>' +
            '<span class="wk">' + esc(week.label) + '</span>' +
          '</div>' + sessions +
        '</article>';
      }).join('');

      return '<section class="week">' +
        '<h3 class="week-label">' + esc(week.label) + '</h3>' +
        '<div class="days">' + days + '</div>' +
      '</section>';
    }).join('');
  }

  function renderRegister() {
    var link = $('#attendance-link');
    var note = $('#attendance-note');

    if (CONFIG.attendanceUrl) {
      link.href = CONFIG.attendanceUrl;
      link.target = '_blank';
      link.rel = 'noopener';
      note.textContent = 'The form opens in a new tab.';
    } else {
      link.href = '#register';
      link.setAttribute('aria-disabled', 'true');
      link.textContent = 'Form link coming soon';
      note.textContent = 'The registration form is not linked yet. Add its address to ' +
        'CONFIG.attendanceUrl in assets/data.js to switch this button on.';
    }

    $('#fields').innerHTML = REGISTRATION_FIELDS.map(function (group) {
      return '<div class="field-group">' +
        '<h4>' + esc(group.group) + '</h4>' +
        '<ul>' + group.items.map(function (i) {
          return '<li>' + esc(i) + '</li>';
        }).join('') + '</ul>' +
      '</div>';
    }).join('');
  }

  function renderAbout() {
    $('#lifecycle').innerHTML = LIFECYCLE.map(function (s) {
      return '<li>' + esc(s) + '</li>';
    }).join('');

    $('#strands').innerHTML = STRANDS.map(function (s) {
      return '<div class="strand"><h4>' + esc(s.title) + '</h4><p>' + esc(s.body) + '</p></div>';
    }).join('');

    $('#outcomes').innerHTML = OUTCOMES.map(function (o) {
      return '<li>' + esc(o) + '</li>';
    }).join('');

    $('#facilitators').innerHTML = FACILITATORS.map(function (f) {
      return '<li>' + esc(f) + '</li>';
    }).join('');
  }

  /* ------------------------------- Routing ------------------------------- */

  function parseHash() {
    var raw = (location.hash || '').replace(/^#/, '');
    if (!raw) return { tab: DEFAULT_TAB, anchor: null };

    var parts = raw.split('/');
    var head = parts[0];

    // #schedule/w1-wed-s2
    if (TABS.indexOf(head) !== -1) {
      return { tab: head, anchor: parts[1] || null };
    }
    // #w1-wed-s2 — a bare timetable anchor still works
    if (/^w\d-[a-z]{3}(-s\d)?$/.test(head)) {
      return { tab: 'schedule', anchor: head };
    }
    return { tab: DEFAULT_TAB, anchor: null };
  }

  function highlight(anchor) {
    document.querySelectorAll('.session.is-target').forEach(function (el) {
      el.classList.remove('is-target');
    });

    var el = document.getElementById(anchor);
    if (!el) return;

    if (el.classList.contains('session')) el.classList.add('is-target');

    // Let the panel paint before scrolling.
    requestAnimationFrame(function () {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function activate(tab, anchor, focusPanel) {
    document.querySelectorAll('.tab').forEach(function (btn) {
      var on = btn.dataset.tab === tab;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.tabIndex = on ? 0 : -1;
      if (on) btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });

    document.querySelectorAll('.panel').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.id === 'panel-' + tab);
    });

    if (anchor) {
      highlight(anchor);
    } else {
      window.scrollTo({ top: 0, behavior: focusPanel ? 'smooth' : 'auto' });
    }

    if (focusPanel) $('#panel-' + tab).focus({ preventScroll: true });
  }

  function route(focusPanel) {
    var r = parseHash();
    activate(r.tab, r.anchor, focusPanel);
  }

  function wireTabs() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.tab'));

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        location.hash = btn.dataset.tab;
      });

      // Left/right arrows move between tabs, as expected of a tablist.
      btn.addEventListener('keydown', function (e) {
        var i = buttons.indexOf(btn);
        var next = null;
        if (e.key === 'ArrowRight') next = buttons[(i + 1) % buttons.length];
        if (e.key === 'ArrowLeft') next = buttons[(i - 1 + buttons.length) % buttons.length];
        if (e.key === 'Home') next = buttons[0];
        if (e.key === 'End') next = buttons[buttons.length - 1];
        if (!next) return;
        e.preventDefault();
        next.focus();
        location.hash = next.dataset.tab;
      });
    });

    window.addEventListener('hashchange', function () { route(true); });
  }

  /* -------------------------------- Start -------------------------------- */

  renderHeader();
  renderProgram();
  renderSchedule();
  renderRegister();
  renderAbout();
  wireTabs();
  route(false);
})();
