/* =========================================================
   EDIT EVERYTHING HERE ✏️
   Photos go in  assets/images/  ·  videos in  assets/videos/
   The background song:  assets/audio/song.mp3
   Anything missing shows a cute placeholder until you add it.
   Tip while editing: http://localhost:3000/#theater skips the door,
   and #home jumps straight to the screen's home page.
   ========================================================= */
const CONFIG = {
  name: "Nikku ❤️",
  from: "Me",
  age: 22,
  year: 2026,

  // The song that plays the whole time. Paste the link of the exact YouTube video here,
  // e.g. "https://www.youtube.com/watch?v=XXXXXXXXXXX"  (leave "" to use the MP3 below instead)
  youtube: "",
  // or your own MP3 files: they play one after another, then start again from the first
  songs: [
    "assets/audio/song.mp3",     // Dilruba
    "assets/audio/song2.mp3",    // Darkhaast
  ],
  // Your photos & videos come from the Images folder automatically (see assets/media/media.js).
  // Big picture on the screen's home page — any photo from assets/media works:
  cover: "assets/media/us-03.jpg",
  // slideshow of every photo + video that plays silently behind the cover ("" = just the photo)
  coverVideo: "assets/media/cover-reel.mp4",
  coverVideoPhone: "assets/media/cover-reel-phone.mp4",   // the same slideshow, upright, for phones (smaller file)
  // the same slideshow made for full screen (every photo fills the screen), same timing as the cover one:
  fullVideoWide: "assets/media/full-reel-wide.mp4",   // laptops / phones held sideways
  fullVideoTall: "assets/media/full-reel-tall.mp4",   // phones held upright
  description: "One girl, endless smiles, and a love story everyone wants to binge. Tonight's special premiere stars the most beautiful person in the world.",

  // Optional: your own caption for any photo/video, e.g.  "assets/media/us-03.jpg": "that sunset 🌅",
  captions: {},
  // captions used for the "Starring You" row, one after another
  youCaptions: ["look at you 🥹", "my favourite view", "so pretty it hurts", "that smile ♡", "how are you real?", "main character energy ✨", "my whole heart", "obsessed with you"],

  // shown in the end credits before your letter
  credits: [
    ["starring", "Her Name"],          // "Her Name" is replaced with her name automatically
    ["written & directed by", "Me"],   // "Me" is replaced with your name automatically
    ["filmed on location", "everywhere with you"],
    ["soundtrack", "your laugh, on repeat"],
    ["special thanks", "the universe, for you"],
  ],

  // how the letter is signed at the very end
  signature: "yours, Idiot ♡",
  // your letter rolls at the end of the credits
  letter:
`Happy birthday, my love 💗

Nikku ab mai kya hi bolu
what you are to me
i have said this many times
how much I love you
and how much I like you

You are one of the best thing
that happened to me
in a good way and a bad way
you have made me happy
you trust me when one else do
thank you

also and thanks for this day
that you born
and i got best person in my life
who i love so much

Thank you for being with me
when i am annoying
and faltu baate karu
or tujhe pura din bs tang karu
aur please gussa na hua kar
mai preshan hojta hu
and this what bad part is
jo mene upr likha tha 😜

and If my life was a movie,
you'd be my favourite scene,
the one I'd rewind
and watch a thousand times.

Once again happy birthday
my cutoo baby
I love you so much ❤️`,

  // "Things I Wanna Say" row — each card flips to show one
  reasons: [
    // note 1: a shayari — opens big, like notes 8 and 9
    {
      short: "a shayari, just for you 😍",
      poem: `Ab Samjha Main Teri Rukhsar Pe til ka Matlab,
Daulat Husn Pe darban betha rkha hai 😍❤️`,
    },
    // note 2: opens big, like note 1
    {
      short: "everything you are 💗",
      poem: `You are beautiful, giving, gentle,
idiotically and deliciously feminine,
sexy, wonderfully intelligent,
and wonderfully silly as well.`,
    },
    // note 3: opens big, like notes 1 and 2
    {
      short: "things I love 💞",
      poem: `I love listing and watch you,
your beautiful voice, your beauty
To argue with you,
to laugh with you,
to show you things
and share things with you,
and to explore you wonderful body`,
    },
    "your kindness, to everyone, always",
    "you put up with my terrible jokes",
    "you are that \"nothing\" when people ask me what I'm thinking about",
    "every plan is better with you in it",
    // note 8: a little note — opens big, like note 9
    {
      short: "a little note, just for you 💌",
      poem: `You are in my heart,
you shall be in there forever.

My greatest wish is that you are happy when you think of me,
I am when I think of you.`,
    },
    // note 9: a little poem — { short: what the card says, poem: the full text (opens big on a note) }
    {
      short: "a little poem, just for you 💌",
      poem: `Tera saamne aana hi kaafi hai dil dhadkaane ko,
Teri ek nazar hi kaafi hai mujhe deewana banaane ko.

Tu poochhti hai kya khaas hai tum mein,
Tera naam hi kaafi hai meri dhadkan badhaane ko`,
    },
  ],

  // Love Tickets: little promises she can tap to claim (they stay claimed on her phone/laptop)
  tickets: [
    { icon: "🤗", title: "one giant hug", note: "anytime, anywhere, as long as you want" },
    { icon: "🍜", title: "dinner on me", note: "you pick the place, I pay" },
    { icon: "🎬", title: "movie night", note: "your movie, my snacks, no phones" },
    { icon: "🙊", title: "win one argument", note: "no questions asked, you're right" },
    { icon: "🚗", title: "a long drive", note: "your playlist, full volume" },
    { icon: "💆‍♀️", title: "one head massage", note: "till you fall asleep" },
    { icon: "🧋", title: "surprise treat", note: "delivered when you least expect it" },
    { icon: "😴", title: "lazy day together", note: "blankets, snacks, zero plans" },
  ],
  // When she claims a ticket you get a notification on your phone (free, through ntfy.sh):
  // install the free "ntfy" app, tap +, and subscribe to exactly this name. ("" = no notifications)
  notifyTopic: "nikku-tickets-54a52d8ec7527220",
  // ...and an email from your Google Form "Love tickets" (its answer address # the "Ticket" question). ("" = off)
  notifyForm: "https://docs.google.com/forms/d/e/1FAIpQLSd4xqqF617Uc_F3WuXSfpnxqk7GJ5WP7WuBYcn97HJtbrz4KA/formResponse#entry.1818440808",
};

/* ========================================================= */

// Secret reset: open the site with ?reset and this phone/laptop forgets everything it remembered
// (claimed tickets, unsent notifications, music volume), so it's fresh, like the first visit.
if (new URLSearchParams(location.search).has("reset")) {
  ["love-tickets-claimed", "notify-outbox", "music-volume"].forEach((k) => { try { localStorage.removeItem(k); } catch {} });
  const q = new URLSearchParams(location.search); q.delete("reset");
  history.replaceState(null, "", location.pathname + (q.size ? "?" + q : "") + location.hash);
  addEventListener("DOMContentLoaded", () => {
    const t = document.createElement("div");
    t.textContent = "✨ all fresh: every ticket is unclaimed again";
    t.style.cssText = "position:fixed;left:50%;top:18px;translate:-50% 0;z-index:99999;padding:10px 16px;border-radius:999px;background:#fff;color:#7a2d52;font:600 14px system-ui,sans-serif;box-shadow:0 6px 24px #0003;transition:opacity .6s";
    document.body.append(t);
    setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 700); }, 3500);
  });
}

const $ = (s) => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fill = (t) => t.replace("Her Name", CONFIG.name).replace(/^Me$/, CONFIG.from);

/* ---------- Mochi: an original little dumpling with a sprout ---------- */
function mochiSVG(seat = false) {
  // Mochi, the cinema's little bunny. seat = true: peeking over the front-row seat, paws on top, holding popcorn
  const ink = "#6b3550", line = "#e98aaa", fur = "#fffaf7", inner = "#ffc2d4";
  const head = `
    <g class="sprout">
      <g transform="rotate(-12 50 72)">
        <ellipse cx="50" cy="38" rx="13" ry="34" fill="${fur}" stroke="${line}" stroke-width="3.5"/>
        <ellipse cx="50" cy="42" rx="6.5" ry="24" fill="${inner}"/>
      </g>
      <g transform="rotate(14 92 72)">
        <ellipse cx="92" cy="40" rx="13" ry="32" fill="${fur}" stroke="${line}" stroke-width="3.5"/>
        <ellipse cx="92" cy="44" rx="6.5" ry="22" fill="${inner}"/>
      </g>
    </g>
    <ellipse cx="70" cy="100" rx="52" ry="44" fill="${fur}" stroke="${line}" stroke-width="3.5"/>
    <ellipse cx="46" cy="76" rx="13" ry="7" fill="#fff" opacity=".95" transform="rotate(-25 46 76)"/>
    <g transform="translate(88 62) rotate(18)">
      <path d="M0 0 L-13 -8 L-13 8 Z M0 0 L13 -8 L13 8 Z" fill="#ff8fb6" stroke="#e0628f" stroke-width="2" stroke-linejoin="round"/>
      <circle r="4" fill="#ff6f9c"/>
    </g>
    <g class="eyes">
      <ellipse cx="52" cy="98" rx="5.5" ry="7" fill="${ink}"/><ellipse cx="88" cy="98" rx="5.5" ry="7" fill="${ink}"/>
      <circle cx="54" cy="95" r="2.2" fill="#fff"/><circle cx="90" cy="95" r="2.2" fill="#fff"/>
    </g>
    <g class="happy" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M45 100 Q52 90 59 100"/><path d="M81 100 Q88 90 95 100"/>
    </g>
    <ellipse cx="38" cy="112" rx="9" ry="5" fill="#ff9fbd" opacity=".65"/>
    <ellipse cx="102" cy="112" rx="9" ry="5" fill="#ff9fbd" opacity=".65"/>
    <path d="M66 107 Q70 104 74 107 Q72.5 111 70 111 Q67.5 111 66 107 Z" fill="#ff7fa6"/>
    <path class="mouth" d="M63 115 Q66.5 119.5 70 115 Q73.5 119.5 77 115" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if (!seat) return `<svg class="mochi-svg bun" viewBox="0 0 140 148" aria-hidden="true">${head}</svg>`;
  // the seat version: a bit of chest that ends exactly at the seat's top edge (y = 160), paws resting over it
  return `<svg class="mochi-svg bun seat" viewBox="0 0 150 168" aria-hidden="true">
    <path d="M38 160 Q38 128 75 128 Q112 128 112 160 Z" fill="${fur}" stroke="${line}" stroke-width="3.5" stroke-linejoin="round"/>
    <g transform="translate(5 0)">${head}</g>
    <g class="pop">
      <path d="M14 128 L50 128 L46 163 L18 163 Z" fill="#fff" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M24 128 L30 128 L29 163 L24.5 163 Z M37 128 L42 128 L40 163 L35.5 163 Z" fill="#ff9fbd"/>
      <g fill="#fff6d6" stroke="#ecc477" stroke-width="2">
        <circle cx="20" cy="124" r="6"/><circle cx="30" cy="119" r="7"/><circle cx="41" cy="121" r="6.5"/><circle cx="48" cy="126" r="5"/><circle cx="34" cy="126" r="5.5"/>
      </g>
    </g>
    <ellipse cx="48" cy="152" rx="11" ry="8" fill="${fur}" stroke="${line}" stroke-width="3"/>
    <g class="arm-r">
      <ellipse cx="104" cy="158" rx="12" ry="8" fill="${fur}" stroke="${line}" stroke-width="3"/>
      <circle cx="99" cy="158" r="1.8" fill="${inner}"/><circle cx="104" cy="156" r="1.8" fill="${inner}"/><circle cx="109" cy="158" r="1.8" fill="${inner}"/>
    </g>
  </svg>`;
}

/* ---------- media helpers ---------- */
function placeholder(src) {
  const d = document.createElement("div");
  d.className = "ph";
  d.innerHTML = `${mochiSVG()}<small>add ${src.split("/").pop()}</small>`;
  return d;
}
function photo(src, alt, cls = "") {
  const im = new Image();
  im.alt = alt || "";
  if (cls) im.className = cls;
  // a hiccup on a slow connection shouldn't show "missing": try again twice before giving up
  let tries = 0;
  im.onerror = () => {
    if (++tries <= 2) setTimeout(() => (im.src = src + (src.includes("?") ? "&" : "?") + "retry=" + tries), 800 * tries);
    else im.replaceWith(placeholder(src));
  };
  im.loading = "lazy";        // only load pictures when they scroll near the screen
  im.decoding = "async";
  im.src = src;
  return im;
}

/* ---------- little sounds made in code ---------- */
let actx = null;
const audio = () => (actx = actx || new (window.AudioContext || window.webkitAudioContext)());
function tone(freq, { type = "sine", dur = .2, vol = .2, at = 0, to = null } = {}) {
  try {
    const ctx = audio(), t = ctx.currentTime + at;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t); o.stop(t + dur + .05);
  } catch { /* sound is optional */ }
}
const SFX = {
  bell: () => { tone(1320, { dur: .9, vol: .12 }); tone(990, { dur: 1.1, vol: .12, at: .18 }); },
  // a soft two-note "ta-dum" for the opening logo
  tadum: () => { tone(98, { dur: .5, vol: .45, type: "triangle", to: 80 }); tone(147, { dur: 1.8, vol: .4, type: "triangle", at: .32, to: 140 }); tone(294, { dur: 1.6, vol: .12, at: .32 }); },
  projector: () => { for (let i = 0; i < 10; i++) tone(rand(900, 1300), { dur: .03, vol: .05, type: "square", at: i * .07 }); },
  pop: () => tone(520, { dur: .12, vol: .14, to: 760 }),
  chime: () => [988, 1319, 1568, 1976].forEach((f, i) => tone(f, { dur: .5, vol: .07, type: "triangle", at: i * .08 })),
};

/* ---------- drifting background shapes ---------- */
function renderFloaties() {
  const shapes = [
    `<svg viewBox="0 0 24 22"><path d="M12 21C4 15.5 1 11.5 2.5 7 4 2.5 9.5 2 12 6c2.5-4 8-3.5 9.5 1 1.5 4.5-1.5 8.5-9.5 14z" fill="currentColor"/></svg>`,
    `<svg viewBox="0 0 24 24"><path d="M12 1c1 6 5 10 11 11-6 1-10 5-11 11-1-6-5-10-11-11 6-1 10-5 11-11z" fill="currentColor"/></svg>`,
    `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
  ];
  const box = $("#floaties");
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("span");
    s.innerHTML = shapes[i % shapes.length];
    s.style.left = rand(0, 100) + "%";
    s.style.width = rand(10, 24) + "px";
    s.style.setProperty("--t", rand(16, 30) + "s");
    s.style.setProperty("--d", -rand(0, 30) + "s");
    s.style.setProperty("--sway", rand(-60, 60) + "px");
    if (i % 4 === 0) s.style.color = "#ffbfd2";
    box.append(s);
  }
}

/* ---------- hearts & sparkles ---------- */
const fx = $("#fx"), fctx = fx.getContext("2d");
let parts = [], fxRaf = 0;
function sizeFx() { fx.width = innerWidth * devicePixelRatio; fx.height = innerHeight * devicePixelRatio; }
function heart(c, s) { c.beginPath(); c.moveTo(0, s * .35); c.bezierCurveTo(-s * 1.1, -s * .35, -s * .45, -s * 1.1, 0, -s * .45); c.bezierCurveTo(s * .45, -s * 1.1, s * 1.1, -s * .35, 0, s * .35); c.fill(); }
function sparkle(c, s) { c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(0, 0, s, 0); c.quadraticCurveTo(0, 0, 0, s); c.quadraticCurveTo(0, 0, -s, 0); c.quadraticCurveTo(0, 0, 0, -s); c.fill(); }
function shower(n = 100) {
  const cols = ["#ff9fbd", "#f47aa3", "#ffd6e2", "#fff", "#f5c46b"];
  for (let i = 0; i < n; i++) parts.push({ x: rand(0, innerWidth), y: rand(-240, -10), vx: rand(-1, 1), vy: rand(1, 3), g: .04, life: 1.5, decay: rand(.004, .008), s: rand(6, 12), r: rand(0, 6), vr: rand(-.08, .08), c: cols[i % cols.length], k: i % 3 });
  if (!fxRaf) fxRaf = requestAnimationFrame(drawFx);
}
function burst(x, y, n = 14) {
  for (let i = 0; i < n; i++) { const a = rand(0, 6.3), v = rand(2, 6); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: .18, life: 1, decay: rand(.015, .025), s: rand(5, 9), r: 0, vr: rand(-.1, .1), c: ["#ff9fbd", "#fff", "#f5c46b"][i % 3], k: i % 2 }); }
  if (!fxRaf) fxRaf = requestAnimationFrame(drawFx);
}
function drawFx() {
  const dpr = devicePixelRatio;
  fctx.setTransform(1, 0, 0, 1, 0, 0);
  fctx.clearRect(0, 0, fx.width, fx.height);
  parts = parts.filter((p) => p.life > 0 && p.y < innerHeight + 40);
  for (const p of parts) {
    p.vy += p.g; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= p.decay;
    fctx.setTransform(dpr, 0, 0, dpr, p.x * dpr, p.y * dpr);
    fctx.rotate(p.r);
    fctx.globalAlpha = Math.max(0, Math.min(1, p.life));
    fctx.fillStyle = p.c;
    if (p.k === 0) heart(fctx, p.s); else if (p.k === 1) sparkle(fctx, p.s); else { fctx.beginPath(); fctx.arc(0, 0, p.s * .4, 0, 7); fctx.fill(); }
  }
  fctx.globalAlpha = 1;
  fxRaf = parts.length ? requestAnimationFrame(drawFx) : 0;
}

/* ---------- the song (plays the whole time) ----------
   Either a YouTube link (CONFIG.youtube) played in YouTube's own player,
   or your own MP3 files (CONFIG.songs). The YouTube link wins if both are set. */
const song = $("#song");
const ytId = (() => {
  const m = (CONFIG.youtube || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
})();
let songWanted = false, songVol = 10, yt = null, ytReady = false;   // music volume, 0–100 (starts at 10%)
const VIDEO_VOL = .03;   // how quiet the song gets while one of your videos plays (3%)
try { const v = localStorage.getItem("music-volume"); if (v !== null && !isNaN(+v)) songVol = Math.max(0, Math.min(100, +v)); } catch {}   // her own setting, if she changed it
let ducked = false;   // true while one of your videos is playing
// the song dips while a video plays, and comes back after (never louder than her setting)
function duck(on) { ducked = on; fadeSong(on ? Math.min(VIDEO_VOL, songVol / 100) : songVol / 100); }

/* iPhones/iPads ignore a web page's volume setting (the song always plays at full volume), so there the song
   is sent through a Web Audio volume knob instead, which they do respect. Everywhere else the plain volume is used. */
const volumeWorks = (() => { try { const a = new Audio(); a.volume = .5; return a.volume === .5; } catch { return false; } })();
// every iPhone/iPad browser (Safari, Chrome, …) is Safari inside, so they always get the knob
const isApple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const useKnob = !volumeWorks || isApple || /[?&]knob\b/.test(location.search);   // ?knob forces it (for testing on a laptop)
let songKnob = null;
function connectKnob() {
  if (!useKnob || songKnob || ytId) return;
  try {
    // keep playing when the phone is on silent (iOS 16.4+), like normal music would
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    const ctx = audio();
    songKnob = ctx.createGain();
    songKnob.gain.value = songLevel();
    ctx.createMediaElementSource(song).connect(songKnob).connect(ctx.destination);
    song.volume = 1;
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  } catch (e) { songKnob = null; knobError = e.name + " " + e.message; }
}
// wake the sound back up if the phone paused it (a call, the lock screen, switching apps)
const wakeAudio = () => { if (actx && actx.state !== "running" && songWanted) actx.resume().catch(() => {}); };
document.addEventListener("pointerdown", wakeAudio);
document.addEventListener("visibilitychange", () => { if (!document.hidden) wakeAudio(); });
function songLevel() { return ducked ? Math.min(VIDEO_VOL, songVol / 100) : songVol / 100; }   // what the song should be at now
function setSongLevel(v) {
  if (songKnob) { songKnob.gain.cancelScheduledValues(0); songKnob.gain.value = v; }
  else song.volume = Math.max(0, Math.min(1, v));
}
const getSongLevel = () => (songKnob ? songKnob.gain.value : song.volume);
let knobError = "";
// open the site with ?debug to see what the sound is doing (handy for checking on a phone)
if (/[?&]debug\b/.test(location.search)) {
  const box = document.createElement("pre");
  box.style.cssText = "position:fixed;left:4px;top:4px;z-index:99;margin:0;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.75);color:#fff;font:11px/1.35 monospace;pointer-events:none;white-space:pre";
  document.body.append(box);
  setInterval(() => {
    box.textContent = [`site v${document.querySelector('script[src^="script.js"]')?.src.split("v=")[1] || "?"}  ${isApple ? "iPhone/iPad" : "other"}`,
      `volume setting works: ${volumeWorks}  knob: ${useKnob ? (songKnob ? "on" : "off") : "not needed"}`,
      `sound engine: ${actx ? actx.state : "none"}${knobError ? "  error: " + knobError : ""}`,
      `slider ${songVol}%  ${songKnob ? "knob " + songKnob.gain.value.toFixed(2) : "volume " + song.volume.toFixed(2)}  ${song.paused ? "paused" : "playing"}`].join("\n");
  }, 500);
}

function isPlaying() { return ytId ? (ytReady && yt.getPlayerState?.() === 1) : !song.paused; }
function syncMusic() {
  const on = isPlaying();
  $("#music-btn").classList.toggle("off", !on);
  $("#mp-play").textContent = on ? "❚❚" : "▶";
  $("#mp-play").setAttribute("aria-label", on ? "Pause music" : "Play music");
}

function playSong() {
  songWanted = true;
  if (ytId) {
    $("#np-card").classList.add("show");
    if (ytReady) { yt.setVolume(songVol); yt.playVideo(); }
    return;
  }
  connectKnob();   // (needs her tap, which this always comes from)
  setSongLevel(songLevel());
  song.play().then(syncMusic).catch(syncMusic);
}
function pauseSong() {
  songWanted = false;
  if (ytId) { if (ytReady) yt.pauseVideo(); } else song.pause();
  syncMusic();
}
// the song gets quiet while one of your videos plays (to = 0..1)
let fadeRun = 0;
function fadeSong(to, ms = 600) {
  const target = Math.round(to * 100), run = ++fadeRun;   // a newer fade (or the slider) cancels an older one
  if (ytId) {
    if (!ytReady) return;
    const from = yt.getVolume(), t0 = performance.now();
    const step = (t) => { if (run !== fadeRun) return; const k = Math.min(1, (t - t0) / ms); yt.setVolume(Math.round(from + (target - from) * k)); if (k < 1) requestAnimationFrame(step); };
    return requestAnimationFrame(step);
  }
  const from = getSongLevel(), t0 = performance.now();
  const step = (t) => { if (run !== fadeRun) return; const k = Math.min(1, (t - t0) / ms); setSongLevel(from + (to - from) * k); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

if (ytId) {
  // YouTube's own player, kept visible in a small draggable "now playing" card
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player("yt-player", {
      width: 200, height: 200, videoId: ytId,
      playerVars: { playsinline: 1, loop: 1, playlist: ytId, rel: 0, controls: 1 },
      events: {
        onReady: () => { ytReady = true; yt.setVolume(songVol); if (songWanted) yt.playVideo(); },
        onStateChange: syncMusic,
      },
    });
  };
  const s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  document.head.append(s);
  makeCardDraggable($("#np-card"));
} else {
  // playlist: when one song ends the next starts, and after the last it goes back to the first
  let track = 0;
  const loadTrack = (i) => { track = i % CONFIG.songs.length; song.src = CONFIG.songs[track]; };
  const nextTrack = () => {
    loadTrack(track + 1);
    if (songWanted) song.play().then(syncMusic).catch(syncMusic);
  };
  loadTrack(0);
  window.nextSong = () => { songWanted = true; nextTrack(); };
  song.addEventListener("ended", nextTrack);
  song.addEventListener("play", syncMusic);
  song.addEventListener("pause", syncMusic);
  // a missing file is skipped instead of stopping the music
  song.addEventListener("error", () => {
    $("#music-btn").title = `can't find ${CONFIG.songs[track]}`;
    syncMusic();
    if (CONFIG.songs.length > 1 && songWanted) setTimeout(nextTrack, 300);
  });
}

/* ---------- music panel: play/pause, volume, next song ---------- */
const mpanel = $("#music-panel"), mvol = $("#mp-vol");
function showVolume() {
  mvol.value = songVol;
  mvol.style.setProperty("--fill", songVol + "%");
  $("#mp-val").textContent = songVol + "%";
  $("#mp-icon").textContent = songVol === 0 ? "🔇" : songVol < 35 ? "🔈" : songVol < 70 ? "🔉" : "🔊";
}
function setVolume(v) {
  songVol = Math.max(0, Math.min(100, Math.round(v)));
  fadeRun++;   // stop any fade in progress
  const now = songLevel();
  if (ytId) { if (ytReady) yt.setVolume(Math.round(now * 100)); } else setSongLevel(now);
  try { localStorage.setItem("music-volume", songVol); } catch {}
  showVolume();
}
showVolume();
mvol.addEventListener("input", () => setVolume(+mvol.value));
$("#mp-play").addEventListener("click", () => (isPlaying() ? pauseSong() : playSong()));
if (ytId || CONFIG.songs.length < 2) $("#mp-next").hidden = true;
$("#mp-next").addEventListener("click", () => window.nextSong?.());
$("#music-btn").addEventListener("click", (e) => {
  e.stopPropagation();
  const open = mpanel.classList.toggle("show");
  $("#music-btn").setAttribute("aria-expanded", open);
});
// tapping anywhere else closes the panel
document.addEventListener("click", (e) => {
  if (mpanel.classList.contains("show") && !mpanel.contains(e.target)) {
    mpanel.classList.remove("show");
    $("#music-btn").setAttribute("aria-expanded", "false");
  }
});

function makeCardDraggable(card) {
  const grip = card.querySelector(".np-grip");
  let sx = 0, sy = 0, ox = 0, oy = 0, on = false;
  grip.addEventListener("pointerdown", (e) => {
    on = true; grip.setPointerCapture(e.pointerId);
    const r = card.getBoundingClientRect();
    sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
  });
  grip.addEventListener("pointermove", (e) => {
    if (!on) return;
    const x = Math.min(innerWidth - card.offsetWidth, Math.max(0, ox + e.clientX - sx));
    const y = Math.min(innerHeight - card.offsetHeight, Math.max(0, oy + e.clientY - sy));
    Object.assign(card.style, { left: x + "px", top: y + "px", right: "auto", bottom: "auto" });
  });
  grip.addEventListener("pointerup", () => (on = false));
}

/* ---------- 1. outside ---------- */
function renderDoor() {
  $("#door-title").innerHTML = `a tiny cinema opened tonight,<br>just for you, ${CONFIG.name} 🍿`;
  $("#posters").innerHTML = [
    ["♡", "now showing", "HBD"],
    ["🎂", "premiere", CONFIG.name.split(" ")[0].toUpperCase()],
    ["✦", "one night only", "US"],
  ].map(([i, s, b], k) => `<div class="poster" style="--r:${[-3, 2, -1][k]}deg"><i>${i}</i><small>${s}</small><b></b></div>`).join("");
  $("#posters").querySelectorAll("b").forEach((el, k) => (el.textContent = ["HBD", CONFIG.name.split(" ")[0].toUpperCase(), "US"][k]));
  $("#peek").innerHTML = mochiSVG();
}

let entered = false;
$("#door-btn").addEventListener("click", async () => {
  if (entered) return;
  entered = true;
  SFX.bell();
  playSong();
  $("#door-btn").classList.add("open");
  await wait(700);
  $("#door").classList.add("entering");
  await wait(1100);
  enterTheater();
});

/* ---------- 2. the theater ---------- */
// where she was on the home page, so "back" returns to the same spot
let browseSpot = null;
function showScreen(id) {
  const b = $("#scr-browse");
  if (b.classList.contains("active") && id !== "scr-browse")
    browseSpot = { top: b.scrollTop, rows: [...b.querySelectorAll(".track")].map((t) => t.scrollLeft) };
  document.querySelectorAll(".scr").forEach((s) => s.classList.toggle("active", s.id === id));
  coverReel();
}

// the cover slideshow only plays while the home page is on screen (saves the laptop/phone some work)
function coverReel() {
  const v = $("#bb-img video");
  if (!v) return;
  if (reelOpen) { v.pause(); return; }   // the big full-screen copy is playing instead
  const on = $("#scr-browse").classList.contains("active") && !document.hidden;
  if (!v.getAttribute("src") && (on || $("#scr-intro").classList.contains("active"))) setCoverSrc(v);   // starts loading during the opening logo
  if (on) v.play().catch(() => {}); else v.pause();
}
document.addEventListener("visibilitychange", coverReel);
// phones held upright get the upright version of the cover slideshow (same timing, so it can swap mid-way)
function coverSrc() {
  const s = $("#screen");
  return CONFIG.coverVideoPhone && s.clientHeight > s.clientWidth ? CONFIG.coverVideoPhone : CONFIG.coverVideo;
}
function setCoverSrc(v, t = 0) {
  const src = coverSrc();
  v.classList.toggle("phone", src === CONFIG.coverVideoPhone);
  v.src = src;
  if (t) v.addEventListener("loadedmetadata", () => { try { v.currentTime = t; } catch {} coverReel(); }, { once: true });
}
addEventListener("resize", () => {
  const v = $("#bb-img video");
  if (v && v.getAttribute("src") && v.getAttribute("src") !== coverSrc()) setCoverSrc(v, v.currentTime);
});

function mochiSay(text, ms = 3200) {
  const t = $("#mochi-talk");
  t.textContent = text;
  t.classList.add("show");
  $(".mochi-seat").classList.add("mood-happy");
  clearTimeout(mochiSay.timer);
  mochiSay.timer = setTimeout(() => { t.classList.remove("show"); $(".mochi-seat").classList.remove("mood-happy"); }, ms);
}

async function enterTheater() {
  $("#door").classList.remove("active");
  $("#theater").classList.add("active");
  await wait(900);
  mochiSay("shhh… the movie's starting 🍿", 2600);
  await wait(1400);
  startShow();
}

async function startShow() {
  const th = $("#theater");
  th.classList.add("dim");
  await wait(900);
  th.classList.add("open");
  SFX.projector();
  showScreen("scr-off");
  await wait(2200);
  playIntro();
}

function playIntro() {
  const intro = $("#scr-intro");
  showScreen("scr-intro");
  intro.classList.remove("play");
  void intro.offsetWidth;
  intro.classList.add("play");
  setTimeout(SFX.tadum, 700);
  setTimeout(openHome, 4400);
}

/* ---------- the home page on the screen ---------- */
function renderHome() {
  $("#marquee-title").textContent = `Happy Birthday, ${CONFIG.name}`;
  $("#intro-letter").textContent = CONFIG.name.trim()[0].toUpperCase();
  $("#intro-presents").textContent = `${CONFIG.from} presents`;
  const ribbonCols = ["#ff8fb6", "#ffd6e2", "#f47aa3", "#fff", "#ffbfd2", "#e8558a", "#f5c46b", "#ffc6d9"];
  let stops = [], x = 0;
  while (x < 100) { const w = rand(.6, 3.5), c = ribbonCols[(Math.random() * ribbonCols.length) | 0]; stops.push(`${c} ${x.toFixed(1)}%`, `${c} ${(x + w).toFixed(1)}%`); x += w; }
  $("#intro-ribbons").style.backgroundImage = `linear-gradient(90deg, ${stops.join(",")})`;

  $("#br-logo").textContent = CONFIG.name.toUpperCase();
  $("#br-avatar").innerHTML = mochiSVG();
  $("#bb-img").append(photo(CONFIG.cover, CONFIG.name));
  if (CONFIG.coverVideo) {
    const v = document.createElement("video");
    v.muted = v.defaultMuted = true;          // silent, so the song keeps playing over it
    v.loop = true;
    v.playsInline = true;
    v.preload = "auto";
    // its file is picked and loaded the first time the home page shows (see coverReel)
    v.setAttribute("muted", "");
    v.setAttribute("playsinline", "");
    v.addEventListener("playing", () => v.classList.add("on"), { once: true });
    $("#bb-img").append(v);
  }
  $("#bb-name").textContent = CONFIG.name;
  $("#bb-meta").innerHTML = `<span class="match">100% match</span><span>${CONFIG.year}</span><span class="box">U/A</span><span>Season ${CONFIG.age}</span><span class="box">HD</span>`;
  $("#bb-desc").textContent = CONFIG.description;
  // one row per folder: Our First Date · The Day We First Met · Just Us · Starring You
  const box = $("#media-rows");
  const all = ITEMS();
  COLLS().forEach((c) => {
    const items = all.filter((it) => it.coll === c.key);
    if (!items.length) return;
    const photos = items.filter((it) => it.kind === "photo").length, vids = items.length - photos;
    const row = document.createElement("section");
    row.className = "row media-row";
    row.id = "row-" + c.key;
    row.innerHTML = `<h3><span></span> <small></small></h3><div class="track"></div>`;
    row.querySelector("h3 span").textContent = c.title;
    row.querySelector("h3 small").textContent = [c.sub, photos && `${photos} photo${photos > 1 ? "s" : ""}`, vids && `${vids} video${vids > 1 ? "s" : ""}`].filter(Boolean).join(" · ");
    const track = row.querySelector(".track");
    items.forEach((it) => {
      const t = document.createElement("button");
      t.className = "tile tall";
      t.dataset.i = it.index;
      t.append(photo(it.thumb, it.caption));
      t.insertAdjacentHTML("beforeend", it.kind === "video"
        ? `<span class="playdot">▶</span><span class="tl"><small>${fmtDur(it.dur)}</small></span>`
        : `<span class="tl"></span>`);
      t.querySelector(".tl").prepend(it.caption);
      t.addEventListener("click", () => openPlayer(it.index, false));
      track.append(t);
    });
    box.append(row);
  });

  $("#play-all").addEventListener("click", () => openPlayer(0, true));
  $("#open-letter").addEventListener("click", startCredits);
  $("#tile-credits").addEventListener("click", startCredits);
  document.querySelectorAll(".br-nav [data-jump]").forEach((n) => n.addEventListener("click", () => {
    if (n.dataset.jump === "credits") return startCredits();
    $("#" + n.dataset.jump).scrollIntoView({ behavior: "smooth", block: "center" });
  }));
}

function openHome(focus) {
  showScreen("scr-browse");
  const b = $("#scr-browse");
  if (browseSpot) {
    b.scrollTop = browseSpot.top;
    b.querySelectorAll(".track").forEach((t, i) => (t.scrollLeft = browseSpot.rows[i] || 0));
  } else b.scrollTop = 0;
  // coming back from the player: make sure the photo/video she was on is in view, and glow it
  const tile = focus != null && b.querySelector(`.media-row .tile[data-i="${focus}"]`);
  if (tile) {
    const head = $(".br-top").offsetHeight, box = b.getBoundingClientRect(), r = tile.getBoundingClientRect();
    if (r.top < box.top + head) b.scrollTop -= box.top + head - r.top + 16;
    else if (r.bottom > box.bottom) b.scrollTop += r.bottom - box.bottom + 16;
    const tr = tile.closest(".track"), tb = tr.getBoundingClientRect();
    if (r.left < tb.left) tr.scrollLeft -= tb.left - r.left + 16;
    else if (r.right > tb.right) tr.scrollLeft += r.right - tb.right + 16;
    tile.classList.remove("just-seen"); void tile.offsetWidth; tile.classList.add("just-seen");
    setTimeout(() => tile.classList.remove("just-seen"), 1800);
  }
  mochiSay("pick anything you want to watch 💗", 3600);
}

/* ---------- the player ---------- */
// everything in order, folder by folder (then the credits after "Play")
const COLLS = () => (window.MEDIA && window.MEDIA.collections) || [];
const fmtDur = (s) => s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "";
const fmtDate = (d) => d ? new Date(d + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
let ITEM_CACHE = null;
const ITEMS = () => ITEM_CACHE || (ITEM_CACHE = (() => {
  const out = [];
  let youN = 0;
  COLLS().forEach((c) => c.items.forEach((m) => {
    let caption = CONFIG.captions[m.src];
    if (!caption) {
      if (c.key === "you") caption = CONFIG.youCaptions[youN++ % CONFIG.youCaptions.length];
      else caption = c.caption + (m.date ? " · " + fmtDate(m.date) : "");
    }
    out.push({
      kind: m.type, coll: c.key, index: out.length, caption, thumb: m.thumb, dur: m.dur,
      ...(m.type === "video" ? { video: m.src } : { image: m.src }),
    });
  }));
  return out;
})());
const PHOTO_SECS = 5;
let cur = 0, auto = false, autoTimer = 0;

function openPlayer(i, autoplay) {
  auto = autoplay;
  showScreen("scr-player");
  showItem(i);
}

function showItem(i, dir = 0) {
  const items = ITEMS();
  clearTimeout(autoTimer);
  if (i < 0) {   // already on the first one: a little bump instead
    const m = $("#pl-media");
    m.classList.add("snap"); m.style.transform = ""; m.style.opacity = "";
    return;
  }
  stopVideo();
  if (i >= items.length) return auto ? startCredits() : openHome(cur);
  cur = i;
  const it = items[cur];
  const media = $("#pl-media");
  media.innerHTML = "";
  // slide in from the side she swiped towards
  media.classList.remove("snap", "from-r", "from-l");
  if (dir) { void media.offsetWidth; media.classList.add(dir > 0 ? "from-r" : "from-l"); }
  const pl = $("#scr-player");
  pl.classList.toggle("video", it.kind === "video");

  // progress bars only when watching everything in a row
  const bars = $("#pl-bars");
  bars.innerHTML = auto ? items.map((_, j) => `<span class="${j < cur ? "seen" : ""}"><i></i></span>`).join("") : "";

  if (it.kind === "photo") {
    media.append(photo(it.thumb || it.image, "", "blur"), photo(it.image, it.caption, "main"));   // the blurred backdrop uses the small thumbnail (looks the same, much lighter)
    media.querySelector(".blur")?.addEventListener("error", () => {}, { once: true });
    syncLike();
    const cap = $("#pl-caption");
    cap.textContent = it.caption;
    cap.classList.remove("in"); void cap.offsetWidth; cap.classList.add("in");
    if (auto) {
      const bar = bars.children[cur];
      bar.style.setProperty("--dur", PHOTO_SECS + "s");
      bar.classList.add("now");
      autoTimer = setTimeout(() => showItem(cur + 1), PHOTO_SECS * 1000);
    }
  } else {
    const v = document.createElement("video");
    v.src = it.video;
    v.controls = true;
    v.playsInline = true;
    v.autoplay = true;
    if (it.thumb) v.poster = it.thumb;
    let tries = 0;
    v.addEventListener("error", () => {
      if (++tries <= 2) { setTimeout(() => { if (v.isConnected) { v.src = it.video + "?retry=" + tries; v.play().catch(() => {}); } }, 800 * tries); return; }   // try again before giving up
      v.replaceWith(placeholder(it.video));
      if (auto) autoTimer = setTimeout(() => showItem(cur + 1), 2500);
    });
    // the song steps back while a video plays
    v.addEventListener("play", () => duck(true));
    v.addEventListener("pause", () => duck(false));
    v.addEventListener("ended", () => { duck(false); if (auto) showItem(cur + 1); });
    media.append(v);
    if (auto) bars.children[cur].classList.add("seen");
  }
}

function stopVideo() {
  const v = $("#pl-media video");
  if (v) { v.pause(); duck(false); }
}

$("#pl-next").addEventListener("click", () => showItem(cur + 1, 1));
$("#pl-prev").addEventListener("click", () => showItem(cur - 1, -1));
$("#pl-back").addEventListener("click", () => { clearTimeout(autoTimer); stopVideo(); auto = false; openHome(cur); });

/* swipe in the player: the picture follows the finger; let go far/fast enough and the next one slides in.
   Sideways = next / previous (photos and videos), down = back to the home page. */
(() => {
  const pl = $("#scr-player"), media = $("#pl-media");
  let sx = null, sy = 0, dx = 0, dy = 0, axis = null, pid = null, t0 = 0;
  const move = (x, y, k = 1) => { media.style.transform = `translate(${x}px, ${y}px) scale(${k})`; media.style.opacity = String(1 - Math.min(.5, Math.abs(x) / pl.clientWidth * .6)); };
  pl.addEventListener("pointerdown", (e) => {
    if (e.button > 0 || e.target.closest("button")) return;
    // on a video, leave the bottom strip to the video's own play / seek bar
    if (pl.classList.contains("video") && e.clientY > pl.getBoundingClientRect().bottom - 70) return;
    sx = e.clientX; sy = e.clientY; dx = dy = 0; axis = null; pid = e.pointerId; t0 = performance.now();
    media.classList.remove("snap");
  });
  pl.addEventListener("pointermove", (e) => {
    if (sx === null || e.pointerId !== pid) return;
    dx = e.clientX - sx; dy = e.clientY - sy;
    if (!axis) {
      if (Math.hypot(dx, dy) < 10) return;
      axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      try { pl.setPointerCapture(pid); } catch {}
    }
    if (axis === "x") move(dx, 0);
    else if (dy > 0) move(0, dy * .7, 1 - Math.min(dy, 400) / 1600);
  });
  const end = (e) => {
    if (sx === null || e.pointerId !== pid) return;
    sx = null;
    const fast = Math.abs(axis === "x" ? dx : dy) / Math.max(1, performance.now() - t0) > .45;   // a quick flick counts too
    if (e.type === "pointerup" && axis === "x" && (Math.abs(dx) > pl.clientWidth * .2 || (fast && Math.abs(dx) > 35))) {
      media.style.transform = ""; media.style.opacity = "";
      showItem(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      return;
    }
    if (e.type === "pointerup" && axis === "y" && (dy > 120 || (fast && dy > 50))) {
      media.style.transform = ""; media.style.opacity = "";
      return $("#pl-back").click();
    }
    // not far enough: spring back
    media.classList.add("snap");
    media.style.transform = ""; media.style.opacity = "";
    if (!axis && e.type === "pointerup") playerTap();
  };
  pl.addEventListener("pointerup", end);
  pl.addEventListener("pointercancel", end);
})();
document.addEventListener("keydown", (e) => {
  if (!$("#scr-player").classList.contains("active")) return;
  if (e.key === "ArrowRight") showItem(cur + 1, 1);
  if (e.key === "ArrowLeft") showItem(cur - 1, -1);
  if (e.key === "Escape") $("#pl-back").click();
});

/* ---------- the end credits + your letter ---------- */
function renderCredits() {
  const roll = $("#cr-roll");
  roll.innerHTML = `<div class="cr-block"><p class="cr-big">Happy Birthday</p></div>` +
    CONFIG.credits.map(() => `<div class="cr-block"><p class="cr-role"></p><p class="cr-name"></p></div>`).join("") +
    `<div class="cr-block"><p class="cr-role">and one last thing…</p><p class="cr-name">a letter for you 💌</p></div>`;
  roll.querySelectorAll(".cr-block").forEach((b, k) => {
    const c = CONFIG.credits[k - 1];
    if (!c) return;
    b.querySelector(".cr-role").textContent = c[0];
    b.querySelector(".cr-name").textContent = fill(c[1]);
  });
  roll.addEventListener("animationend", openLetter);
  $("#cr-skip").addEventListener("click", openLetter);

  // the letter itself, one line at a time
  $("#lt-to").textContent = `dear ${CONFIG.name},`;
  $(".lt-stamp").innerHTML = mochiSVG();
  const lines = $("#lt-lines");
  CONFIG.letter.split("\n").forEach((t) => {
    const p = document.createElement("p");
    p.className = "lt-line" + (t.trim() ? "" : " gap");
    // typed text + an invisible copy of the rest, so the paper never jumps while typing
    p.innerHTML = `<span class="typed"></span><span class="rest"></span>`;
    p.dataset.text = t;
    p.querySelector(".rest").textContent = t;
    lines.append(p);
  });
  $("#lt-paper").addEventListener("click", finishTyping);
  $("#lt-sign").textContent = CONFIG.signature || `yours, ${CONFIG.from} ♡`;
  $("#lt-next").addEventListener("click", endCredits);
}

function startCredits() {
  clearTimeout(autoTimer);
  clearTimeout(letterTimer);
  stopVideo();
  showScreen("scr-credits");
  const sc = $("#scr-credits");
  sc.classList.remove("rolling", "ended", "letter");
  $("#lt-scene").className = "lt-scene";
  resetTyping();
  void sc.offsetWidth;
  // quick roll: about one screen height every 4 seconds
  const h = sc.clientHeight || 400;
  const dur = ((($("#cr-roll").scrollHeight + h) / h) * 4).toFixed(1);
  sc.style.setProperty("--dur", dur + "s");
  sc.classList.add("rolling");
  mochiSay("🥹🥹🥹", 3000);
  $(".r-front").classList.remove("look");
  $(".r-front").classList.add("lean");
}

let letterTimer = 0;
async function openLetter() {
  const sc = $("#scr-credits"), scene = $("#lt-scene");
  if (sc.classList.contains("letter")) return;
  sc.classList.add("letter");
  await wait(700);
  scene.classList.add("opened");
  SFX.pop();
  await wait(550);
  scene.classList.add("out");
  await wait(750);
  typeLetter();
}

/* the letter types itself, letter by letter, like someone is writing it right now */
let typingDone = false;
function resetTyping() {
  clearTimeout(letterTimer);
  typingDone = false;
  $("#lt-scroll").scrollTop = 0;
  document.querySelectorAll(".lt-line").forEach((l) => {
    l.classList.remove("now");
    l.querySelector(".typed").textContent = "";
    l.querySelector(".rest").textContent = l.dataset.text;
  });
}

function keyTap() {
  // a soft little key click
  tone(1800 + Math.random() * 500, { dur: .03, vol: .025, type: "square" });
}

/* the letter scrolls inside the paper: keep the line being written in view, fade the bottom while there is more */
function letterMore() {
  const sc = $("#lt-scroll");
  // (only once it is all written: while typing, the paper below the pen is still blank)
  $("#lt-paper").classList.toggle("more", typingDone && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 4);
}
$("#lt-scroll").addEventListener("scroll", letterMore, { passive: true });
function followPen(line) {
  const sc = $("#lt-scroll");
  const bottom = line.offsetTop + line.offsetHeight;
  // keep the pen near the bottom, so the page is always full of writing (it moves up one line at a time)
  if (bottom > sc.scrollTop + sc.clientHeight * .9) sc.scrollTo({ top: bottom - sc.clientHeight * .9, behavior: "smooth" });
}

function typeLetter() {
  const sc = $("#scr-credits");
  const lines = [...document.querySelectorAll(".lt-line")];
  let li = 0, ci = 0;
  letterMore();
  const step = () => {
    if (!sc.classList.contains("letter") || typingDone) return;
    const line = lines[li];
    if (!line) { finishTyping(); const sc = $("#lt-scroll"); setTimeout(() => sc.scrollTo({ top: sc.scrollHeight, behavior: "smooth" }), 300); return; }   // show the signature
    lines.forEach((l) => l.classList.toggle("now", l === line));
    if (ci === 0) followPen(line);
    const chars = [...line.dataset.text];
    if (ci >= chars.length) {
      // end of the line: a little pause, like thinking what to write next
      li++; ci = 0;
      letterTimer = setTimeout(step, chars.length ? 380 : 220);
      return;
    }
    const ch = chars[ci++];
    line.querySelector(".typed").textContent = chars.slice(0, ci).join("");
    line.querySelector(".rest").textContent = chars.slice(ci).join("");
    if (ch.trim()) keyTap();
    // natural rhythm: quick letters, little pauses after commas and full stops
    let delay = 34 + Math.random() * 38;
    if (/[,—–]/.test(ch)) delay = 230;
    if (/[.!?💗♡]/.test(ch)) delay = 380;
    if (ch === " " && Math.random() < .12) delay += 120;
    letterTimer = setTimeout(step, delay);
  };
  step();
}

function finishTyping() {
  const sc = $("#scr-credits"), scene = $("#lt-scene");
  if (typingDone || !sc.classList.contains("letter") || !scene.classList.contains("out")) return;
  typingDone = true;
  clearTimeout(letterTimer);
  document.querySelectorAll(".lt-line").forEach((l) => {
    l.classList.remove("now");
    l.querySelector(".typed").textContent = l.dataset.text;
    l.querySelector(".rest").textContent = "";
  });
  scene.classList.add("signed");
  setTimeout(letterMore, 700);
  SFX.chime();
  heartPop();
}

let ended = false;
async function endCredits() {
  const sc = $("#scr-credits");
  if (sc.classList.contains("ended")) return;
  clearTimeout(letterTimer);
  sc.classList.add("ended");
  SFX.chime();
  await wait(4200);
  if (ended) return;
  ended = true;
  const th = $("#theater");
  th.classList.remove("open");
  await wait(1600);
  th.classList.remove("dim");
  await wait(600);
  shower(130);
  heartPop();
  mochiSay(`best movie ever. happy birthday, ${CONFIG.name}! 🎂`, 6000);
  setTimeout(() => coupleTalk("happy birthday, my love 💗", 4000), 1200);
  $("#again").classList.add("show");
}

$("#again").addEventListener("click", async () => {
  ended = false;
  $("#again").classList.remove("show");
  $(".r-front").classList.remove("lean");
  const th = $("#theater");
  th.classList.add("dim");
  await wait(700);
  th.classList.add("open");
  browseSpot = null;   // a fresh start: back to the top
  openHome();
});

/* Mochi likes being poked */
const POKES = ["hehe 🍿", "shh, I'm watching!", "happy birthday!!", "you look so pretty tonight", "popcorn? 🍿", "best seat in the house ♡"];
$("#mochi").addEventListener("click", (e) => {
  SFX.pop();
  burst(e.clientX, e.clientY, 10);
  mochiSay(POKES[(Math.random() * POKES.length) | 0], 2200);
});

/* ---------- the two of you in the front row (original characters, seen from behind) ---------- */
function personSVG(who) {
  // seen from behind, lit from the front by the screen: dark shapes with a soft pink edge of light
  const rim = `stroke="#ffc6da" stroke-opacity=".5" stroke-width="1.8" fill="none" stroke-linecap="round"`;
  if (who === "him") {
    return `<svg viewBox="0 0 120 150" aria-hidden="true">
      <defs><linearGradient id="him-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d2f52"/><stop offset="1" stop-color="#231a31"/></linearGradient></defs>
      <path d="M0 150 C 1 128 12 112 36 106 C 46 103 53 101 60 101 C 67 101 74 103 84 106 C 108 112 119 128 120 150 Z" fill="url(#him-top)"/>
      <path d="M3 138 C 8 121 21 110 40 105 M80 105 C 99 110 112 121 117 138" ${rim}/>
      <path d="M51 84 L69 84 L70 104 Q60 108 50 104 Z" fill="#a8735f"/>
      <path d="M46 103 Q60 112 74 103" stroke="#58466f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <g class="head">
        <ellipse cx="40.5" cy="68" rx="3.6" ry="6.5" fill="#b37c68"/><ellipse cx="79.5" cy="68" rx="3.6" ry="6.5" fill="#b37c68"/>
        <path d="M41 72 C 38 54 40 42 48 38 C 51 33 56 31 60 32 C 65 31 70 33 73 37 C 80 41 82 54 79 72 C 77 80 72 86 60 87 C 48 86 43 80 41 72 Z" fill="#1c1418"/>
        <path d="M45 41 q4 -7 9 -2 q3 -7 9 -1 q4 -6 9 1 q3 -1 5 3" stroke="#1c1418" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M50 48 q10 -5 20 0 M48 58 q12 -4 24 0" stroke="#3a2b33" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/>
        <path d="M42 58 C 42 45 49 35 60 33 C 71 35 78 45 78 58" ${rim}/>
      </g>
    </svg>`;
  }
  // her: long, black, curly hair over a soft mauve top
  const curls = [[28, 96], [25, 112], [27, 128], [31, 142], [92, 96], [95, 112], [93, 128], [89, 142], [33, 80], [87, 80], [42, 52], [52, 44], [64, 42], [76, 48], [83, 62], [37, 64]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("");
  const twirls = ["M42 98 c-4 2-4 8 0 9 c3 1 5-3 2-5", "M76 92 c4 1 5 7 1 9 c-3 1-5-2-2-4", "M50 120 c-4 2-4 8 0 9 c3 1 5-3 2-5",
    "M70 126 c4 1 5 7 1 9 c-3 1-5-2-2-4", "M36 132 c-3 2-3 7 0 8", "M86 112 c3 2 3 7 0 8", "M58 104 c-3 2-3 7 0 8", "M47 74 c-3 2-3 7 0 8", "M74 70 c3 2 3 7 0 8"]
    .map((d) => `<path d="${d}"/>`).join("");
  return `<svg viewBox="0 0 120 150" aria-hidden="true">
    <defs><linearGradient id="her-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4366"/><stop offset="1" stop-color="#5e2a46"/></linearGradient></defs>
    <path d="M8 150 C 9 130 18 116 38 110 C 47 107 54 106 60 106 C 66 106 73 107 82 110 C 102 116 111 130 112 150 Z" fill="url(#her-top)"/>
    <path d="M11 140 C 15 125 24 115 38 110 M82 110 C 96 115 105 125 109 140" ${rim}/>
    <g class="head">
      <g fill="#1b1217">
        <path d="M34 70 C 26 84 22 100 24 116 C 22 128 26 140 30 150 L 90 150 C 94 140 98 128 96 116 C 98 100 94 84 86 70 C 84 52 74 38 60 38 C 46 38 36 52 34 70 Z"/>
        ${curls}
      </g>
      <g stroke="#3d2a35" stroke-width="1.8" fill="none" stroke-linecap="round">${twirls}</g>
      <path d="M35 64 C 36 50 46 38 58 35 C 70 35 80 42 85 56 M24 104 C 22 92 25 84 30 76 M96 104 C 98 92 95 84 90 76" ${rim}/>
    </g>
  </svg>`;
}

const COUPLE_LINES = ["hehe 🥰", "best date ever", "I love you", "shh… we're watching 🤫", "popcorn? 🍿", "my favourite person", "you're so pretty", "happy birthday, baby 🎂"];
let coupleTimer = 0;
function coupleTalk(text, ms = 2600) {
  const t = $("#couple-talk");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(coupleTalk.t);
  coupleTalk.t = setTimeout(() => t.classList.remove("show"), ms);
}
function heartPop() {
  const h = $("#couple-heart");
  h.classList.remove("pop"); void h.offsetWidth; h.classList.add("pop");
}
function coupleLook(ms = 2400) {
  const row = $(".r-front");
  if (row.classList.contains("lean")) return heartPop();
  row.classList.add("look");
  clearTimeout(coupleTimer);
  coupleTimer = setTimeout(() => row.classList.remove("look"), ms);
  setTimeout(heartPop, 350);
}
function coupleJump() {
  const row = $(".r-front");
  row.classList.remove("jump"); void row.offsetWidth; row.classList.add("jump");
}
function renderPeople() {
  $("#him").innerHTML = personSVG("him");
  $("#her").innerHTML = personSVG("her");
  document.querySelectorAll(".couple-seat").forEach((s) => s.addEventListener("click", (e) => {
    SFX.pop();
    burst(e.clientX, e.clientY, 10);
    coupleLook();
    coupleTalk(COUPLE_LINES[(Math.random() * COUPLE_LINES.length) | 0]);
  }));
  // every now and then they glance at each other
  setInterval(() => {
    if ($("#theater").classList.contains("open") && Math.random() < .5) coupleLook(2200);
  }, 9000);
}

// every few seconds: Mochi blinks + wiggles its sprout, her bow wiggles (short bursts instead of non-stop animation)
setInterval(() => {
  if (document.hidden) return;
  document.querySelectorAll(".mochi-svg, .person.her").forEach((el, i) => setTimeout(() => {
    el.classList.remove("tick");
    void el.offsetWidth;
    el.classList.add("tick");
    setTimeout(() => el.classList.remove("tick"), 1500);
  }, i * 450));
}, 4200);

/* ---------- live reactions ---------- */
function floatUp(char, x, { t = rand(2.4, 3.6), h = rand(45, 70) + "vh", dx = rand(-60, 60), size = rand(24, 38) } = {}) {
  const s = document.createElement("span");
  s.textContent = char;
  s.style.left = x + "px";
  s.style.fontSize = size + "px";
  s.style.setProperty("--t", t + "s");
  s.style.setProperty("--h", h);
  s.style.setProperty("--dx", dx + "px");
  s.style.setProperty("--rot", rand(-25, 25) + "deg");
  $("#reactions").append(s);
  setTimeout(() => s.remove(), t * 1000 + 100);
}
function coupleX() { const r = $("#couple-heart").getBoundingClientRect(); return r.left + r.width / 2; }
const REACT = {
  heart() {
    for (let i = 0; i < 9; i++) setTimeout(() => floatUp(["💗", "💕", "💖", "♥️"][i % 4], coupleX() + rand(-80, 80)), i * 110);
    coupleLook();
  },
  popcorn() {
    const x = coupleX();
    for (let i = 0; i < 16; i++) {
      const k = document.createElement("span");
      k.className = "kernel";
      k.style.left = x + rand(-20, 20) + "px";
      k.style.setProperty("--dx", rand(-220, 220) + "px");
      k.style.setProperty("--h", rand(120, 300) + "px");
      k.style.setProperty("--t", rand(1.1, 1.7) + "s");
      $("#reactions").append(k);
      setTimeout(() => k.remove(), 1800);
    }
    floatUp("🍿", x, { h: "30vh", size: 36 });
    coupleJump();
    coupleTalk("popcorn fight!! 🍿");
  },
  cry() {
    for (let i = 0; i < 6; i++) setTimeout(() => floatUp(["🥹", "🥲", "😭"][i % 3], coupleX() + rand(-120, 120)), i * 150);
    coupleTalk("I'm not crying, you're crying 🥹");
  },
  clap() {
    for (let i = 0; i < 7; i++) setTimeout(() => floatUp(i % 2 ? "👏" : "✨", coupleX() + rand(-140, 140)), i * 120);
    coupleJump();
  },
};
document.querySelectorAll("#react-bar button").forEach((b) => b.addEventListener("click", () => { SFX.pop(); REACT[b.dataset.r](); }));

/* ---------- liking photos ---------- */
const liked = new Set();
function syncLike() {
  const it = ITEMS()[cur];
  $("#pl-like").classList.toggle("on", it?.kind === "photo" && liked.has(cur));
  $("#pl-like").textContent = liked.has(cur) ? "♥" : "♡";
}
function likeCurrent(force) {
  if (ITEMS()[cur]?.kind !== "photo") return;
  const on = force ?? !liked.has(cur);
  if (on) liked.add(cur); else liked.delete(cur);
  syncLike();
  const b = $("#pl-like");
  b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  const tile = document.querySelector(`.tile[data-i="${cur}"]`);
  tile?.querySelector(".liked")?.remove();
  if (on) {
    tile?.insertAdjacentHTML("beforeend", `<span class="liked">♥</span>`);
    SFX.pop();
    floatUp("💗", coupleX() + rand(-40, 40), { size: 28 });
    if (liked.size === ITEMS().filter((x) => x.kind === "photo").length) { coupleTalk("you loved every single one 🥹"); heartPop(); }
  }
}
$("#pl-like").addEventListener("click", () => likeCurrent());
// double-tap a photo to love it (the taps are detected by the swipe handler in the player)
let lastTap = 0;
function playerTap() {
  const now = performance.now();
  if (now - lastTap < 320 && ITEMS()[cur]?.kind === "photo") {
    const d = $("#dbl-heart");
    d.classList.remove("pop"); void d.offsetWidth; d.classList.add("pop");
    likeCurrent(true);
    lastTap = 0;
  } else lastTap = now;
}

/* ---------- drag any row sideways with the mouse; it stretches at the ends and springs back ----------
   (on phones the row scrolls by itself, with the phone's own smooth swipe + momentum) */
function makeDraggable(track) {
  let x0 = null, s0 = 0, moved = false, pull = 0, vx = 0, lastX = 0, lastT = 0, pid = null;
  const setPull = (p) => { pull = p; track.style.setProperty("--pull", p.toFixed(1) + "px"); };
  track.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.pointerType !== "mouse") return;
    x0 = lastX = e.clientX; s0 = track.scrollLeft; moved = false; vx = 0; lastT = performance.now(); pid = e.pointerId;
    track.classList.remove("spring");
  });
  track.addEventListener("pointermove", (e) => {
    if (x0 === null || e.pointerId !== pid) return;
    const dx = e.clientX - x0;
    if (!moved) {
      if (Math.abs(dx) < 6) return;
      moved = true;
      track.classList.add("dragging");
      track.setPointerCapture(pid);
    }
    const now = performance.now();
    vx = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    const max = track.scrollWidth - track.clientWidth;
    let target = s0 - dx, over = 0;
    if (target < 0) { over = -target; target = 0; } else if (target > max) { over = max - target; target = max; }
    track.scrollLeft = target;
    // rubber band: the further you pull past the end, the harder it gets
    setPull(Math.sign(over) * 90 * (1 - Math.exp(-Math.abs(over) / 160)));
  });
  const release = (e) => {
    if (x0 === null || (e && e.pointerId !== pid)) return;
    x0 = null;
    track.classList.remove("dragging");
    track.classList.add("spring");
    setPull(0);
    if (moved) {
      track.dataset.dragged = "1";
      setTimeout(() => delete track.dataset.dragged, 60);
      // a little glide after letting go
      if (Math.abs(vx) > .2) track.scrollTo({ left: track.scrollLeft - vx * 260, behavior: "smooth" });
    }
  };
  track.addEventListener("pointerup", release);
  track.addEventListener("pointercancel", release);
  track.addEventListener("lostpointercapture", release);
  // a drag shouldn't count as tapping a tile
  track.addEventListener("click", (e) => { if (track.dataset.dragged) { e.stopPropagation(); e.preventDefault(); } }, true);
}

/* ---------- reasons (flip cards) ---------- */
function renderReasons() {
  // front gradient, note colour, tape colour
  const looks = [
    ["#ffb3cc", "#f47aa3", "#fff1f6", "#ffd0df"],
    ["#d9c6ff", "#f59ab9", "#f6f0ff", "#e3d4ff"],
    ["#ffcfb8", "#ff8fb6", "#fff4ec", "#ffd9c4"],
    ["#ffc2d6", "#c98fd9", "#fdf0fa", "#f2cfe8"],
    ["#bfe9d6", "#f59ab9", "#f0fbf5", "#cdeedd"],
  ];
  const icons = ["♡", "✿", "✦", "☁", "🎀", "⋆", "♥", "✧"];
  const track = $("#track-reasons");
  CONFIG.reasons.forEach((r, i) => {
    const [g1, g2, paper, tape] = looks[i % looks.length];
    const f = document.createElement("button");
    f.className = "flip";
    f.style.cssText = `--g1:${g1};--g2:${g2};--paper:${paper};--tape:${tape};--tilt:${[-3, 2, -1.5, 3, -2.5, 1.5][i % 6]}deg`;
    f.innerHTML = `<span class="flip-in">
        <span class="flip-f"><i class="ftape"></i><small>note</small><b>${i + 1}</b><span class="ficon">${icons[i % icons.length]}</span><em>tap me</em></span>
        <span class="flip-b"><i class="ftape"></i><span class="bnum">#${i + 1}</span><p></p><span class="bheart">♥</span></span>
      </span>`;
    const poem = typeof r === "object" && r.poem;
    f.querySelector("p").textContent = poem ? r.short : r;
    if (poem) f.classList.add("has-poem");
    f.addEventListener("click", () => {
      // the poem card: first tap flips it and opens the poem; after that each tap opens the poem again
      if (poem && f.classList.contains("on")) return openPoem(i);
      if (poem) setTimeout(() => openPoem(i), 650);
      f.classList.toggle("on");
      if (f.classList.contains("on")) { SFX.pop(); if (track.querySelectorAll(".flip.on").length === CONFIG.reasons.length) { coupleTalk("…and a million more 💗", 3200); heartPop(); } }
    });
    track.append(f);
  });
}

/* ---------- a reason that's a poem, shown big ---------- */
function openPoem(i) {
  const r = CONFIG.reasons[i];
  $("#poem-num").textContent = `note #${i + 1}`;
  const box = $("#poem-lines");
  box.innerHTML = "";
  let n = 0;
  r.poem.split("\n").forEach((line) => {
    const p = document.createElement("p");
    if (line.trim()) { p.textContent = line; p.style.animationDelay = `${0.25 + n++ * 0.55}s`; }   // lines appear one by one
    else p.className = "gap";
    box.append(p);
  });
  const el = $("#poem");
  el.classList.add("show");
  el.setAttribute("aria-hidden", "false");
  SFX.chime();
  setTimeout(() => { coupleLook(); heartPop(); }, 800 + n * 550);
}
function closePoem() {
  const el = $("#poem");
  el.classList.remove("show");
  el.setAttribute("aria-hidden", "true");
}
$("#poem-close").addEventListener("click", closePoem);
$("#poem").addEventListener("click", (e) => { if (e.target.id === "poem") closePoem(); });   // tap outside the note
addEventListener("keydown", (e) => { if (e.key === "Escape") closePoem(); });

/* ---------- tell you when she claims a ticket: ntfy.sh push + your Google Form (email) ----------
   Each message waits in an outbox on her device until every service has taken it, so if she's
   offline (or closes the page straight away) it's sent the next time the site is open.
   If one service fails, only that one is tried again (no double messages on the other). */
const OUTBOX_KEY = "notify-outbox";
const readOutbox = () => { try { return JSON.parse(localStorage.getItem(OUTBOX_KEY)) || []; } catch { return []; } };
const writeOutbox = (box) => { try { localStorage.setItem(OUTBOX_KEY, JSON.stringify(box)); } catch {} };
const NOTIFY_SENDERS = {
  // no custom headers: a plain POST, so the browser sends it straight away without asking first
  async ntfy(m) {
    const r = await fetch("https://ntfy.sh/", { method: "POST",
      body: JSON.stringify({ topic: CONFIG.notifyTopic, title: m.title, message: `${m.message}\n(${m.at})`, tags: ["tickets", "heart"], priority: 4 }) });
    return r.ok;
  },
  // Google doesn't let a page read the form's answer, but the send itself fails when she's offline
  async form(m) {
    const [url, field] = CONFIG.notifyForm.split("#");
    await fetch(url, { method: "POST", mode: "no-cors", body: new URLSearchParams({ [field]: `${m.title} (claimed ${m.at})` }) });
    return true;
  },
};
const notifyChannels = () => [CONFIG.notifyTopic && "ntfy", CONFIG.notifyForm && "form"].filter(Boolean);
function notifyMe(title, message) {
  const todo = notifyChannels();
  if (!todo.length) return;
  const test = /^(localhost|127\.|192\.168\.)/.test(location.hostname);   // your own testing at home is marked
  const box = readOutbox();
  box.push({ id: Date.now() + "-" + Math.random().toString(36).slice(2, 7), todo, title: (test ? "[test] " : "") + title, message,
    at: new Date().toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) });
  writeOutbox(box);
  flushOutbox();
}
let flushing = false;
async function flushOutbox() {
  if (flushing) return;
  flushing = true;
  for (const m of readOutbox()) {
    for (const ch of m.todo || ["ntfy"]) {
      let ok = false;
      try { ok = NOTIFY_SENDERS[ch] && await NOTIFY_SENDERS[ch](m); } catch { /* offline or blocked: try again later */ }
      if (!ok) continue;
      // this service has it: cross it off (and drop the message once every service has it)
      writeOutbox(readOutbox().map((x) => x.id === m.id ? { ...x, todo: (x.todo || ["ntfy"]).filter((c) => c !== ch) } : x).filter((x) => x.todo.length));
    }
  }
  flushing = false;
}
flushOutbox();
window.addEventListener("online", flushOutbox);
document.addEventListener("visibilitychange", () => { if (!document.hidden) flushOutbox(); });
setInterval(() => { if (readOutbox().length) flushOutbox(); }, 30000);

/* ---------- love tickets: tap to claim, stays claimed ---------- */
const TICKET_KEY = "love-tickets-claimed";
function claimedTickets() {
  try { return JSON.parse(localStorage.getItem(TICKET_KEY)) || {}; } catch { return {}; }
}
function renderTickets() {
  const track = $("#track-tickets");
  const done = claimedTickets();
  const looks = ["t-pink", "t-lilac", "t-peach", "t-rose", "t-mint", "t-berry"];
  CONFIG.tickets.forEach((t, i) => {
    const el = document.createElement("button");
    el.className = `ticket ${looks[i % looks.length]}`;
    el.style.setProperty("--tilt", `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg`);
    el.innerHTML = `
      <span class="tk-main">
        <small>love ticket · no. ${String(i + 1).padStart(2, "0")}</small>
        <span class="tk-icon">${t.icon}</span>
        <b></b>
        <em></em>
      </span>
      <span class="tk-stub"><i>admit one</i><i>♡</i></span>
      <span class="tk-stamp">claimed ♡<small></small></span>`;
    el.querySelector("b").textContent = t.title;
    el.querySelector("em").textContent = t.note;
    const mark = (when) => {
      el.classList.add("claimed");
      el.querySelector(".tk-stamp small").textContent = when;
    };
    if (done[i]) mark(done[i]);
    el.addEventListener("click", (e) => {
      if (el.classList.contains("claimed")) {
        el.classList.remove("nope"); void el.offsetWidth; el.classList.add("nope");
        mochiSay("already yours! go cash it in 😌", 2600);
        return;
      }
      const when = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
      mark(when);
      el.classList.add("just");
      const saved = claimedTickets();
      saved[i] = when;
      try { localStorage.setItem(TICKET_KEY, JSON.stringify(saved)); } catch {}
      SFX.chime();
      burst(e.clientX, e.clientY, 16);
      mochiSay(`ticket claimed: ${t.title} 🎟️ screenshot it & cash it in!`, 3400);
      notifyMe(`${t.icon} Ticket claimed: ${t.title}`, `${CONFIG.name} just claimed love ticket no. ${i + 1}: "${t.title}" (${t.note}).`);
      if (Object.keys(saved).length === CONFIG.tickets.length) { coupleTalk("all of them? deal. 💗", 3200); heartPop(); }
    });
    track.append(el);
  });
}

/* ---------- the cover slideshow, big and full screen ---------- */
let reelOpen = false;
// all three slideshow files have identical timing, so a moment in one is the same moment in the others
const fullReelSrc = () => (innerHeight > innerWidth ? CONFIG.fullVideoTall : CONFIG.fullVideoWide) || CONFIG.coverVideo;
function playReelFrom(v, src, t) {
  const go = () => { try { v.currentTime = t; } catch {} v.play().catch(() => {}); };
  if (!v.src.endsWith(src)) { v.src = src; v.addEventListener("loadedmetadata", go, { once: true }); }
  else if (v.readyState >= 1) go();
  else v.addEventListener("loadedmetadata", go, { once: true });
}
function openReel() {
  const cover = $("#bb-img video");
  if (!cover || reelOpen) return;
  reelOpen = true;
  const box = $("#reel-full"), v = $("#reel-full-v");
  const from = cover.currentTime || 0;
  cover.pause();
  playReelFrom(v, fullReelSrc(), from);   // starts exactly where the cover was
  box.classList.add("show");
  box.setAttribute("aria-hidden", "false");
  SFX.pop();
  // real full screen where the browser allows it (on iPhone the overlay simply fills the screen)
  const fs = box.requestFullscreen || box.webkitRequestFullscreen;
  if (fs) Promise.resolve(fs.call(box)).catch(() => {});
}
// turning the phone while it's open: switch to the matching version, same moment
addEventListener("resize", () => {
  if (!reelOpen) return;
  const v = $("#reel-full-v"), src = fullReelSrc();
  if (!v.src.endsWith(src)) playReelFrom(v, src, v.currentTime);
});
function closeReel() {
  if (!reelOpen) return;
  reelOpen = false;
  const box = $("#reel-full"), v = $("#reel-full-v"), cover = $("#bb-img video");
  if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {});
  box.classList.remove("show");
  box.setAttribute("aria-hidden", "true");
  v.pause();
  if (cover) { try { cover.currentTime = v.currentTime; } catch {} }
  coverReel();
}
$("#rf-title").textContent = `${CONFIG.name} · the movie`;
$("#bb-watch").addEventListener("click", (e) => { e.stopPropagation(); openReel(); });
// tapping the moving picture itself (anywhere on the cover that isn't a button) opens it too
$(".billboard").addEventListener("click", (e) => { if (!e.target.closest("button")) openReel(); });
$("#rf-close").addEventListener("click", closeReel);
["fullscreenchange", "webkitfullscreenchange"].forEach((ev) => document.addEventListener(ev, () => {
  if (reelOpen && !(document.fullscreenElement || document.webkitFullscreenElement)) closeReel();   // Esc / back gesture
}));
addEventListener("keydown", (e) => { if (e.key === "Escape") closeReel(); });

/* ---------- init ---------- */
renderFloaties();
renderDoor();
renderHome();
renderCredits();
renderPeople();
renderReasons();
renderTickets();
document.querySelectorAll(".track").forEach(makeDraggable);
$("#mochi").innerHTML = mochiSVG(true);
sizeFx();
addEventListener("resize", sizeFx);

// Shortcuts while editing: /#theater skips the door, /#home goes straight to the screen's home page
if (location.hash === "#theater" || location.hash === "#home") {
  entered = true;
  $("#door").classList.remove("active");
  $("#theater").classList.add("active");
  if (location.hash === "#home") { $("#theater").classList.add("dim", "open"); openHome(); }
  else startShow();
}
