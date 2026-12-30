// Remembers how a visitor first arrived, so a seller lead can say so (see /leads).
// A later ad or campaign click replaces it; it expires after 90 days.
(function () {
  var q = location.search.slice(1), ref = document.referrer;
  if (ref.indexOf(location.origin + '/') === 0) ref = '';
  var now = { source: q, referrer: ref, landing: location.pathname, at: Date.now() }, first = now;
  try {
    var saved = JSON.parse(localStorage.getItem('kt_first'));
    if (saved && now.at - saved.at < 90 * 864e5 && !/(^|&)(gclid|gbraid|wbraid|gad_source|utm_source|fbclid|li_fat_id)=/.test(q)) first = saved;
    else localStorage.setItem('kt_first', JSON.stringify(now));
  } catch (e) { /* storage blocked: use this page view */ }
  window.ktFirstVisit = first;
})();
