(function () {
  var session = null;
  try {
    session = JSON.parse(localStorage.getItem('qvi.session') || 'null');
  } catch (e) {}
  if (!session || session.username !== 'reset') {
    location.replace('/login');
    return;
  }

  var sid = document.getElementById('sid');
  if (sid && session.sessionId) sid.textContent = session.sessionId;

  var TARGET = new Date(document.body.getAttribute('data-target')).getTime();
  var RAMP_MS = (parseInt(document.body.getAttribute('data-ramp-days'), 10) || 30) * 24 * 3600 * 1000;
  var intensity = 0;

  var dEl = document.getElementById('d');
  var hEl = document.getElementById('h');
  var mEl = document.getElementById('m');
  var sEl = document.getElementById('s');

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function tick() {
    var diff = TARGET - Date.now();
    if (diff < 0) diff = 0;
    var total = Math.floor(diff / 1000);
    var d = Math.floor(total / 86400);
    var h = Math.floor((total % 86400) / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    var ds = pad(d);
    var hs = pad(h);
    var ms = pad(m);
    var ss = pad(s);
    if (dEl.textContent !== ds) {
      dEl.textContent = ds;
      dEl.setAttribute('data-v', ds);
    }
    if (hEl.textContent !== hs) {
      hEl.textContent = hs;
      hEl.setAttribute('data-v', hs);
    }
    if (mEl.textContent !== ms) {
      mEl.textContent = ms;
      mEl.setAttribute('data-v', ms);
    }
    if (sEl.textContent !== ss) {
      sEl.textContent = ss;
      sEl.setAttribute('data-v', ss);
    }
    intensity = Math.max(0, Math.min(1, 1 - diff / RAMP_MS));
    document.documentElement.style.setProperty('--intensity', intensity.toFixed(3));
  }
  tick();
  setInterval(tick, 200);

  var canvas = document.getElementById('particles');
  var ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  var COLORS = ['#000000', '#0d0d0d', '#1a1a1a', '#150b26', '#2a1550', '#e5e5e5', '#7a7a7a'];
  var ps = [];

  function spawn() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: 1 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -(0.15 + Math.random() * 1.1),
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: 0.08 + Math.random() * 0.5,
      rot: Math.random() * Math.PI,
      rv: (Math.random() - 0.5) * 0.03,
    };
  }
  for (var i = 0; i < 220; i++) ps.push(spawn());

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var want = Math.round(30 + intensity * 260);
    while (ps.length < want) ps.push(spawn());
    if (ps.length > want) ps.length = want;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rv;
      if (p.y < -12) {
        p.y = canvas.height + 12;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -12) p.x = canvas.width + 12;
      if (p.x > canvas.width + 12) p.x = -12;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.a * (0.35 + intensity * 0.65);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  draw();

  var GLYPHS = ['█', '▓', '▒', '░', '███', '▓▒░', 'NULL', '0x3F', '//', '\\\\', '[DATA EXPUNGED]', '[INTEGRITY FAILURE]', 'RESET', '∿∿∿'];
  var fragLayer = document.createElement('div');
  fragLayer.style.cssText = 'position:fixed;inset:0;z-index:3;pointer-events:none;';
  document.body.appendChild(fragLayer);
  var maxFrag = 26;

  function spawnFrag() {
    var span = document.createElement('span');
    span.className = 'frag';
    span.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    span.style.left = Math.random() * 96 + 'vw';
    span.style.top = Math.random() * 96 + 'vh';
    var r = Math.random();
    span.style.color = r < 0.4 ? '#7c3aed' : r < 0.7 ? '#e5e5e5' : '#444444';
    span.style.opacity = '0';
    fragLayer.appendChild(span);
    var a = 0.25 + Math.random() * 0.6;
    requestAnimationFrame(function () {
      span.style.opacity = a;
    });
    var life = 350 + Math.random() * 1200;
    setTimeout(function () {
      span.style.opacity = '0';
    }, life);
    setTimeout(function () {
      span.remove();
    }, life + 500);
  }

  function glitchLoop() {
    var want = Math.round(intensity * maxFrag);
    if (fragLayer.children.length < want && Math.random() < 0.6) spawnFrag();
    if (intensity > 0.6 && Math.random() < intensity * 0.25) spawnFrag();
    setTimeout(glitchLoop, Math.max(60, 160 - intensity * 120));
  }
  glitchLoop();

  setInterval(function () {
    if (Math.random() < intensity * 0.35) {
      document.body.classList.add('glitching');
      setTimeout(function () {
        document.body.classList.remove('glitching');
      }, 70 + Math.random() * 110);
    }
  }, 180);
})();
