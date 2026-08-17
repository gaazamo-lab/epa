/* ------------------------------------------------------------------
   Builds a printable sheet of QR codes pointing at the event page.
   Codes are generated in the browser — nothing leaves this machine.
   ------------------------------------------------------------------ */

(function () {
  'use strict';

  var baseInput = document.getElementById('base');
  var sessionsToggle = document.getElementById('sessions');
  var out = document.getElementById('out');

  var romans = ['I', 'II', 'III'];

  function defaultBase() {
    var url = location.origin + location.pathname.replace(/qr\.html$/, '');
    return url.replace(/\/$/, '') + '/';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function svgFor(text) {
    var qr = qrcode(0, 'M'); // auto version, medium error correction
    qr.addData(text);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }

  function card(label, sub, hash) {
    var base = baseInput.value.trim() || defaultBase();
    if (!/\/$/.test(base) && !/\.html$/.test(base)) base += '/';
    var url = base + '#' + hash;

    return '<div class="qr">' +
      svgFor(url) +
      '<div class="brand">' + esc(CONFIG.host) + '</div>' +
      '<div class="label">' + esc(label) + '</div>' +
      (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') +
      '<div class="url">' + esc(url) + '</div>' +
    '</div>';
  }

  function render() {
    var html = '';

    /* Main tabs */
    html += '<h2>Main sections</h2><div class="grid">';
    html += card('Programme', 'Opening line-up', 'program');
    html += card('Timetable', 'Full two-week schedule', 'schedule');
    html += card('Register', 'Sign in / attendance', 'register');
    html += card('About', 'About the masterclass', 'about');
    html += '</div>';

    /* One code per teaching day */
    SCHEDULE.forEach(function (week) {
      html += '<h2>' + esc(week.label) + ' — by day</h2><div class="grid">';
      week.days.forEach(function (day) {
        html += card(week.label + ' · ' + day.day, 'Opens the timetable at this day',
          'schedule/' + day.id);

        if (sessionsToggle.checked) {
          day.sessions.forEach(function (topic, i) {
            html += card(day.day + ' · Session ' + romans[i], topic,
              'schedule/' + day.id + '-s' + (i + 1));
          });
        }
      });
      html += '</div>';
    });

    out.innerHTML = html;
  }

  baseInput.value = defaultBase();
  baseInput.addEventListener('input', render);
  sessionsToggle.addEventListener('change', render);
  document.getElementById('print').addEventListener('click', function () { window.print(); });

  render();
})();
