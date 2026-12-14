window.addEventListener('load', function () {
  setTimeout(function () {
    try {
      showTab('monthly-report-section', document.querySelectorAll('.nav-item')[10]);
      var m = document.getElementById('reportMonthInput');
      if (m) { m.value = '2026-12'; m.dispatchEvent(new Event('change', {bubbles:true})); }
      if (typeof renderMonthlyReport === 'function') renderMonthlyReport();
    } catch (e) { document.title = 'ERR1 ' + e.message; }
    setTimeout(function () {
      try { openReportSheet('share'); } catch (e) { document.title = 'ERR2 ' + e.message; }
    }, 1200);
  }, 2200);
});
