/* Thameen shared theme: the sky follows the time of day, and the firefly
   keeps count of the nights you complete. Loaded in <head> on every page. */
(function () {
  var SKY_KEY = 'thameen-sky', NIGHTS_KEY = 'thameen-nights';
  var root = document.documentElement;

  function autoSky() {
    var h = new Date().getHours();
    if (h >= 4 && h < 11) return 'dawn';
    if (h < 16) return 'day';
    if (h < 20) return 'sunset';
    return 'night';
  }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function write(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function mode() { return read(SKY_KEY) || 'auto'; }
  function apply() { var m = mode(); root.setAttribute('data-sky', m === 'auto' ? autoSky() : m); }
  apply();

  function today() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  var DAYS_KEY = 'thameen-days';
  function dayNum() { return Math.floor(Date.now() / 86400000); }
  function days() { try { return JSON.parse(read(DAYS_KEY)) || {}; } catch (e) { return {}; } }
  function nights() { try { return JSON.parse(read(NIGHTS_KEY)) || []; } catch (e) { return []; } }

  /* the sky itself: stars, moon or sun, and a quiet skyline */
  function paintSky() {
    var old = document.getElementById('skyLayer'); if (old) old.remove();
    var sky = root.getAttribute('data-sky');
    var stars = '', n = sky === 'night' ? 140 : sky === 'sunset' ? 40 : sky === 'dawn' ? 18 : 0;
    var seed = 7; function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (var i = 0; i < n; i++) {
      stars += '<circle cx="' + (r() * 100).toFixed(2) + '%" cy="' + (r() * (sky === 'night' ? 70 : 40)).toFixed(2) + '%" r="' + (r() * 1.1 + 0.3).toFixed(2) +
        '" opacity="' + (r() * 0.6 + 0.2).toFixed(2) + '"' + (i % 9 === 0 ? ' class="tw" style="animation-delay:-' + (r() * 5).toFixed(1) + 's"' : '') + '/>';
    }
    var orb = {
      night: '<svg class="orb moon" viewBox="0 0 64 64"><defs><mask id="cres"><rect width="64" height="64" fill="#fff"/><circle cx="43" cy="25" r="22" fill="#000"/></mask></defs><circle cx="31" cy="32" r="24" fill="#f6ead0" mask="url(#cres)"/></svg>',
      dawn: '<svg class="orb moon faint" viewBox="0 0 64 64"><defs><mask id="cres"><rect width="64" height="64" fill="#fff"/><circle cx="43" cy="25" r="22" fill="#000"/></mask></defs><circle cx="31" cy="32" r="24" fill="#fff" mask="url(#cres)"/></svg><div class="sunrise"></div>',
      day: '<div class="sun"></div>',
      sunset: '<div class="sunset-sun"></div>'
    }[sky];
    var layer = document.createElement('div');
    layer.id = 'skyLayer'; layer.className = 'sky-layer'; layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = '<svg class="stars" width="100%" height="100%">' + stars + '</svg>' + orb +
      '<svg class="skyline" viewBox="0 0 1200 140" preserveAspectRatio="xMidYMax slice">' +
      '<path d="M0 140 V118 H120 V104 q30 -34 60 0 V118 H260 V96 h6 V44 l4 -10 l4 10 V96 h6 V118 H420 V100 q50 -58 100 0 V118 H560 V112 H700 V92 q38 -46 76 0 V118 H860 V100 h6 V52 l4 -10 l4 10 V100 h6 V118 H1010 V106 q26 -30 52 0 V118 H1200 V140 Z"/></svg>';
    document.body.insertBefore(layer, document.body.firstChild);
  }

  window.Thameen = {
    sky: function () { return root.getAttribute('data-sky'); },
    skyMode: mode,
    setSky: function (m) { write(SKY_KEY, m); apply(); paintSky(); document.dispatchEvent(new Event('thameen:sky')); },
    nights: nights,
    today: today,
    /* a day has three parts: name, nuggets, play */
    dayNum: dayNum,
    days: days,
    partsToday: function () { return days()[dayNum()] || []; },
    markPart: function (p) {
      var d = days(), k = dayNum(); d[k] = d[k] || [];
      if (d[k].indexOf(p) < 0) { d[k].push(p); write(DAYS_KEY, JSON.stringify(d)); }
      if (p === 'name') { var n = nights(); if (n.indexOf(today()) < 0) { n.push(today()); write(NIGHTS_KEY, JSON.stringify(n)); } }
    },
    markNight: function () { window.Thameen.markPart('name'); },
    /* firefly brightness, 0 to 1: every part of every day adds a little */
    glow: function () { var d = days(), t = 0; for (var k in d) t += Math.min(d[k].length, 3) / 3; return Math.min(t, 30) / 30; },
    store: {
      get: function (k) { try { return JSON.parse(read(k)); } catch (e) { return null; } },
      set: function (k, v) { write(k, JSON.stringify(v)); }
    }
  };

  /* works offline once opened, and lets phones install it */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintSky); else paintSky();
})();
