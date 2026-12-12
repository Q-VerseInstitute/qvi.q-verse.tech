(function () {
  var MIN = { guest: 0, researcher: 1, senior: 2, admin: 3 };
  var root = document.documentElement;
  var required = parseInt(root.getAttribute('data-required') || '0', 10);
  var raw = null;
  try { raw = localStorage.getItem('qvi.session'); } catch (e) {}
  var session = null;
  try { session = raw ? JSON.parse(raw) : null; } catch (e) {}
  if (!session || typeof session.role !== 'string') {
    var ret = encodeURIComponent(location.pathname + location.search);
    location.replace('/login?return=' + ret);
    return;
  }
  var clearance = MIN[session.role];
  root.setAttribute('data-role', session.role);
  if (typeof clearance !== 'number' || clearance < required) {
    root.setAttribute('data-denied', '1');
  }
})();
