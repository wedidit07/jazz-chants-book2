/* Jazz Chants · Book 2 — 전체 20곡 독립 웹앱 (Book 1 최종 디자인·규칙 승계) */
(function () {
  'use strict';

  var DATA = window.JAZZ_DATA;
  var STORAGE_KEY = 'jazzChantsBook2.v1';

  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4v13.2a1 1 0 0 0 1.53.85l10.2-6.6a1 1 0 0 0 0-1.7L9.53 4.55A1 1 0 0 0 8 5.4z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.6" height="14" rx="1.6" fill="currentColor"/><rect x="13.4" y="5" width="4.6" height="14" rx="1.6" fill="currentColor"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 9.4v5.2a1 1 0 0 0 1 1h3l4.4 3.7a1 1 0 0 0 1.65-.76V5.46a1 1 0 0 0-1.65-.76L7.5 8.4h-3a1 1 0 0 0-1 1z" fill="currentColor"/><path d="M16.4 8.6a5 5 0 0 1 0 6.8M18.9 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.9l2.75 5.75 6.25.8-4.6 4.35 1.2 6.25L12 17l-5.6 3.05 1.2-6.25L3 9.45l6.25-.8z" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.6 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    loop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2.5l3.5 3.5L17 9.5M20.5 6H8a4.5 4.5 0 0 0-4.5 4.5M7 21.5L3.5 18 7 14.5M3.5 18H16a4.5 4.5 0 0 0 4.5-4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    eraser: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.4 19.5l-4.6-4.6a1.5 1.5 0 0 1 0-2.12l7.35-7.35a1.5 1.5 0 0 1 2.12 0l5.3 5.3a1.5 1.5 0 0 1 0 2.12l-6.65 6.65z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.6 8.9l5.6 5.6M6.5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    clear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 7V4.8h4V7M7.2 7l1 12.2h7.6l1-12.2M10 11v5M14 11v5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    music: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 17.6V5.6l9-1.9v11.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 5.6l9-1.9v3.2l-9 1.9z" fill="currentColor"/><circle cx="6.6" cy="17.8" r="3" fill="currentColor"/><circle cx="15.6" cy="15.7" r="3" fill="currentColor"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.8 11.2a6.2 6.2 0 0 0 12.4 0M12 17.4v3.4M8.6 20.8h6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'
  };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function $(id) { return document.getElementById(id); }

  /* ---------------- state ---------------- */

  function defaultCardState(card) {
    switch (card.kind) {
      case 'choice': return { solved: card.questions.map(function () { return false; }) };
      case 'order': return { pick: [], done: false };
      case 'match': return { done: card.pairs.map(function () { return false; }) };
      case 'fill': return { done: card.items.map(function () { return false; }), picked: card.items.map(function () { return ''; }) };
      case 'sort': return { done: card.items.map(function () { return false; }) };
      case 'count': return { found: [] };
      default: return {};
    }
  }

  function defaultSongState(song) {
    var st = { say: song.sentences.map(function () { return 0; }), repeat: 0, speed: 1, loop: false };
    if (song.doIt.type === 'ernie') {
      st.greet = song.doIt.greet.questions.map(function () { return false; });
      st.order = false;
      st.orderPick = [];
    } else if (song.doIt.type === 'giveMeAC') {
      st.spell = [];
      st.an = [];
    } else {
      st.cards = {};
      (song.doIt.cards || []).forEach(function (c) { st.cards[c.id] = defaultCardState(c); });
    }
    return st;
  }

  function findCard(song, cardId) {
    var cards = (song && song.doIt && song.doIt.cards) || [];
    for (var i = 0; i < cards.length; i++) if (cards[i].id === cardId) return cards[i];
    return null;
  }

  function traceDef(song) {
    if (song.doIt.type === 'ernie') return song.doIt.trace;
    if (song.doIt.type === 'cards') {
      for (var i = 0; i < song.doIt.cards.length; i++) if (song.doIt.cards[i].kind === 'trace') return song.doIt.cards[i];
    }
    return null;
  }

  function countWordNorm(w) {
    return String(w).toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '');
  }

  function countTargets(card) {
    var target = countWordNorm(card.target);
    var tokens = [];
    (card.lines || []).forEach(function (line, li) {
      String(line).split(/\s+/).forEach(function (raw, ti) {
        if (!raw) return;
        var norm = countWordNorm(raw);
        tokens.push({ k: li * 1000 + ti, li: li, ti: ti, raw: raw, norm: norm, hit: norm === target });
      });
    });
    var total = 0;
    tokens.forEach(function (t) { if (t.hit) total++; });
    return { tokens: tokens, total: total, target: target };
  }

  function defaultState() {
    var s = { v: 1, sayRate: 'normal', songs: {} };
    DATA.songs.forEach(function (song) { s.songs[song.id] = defaultSongState(song); });
    return s;
  }

  function loadState() {
    var base = defaultState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      if (parsed.sayRate === 'slow' || parsed.sayRate === 'normal') base.sayRate = parsed.sayRate;
      DATA.songs.forEach(function (song) {
        var src = (parsed.songs && parsed.songs[song.id]) || {};
        var cur = base.songs[song.id];
        if (Array.isArray(src.say) && src.say.length === cur.say.length) {
          cur.say = src.say.map(function (n) { return Math.max(0, Math.min(3, Number(n) || 0)); });
        }
        cur.repeat = Math.max(0, Math.min(5, Number(src.repeat) || 0));
        cur.speed = [0.75, 1, 1.25].indexOf(Number(src.speed)) >= 0 ? Number(src.speed) : 1;
        cur.loop = !!src.loop;
        if (song.doIt.type === 'ernie') {
          if (Array.isArray(src.greet) && src.greet.length === cur.greet.length) cur.greet = src.greet.map(Boolean);
          cur.order = !!src.order;
          if (Array.isArray(src.orderPick)) {
            var max = song.doIt.order.answer.length;
            cur.orderPick = src.orderPick.filter(function (n) { return typeof n === 'number' && n >= 0 && n < max; });
            if (cur.orderPick.length > max) cur.orderPick = cur.orderPick.slice(0, max);
          }
        } else if (song.doIt.type === 'giveMeAC') {
          if (Array.isArray(src.spell)) {
            cur.spell = src.spell.filter(function (id) { return song.doIt.spelling.words.some(function (w) { return w.id === id; }); });
          }
          if (Array.isArray(src.an)) {
            cur.an = src.an.filter(function (l) { return song.doIt.anQuiz.items.indexOf(l) >= 0; });
          }
        } else if (song.doIt.type === 'cards' && src.cards && typeof src.cards === 'object') {
          (song.doIt.cards || []).forEach(function (c) {
            var cs = src.cards[c.id];
            var def = cur.cards[c.id];
            if (!cs || !def || typeof cs !== 'object') return;
            if (c.kind === 'choice' && Array.isArray(cs.solved) && cs.solved.length === def.solved.length) {
              def.solved = cs.solved.map(Boolean);
            } else if (c.kind === 'order') {
              if (Array.isArray(cs.pick)) {
                def.pick = cs.pick.filter(function (n) { return typeof n === 'number' && n >= 0 && n < c.answer.length; });
                if (def.pick.length > c.answer.length) def.pick = def.pick.slice(0, c.answer.length);
                // 순서가 어긋난 저장값은 버린다
                for (var pi = 0; pi < def.pick.length; pi++) if (def.pick[pi] !== pi) { def.pick = def.pick.slice(0, pi); break; }
              }
              def.done = !!cs.done && def.pick.length >= c.answer.length;
            } else if ((c.kind === 'match' || c.kind === 'fill' || c.kind === 'sort') && Array.isArray(cs.done) && cs.done.length === def.done.length) {
              def.done = cs.done.map(Boolean);
              if (c.kind === 'fill' && Array.isArray(cs.picked) && cs.picked.length === def.picked.length) {
                def.picked = cs.picked.map(function (v) { return typeof v === 'string' ? v : ''; });
              }
            } else if (c.kind === 'count' && Array.isArray(cs.found)) {
              var targets = countTargets(c);
              def.found = cs.found.filter(function (n) {
                return targets.tokens.some(function (t) { return t.k === n && t.hit; });
              });
            }
          });
        }
      });
      return base;
    } catch (err) {
      return base;
    }
  }

  var state = loadState();

  function save() {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (err) { /* ignore */ }
  }

  function songById(id) {
    for (var i = 0; i < DATA.songs.length; i++) if (DATA.songs[i].id === id) return DATA.songs[i];
    return null;
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  /* ---------------- audio ---------------- */

  var audio = $('player');
  var loadedSongId = null;
  var ui = {};
  var seeking = false;
  var seekTimer = null;

  function fmt(t) {
    if (!isFinite(t) || t < 0) return '0:00';
    var s = Math.floor(t);
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }

  function setUpAudioForSong(song) {
    if (loadedSongId !== song.id) {
      audio.pause();
      audio.src = song.audio;
      try { audio.load(); } catch (err) { /* ignore */ }
      loadedSongId = song.id;
    }
    var st = state.songs[song.id];
    audio.defaultPlaybackRate = st.speed;
    audio.playbackRate = st.speed;
    audio.loop = !!st.loop;
  }

  function syncTime() {
    if (!ui.playBtn) return;
    if (ui.cur) ui.cur.textContent = fmt(audio.currentTime);
    var d = audio.duration;
    if (!seeking && isFinite(d) && d > 0 && ui.seek) {
      var p = Math.min(1, Math.max(0, audio.currentTime / d));
      ui.seek.value = Math.round(p * 1000);
      ui.seek.style.setProperty('--p', (p * 100).toFixed(1) + '%');
    }
  }

  function syncDuration() {
    if (!ui.playBtn) return;
    var d = audio.duration;
    if (ui.dur) ui.dur.textContent = (isFinite(d) && d > 0) ? fmt(d) : '--:--';
    syncTime();
  }

  function syncPlayState() {
    if (!ui.playBtn) return;
    var playing = !audio.paused && !audio.ended;
    ui.playBtn.innerHTML = playing ? ICON.pause : ICON.play;
    ui.playBtn.classList.toggle('playing', playing);
    ui.playBtn.setAttribute('aria-label', playing ? '일시정지' : '재생');
  }

  function syncSpeedUI() {
    if (!ui.speeds) return;
    ui.speeds.forEach(function (b) {
      var on = Number(b.dataset.v) === Number(currentState().speed);
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function syncLoopUI() {
    if (!ui.loopBtn) return;
    var on = !!currentState().loop;
    ui.loopBtn.classList.toggle('on', on);
    ui.loopBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    var span = ui.loopBtn.querySelector('span');
    if (span) span.textContent = on ? '한 곡 반복 중' : '한 곡 반복';
  }

  function currentState() {
    var r = getRoute();
    if (r.view === 'song') return state.songs[r.song.id];
    return { speed: 1, loop: false };
  }

  function syncPlayerAll() {
    if (!ui.playBtn) return;
    syncPlayState();
    syncDuration();
    syncSpeedUI();
    syncLoopUI();
    if (ui.err) ui.err.hidden = !audio.error;
    window.setTimeout(syncTime, 0);
  }

  audio.addEventListener('timeupdate', syncTime);
  audio.addEventListener('loadedmetadata', function () {
    var r = getRoute();
    if (r.view === 'song' && loadedSongId === r.song.id) {
      var st = state.songs[r.song.id];
      audio.defaultPlaybackRate = st.speed;
      audio.playbackRate = st.speed;
      audio.loop = !!st.loop;
    }
    syncDuration();
  });
  audio.addEventListener('durationchange', syncDuration);
  audio.addEventListener('play', function () { syncPlayState(); if (ui.err) ui.err.hidden = true; });
  audio.addEventListener('pause', syncPlayState);
  audio.addEventListener('ended', syncPlayState);
  audio.addEventListener('error', function () { if (ui.err) ui.err.hidden = !audio.error; });

  function bindPlayerUI(song) {
    ui = {
      playBtn: $('playBtn'),
      seek: $('seek'),
      cur: $('curTime'),
      dur: $('durTime'),
      err: $('audioError'),
      loopBtn: $('loopBtn'),
      speeds: Array.prototype.slice.call(document.querySelectorAll('.speed-btn'))
    };
    if (!ui.playBtn) return;

    ui.playBtn.addEventListener('click', function () {
      if (audio.paused) {
        var pr = audio.play();
        if (pr && pr.catch) pr.catch(function () { if (ui.err) ui.err.hidden = false; });
      } else {
        audio.pause();
      }
    });

    ui.seek.addEventListener('input', function () {
      seeking = true;
      var d = audio.duration;
      if (isFinite(d) && d > 0) {
        var t = (Number(ui.seek.value) / 1000) * d;
        audio.currentTime = t;
        if (ui.cur) ui.cur.textContent = fmt(t);
        ui.seek.style.setProperty('--p', (Number(ui.seek.value) / 10).toFixed(1) + '%');
      }
      window.clearTimeout(seekTimer);
      seekTimer = window.setTimeout(function () { seeking = false; }, 350);
    });

    syncPlayerAll();
  }

  /* ---------------- speech ---------------- */

  var voices = [];
  function loadVoices() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (err) { voices = []; }
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }

  function speakBySynthesis(text) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      toast('이 기기에서는 듣기 기능을 지원하지 않아요.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = state.sayRate === 'slow' ? 0.65 : 1.0;
      u.pitch = 1;
      if (!voices.length) loadVoices();
      var v = null;
      for (var i = 0; i < voices.length; i++) if (/^en[-_]US/i.test(voices[i].lang)) { v = voices[i]; break; }
      if (!v) for (var j = 0; j < voices.length; j++) if (/^en/i.test(voices[j].lang)) { v = voices[j]; break; }
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (err) {
      toast('듣기를 재생하지 못했어요.');
    }
  }

  /* 문장 듣기: 내장 MP3를 먼저 재생하고, MP3를 불러오지 못할 때만 기기 음성(speechSynthesis)으로 넘어간다. */
  var sentenceAudio = null;
  var sentenceBtn = null;
  var sentencePlayId = 0;

  function stopSentenceAudio() {
    if (sentenceAudio) {
      sentenceAudio.onended = null;
      sentenceAudio.onerror = null;
      try { sentenceAudio.pause(); } catch (err) { /* ignore */ }
      sentenceAudio = null;
    }
    if (sentenceBtn) {
      sentenceBtn.classList.remove('playing');
      sentenceBtn.removeAttribute('aria-pressed');
      sentenceBtn = null;
    }
  }

  function speakSentence(song, si, btn) {
    var text = song.sentences[si];
    if (!text) return;
    // 재생 중인 같은 버튼을 다시 누르면 멈춘다
    if (btn && sentenceBtn === btn) { stopSentenceAudio(); return; }
    var src = song.sentenceAudio ? song.sentenceAudio[si] : null;
    var rate = state.sayRate === 'slow' ? 0.7 : 1.0;
    stopSentenceAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (err) { /* ignore */ }
    if (audio && !audio.paused) audio.pause();   // 노래가 켜져 있으면 잠깐 멈춰 문장에 집중
    if (!src) { speakBySynthesis(text); return; }

    var myId = ++sentencePlayId;
    var a = new window.Audio(src);
    a.preload = 'auto';
    a.defaultPlaybackRate = rate;
    a.playbackRate = rate;
    sentenceAudio = a;
    sentenceBtn = btn || null;
    if (btn) {
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed', 'true');
    }
    var fellBack = false;
    var fallback = function () {
      if (fellBack || myId !== sentencePlayId) return;
      fellBack = true;
      stopSentenceAudio();
      speakBySynthesis(text);
    };
    a.addEventListener('loadedmetadata', function () { try { a.playbackRate = rate; } catch (err) { /* ignore */ } });
    a.addEventListener('playing', function () { try { a.playbackRate = rate; } catch (err) { /* ignore */ } });
    a.onended = function () { if (myId === sentencePlayId) stopSentenceAudio(); };
    a.onerror = fallback;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(fallback);
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { t.hidden = true; }, 2400);
  }

  /* ---------------- routing / views ---------------- */

  var app = $('app');
  var currentRoute = null;

  function getRoute() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (parts[0] === 'song' && parts[1]) {
      var song = songById(parts[1]);
      if (song) {
        return { view: 'song', song: song, tab: parts[2] === 'study' ? 'study' : 'sing' };
      }
    }
    return { view: 'home' };
  }

  function kindOf(song) {
    if (song.kind) return song.kind;
    return song.badge.indexOf('CHANT') === 0 ? 'CHANT' : 'SONG';
  }

  function hexToRgb(hex) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    if (!isFinite(n)) return '0,0,0';
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(',');
  }

  function mixHex(hex, target, t) {
    var a = hexToRgb(hex).split(',').map(Number);
    var b = hexToRgb(target).split(',').map(Number);
    var out = a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); });
    return '#' + out.map(function (v) { return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }

  /* 곡별 포인트 색: 기존 1·2곡은 CSS 클래스(--song-orange/--song-blue), 신규 곡은 accent에서 파생 */
  function accentStyle(song) {
    if (song.id === 'ernie' || song.id === 'give-me-a-c' || !song.accent) return '';
    var a = song.accent;
    return ' style="--accent:' + a + ';--accent-dark:' + mixHex(a, '#000000', 0.18) +
      ';--accent-soft:' + mixHex(a, '#ffffff', 0.90) +
      ';--accent-line:' + mixHex(a, '#ffffff', 0.76) +
      ';--accent-wash:' + mixHex(a, '#ffffff', 0.95) +
      ';--accent-glow:rgba(' + hexToRgb(a) + ',.18)"';
  }

  function badgeHtml(song) {
    var k = kindOf(song);
    return '<span class="badge badge--' + esc(song.id) + ' badge--' + k.toLowerCase() + '">' +
      (k === 'CHANT' ? ICON.mic : ICON.music) + '<span>' + esc(song.badge) + '</span></span>';
  }

  function homeView() {
    var total = DATA.songs.length;
    var songCount = DATA.songs.filter(function (s) { return kindOf(s) === 'SONG'; }).length;
    var chantCount = total - songCount;

    var cards = DATA.songs.map(function (song) {
      return '' +
        '<a class="song-card song-card--' + esc(song.id) + '" data-kind="' + kindOf(song) + '" href="#/song/' + song.id + '/sing" aria-label="' + esc(song.title) + ' 시작하기"' + accentStyle(song) + '>' +
          '<div class="song-card-art">' +
            '<img src="' + song.look + '" alt="' + esc(song.lookAlt) + '" loading="lazy">' +
          '</div>' +
          '<div class="song-card-body">' +
            badgeHtml(song) +
            '<h2>' + esc(song.title) + '</h2>' +
            '<p class="song-topic">' + esc(song.topic) + '</p>' +
            '<div class="song-card-foot">' +
              '<span class="status">시작하기</span><span class="go">' + ICON.arrowRight + '</span>' +
            '</div>' +
          '</div>' +
        '</a>';
    }).join('');

    return '' +
      '<header class="home-hero">' +
        '<div class="hero-in">' +
          '<img class="hero-icon" src="assets/img/icon-music.webp" alt="">' +
          '<div class="hero-text">' +
            '<h1>Jazz Chants · Book 2</h1>' +
            '<p>' + esc(DATA.subtitle) + '</p>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<main class="page home-main">' +
        '<p class="home-kinds" aria-label="수록 곡 구성">' +
          '<span class="pm pm--song">' + ICON.music + ' 노래(SONG) ' + songCount + '곡</span>' +
          '<span class="pm pm--chant">' + ICON.mic + ' 챈트(CHANT) ' + chantCount + '곡</span>' +
        '</p>' +
        '<div class="song-grid">' + cards + '</div>' +
        '<p class="home-foot">Jazz Chants Book 2 · 20곡 전체 수록 · Chant 22 It\'s Time to Go to Bed ~ Chant 41 Gus Always Takes the Bus</p>' +
      '</main>';
  }

  function songView(song, tab) {
    var idx = DATA.songs.indexOf(song);
    var prev = DATA.songs[idx - 1];
    var next = DATA.songs[idx + 1];
    var pager = '' +
      '<nav class="pager" aria-label="다른 곡">' +
        (prev
          ? '<a class="pager-btn prev" href="#/song/' + prev.id + '/' + tab + '">' + ICON.back + '<span><small>이전 곡</small>' + esc(prev.title) + '</span></a>'
          : '<span class="pager-spacer"></span>') +
        (next
          ? '<a class="pager-btn next" href="#/song/' + next.id + '/' + tab + '"><span><small>다음 곡</small>' + esc(next.title) + '</span>' + ICON.arrowRight + '</a>'
          : '<span class="pager-spacer"></span>') +
      '</nav>';

    return '' +
      '<header class="songbar songbar--' + esc(song.id) + '"' + accentStyle(song) + '>' +
        '<div class="songbar-in">' +
          '<a class="round-btn back" href="#/" aria-label="홈으로">' + ICON.back + '</a>' +
          '<div class="songbar-title">' +
            badgeHtml(song) +
            '<h1>' + esc(song.title) + '</h1>' +
          '</div>' +
        '</div>' +
        '<nav class="tabs" role="tablist" aria-label="활동 선택">' +
          '<a class="tab tab--sing' + (tab === 'sing' ? ' active' : '') + '" role="tab" aria-selected="' + (tab === 'sing') + '" href="#/song/' + song.id + '/sing">' + ICON.music + '<span>Let\'s Sing!</span></a>' +
          '<a class="tab tab--study' + (tab === 'study' ? ' active' : '') + '" role="tab" aria-selected="' + (tab === 'study') + '" href="#/song/' + song.id + '/study">' + ICON.mic + '<span>Let\'s Speak &amp; Do It!</span></a>' +
        '</nav>' +
      '</header>' +
      (tab === 'sing' ? singView(song) : studyView(song)) +
      pager;
  }

  function singView(song) {
    var st = state.songs[song.id];
    var lines = song.lyrics.map(function (l, i) {
      return '<li class="' + (l.echo ? 'echo' : '') + (l.gapAfter ? ' gap' : '') + '">' +
        '<button type="button" class="lyric-line" data-action="lyric" data-i="' + i + '" aria-pressed="false">' + esc(l.text) + '</button></li>';
    }).join('');
    var wordChips = song.words.map(function (w) {
      var imgs = w.imgs || [w.img];
      return '<div class="word-chip"><span class="word-chip-img' + (imgs.length > 1 ? ' multi' : '') + '">' +
        imgs.map(function (src) { return '<img src="' + src + '" alt="" loading="lazy">'; }).join('') +
        '</span><span>' + esc(w.label) + '</span></div>';
    }).join('');
    var speeds = [0.75, 1, 1.25];

    return '' +
      '<main class="page sing-page">' +
        '<div class="sing-main">' +
          '<section class="card player-card" aria-label="노래 듣기">' +
              '<div class="player-top">' +
                '<button type="button" class="play-btn" id="playBtn" aria-label="재생">' + ICON.play + '</button>' +
                '<div class="player-meta">' +
                  '<strong>' + esc(song.title) + '</strong>' +
                  '<span>' + esc(song.badge) + ' · 듣기</span>' +
                '</div>' +
                '<div class="player-time"><span id="curTime">0:00</span><span class="sep">/</span><span id="durTime">--:--</span></div>' +
              '</div>' +
              '<input type="range" id="seek" class="seek" min="0" max="1000" step="1" value="0" aria-label="재생 위치">' +
              '<div class="player-controls">' +
                '<div class="speed-group" role="group" aria-label="재생 속도">' +
                  '<span class="ctl-label">속도</span>' +
                  speeds.map(function (v) {
                    return '<button type="button" class="seg-btn speed-btn" data-action="speed" data-v="' + v + '" aria-pressed="false">' + (v === 1 ? '1.0x' : v + 'x') + '</button>';
                  }).join('') +
                '</div>' +
                '<button type="button" class="loop-btn" id="loopBtn" data-action="loop" aria-pressed="false">' + ICON.loop + '<span>한 곡 반복</span></button>' +
              '</div>' +
              '<p class="audio-error" id="audioError" hidden>음원을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>' +
            '</section>' +
            '<section class="words-row words-row--' + song.words.length + '" aria-label="노래 속 낱말">' + wordChips + '</section>' +
            '<section class="card lyrics-card" aria-label="가사">' +
              '<div class="lyrics-head">' +
                '<h2>가사 · Lyrics</h2>' +
                '<span class="hint">한 줄을 누르면 짚어 줘요!</span>' +
              '</div>' +
              '<ol class="lyrics">' + lines + '</ol>' +
              '<div class="repeat-row">' +
                '<span class="repeat-q">이 노래를 몇 번 불렀나요?</span>' +
                '<div class="repeat-stars" role="group" aria-label="부른 횟수">' +
                  [0, 1, 2, 3, 4].map(function (i) {
                    var on = i < st.repeat;
                    return '<button type="button" class="star-btn' + (on ? ' on' : '') + '" data-action="repeat" data-n="' + (i + 1) + '" aria-label="' + (i + 1) + '번 불렀어요" aria-pressed="' + on + '">' + ICON.star + '</button>';
                  }).join('') +
                '</div>' +
              '</div>' +
            '</section>' +
            '<p class="sing-note">' + esc(song.singCaption) + '</p>' +
        '</div>' +
      '</main>';
  }

  function studyView(song) {
    var st = state.songs[song.id];
    var sayRows = song.sentences.map(function (s, i) {
      var c = st.say[i] || 0;
      return '' +
        '<div class="say-row">' +
          '<div class="say-text">' + esc(s) + '</div>' +
          '<div class="say-actions">' +
            '<button type="button" class="listen-btn" data-action="speak" data-i="' + i + '">' + ICON.speaker + '<span class="idle-label">듣기</span><span class="playing-label">재생 중…</span></button>' +
            '<div class="say-stars" role="group" aria-label="Say It 3 Times">' +
              [0, 1, 2].map(function (j) {
                var on = j < c;
                return '<button type="button" class="star-btn' + (on ? ' on' : '') + '" data-action="say" data-i="' + i + '" data-j="' + j + '" aria-label="' + (j + 1) + '번 따라 말했어요" aria-pressed="' + on + '">' + ICON.star + '</button>';
              }).join('') +
            '</div>' +
            '<span class="say-count" data-say-count="' + i + '">' + c + '/3</span>' +
          '</div>' +
        '</div>';
    }).join('');

    var slowOn = state.sayRate === 'slow';
    var doIt = song.doIt.type === 'ernie' ? ernieDoIt(song) : (song.doIt.type === 'giveMeAC' ? giveMeADoIt(song) : cardsDoIt(song));

    return '' +
      '<main class="page study-page">' +
        '<div class="study">' +
          '<section class="card sec" id="secSay">' +
            '<div class="sec-head">' +
              '<span class="letter-badge">A</span>' +
              '<h2>Today\'s Sentences</h2>' +
              '<span class="pill">Say It 3 Times!</span>' +
            '</div>' +
            '<div class="speech-bar">' +
              '<span class="ctl-label">듣기 속도</span>' +
              '<div class="speed-group" role="group" aria-label="말하기 속도">' +
                '<button type="button" class="seg-btn say-rate-btn' + (slowOn ? ' on' : '') + '" data-action="sayrate" data-r="slow" aria-pressed="' + slowOn + '">느리게</button>' +
                '<button type="button" class="seg-btn say-rate-btn' + (!slowOn ? ' on' : '') + '" data-action="sayrate" data-r="normal" aria-pressed="' + (!slowOn) + '">보통</button>' +
              '</div>' +
              '<span class="speech-hint">문장을 듣고 3번 따라 말하며 별을 채워요.</span>' +
            '</div>' +
            '<div class="say-list">' + sayRows + '</div>' +
          '</section>' +

          '<section class="card sec sec-grammar">' +
            '<div class="sec-head">' +
              '<span class="letter-badge">B</span>' +
              '<h2>Grammar Point</h2>' +
            '</div>' +
            '<div class="grammar">' +
              '<div class="grammar-title">' + esc(song.grammar.title) + '</div>' +
              '<ul>' + song.grammar.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>' +
            '</div>' +
          '</section>' +

          '<section class="sec sec-doit">' +
            '<div class="sec-head big">' +
              '<span class="letter-badge">C</span>' +
              '<h2>Let\'s Do It!</h2>' +
            '</div>' +
            '<div class="doit-grid">' + doIt + '</div>' +
          '</section>' +
        '</div>' +
      '</main>';
  }

  /* ---------------- Do It: Ernie ---------------- */

  function quizGreetInner(song) {
    var st = state.songs[song.id];
    var g = song.doIt.greet;
    var qs = g.questions.map(function (q, qi) {
      var solved = !!st.greet[qi];
      var opts = g.options.map(function (op, oi) {
        var cls = 'opt-btn';
        if (solved && op === q.answer) cls += ' correct';
        return '<button type="button" class="' + cls + '" data-action="greet" data-q="' + qi + '" data-o="' + oi + '"' + (solved ? ' disabled' : '') + '>' + esc(op) + '</button>';
      }).join('');
      return '' +
        '<div class="quiz-q' + (solved ? ' solved' : '') + '" data-q="' + qi + '">' +
          '<p class="q-title"><span class="q-num">Q' + (qi + 1) + '</span>' + esc(q.q) + '</p>' +
          '<div class="opts">' + opts + '</div>' +
          '<p class="q-feedback" aria-live="polite">' + (solved ? '정답이에요!' : '') + '</p>' +
        '</div>';
    }).join('');
    return '' +
      '<div class="doit-head"><h3>' + esc(g.title) + '</h3><span class="progress-pill" id="greetProgress">' +
        st.greet.filter(Boolean).length + ' / ' + g.questions.length + '</span></div>' +
      '<p class="hint">' + esc(g.hint) + '</p>' + qs;
  }

  var orderShuffles = {};

  function getOrderShuffle(song) {
    var ans = song.doIt.order.answer;
    var cached = orderShuffles[song.id];
    if (!cached || cached.length !== ans.length) {
      var arr = ans.map(function (_, i) { return i; });
      for (var tries = 0; tries < 20; tries++) {
        shuffle(arr);
        var identity = arr.every(function (v, i) { return v === i; });
        if (!identity) break;
      }
      cached = arr;
      orderShuffles[song.id] = cached;
    }
    return cached;
  }

  function orderInner(song) {
    var st = state.songs[song.id];
    var o = song.doIt.order;
    var ans = o.answer;
    var placed = st.orderPick || [];
    var done = !!st.order || placed.length >= ans.length;
    var order = getOrderShuffle(song);

    var slots = ans.map(function (_, i) {
      var filled = i < placed.length;
      return '<li class="order-slot' + (filled ? ' filled' : '') + '">' +
        '<span class="slot-num">' + (i + 1) + '</span>' +
        '<span class="slot-text">' + (filled ? esc(ans[i]) : '?') + '</span></li>';
    }).join('');

    var cards = order.map(function (origIdx) {
      var used = placed.indexOf(origIdx) >= 0;
      return '<button type="button" class="order-card' + (used ? ' used' : '') + '" data-action="order" data-i="' + origIdx + '"' + (used || done ? ' disabled' : '') + '>' + esc(ans[origIdx]) + '</button>';
    }).join('');

    return '' +
      '<div class="doit-head"><h3>' + esc(o.title) + '</h3><span class="progress-pill" id="orderProgress">' + Math.min(placed.length, ans.length) + ' / ' + ans.length + '</span></div>' +
      '<p class="hint">' + esc(o.hint) + '</p>' +
      '<ol class="order-slots">' + slots + '</ol>' +
      '<div class="order-bank">' + cards + '</div>' +
      '<p class="feedback' + (done ? ' ok' : '') + '" id="orderFeedback" aria-live="polite">' + (done ? '정답이에요! 노래 가사를 순서대로 놓았어요.' : '&nbsp;') + '</p>';
  }

  function traceInner(song) {
    return traceInnerFromDef(song.doIt.trace);
  }

  function traceInnerFromDef(t) {
    var colors = ['#176951', '#F28C28', '#2F6BFF', '#D6336C'];
    return '' +
      '<div class="doit-head"><h3>' + esc(t.title) + '</h3></div>' +
      '<p class="hint">' + esc(t.hint) + '</p>' +
      '<div class="trace-words" role="group" aria-label="따라 쓸 문장">' +
        t.words.map(function (w) {
          return '<button type="button" class="trace-word-btn" data-action="traceword" data-w="' + esc(w) + '">' + esc(w) + '</button>';
        }).join('') +
        '<button type="button" class="trace-word-btn" data-action="traceword" data-w="__free">' + esc(t.free) + '</button>' +
      '</div>' +
      '<div class="canvas-wrap">' +
        '<div class="trace-guide" id="traceGuide" aria-hidden="true"></div>' +
        '<canvas id="traceCanvas" aria-label="따라 쓰기와 그리기 캔버스"></canvas>' +
      '</div>' +
      '<div class="trace-tools">' +
        '<div class="color-swatches" role="group" aria-label="색상">' +
          colors.map(function (c) {
            return '<button type="button" class="swatch" data-action="tracecolor" data-c="' + c + '" style="--c:' + c + '" aria-label="색깔 ' + c + '"></button>';
          }).join('') +
        '</div>' +
        '<button type="button" class="tool-btn" data-action="traceeraser" aria-pressed="false">' + ICON.eraser + '<span>지우개</span></button>' +
        '<button type="button" class="tool-btn" data-action="traceclear">' + ICON.clear + '<span>초기화</span></button>' +
      '</div>';
  }

  function ernieDoIt(song) {
    return '' +
      '<div class="card doit-card" id="greetCard">' + quizGreetInner(song) + '</div>' +
      '<div class="card doit-card" id="orderCard">' + orderInner(song) + '</div>' +
      '<div class="card doit-card trace-card" id="traceCard">' + traceInner(song) + '</div>';
  }

  /* ---------------- Do It: Give Me a C ---------------- */

  var spellCur = null;

  function newSpellCur(word) {
    var letters = word.word.split('');
    var need = letters.slice(1);
    var alpha = 'abcdefghijklmnopqrstuvwxyz'.split('');
    var pool = shuffle(alpha.filter(function (c) { return letters.indexOf(c) < 0; }));
    var distract = pool.slice(0, 2);
    var bank = shuffle(need.concat(distract)).map(function (ch) { return { ch: ch, used: false }; });
    return {
      id: word.id, word: word.word,
      slots: [letters[0]].concat(new Array(need.length).fill(null)),
      bank: bank, phase: 'input'
    };
  }

  function spellCardInner(song) {
    var st = state.songs[song.id];
    var sp = song.doIt.spelling;
    var total = sp.words.length;
    var ex = song.doIt.example;
    var word = null;
    for (var i = 0; i < sp.words.length; i++) if (st.spell.indexOf(sp.words[i].id) < 0) { word = sp.words[i]; break; }

    var exHtml = '' +
      '<div class="spell-example">' +
        '<img src="' + ex.img + '" alt="">' +
        '<div class="ex-text"><span class="tag">보기</span>' +
          '<span class="ex-letters">' + ex.letters.map(function (l) { return '<b>' + esc(l) + '</b>'; }).join('') + '</span>' +
          '<span class="ex-word">' + esc(ex.word) + '</span>' +
        '</div>' +
      '</div>';

    var head = '<div class="doit-head"><h3>' + esc(sp.title) + '</h3><span class="progress-pill">' +
      (word ? (sp.words.indexOf(word) + 1) : total) + ' / ' + total + '</span></div>' +
      '<p class="hint">' + esc(sp.hint) + '</p>';

    // 방금 맞힌 낱말은 결과 화면을 먼저 보여 준다 (다음 그림 버튼을 누르면 넘어감)
    var solvedWord = null;
    if (spellCur && spellCur.phase === 'solved') {
      for (var si = 0; si < sp.words.length; si++) if (sp.words[si].id === spellCur.id) solvedWord = sp.words[si];
      if (!solvedWord) spellCur = null;
    }
    if (solvedWord) {
      var idxS = sp.words.indexOf(solvedWord) + 1;
      var lastS = idxS === total;
      var slotsSolved = spellCur.slots.map(function (s, i) {
        if (i === 0) return '<span class="slot given" aria-label="첫 글자 ' + esc(s) + '">' + esc(s) + '</span>';
        return '<span class="slot filled">' + esc(s) + '</span>';
      }).join('');
      var bankSolved = spellCur.bank.map(function (b) {
        return '<button type="button" class="letter-btn used" disabled>' + esc(b.ch) + '</button>';
      }).join('');
      return '<div class="doit-head"><h3>' + esc(sp.title) + '</h3><span class="progress-pill">' + idxS + ' / ' + total + '</span></div>' +
        '<p class="hint">' + esc(sp.hint) + '</p>' +
        exHtml +
        '<div class="spell-stage">' +
          '<div class="spell-pic"><img src="' + solvedWord.img + '" alt="낱말 그림"></div>' +
          '<div class="slots solved" role="group" aria-label="글자 칸">' + slotsSolved + '</div>' +
        '</div>' +
        '<div class="bank" aria-hidden="true">' + bankSolved + '</div>' +
        '<div class="spell-done-line"><p class="feedback ok">참 잘했어요! <b>' + esc(solvedWord.word) + '</b></p>' +
        '<button type="button" class="btn primary" data-action="spell-next">' + (lastS ? '모두 끝냈어요!' : '다음 그림 →') + '</button></div>';
    }

    if (!word) {
      spellCur = null;
      return head + exHtml +
        '<div class="all-done"><div class="all-done-emoji">🎉</div><p><b>' + total + '개 낱말</b>을 모두 맞혔어요!</p>' +
        '<button type="button" class="btn ghost" data-action="spell-reset">다시 풀기</button></div>';
    }

    if (!spellCur || spellCur.id !== word.id) spellCur = newSpellCur(word);

    var solvedView = spellCur.phase === 'solved';
    var wrong = spellCur.phase === 'wrong';
    var lastWord = sp.words.indexOf(word) === sp.words.length - 1;

    var slotsHtml = spellCur.slots.map(function (s, i) {
      if (i === 0) return '<span class="slot given" aria-label="첫 글자 ' + esc(s) + '">' + esc(s) + '</span>';
      if (s) return '<button type="button" class="slot filled" data-action="slot" data-i="' + i + '" aria-label="' + esc(s) + ' 지우기">' + esc(s) + '</button>';
      return '<span class="slot blank" aria-hidden="true"></span>';
    }).join('');

    var bankHtml = spellCur.bank.map(function (b, i) {
      return '<button type="button" class="letter-btn' + (b.used ? ' used' : '') + '" data-action="pick" data-b="' + i + '"' +
        (b.used || solvedView ? ' disabled' : '') + '>' + esc(b.ch) + '</button>';
    }).join('');

    var feedback = '';
    if (solvedView) {
      feedback = '<div class="spell-done-line"><p class="feedback ok">참 잘했어요! <b>' + esc(word.word) + '</b></p>' +
        '<button type="button" class="btn primary" data-action="spell-next">' + (lastWord ? '확인' : '다음 그림 →') + '</button></div>';
    } else if (wrong) {
      feedback = '<p class="feedback bad">다시 해 볼까요?</p>';
    } else {
      feedback = '<p class="feedback">&nbsp;</p>';
    }

    return head + exHtml +
      '<div class="spell-stage' + (wrong ? ' shake' : '') + '">' +
        '<div class="spell-pic"><img src="' + word.img + '" alt="낱말 그림"></div>' +
        '<div class="slots' + (solvedView ? ' solved' : '') + '" role="group" aria-label="글자 칸">' + slotsHtml + '</div>' +
      '</div>' +
      '<div class="bank" role="group" aria-label="글자 고르기">' + bankHtml + '</div>' +
      feedback;
  }

  function anCardInner(song) {
    var st = state.songs[song.id];
    var q = song.doIt.anQuiz;
    var total = q.items.length;
    var curLetter = null;
    for (var i = 0; i < q.items.length; i++) if (st.an.indexOf(q.items[i]) < 0) { curLetter = q.items[i]; break; }
    var head = '<div class="doit-head"><h3>' + esc(q.title) + '</h3><span class="progress-pill">' +
      (curLetter ? (q.items.indexOf(curLetter) + 1) : total) + ' / ' + total + '</span></div>' +
      '<p class="hint">' + esc(q.hint) + '</p>';

    if (!curLetter) {
      return head +
        '<div class="all-done"><div class="all-done-emoji">🎉</div><p><b>' + total + '문제</b>를 모두 맞혔어요!</p>' +
        '<button type="button" class="btn ghost" data-action="an-reset">다시 풀기</button></div>';
    }
    return head +
      '<div class="an-stage">' +
        '<div class="an-prompt"><span class="an-blank">___</span><span class="an-letter">' + esc(curLetter) + '</span></div>' +
        '<div class="an-opts">' +
          '<button type="button" class="an-btn" data-action="an" data-v="a">a</button>' +
          '<button type="button" class="an-btn" data-action="an" data-v="an">an</button>' +
        '</div>' +
        '<p class="feedback" id="anFeedback" aria-live="polite">&nbsp;</p>' +
      '</div>';
  }

  function giveMeADoIt(song) {
    return '' +
      '<div class="card doit-card spell-card" id="spellCard">' + spellCardInner(song) + '</div>' +
      '<div class="card doit-card an-card" id="anCard">' + anCardInner(song) + '</div>';
  }

  /* ---------------- Do It: 공용 카드 활동 (Book 1 신규 18곡) ---------------- */

  var matchSel = {};

  function cardState(song, card) { return state.songs[song.id].cards[card.id]; }

  function cardHead(card, cur, total) {
    return '<div class="doit-head"><h3>' + esc(card.title) + '</h3><span class="progress-pill">' + cur + ' / ' + total + '</span></div>';
  }

  function cardResetBtn(card) {
    return '<button type="button" class="btn ghost card-reset-btn" data-action="card-reset" data-id="' + esc(card.id) + '">다시 풀기</button>';
  }

  function cardAllDone(card, msg) {
    return '<div class="all-done"><div class="all-done-emoji">🎉</div><p>' + esc(msg) + '</p>' + cardResetBtn(card) + '</div>';
  }

  function cardsDoIt(song) {
    return song.doIt.cards.map(function (card) {
      var cls = 'card doit-card doit-card--' + card.kind + (card.kind === 'trace' ? ' trace-card' : '');
      return '<div class="' + cls + '" id="card-' + esc(card.id) + '">' + cardInner(song, card) + '</div>';
    }).join('');
  }

  function cardInner(song, card) {
    switch (card.kind) {
      case 'choice': return choiceCardInner(song, card);
      case 'order': return genOrderInner(song, card);
      case 'match': return matchCardInner(song, card);
      case 'fill': return fillCardInner(song, card);
      case 'sort': return sortCardInner(song, card);
      case 'count': return countCardInner(song, card);
      case 'trace': return traceInnerFromDef(card);
    }
    return '';
  }

  function refreshCard(song, card) {
    var el = $('card-' + card.id);
    if (el) el.innerHTML = cardInner(song, card);
  }

  /* 객관식 */
  function choiceCardInner(song, card) {
    var cs = cardState(song, card);
    var done = cs.solved.filter(Boolean).length;
    var qs = card.questions.map(function (q, qi) {
      var solved = !!cs.solved[qi];
      var opts = q.opts.map(function (op, oi) {
        var cls = 'opt-btn';
        if (solved && op === q.answer) cls += ' correct';
        return '<button type="button" class="' + cls + '" data-action="choice" data-id="' + esc(card.id) + '" data-q="' + qi + '" data-o="' + oi + '"' + (solved ? ' disabled' : '') + '>' + esc(op) + '</button>';
      }).join('');
      return '' +
        '<div class="quiz-q' + (solved ? ' solved' : '') + '" data-q="' + qi + '">' +
          '<p class="q-title"><span class="q-num">Q' + (qi + 1) + '</span>' + esc(q.q) + '</p>' +
          '<div class="opts">' + opts + '</div>' +
          '<p class="q-feedback" aria-live="polite">' + (solved ? '정답이에요!' : '') + '</p>' +
        '</div>';
    }).join('');
    var all = done >= card.questions.length;
    return cardHead(card, done, card.questions.length) +
      '<p class="hint">' + esc(card.hint) + '</p>' + qs +
      (all ? cardAllDone(card, card.questions.length + '문제를 모두 맞혔어요!') : '');
  }

  /* 가사 순서 맞추기 (카드형) */
  function genOrderInner(song, card) {
    var cs = cardState(song, card);
    var ans = card.answer;
    var placed = cs.pick || [];
    var done = !!cs.done || placed.length >= ans.length;
    var key = song.id + ':' + card.id;
    var order = orderShuffles[key];
    if (!order || order.length !== ans.length) {
      var arr = ans.map(function (_, i) { return i; });
      for (var tries = 0; tries < 20; tries++) {
        shuffle(arr);
        if (!arr.every(function (v, i) { return v === i; })) break;
      }
      order = arr;
      orderShuffles[key] = order;
    }
    var slots = ans.map(function (_, i) {
      var filled = i < placed.length;
      return '<li class="order-slot' + (filled ? ' filled' : '') + '">' +
        '<span class="slot-num">' + (i + 1) + '</span>' +
        '<span class="slot-text">' + (filled ? esc(ans[i]) : '?') + '</span></li>';
    }).join('');
    var cards = order.map(function (origIdx) {
      var used = placed.indexOf(origIdx) >= 0;
      return '<button type="button" class="order-card' + (used ? ' used' : '') + '" data-action="gorder" data-id="' + esc(card.id) + '" data-i="' + origIdx + '"' + (used || done ? ' disabled' : '') + '>' + esc(ans[origIdx]) + '</button>';
    }).join('');
    return cardHead(card, Math.min(placed.length, ans.length), ans.length) +
      '<p class="hint">' + esc(card.hint) + '</p>' +
      '<ol class="order-slots">' + slots + '</ol>' +
      '<div class="order-bank">' + cards + '</div>' +
      '<p class="feedback' + (done ? ' ok' : '') + '" id="gorderFeedback-' + esc(card.id) + '" aria-live="polite">' + (done ? '정답이에요! 노래 가사를 순서대로 놓았어요.' : '&nbsp;') + '</p>' +
      (done ? cardResetBtn(card) : '');
  }

  /* 짝 이어 맞추기 */
  function matchCardInner(song, card) {
    var cs = cardState(song, card);
    var sel = typeof matchSel[card.id] === 'number' ? matchSel[card.id] : -1;
    var key = song.id + ':match:' + card.id;
    var order = orderShuffles[key];
    if (!order || order.length !== card.pairs.length) {
      var arr = card.pairs.map(function (_, i) { return i; });
      for (var tries = 0; tries < 20; tries++) {
        shuffle(arr);
        if (arr.some(function (v, i) { return v !== i; })) break;
      }
      order = arr;
      orderShuffles[key] = order;
    }
    var done = cs.done.filter(Boolean).length;
    var leftHtml = card.pairs.map(function (p, i) {
      var ok = !!cs.done[i];
      return '<button type="button" class="match-item' + (ok ? ' done' : '') + (sel === i ? ' sel' : '') + '" data-action="match-left" data-id="' + esc(card.id) + '" data-i="' + i + '"' + (ok ? ' disabled' : '') + '>' + esc(p.left) + '</button>';
    }).join('');
    var rightHtml = order.map(function (pi) {
      var p = card.pairs[pi];
      var ok = !!cs.done[pi];
      return '<button type="button" class="match-item' + (ok ? ' done' : '') + '" data-action="match-right" data-id="' + esc(card.id) + '" data-i="' + pi + '"' + (ok ? ' disabled' : '') + '>' + esc(p.right) + '</button>';
    }).join('');
    var fb = sel >= 0 ? '이제 오른쪽에서 짝을 골라 보세요.' : (done >= card.pairs.length ? '모두 이었어요!' : '왼쪽에서 하나를 먼저 골라 보세요.');
    return cardHead(card, done, card.pairs.length) +
      '<p class="hint">' + esc(card.hint) + '</p>' +
      '<div class="match-board" id="match-' + esc(card.id) + '">' +
        '<div class="match-col">' + leftHtml + '</div>' +
        '<div class="match-col">' + rightHtml + '</div>' +
      '</div>' +
      '<p class="feedback" id="matchFeedback-' + esc(card.id) + '" aria-live="polite">' + fb + '</p>' +
      (done >= card.pairs.length ? '<div class="card-reset-row">' + cardResetBtn(card) + '</div>' : '');
  }

  /* 빈칸 채우기 */
  function fillCardInner(song, card) {
    var cs = cardState(song, card);
    var active = -1;
    for (var i = 0; i < card.items.length; i++) if (!cs.done[i]) { active = i; break; }
    var rows = card.items.map(function (it, idx) {
      var isDone = !!cs.done[idx];
      var isActive = idx === active;
      var shown = (cs.picked && cs.picked[idx]) || it.answer;
      var blank = isDone
        ? '<span class="fill-blank done">' + esc(shown) + '</span>'
        : '<span class="fill-blank' + (isActive ? ' active' : '') + '">____</span>';
      return '<div class="fill-row' + (isDone ? ' done' : '') + (isActive ? ' active' : '') + '">' +
        '<span class="fill-num">' + (idx + 1) + '</span>' +
        '<span class="fill-sentence">' + esc(it.before) + blank + esc(it.after) + '</span>' +
      '</div>';
    }).join('');
    var done = cs.done.filter(Boolean).length;
    var bankHtml = '';
    if (active >= 0) {
      var bank = card.items[active].bank || card.bank || [];
      bankHtml = '<div class="bank fill-bank" role="group" aria-label="빈칸에 넣을 말">' + bank.map(function (w) {
        return '<button type="button" class="word-btn" data-action="fill-pick" data-id="' + esc(card.id) + '" data-w="' + esc(w) + '">' + esc(w) + '</button>';
      }).join('') + '</div>';
    }
    return cardHead(card, done, card.items.length) +
      '<p class="hint">' + esc(card.hint) + '</p>' +
      '<div class="fill-list">' + rows + '</div>' + bankHtml +
      '<p class="feedback' + (active < 0 ? ' ok' : '') + '" id="fillFeedback-' + esc(card.id) + '" aria-live="polite">' + (active < 0 ? '모두 완성했어요!' : '&nbsp;') + '</p>' +
      (active < 0 ? '<div class="card-reset-row">' + cardResetBtn(card) + '</div>' : '');
  }

  /* 두 칸으로 나누기 (Hot / Cold 등) */
  function sortCardInner(song, card) {
    var cs = cardState(song, card);
    var cols = card.columns;
    var rows = card.items.map(function (it, idx) {
      var isDone = !!cs.done[idx];
      var btns = cols.map(function (c) {
        var cls = 'sort-btn';
        if (isDone && c === it.answer) cls += ' correct';
        return '<button type="button" class="' + cls + '" data-action="sort" data-id="' + esc(card.id) + '" data-i="' + idx + '" data-c="' + esc(c) + '"' + (isDone ? ' disabled' : '') + '>' + esc(c) + '</button>';
      }).join('');
      return '<div class="sort-row' + (isDone ? ' done' : '') + '">' +
        '<span class="sort-img">' + (it.img ? '<img src="' + it.img + '" alt="" loading="lazy">' : '') + '</span>' +
        '<span class="sort-label">' + esc(it.label) + '</span>' +
        '<span class="sort-opts">' + btns + '</span>' +
      '</div>';
    }).join('');
    var done = cs.done.filter(Boolean).length;
    var all = done >= card.items.length;
    return cardHead(card, done, card.items.length) +
      '<p class="hint">' + esc(card.hint) + '</p>' +
      '<div class="sort-col-head"><span class="sort-img"></span><span class="sort-label"></span><span class="sort-opts sort-cols">' + cols.map(function (c) { return '<b>' + esc(c) + '</b>'; }).join('') + '</span></div>' +
      '<div class="sort-list">' + rows + '</div>' +
      '<p class="feedback' + (all ? ' ok' : '') + '" id="sortFeedback-' + esc(card.id) + '" aria-live="polite">' + (all ? card.items.length + '개를 모두 맞혔어요!' : '&nbsp;') + '</p>' +
      (all ? '<div class="card-reset-row">' + cardResetBtn(card) + '</div>' : '');
  }

  /* 낱말 찾아 세기 (won't 찾기) */
  function countCardInner(song, card) {
    var cs = cardState(song, card);
    var t = countTargets(card);
    var foundSet = {};
    cs.found.forEach(function (k) { foundSet[k] = true; });
    var found = cs.found.length;
    var all = found >= t.total;
    var linesHtml = card.lines.map(function (line, li) {
      var toks = t.tokens.filter(function (tk) { return tk.li === li; });
      return '<div class="count-line">' + toks.map(function (tk) {
        var isFound = !!foundSet[tk.k];
        return '<button type="button" class="count-word' + (isFound ? ' found' : '') + '" data-action="count" data-id="' + esc(card.id) + '" data-k="' + tk.k + '"' + (isFound || all ? ' disabled' : '') + '>' + esc(tk.raw) + '</button>';
      }).join(' ') + '</div>';
    }).join('');
    return cardHead(card, found, t.total) +
      '<p class="hint">' + esc(card.hint) + '</p>' +
      '<div class="count-lines" id="count-' + esc(card.id) + '">' + linesHtml + '</div>' +
      '<p class="feedback' + (all ? ' ok' : '') + '" id="countFeedback-' + esc(card.id) + '" aria-live="polite">' +
        (all ? '찾았다! ' + esc(card.target) + ' 는 모두 ' + t.total + '개!' : '찾은 개수 ' + found + ' / ' + t.total) + '</p>' +
      (all ? '<div class="card-reset-row">' + cardResetBtn(card) + '</div>' : '');
  }

  function renderSpellCard(song) {
    var el = $('spellCard');
    if (el) el.innerHTML = spellCardInner(song);
  }
  function renderAnCard(song) {
    var el = $('anCard');
    if (el) el.innerHTML = anCardInner(song);
  }
  function renderOrder(song) {
    var el = $('orderCard');
    if (el) el.innerHTML = orderInner(song);
  }
  function renderGreet(song) {
    var el = $('greetCard');
    if (el) el.innerHTML = quizGreetInner(song);
  }

  /* ---------------- trace canvas ---------------- */

  var trace = { word: null, color: '#176951', erasing: false, ctx: null, w: 0, h: 0, last: null, drawing: false };
  var traceBound = false;
  var resizeTimer = null;

  function applyTraceStroke(ctx) {
    ctx.lineWidth = trace.erasing ? 26 : 8;
    ctx.strokeStyle = trace.erasing ? '#000000' : trace.color;
    ctx.fillStyle = trace.erasing ? '#000000' : trace.color;
    ctx.globalCompositeOperation = trace.erasing ? 'destination-out' : 'source-over';
  }

  function tracePos(e) {
    var canvas = $('traceCanvas');
    var rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function clearTraceCanvas() {
    var canvas = $('traceCanvas');
    if (!canvas || !trace.ctx) return;
    var ctx = trace.ctx;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }

  function updateTraceUI() {
    var card = $('traceCard');
    if (!card) return;
    Array.prototype.forEach.call(card.querySelectorAll('.trace-word-btn'), function (b) {
      b.classList.toggle('on', b.dataset.w === trace.word);
      b.setAttribute('aria-pressed', b.dataset.w === trace.word ? 'true' : 'false');
    });
    Array.prototype.forEach.call(card.querySelectorAll('.swatch'), function (b) {
      b.classList.toggle('on', !trace.erasing && b.dataset.c.toLowerCase() === trace.color.toLowerCase());
    });
    var er = card.querySelector('[data-action="traceeraser"]');
    if (er) {
      er.classList.toggle('on', trace.erasing);
      er.setAttribute('aria-pressed', trace.erasing ? 'true' : 'false');
    }
  }

  function sizeTraceCanvas() {
    var canvas = $('traceCanvas');
    var guide = $('traceGuide');
    if (!canvas) return;
    var wrap = canvas.parentElement;
    var r = wrap.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width));
    var h = Math.max(1, Math.round(r.height));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    trace.ctx = ctx;
    trace.w = w;
    trace.h = h;
    if (guide) {
      var t = trace.word === '__free' ? '' : (trace.word || '');
      guide.textContent = t;
      guide.style.visibility = t ? 'visible' : 'hidden';
      if (t) {
        var fs = Math.min(w / (Math.max(t.length, 1) * 0.62), h * 0.6);
        fs = Math.max(22, Math.min(fs, 124));
        guide.style.fontSize = fs + 'px';
      }
    }
    updateTraceUI();
  }

  function initTrace(song) {
    var t = traceDef(song);
    if (!t) return;
    if (!trace.word) trace.word = t.words[0];
    if (trace.word !== '__free' && t.words.indexOf(trace.word) < 0) trace.word = t.words[0];
    sizeTraceCanvas();
    var canvas = $('traceCanvas');
    if (!canvas) return;
    canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      trace.drawing = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      var p = tracePos(e);
      trace.last = p;
      var ctx = trace.ctx;
      if (!ctx) return;
      applyTraceStroke(ctx);
      ctx.beginPath();
      ctx.arc(p.x, p.y, trace.erasing ? 13 : 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!trace.drawing || !trace.ctx) return;
      e.preventDefault();
      var p = tracePos(e);
      var ctx = trace.ctx;
      applyTraceStroke(ctx);
      ctx.beginPath();
      ctx.moveTo(trace.last.x, trace.last.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      trace.last = p;
    });
    var stop = function () { trace.drawing = false; };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
    canvas.addEventListener('pointerleave', stop);
  }

  /* ---------------- render ---------------- */

  function render() {
    var r = getRoute();
    currentRoute = r;
    stopSentenceAudio();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (err) { /* ignore */ }

    if (r.view === 'home') {
      if (!audio.paused) audio.pause();
      ui = {};
      document.title = 'Jazz Chants · Book 2';
      app.innerHTML = homeView();
      window.scrollTo(0, 0);
      return;
    }

    var song = r.song;
    document.title = song.title + ' · Jazz Chants · Book 2';
    setUpAudioForSong(song);
    app.innerHTML = songView(song, r.tab);
    window.scrollTo(0, 0);

    if (r.tab === 'sing') {
      bindPlayerUI(song);
    } else {
      ui = {};
      if (traceDef(song)) initTrace(song);
    }
  }

  window.addEventListener('hashchange', render);

  window.addEventListener('resize', function () {
    var canvas = $('traceCanvas');
    if (!canvas) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if ($('traceCanvas')) sizeTraceCanvas();
    }, 150);
  });

  /* ---------------- click actions ---------------- */

  function shakeEl(el) {
    if (!el) return;
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
    window.setTimeout(function () { el.classList.remove('shake'); }, 700);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!el) return;
    var action = el.dataset.action;
    var r = getRoute();
    var song = r.view === 'song' ? r.song : null;
    var st = song ? state.songs[song.id] : null;

    switch (action) {
      case 'lyric': {
        var wasOn = el.classList.contains('active');
        Array.prototype.forEach.call(document.querySelectorAll('.lyric-line.active'), function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        if (!wasOn) {
          el.classList.add('active');
          el.setAttribute('aria-pressed', 'true');
        }
        break;
      }
      case 'speed': {
        if (!song) break;
        var v = Number(el.dataset.v);
        if ([0.75, 1, 1.25].indexOf(v) < 0) break;
        st.speed = v;
        audio.defaultPlaybackRate = v;
        audio.playbackRate = v;
        save();
        syncSpeedUI();
        break;
      }
      case 'loop': {
        if (!song) break;
        st.loop = !st.loop;
        audio.loop = !!st.loop;
        save();
        syncLoopUI();
        break;
      }
      case 'repeat': {
        if (!song) break;
        var n = Number(el.dataset.n);
        st.repeat = st.repeat === n ? n - 1 : n;
        save();
        Array.prototype.forEach.call(document.querySelectorAll('.repeat-stars .star-btn'), function (b, i) {
          var on = i < st.repeat;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        break;
      }
      case 'speak': {
        if (!song) break;
        var si = Number(el.dataset.i);
        if (song.sentences[si]) speakSentence(song, si, el);
        break;
      }
      case 'sayrate': {
        var rr = el.dataset.r;
        if (rr !== 'slow' && rr !== 'normal') break;
        state.sayRate = rr;
        save();
        if (sentenceAudio) { try { sentenceAudio.playbackRate = rr === 'slow' ? 0.7 : 1.0; } catch (err) { /* ignore */ } }
        Array.prototype.forEach.call(document.querySelectorAll('.say-rate-btn'), function (b) {
          var on = b.dataset.r === rr;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        break;
      }
      case 'say': {
        if (!song) break;
        var qi = Number(el.dataset.i);
        var sj = Number(el.dataset.j);
        var c = st.say[qi] || 0;
        st.say[qi] = sj < c ? sj : sj + 1;
        save();
        Array.prototype.forEach.call(document.querySelectorAll('.say-stars .star-btn[data-i="' + qi + '"]'), function (b) {
          var j = Number(b.dataset.j);
          var on = j < st.say[qi];
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var cnt = document.querySelector('[data-say-count="' + qi + '"]');
        if (cnt) cnt.textContent = st.say[qi] + '/3';
        break;
      }
      case 'greet': {
        if (!song) break;
        var gq = Number(el.dataset.q);
        var go = Number(el.dataset.o);
        handleGreet(song, gq, go);
        break;
      }
      case 'order': {
        if (!song) break;
        handleOrder(song, Number(el.dataset.i));
        break;
      }
      case 'traceword': {
        if (!song) break;
        trace.word = el.dataset.w;
        clearTraceCanvas();
        sizeTraceCanvas();
        updateTraceUI();
        break;
      }
      case 'tracecolor': {
        trace.color = el.dataset.c;
        trace.erasing = false;
        updateTraceUI();
        break;
      }
      case 'traceeraser': {
        trace.erasing = !trace.erasing;
        updateTraceUI();
        break;
      }
      case 'traceclear': {
        clearTraceCanvas();
        break;
      }
      case 'pick': {
        if (!song) break;
        handlePick(song, Number(el.dataset.b));
        break;
      }
      case 'slot': {
        if (!song) break;
        handleSlot(song, Number(el.dataset.i));
        break;
      }
      case 'spell-next': {
        if (!song) break;
        spellCur = null;
        renderSpellCard(song);
        break;
      }
      case 'spell-reset': {
        if (!song) break;
        st.spell = [];
        spellCur = null;
        save();
        renderSpellCard(song);
        break;
      }
      case 'an': {
        if (!song) break;
        handleAn(song, el.dataset.v, el);
        break;
      }
      case 'an-reset': {
        if (!song) break;
        st.an = [];
        save();
        renderAnCard(song);
        break;
      }
      case 'choice': {
        if (!song) break;
        var chCard = findCard(song, el.dataset.id);
        if (chCard) handleChoice(song, chCard, Number(el.dataset.q), Number(el.dataset.o));
        break;
      }
      case 'gorder': {
        if (!song) break;
        var goCard = findCard(song, el.dataset.id);
        if (goCard) handleGenOrder(song, goCard, Number(el.dataset.i));
        break;
      }
      case 'match-left': {
        if (!song) break;
        var mlCard = findCard(song, el.dataset.id);
        if (!mlCard) break;
        var mlIdx = Number(el.dataset.i);
        matchSel[mlCard.id] = matchSel[mlCard.id] === mlIdx ? -1 : mlIdx;
        refreshCard(song, mlCard);
        break;
      }
      case 'match-right': {
        if (!song) break;
        var mrCard = findCard(song, el.dataset.id);
        if (mrCard) handleMatch(song, mrCard, Number(el.dataset.i), el);
        break;
      }
      case 'fill-pick': {
        if (!song) break;
        var fpCard = findCard(song, el.dataset.id);
        if (fpCard) handleFillPick(song, fpCard, el.dataset.w);
        break;
      }
      case 'sort': {
        if (!song) break;
        var soCard = findCard(song, el.dataset.id);
        if (soCard) handleSortPick(song, soCard, Number(el.dataset.i), el.dataset.c, el);
        break;
      }
      case 'count': {
        if (!song) break;
        var ctCard = findCard(song, el.dataset.id);
        if (ctCard) handleCountPick(song, ctCard, Number(el.dataset.k), el);
        break;
      }
      case 'card-reset': {
        if (!song) break;
        var rsCard = findCard(song, el.dataset.id);
        if (!rsCard) break;
        st.cards[rsCard.id] = defaultCardState(rsCard);
        matchSel[rsCard.id] = -1;
        delete orderShuffles[song.id + ':' + rsCard.id];
        delete orderShuffles[song.id + ':match:' + rsCard.id];
        save();
        refreshCard(song, rsCard);
        break;
      }
      default:
        break;
    }
  });

  function handleGreet(song, qi, oi) {
    var st = state.songs[song.id];
    var g = song.doIt.greet;
    var q = g.questions[qi];
    if (!q || st.greet[qi]) return;
    var chosen = g.options[oi];
    var block = document.querySelector('.quiz-q[data-q="' + qi + '"]');
    if (chosen === q.answer) {
      st.greet[qi] = true;
      save();
      renderGreet(song);
    } else {
      if (block) {
        var btn = block.querySelector('.opt-btn[data-o="' + oi + '"]');
        shakeEl(btn);
        var fb = block.querySelector('.q-feedback');
        if (fb) fb.textContent = '다시 골라 볼까요?';
      }
    }
  }

  function handleOrder(song, i) {
    var st = state.songs[song.id];
    var o = song.doIt.order;
    if (st.order) return;
    var placed = st.orderPick;
    if (placed.length >= o.answer.length) return;
    if (i === placed.length) {
      placed.push(i);
      if (placed.length >= o.answer.length) st.order = true;
      save();
      renderOrder(song);
    } else {
      var btn = document.querySelector('.order-card[data-i="' + i + '"]');
      shakeEl(btn);
      var fb = $('orderFeedback');
      if (fb && !fb.classList.contains('ok')) fb.textContent = '다음에 오는 가사를 골라 보세요!';
    }
  }

  function handlePick(song, bi) {
    var st = state.songs[song.id];
    var sp = song.doIt.spelling;
    var word = null;
    for (var i = 0; i < sp.words.length; i++) if (st.spell.indexOf(sp.words[i].id) < 0) { word = sp.words[i]; break; }
    if (!word) return;
    if (!spellCur || spellCur.id !== word.id) spellCur = newSpellCur(word);
    if (spellCur.phase !== 'input') return;
    var item = spellCur.bank[bi];
    if (!item || item.used) return;
    var emptyIdx = -1;
    for (var k = 1; k < spellCur.slots.length; k++) if (spellCur.slots[k] === null) { emptyIdx = k; break; }
    if (emptyIdx < 0) return;
    item.used = true;
    spellCur.slots[emptyIdx] = item.ch;
    var full = spellCur.slots.every(function (s) { return s !== null; });
    if (full) {
      if (spellCur.slots.join('') === word.word) {
        spellCur.phase = 'solved';
        if (st.spell.indexOf(word.id) < 0) st.spell.push(word.id);
        save();
        renderSpellCard(song);
      } else {
        spellCur.phase = 'wrong';
        renderSpellCard(song);
        window.setTimeout(function () {
          if (spellCur && spellCur.phase === 'wrong' && spellCur.id === word.id) {
            spellCur = newSpellCur(word);
            renderSpellCard(song);
          }
        }, 900);
      }
    } else {
      renderSpellCard(song);
    }
  }

  function handleSlot(song, idx) {
    if (!spellCur || spellCur.phase !== 'input') return;
    if (idx <= 0 || spellCur.slots[idx] === null) return;
    var ch = spellCur.slots[idx];
    spellCur.slots[idx] = null;
    for (var i = 0; i < spellCur.bank.length; i++) {
      if (spellCur.bank[i].used && spellCur.bank[i].ch === ch) { spellCur.bank[i].used = false; break; }
    }
    renderSpellCard(song);
  }

  function handleAn(song, v, btn) {
    var st = state.songs[song.id];
    var q = song.doIt.anQuiz;
    if (v !== 'a' && v !== 'an') return;
    var curLetter = null;
    for (var i = 0; i < q.items.length; i++) if (st.an.indexOf(q.items[i]) < 0) { curLetter = q.items[i]; break; }
    if (!curLetter) return;
    var vowel = ['A', 'E', 'I', 'O'].indexOf(curLetter) >= 0;
    var correct = vowel ? v === 'an' : v === 'a';
    if (correct) {
      st.an.push(curLetter);
      save();
      renderAnCard(song);
    } else {
      var card = $('anCard');
      shakeEl(card);
      if (btn) {
        btn.classList.remove('wrong');
        void btn.offsetWidth;
        btn.classList.add('wrong');
        window.setTimeout(function () { btn.classList.remove('wrong'); }, 700);
      }
      var fb = $('anFeedback');
      if (fb) {
        fb.innerHTML = vowel
          ? 'A, E, I, O 처럼 <b>아·에·이·오</b>로 시작하면 <b>an</b>을 써요.'
          : 'B, C, T 앞에는 <b>a</b>를 써요.';
      }
    }
  }

  /* ---------------- 카드형 활동 핸들러 ---------------- */

  function handleChoice(song, card, qi, oi) {
    var cs = cardState(song, card);
    var q = card.questions[qi];
    if (!q || cs.solved[qi]) return;
    if (q.opts[oi] === q.answer) {
      cs.solved[qi] = true;
      save();
      refreshCard(song, card);
    } else {
      var block = document.querySelector('#card-' + card.id + ' .quiz-q[data-q="' + qi + '"]');
      if (block) {
        var btn = block.querySelector('.opt-btn[data-o="' + oi + '"]');
        shakeEl(btn);
        var fb = block.querySelector('.q-feedback');
        if (fb) fb.textContent = '다시 골라 볼까요?';
      }
    }
  }

  function handleGenOrder(song, card, i) {
    var cs = cardState(song, card);
    if (cs.done) return;
    var placed = cs.pick;
    if (placed.length >= card.answer.length) return;
    if (i === placed.length) {
      placed.push(i);
      if (placed.length >= card.answer.length) cs.done = true;
      save();
      refreshCard(song, card);
    } else {
      var btn = document.querySelector('#card-' + card.id + ' .order-card[data-i="' + i + '"]');
      shakeEl(btn);
      var fb = $('gorderFeedback-' + card.id);
      if (fb && !fb.classList.contains('ok')) fb.textContent = '다음에 오는 가사를 골라 보세요!';
    }
  }

  function handleMatch(song, card, rightIdx, btn) {
    var cs = cardState(song, card);
    if (cs.done[rightIdx]) return;
    var sel = matchSel[card.id];
    var fb = $('matchFeedback-' + card.id);
    if (typeof sel !== 'number' || sel < 0) {
      if (fb) fb.textContent = '왼쪽에서 하나를 먼저 골라 보세요.';
      shakeEl(document.querySelector('#card-' + card.id));
      return;
    }
    if (sel === rightIdx) {
      cs.done[sel] = true;
      matchSel[card.id] = -1;
      save();
      refreshCard(song, card);
    } else {
      shakeEl(btn);
      if (fb) fb.textContent = '짝이 아니에요. 다시 골라 볼까요?';
      matchSel[card.id] = -1;
      refreshCard(song, card);
      var fb2 = $('matchFeedback-' + card.id);
      if (fb2) fb2.textContent = '짝이 아니에요. 다시 골라 볼까요?';
    }
  }

  function handleFillPick(song, card, w) {
    var cs = cardState(song, card);
    var active = -1;
    for (var i = 0; i < card.items.length; i++) if (!cs.done[i]) { active = i; break; }
    if (active < 0) return;
    var fb = $('fillFeedback-' + card.id);
    var it = card.items[active];
    var ok = (w === it.answer) || (Array.isArray(it.answers) && it.answers.indexOf(w) >= 0);
    if (ok) {
      cs.done[active] = true;
      if (!Array.isArray(cs.picked)) cs.picked = card.items.map(function () { return ''; });
      cs.picked[active] = w;
      save();
      refreshCard(song, card);
    } else {
      shakeEl(document.querySelector('#card-' + card.id + ' .fill-bank'));
      if (fb) fb.textContent = '다시 골라 볼까요?';
    }
  }

  function handleSortPick(song, card, idx, col, btn) {
    var cs = cardState(song, card);
    if (cs.done[idx]) return;
    if (col === card.items[idx].answer) {
      cs.done[idx] = true;
      save();
      refreshCard(song, card);
    } else {
      shakeEl(btn);
      var fb = $('sortFeedback-' + card.id);
      if (fb) fb.textContent = '다시 생각해 볼까요?';
    }
  }

  function handleCountPick(song, card, k, btn) {
    var cs = cardState(song, card);
    var t = countTargets(card);
    var hit = null;
    for (var i = 0; i < t.tokens.length; i++) if (t.tokens[i].k === k) { hit = t.tokens[i]; break; }
    var fb = $('countFeedback-' + card.id);
    if (!hit) return;
    if (hit.hit) {
      if (cs.found.indexOf(k) < 0) {
        cs.found.push(k);
        save();
        refreshCard(song, card);
      }
    } else {
      shakeEl(btn);
      if (fb) fb.textContent = '다른 낱말이에요. ' + card.target + ' 를 찾아보세요!';
    }
  }

  /* ---------------- start ---------------- */

  render();
})();
