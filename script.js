(() => {
  "use strict";

  /* ============================================================
     DATA
  ============================================================ */
  /* ---- image helpers -------------------------------------- */
  function unsplash(id, w, h) {
    return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}&h=${h}`;
  }
  function hashString(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  }
  // Curated pool of cinematic / poster / album-cover style photos.
  const COVER_POOL = [
    '1470225620780-dba8ba36b745', '1514320291840-2e0a9bf2a9ae', '1571330735066-03aaa9429d89',
    '1518609878373-06d740f60d8b', '1506157786151-b8491531f063', '1508700115892-45ecd05ae2ad',
    '1525362081669-2b476bb628c3', '1470229538611-16ba8c7ffbd7', '1516450137517-162bfbeb8dba',
    '1571019613454-1cb2f99b2d8b', '1487180144351-b8472da7d491', '1505740420928-5e560c06d30e',
    '1470813740244-df37b8c1edcb', '1496337589254-7e19d01cec44', '1454922915609-78549ad709bb',
    '1517230878791-4d28214057c2', '1478737270239-2f02b77fc618', '1531123897727-8f129e1688ce',
    '1504609813442-a8924e83f76e', '1465101046530-73398c7f28ca', '1429962714451-bb934ecdc4ec',
    '1500462918059-b1a0cb512f1d', '1517841905240-472988babdf9', '1551817958-d9d86fb29431',
    '1483721310020-03333e577078', '1473773508845-188df298d2d1', '1500964757637-c85e8a162699',
    '1514525253161-7a46d19cd819', '1511671782779-c97d3d27a1d4', '1483478550801-ceba5fe50e8e',
    '1490750967868-88aa4486c946', '1485579149621-3123dd979885', '1486325212027-8081e485255e',
    '1419242902214-272b3f66ee7a', '1500382017468-9049fed747ef'
  ];
  function coverIdFor(key) {
    return COVER_POOL[hashString(key) % COVER_POOL.length];
  }
  function songCoverUrl(song, w = 480, h = 480) {
    return unsplash(song.coverId, w, h);
  }
  function albumCoverUrl(album, w = 480, h = 480) {
    return unsplash(album.coverId, w, h);
  }
  function playlistCoverUrl(pl, w = 480, h = 480) {
    return unsplash(pl.cover, w, h);
  }
  function languageBannerUrl(lang, w = 1600, h = 720) {
    return unsplash(lang.banner, w, h);
  }
  function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-+|-+$)/g, '');
  }
  function song(id, title, artist, album, language, genre, duration, plays) {
    return {
      id, title, artist, album, language, genre, duration, plays,
      src: `assets/audio/${language}/${slugify(title)}.mp3`,
      coverId: coverIdFor(album)
    };
  }
  function playlist(id, title, description, trackIds) {
    return { id, title, description, trackIds, cover: PLAYLIST_COVERS[id] || coverIdFor(id) };
  }

  /* ---- languages -------------------------------------------- */
  const LANGUAGES = [
    { id: 'telugu', name: 'Telugu', blurb: 'Cinematic energy and soulful melodies from Tollywood.', tint: '214,164,84', banner: '1493225457124-a3eb161ffa5f' },
    { id: 'hindi', name: 'Hindi', blurb: 'Bollywood beats, timeless ghazals and modern pop.', tint: '205,108,96', banner: '1605379399642-870262d3d051' },
    { id: 'english', name: 'English', blurb: 'Global hits spanning pop, indie and electronic.', tint: '58,176,150', banner: '1542281286-9e0a16bb7366' },
    { id: 'tamil', name: 'Tamil', blurb: 'Kollywood classics and modern Tamil beats.', tint: '82,162,176', banner: '1524368535928-5b5e00ddc76b' },
    { id: 'malayalam', name: 'Malayalam', blurb: 'Mollywood melodies and coastal rhythms.', tint: '120,172,96', banner: '1602216056096-3b40cc0c9944' },
    { id: 'punjabi', name: 'Punjabi', blurb: 'High-energy bhangra and folk-pop anthems.', tint: '214,142,82', banner: '1583394293214-28ded15ee548' }
  ];

  /* ---- songs --------------------------------------------------- */
  const SONGS = [
    // Telugu
    song('te-01', 'Vennela Theevalu', 'Arjun Devraj', 'Midnight Echoes', 'telugu', 'Pop', 222, 128400),
    song('te-02', 'Gaali Tho Sallaapam', 'Priya Sai', 'Sky Diaries', 'telugu', 'Romance', 238, 98200),
    song('te-03', 'Swapnala Race', 'Kalyani Ravi', 'Run Free', 'telugu', 'Dance', 195, 145300),
    song('te-04', 'Cinema Vibes', 'Ravi Teja Kumar', 'Mass Anthem', 'telugu', 'Mass', 242, 210500),
    song('te-05', 'Manasu Palike Paatalu', 'Lakshmi Priya', 'Heartstrings', 'telugu', 'Melody', 260, 87600),
    song('te-06', 'Yuvatha Garjana', 'Arjun Devraj', 'Charge On', 'telugu', 'Anthem', 213, 176800),
    song('te-07', 'Vana Chinukula Vela', 'Sruthi Reddy', 'Monsoon Mood', 'telugu', 'Acoustic', 228, 64200),
    song('te-08', 'Star Light Jathara', 'DJ Kalyan', 'Festival Fire', 'telugu', 'EDM', 200, 203100),
    // Hindi
    song('hi-01', 'Yeh Lamha', 'Aarav Mehta', 'Khwabon Ka Safar', 'hindi', 'Romance', 245, 312400),
    song('hi-02', 'Dil Ki Baatein', 'Simran Kapoor', 'Ehsaas', 'hindi', 'Melody', 230, 256700),
    song('hi-03', 'Sapno Ki Udaan', 'Rohan Verma', 'Parinda', 'hindi', 'Pop', 208, 198300),
    song('hi-04', 'Raat Ki Rani', 'Nikhil Anand', 'Shehar Ki Roshni', 'hindi', 'Dance', 192, 287900),
    song('hi-05', 'Tanha Safar', 'Ananya Joshi', 'Khaali Raahein', 'hindi', 'Acoustic', 255, 145600),
    song('hi-06', 'Josh Mein Hosh', 'Karan Malhotra', 'Jung', 'hindi', 'Anthem', 220, 234500),
    song('hi-07', 'Baarish Aur Tum', 'Simran Kapoor', 'Ehsaas', 'hindi', 'Romance', 270, 178200),
    song('hi-08', 'Dhadkan Beparwah', 'Aarav Mehta', 'Khwabon Ka Safar', 'hindi', 'Pop Rock', 202, 165900),
    // English
    song('en-01', 'Electric Skyline', 'Luna Vale', 'Neon Hours', 'english', 'Synth Pop', 214, 421000),
    song('en-02', 'Golden Hour', 'The Night Owls', 'After Dark', 'english', 'Indie', 236, 389500),
    song('en-03', 'Velvet Mirage', 'Cassia Knight', 'Mirrorlight', 'english', 'R&B', 248, 276300),
    song('en-04', 'Run With The Wolves', 'Atlas & Vega', 'Wildfire', 'english', 'Electronic', 202, 354700),
    song('en-05', 'Paper Hearts', 'Luna Vale', 'Neon Hours', 'english', 'Pop', 198, 298400),
    song('en-06', 'Gravity Falls Apart', 'The Night Owls', 'After Dark', 'english', 'Alt Rock', 242, 187600),
    song('en-07', 'Moonlight Drive', 'Cassia Knight', 'Mirrorlight', 'english', 'Chillwave', 285, 165200),
    song('en-08', 'Heatwave Hearts', 'Atlas & Vega', 'Wildfire', 'english', 'Dance Pop', 188, 312800),
    // Tamil
    song('ta-01', 'Vaanam Pesum', 'Karthik Ezhil', 'Nila Veedu', 'tamil', 'Melody', 250, 145200),
    song('ta-02', 'Sirippu Oviyam', 'Meena Sundari', 'Kanavu Kadhal', 'tamil', 'Romance', 225, 132800),
    song('ta-03', 'Veera Salangai', 'Dhanush Vel', 'Mass Beat', 'tamil', 'Folk Fusion', 235, 198700),
    song('ta-04', 'Kanavu Theevu', 'Meena Sundari', 'Kanavu Kadhal', 'tamil', 'Acoustic', 262, 87400),
    song('ta-05', 'Speed Breaker', 'Dhanush Vel', 'Mass Beat', 'tamil', 'Dance', 190, 234600),
    song('ta-06', 'Nenjil Oru Mazhai', 'Karthik Ezhil', 'Nila Veedu', 'tamil', 'Melody', 275, 112300),
    song('ta-07', 'Mass Theme Vibes', 'DJ Aravind', 'Mass Theme', 'tamil', 'EDM', 185, 267900),
    song('ta-08', 'Oorum Vaazhvum', 'Lakshmi Anand', 'Village Tales', 'tamil', 'Folk', 220, 98700),
    // Malayalam
    song('ml-01', 'Mazha Thullikal', 'Arjun Nair', 'Kaalam', 'malayalam', 'Melody', 252, 109400),
    song('ml-02', 'Kadal Theerathu', 'Lakshmi Menon', 'Theera Deepam', 'malayalam', 'Romance', 238, 134200),
    song('ml-03', 'Ente Manassu', 'Arjun Nair', 'Kaalam', 'malayalam', 'Acoustic', 270, 87100),
    song('ml-04', 'Onam Vibes', 'DJ Vishnu', 'Festival Beats', 'malayalam', 'Folk Fusion', 205, 156700),
    song('ml-05', 'Nilavinte Kili', 'Anjali Krishna', 'Rathri Mazha', 'malayalam', 'Melody', 245, 98300),
    song('ml-06', 'Pravaham', 'Vishnu Prasad', 'Theera Deepam', 'malayalam', 'Indie', 228, 76500),
    song('ml-07', 'Thiruvonam Thaalam', 'Lakshmi Menon', 'Festival Beats', 'malayalam', 'Devotional Pop', 213, 121800),
    // Punjabi
    song('pa-01', 'Dhol Di Awaaz', 'Jaspreet Singh', 'Pind Da Pyaar', 'punjabi', 'Bhangra', 200, 287600),
    song('pa-02', 'Pind Diyan Galiyan', 'Simran Gill', 'Yaadan', 'punjabi', 'Folk', 235, 198400),
    song('pa-03', 'Chak De Phatte', 'Jaspreet Singh', 'Pind Da Pyaar', 'punjabi', 'Dance', 188, 312700),
    song('pa-04', 'Yaariyan Ne Rakhi', 'Gurpreet Brar', 'Yaaran De Naal', 'punjabi', 'Hip Hop', 215, 256900),
    song('pa-05', 'Sajna Ve', 'Simran Gill', 'Yaadan', 'punjabi', 'Romance', 242, 167300),
    song('pa-06', 'Tractor Te Trolla', 'Harman Sidhu', 'Pendu Vibes', 'punjabi', 'Bhangra Pop', 178, 245100),
    song('pa-07', 'Lehnga', 'Gurpreet Brar', 'Yaaran De Naal', 'punjabi', 'Party', 195, 198800)
  ];
  const SONG_MAP = new Map(SONGS.map(s => [s.id, s]));

  /* ---- playlists ----------------------------------------------- */
  const PLAYLIST_COVERS = {
    'midnight-drive': '1519682337058-a94d519337bc',
    'lofi-study': '1455849318743-b2233052fcff',
    'festival-fever': '1507838153414-b4b713384a76',
    'heartbeat-hits': '1492684223066-81342ee5ff30',
    'devotional-calm': '1470071459604-3b5ec3a7fe05',
    'workout-surge': '1496293455970-f8581aae0e3b',
    'sunset-acoustic': '1414609245224-afa02bfb3fda'
  };
  const PLAYLISTS = [
    playlist('midnight-drive', 'Midnight Drive', 'Late-night roads, low lights and basslines that linger.', ['en-01', 'hi-04', 'pa-03', 'ta-05', 'te-08', 'en-08']),
    playlist('lofi-study', 'Lo-Fi Study', 'Soft textures and slow tempos to keep focus flowing.', ['en-07', 'hi-05', 'ta-02', 'ml-01', 'te-07', 'ml-06']),
    playlist('festival-fever', 'Festival Fever', 'Big drops and bigger crowds — the festival main stage.', ['pa-01', 'te-08', 'ta-07', 'hi-06', 'pa-06', 'en-04']),
    playlist('heartbeat-hits', 'Heartbeat Hits', 'Romance across languages, one feeling at a time.', ['hi-01', 'ta-01', 'ml-02', 'te-02', 'en-03', 'pa-05']),
    playlist('devotional-calm', 'Devotional Calm', 'Gentle, reflective tracks for quiet moments.', ['ml-07', 'te-05', 'hi-02', 'ml-03', 'ta-06']),
    playlist('workout-surge', 'Workout Surge', 'High-tempo energy built for the last rep.', ['pa-03', 'en-04', 'ta-05', 'te-03', 'hi-04', 'en-08']),
    playlist('sunset-acoustic', 'Sunset Acoustic', 'Warm strings and golden-hour vocals.', ['en-02', 'ta-04', 'hi-05', 'ml-01', 'te-07'])
  ];
  const PLAYLIST_MAP = new Map(PLAYLISTS.map(p => [p.id, p]));
  const LANGUAGE_MAP = new Map(LANGUAGES.map(l => [l.id, l]));

  /* ---- default discovery sets ----------------------------------- */
  const RECOMMENDED_DEFAULT = ['en-02', 'hi-01', 'ta-03', 'ml-04', 'pa-04', 'te-06', 'en-05', 'ta-08'];
  const DISCOVER_DEFAULT = ['ml-05', 'hi-08', 'en-06', 'pa-07', 'te-01', 'ta-04', 'ml-07', 'en-03'];
  const RECENT_DEFAULT = ['en-01', 'hi-04', 'ta-05', 'pa-01', 'ml-02', 'te-08'];

  /* ---- albums (grouped from songs) -------------------------------- */
  function buildAlbums() {
    const map = new Map();
    SONGS.forEach(s => {
      if (!map.has(s.album)) {
        map.set(s.album, {
          id: 'alb-' + slugify(s.album),
          title: s.album,
          artist: s.artist,
          language: s.language,
          songIds: [],
          plays: 0,
          coverId: s.coverId
        });
      }
      const a = map.get(s.album);
      a.songIds.push(s.id);
      a.plays += s.plays;
    });
    return Array.from(map.values()).sort((a, b) => b.plays - a.plays);
  }
  const ALBUMS = buildAlbums();
  const ALBUM_MAP = new Map(ALBUMS.map(a => [a.id, a]));

  /* ============================================================
     UTILITIES
  ============================================================ */
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);

  function formatTime(seconds) {
    if (!isFinite(seconds) || seconds < 0) seconds = 0;
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }
  function clamp(val, min, max) {
    return Math.min(Math.max(val, min), max);
  }
  function debounce(fn, wait = 200) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }
  function fmtPlays(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(n);
  }
  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function shuffleQueueKeepingIndex(ids, idx) {
    const currentId = ids[idx];
    const rest = ids.filter((_, i) => i !== idx);
    return [currentId, ...shuffleArray(rest)];
  }

  /* ============================================================
     STORE / STATE / HELPERS
  ============================================================ */
  const Store = {
    prefix: 'sonora:',
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(this.prefix + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(this.prefix + key, JSON.stringify(value));
      } catch {}
    }
  };

  const state = {
    theme: Store.get('theme', 'dark'),
    favorites: Store.get('favorites', []),
    recentlyPlayed: Store.get('recentlyPlayed', []),
    volume: Store.get('volume', 0.8),
    muted: Store.get('muted', false),
    repeatMode: Store.get('repeatMode', 'off'),
    shuffle: Store.get('shuffle', false),
    recentSearches: Store.get('recentSearches', []),
    queue: [],
    originalQueue: [],
    queueContext: null,
    currentIndex: -1,
    isPlaying: false,
    playbackMode: 'simulated',
    currentView: 'home',
    viewParam: null,
    viewHistory: [],
    viewFuture: [],
    isDraggingSeek: false,
    heroPlaylistId: null
  };

  if (!state.recentlyPlayed.length) {
    state.recentlyPlayed = RECENT_DEFAULT.slice();
  }

  function getSongById(id) {
    return SONG_MAP.get(id) || null;
  }
  function isFavorite(id) {
    return state.favorites.includes(id);
  }
  function toggleFavorite(id) {
    const idx = state.favorites.indexOf(id);
    if (idx === -1) state.favorites.push(id);
    else state.favorites.splice(idx, 1);
    Store.set('favorites', state.favorites);
    return state.favorites.includes(id);
  }
  function addToRecentlyPlayed(id) {
    const list = state.recentlyPlayed.filter(x => x !== id);
    list.unshift(id);
    state.recentlyPlayed = list.slice(0, 12);
    Store.set('recentlyPlayed', state.recentlyPlayed);
  }
  function trendingSongs(limit = 10) {
    return SONGS.slice().sort((a, b) => b.plays - a.plays).slice(0, limit);
  }
  function resolveContextIds(context) {
    if (!context) return SONGS.map(s => s.id);
    switch (context.type) {
      case 'playlist': {
        const pl = PLAYLIST_MAP.get(context.id);
        return pl ? pl.trackIds.slice() : [];
      }
      case 'language':
        return SONGS.filter(s => s.language === context.id).map(s => s.id);
      case 'liked':
        return state.favorites.slice();
      case 'album': {
        const al = ALBUM_MAP.get(context.id);
        return al ? al.songIds.slice() : [];
      }
      case 'list':
        return context.ids.slice();
      default:
        return SONGS.map(s => s.id);
    }
  }

  /* ============================================================
     AUDIO ENGINE
     Dual-mode: real Web Audio analyser when the source actually
     plays, simulated clock + procedural visualizer otherwise
     (placeholder mp3 paths don't exist in this demo).
  ============================================================ */
  const AudioEngine = {
    audio: null,
    ctx: null,
    source: null,
    analyser: null,
    mode: 'simulated',
    simTime: 0,
    simDuration: 0,
    simRafId: null,
    simLastTs: 0,
    detectTimer: null,
    _onTime: null,
    _onEnded: null,

    init(audioEl) {
      this.audio = audioEl;
      this.audio.addEventListener('ended', () => this._onEnded && this._onEnded());
    },
    setOnTime(cb) { this._onTime = cb; },
    setOnEnded(cb) { this._onEnded = cb; },

    loadTrack(song) {
      this.stopSimClock();
      clearTimeout(this.detectTimer);
      this.simTime = 0;
      this.simDuration = song.duration;
      this.mode = 'simulated';

      const audio = this.audio;
      audio.pause();
      audio.removeAttribute('src');
      audio.src = song.src;
      audio.load();

      let resolved = false;
      const tryReal = () => { if (!resolved) { resolved = true; this.useRealMode(); } };
      const tryFallback = () => { if (!resolved) { resolved = true; this.useSimulatedMode(); } };

      audio.addEventListener('canplay', tryReal, { once: true });
      audio.addEventListener('playing', tryReal, { once: true });
      audio.addEventListener('error', tryFallback, { once: true });
      audio.addEventListener('stalled', tryFallback, { once: true });
      this.detectTimer = setTimeout(tryFallback, 700);
    },

    useRealMode() {
      this.mode = 'real';
      clearTimeout(this.detectTimer);
      this.stopSimClock();
      this.setupAnalyser();
    },
    useSimulatedMode() {
      this.mode = 'simulated';
      clearTimeout(this.detectTimer);
      try { this.audio.pause(); } catch {}
      if (state.isPlaying) this.startSimClock();
    },
    setupAnalyser() {
      if (this.analyser) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AC();
        this.source = this.ctx.createMediaElementSource(this.audio);
        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 128;
        this.source.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
      } catch {
        this.analyser = null;
      }
    },
    startSimClock() {
      this.stopSimClock();
      this.simLastTs = performance.now();
      const step = (ts) => {
        const dt = (ts - this.simLastTs) / 1000;
        this.simLastTs = ts;
        if (state.isPlaying) {
          this.simTime += dt;
          if (this.simTime >= this.simDuration) {
            this.simTime = this.simDuration;
            if (this._onTime) this._onTime();
            if (this._onEnded) this._onEnded();
            return;
          }
        }
        if (this._onTime) this._onTime();
        this.simRafId = requestAnimationFrame(step);
      };
      this.simRafId = requestAnimationFrame(step);
    },
    stopSimClock() {
      if (this.simRafId) {
        cancelAnimationFrame(this.simRafId);
        this.simRafId = null;
      }
    },
    play() {
      if (this.mode === 'real') {
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
        const p = this.audio.play();
        if (p && p.catch) p.catch(() => { this.useSimulatedMode(); });
      } else {
        this.startSimClock();
      }
    },
    pause() {
      if (this.mode === 'real') this.audio.pause();
      this.stopSimClock();
    },
    toggle() {
      if (state.isPlaying) this.pause(); else this.play();
    },
    seek(time) {
      const t = clamp(time, 0, this.getDuration() || this.simDuration);
      if (this.mode === 'real') {
        try { this.audio.currentTime = t; } catch {}
      }
      this.simTime = t;
      if (this._onTime) this._onTime();
    },
    setVolume(vol) {
      this.audio.volume = clamp(vol, 0, 1);
    },
    toggleMute() {
      this.audio.muted = !this.audio.muted;
      return this.audio.muted;
    },
    getCurrentTime() {
      return this.mode === 'real' && isFinite(this.audio.currentTime) ? this.audio.currentTime : this.simTime;
    },
    getDuration() {
      if (this.mode === 'real' && isFinite(this.audio.duration) && this.audio.duration > 0) {
        return this.audio.duration;
      }
      return this.simDuration;
    },
    getVisualizerData(bars = 28) {
      if (this.mode === 'real' && this.analyser) {
        const data = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteFrequencyData(data);
        const step = Math.floor(data.length / bars) || 1;
        const out = [];
        for (let i = 0; i < bars; i++) out.push((data[i * step] || 0) / 255);
        return out;
      }
      const t = performance.now() / 1000;
      const out = [];
      for (let i = 0; i < bars; i++) {
        const phase = i * 0.45;
        let v = 0.35 + 0.3 * Math.sin(t * 2.4 + phase) + 0.2 * Math.sin(t * 4.1 + phase * 1.7);
        v = state.isPlaying ? Math.abs(v) : Math.abs(v) * 0.18;
        out.push(clamp(v, 0.04, 1));
      }
      return out;
    }
  };

  /* ============================================================
     PLAYER
  ============================================================ */
  const Player = {
    playSong(id, context) {
      const ids = resolveContextIds(context);
      let idx = ids.indexOf(id);
      if (idx === -1) { ids.unshift(id); idx = 0; }
      state.originalQueue = ids.slice();
      state.queueContext = context || null;
      if (state.shuffle) {
        state.queue = shuffleQueueKeepingIndex(ids, idx);
        state.currentIndex = 0;
      } else {
        state.queue = ids.slice();
        state.currentIndex = idx;
      }
      this.loadCurrent(true);
    },
    playAll(context, opts = {}) {
      const ids = resolveContextIds(context);
      if (!ids.length) { showToast('info', 'Nothing to play here yet.'); return; }
      state.originalQueue = ids.slice();
      state.queueContext = context || null;
      const shuffle = opts.shuffle != null ? opts.shuffle : state.shuffle;
      if (shuffle !== state.shuffle) {
        state.shuffle = shuffle;
        Store.set('shuffle', state.shuffle);
        updateShuffleUI();
      }
      state.queue = state.shuffle ? shuffleArray(ids) : ids.slice();
      state.currentIndex = 0;
      this.loadCurrent(true);
    },
    loadCurrent(autoplay) {
      const id = state.queue[state.currentIndex];
      const sng = getSongById(id);
      if (!sng) return;
      document.body.classList.remove('player-closed');
      AudioEngine.loadTrack(sng);
      addToRecentlyPlayed(sng.id);
      onTrackChanged(sng);
      state.isPlaying = !!autoplay;
      if (autoplay) AudioEngine.play();
      updatePlayPauseUI();
      updateAllPlayingIndicators();
      renderQueuePanel();
    },
    next() {
      if (!state.queue.length) return;
      if (state.repeatMode === 'one') {
        AudioEngine.seek(0);
        AudioEngine.play();
        state.isPlaying = true;
        updatePlayPauseUI();
        return;
      }
      let idx = state.currentIndex + 1;
      if (idx >= state.queue.length) {
        if (state.repeatMode === 'all') idx = 0;
        else {
          state.isPlaying = false;
          AudioEngine.pause();
          updatePlayPauseUI();
          return;
        }
      }
      state.currentIndex = idx;
      this.loadCurrent(true);
    },
    prev() {
      if (!state.queue.length) return;
      if (AudioEngine.getCurrentTime() > 3) {
        AudioEngine.seek(0);
        return;
      }
      let idx = state.currentIndex - 1;
      if (idx < 0) idx = state.repeatMode === 'all' ? state.queue.length - 1 : 0;
      state.currentIndex = idx;
      this.loadCurrent(true);
    },
    toggleShuffle() {
      state.shuffle = !state.shuffle;
      Store.set('shuffle', state.shuffle);
      if (state.queue.length) {
        if (state.shuffle) this.shuffleQueueKeepingCurrent();
        else this.restoreOriginalQueueOrder();
      }
      updateShuffleUI();
      renderQueuePanel();
      showToast(state.shuffle ? 'shuffle' : 'info', state.shuffle ? 'Shuffle on' : 'Shuffle off');
    },
    shuffleQueueKeepingCurrent() {
      const currentId = state.queue[state.currentIndex];
      const rest = state.queue.filter((_, i) => i !== state.currentIndex);
      state.queue = [currentId, ...shuffleArray(rest)];
      state.currentIndex = 0;
    },
    restoreOriginalQueueOrder() {
      const currentId = state.queue[state.currentIndex];
      state.queue = state.originalQueue.slice();
      state.currentIndex = Math.max(0, state.queue.indexOf(currentId));
    },
    cycleRepeat() {
      const order = ['off', 'all', 'one'];
      state.repeatMode = order[(order.indexOf(state.repeatMode) + 1) % order.length];
      Store.set('repeatMode', state.repeatMode);
      updateRepeatUI();
      const label = state.repeatMode === 'off' ? 'Off' : state.repeatMode === 'all' ? 'All' : 'One';
      showToast('info', `Repeat: ${label}`);
    },
    toggleLike(id) {
      const liked = toggleFavorite(id);
      updateLikeIndicators(id, liked);
      showToast(liked ? 'like' : 'unlike', liked ? 'Added to Liked Songs' : 'Removed from Liked Songs');
      if (state.currentView === 'liked') renderLikedView();
      return liked;
    },
    currentSong() {
      if (state.currentIndex < 0 || !state.queue.length) return null;
      return getSongById(state.queue[state.currentIndex]);
    }
  };

  /* ============================================================
     RENDER TEMPLATES
  ============================================================ */
  const EQ_BARS = '<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>';

  function iconSvg(name) {
    return `<svg class="icon"><use href="#icon-${name}"/></svg>`;
  }
  function isCurrentSong(id) {
    const cur = Player.currentSong();
    return !!cur && cur.id === id;
  }
  function setContext(el, context) {
    if (el) el.dataset.context = JSON.stringify(context);
  }
  function getContext(el) {
    const ctxEl = el.closest('[data-context]');
    if (!ctxEl) return null;
    try { return JSON.parse(ctxEl.dataset.context); } catch { return null; }
  }

  function mediaCardHTML(sng) {
    const playing = isCurrentSong(sng.id);
    return `
      <div class="media-card${playing ? ' is-playing' : ''}" data-song-id="${sng.id}" tabindex="0">
        <div class="media-cover">
          <img src="${songCoverUrl(sng, 480, 480)}" alt="${sng.album}" loading="lazy" />
          <div class="media-cover-overlay"></div>
          ${playing ? EQ_BARS : ''}
          <button class="media-play" type="button" aria-label="Play ${sng.title}">${iconSvg('play')}</button>
        </div>
        <div class="media-body">
          <h3 class="media-title">${sng.title}</h3>
          <p class="media-sub">${sng.artist}</p>
        </div>
      </div>`;
  }

  function trendCardHTML(sng, rank) {
    const playing = isCurrentSong(sng.id);
    return `
      <div class="trend-card${playing ? ' is-playing' : ''}" data-song-id="${sng.id}" tabindex="0">
        <span class="trend-rank">${String(rank).padStart(2, '0')}</span>
        <div class="media-cover">
          <img src="${songCoverUrl(sng, 360, 360)}" alt="${sng.album}" loading="lazy" />
          <div class="media-cover-overlay"></div>
          ${playing ? EQ_BARS : ''}
          <button class="media-play" type="button" aria-label="Play ${sng.title}">${iconSvg('play')}</button>
        </div>
        <div class="media-body">
          <h3 class="media-title">${sng.title}</h3>
          <p class="media-sub">${sng.artist}</p>
          <p class="trend-plays">${iconSvg('headphones')}<span>${fmtPlays(sng.plays)} plays</span></p>
        </div>
      </div>`;
  }

  function bentoCardHTML(album, variant) {
    const cls = variant ? ` bento-card--${variant}` : '';
    const lang = LANGUAGE_MAP.get(album.language);
    return `
      <div class="bento-card${cls}" data-album-id="${album.id}" tabindex="0">
        <div class="media-cover">
          <img src="${albumCoverUrl(album, 720, 720)}" alt="${album.title}" loading="lazy" />
          <div class="media-cover-overlay media-cover-overlay--strong"></div>
          <button class="media-play" type="button" aria-label="Play ${album.title}">${iconSvg('play')}</button>
        </div>
        <div class="bento-body">
          <span class="bento-lang">${lang ? lang.name : ''}</span>
          <h3 class="bento-title">${album.title}</h3>
          <p class="bento-sub">${album.artist} &middot; ${album.songIds.length} track${album.songIds.length === 1 ? '' : 's'}</p>
        </div>
      </div>`;
  }

  function playlistCardHTML(pl) {
    return `
      <div class="media-card playlist-card" data-playlist-id="${pl.id}" tabindex="0">
        <div class="media-cover">
          <img src="${playlistCoverUrl(pl, 480, 480)}" alt="${pl.title}" loading="lazy" />
          <div class="media-cover-overlay"></div>
          <button class="media-play" type="button" aria-label="Play ${pl.title}">${iconSvg('play')}</button>
        </div>
        <div class="media-body">
          <h3 class="media-title">${pl.title}</h3>
          <p class="media-sub">${pl.description}</p>
        </div>
      </div>`;
  }

  function trackRowHTML(sng, index) {
    const playing = isCurrentSong(sng.id);
    const liked = isFavorite(sng.id);
    const indexCell = playing ? EQ_BARS : `<span class="track-row-num">${index + 1}</span>`;
    return `
      <div class="track-row${playing ? ' is-playing' : ''}" data-song-id="${sng.id}" tabindex="0">
        <span class="track-row-index" data-index="${index}">${indexCell}</span>
        <div class="track-row-cover"><img src="${songCoverUrl(sng, 96, 96)}" alt="" loading="lazy" /></div>
        <div class="track-row-info">
          <span class="track-row-title">${sng.title}</span>
          <span class="track-row-artist">${sng.artist}</span>
        </div>
        <span class="track-row-album">${sng.album}</span>
        <span class="track-row-plays">${fmtPlays(sng.plays)}</span>
        <button class="icon-btn like-btn track-row-like${liked ? ' active' : ''}" data-like-id="${sng.id}" aria-label="Like ${sng.title}">${iconSvg('heart')}</button>
        <span class="track-row-duration">${formatTime(sng.duration)}</span>
      </div>`;
  }

  function queueItemHTML(sng, queueIndex) {
    const playing = queueIndex === state.currentIndex;
    return `
      <div class="queue-item${playing ? ' is-playing' : ''}" data-queue-index="${queueIndex}" tabindex="0">
        <div class="queue-item-cover">
          <img src="${songCoverUrl(sng, 96, 96)}" alt="" loading="lazy" />
          ${playing ? EQ_BARS : ''}
        </div>
        <div class="queue-item-info">
          <span class="queue-item-title">${sng.title}</span>
          <span class="queue-item-artist">${sng.artist}</span>
        </div>
        <span class="queue-item-duration">${formatTime(sng.duration)}</span>
      </div>`;
  }

  function emptyStateHTML(icon, message) {
    return `
      <div class="empty-state">
        ${iconSvg(icon)}
        <p>${message}</p>
      </div>`;
  }

  /* ============================================================
     VIEW RENDERERS — HOME
  ============================================================ */
  function featuredPlaylist() {
    if (!state.heroPlaylistId || !PLAYLIST_MAP.has(state.heroPlaylistId)) {
      const day = new Date().getDay();
      state.heroPlaylistId = PLAYLISTS[day % PLAYLISTS.length].id;
    }
    return PLAYLIST_MAP.get(state.heroPlaylistId);
  }

  function renderHeroSection() {
    const pl = featuredPlaylist();
    const bg = $('#heroBannerBg');
    if (bg) bg.style.backgroundImage = `url(${playlistCoverUrl(pl, 1800, 1100)})`;
    const eyebrow = $('#heroEyebrow');
    if (eyebrow) eyebrow.textContent = 'Featured Mix';
    const title = $('#heroTitle');
    if (title) title.textContent = pl.title;
    const desc = $('#heroDesc');
    if (desc) desc.textContent = pl.description;

    const trackSongs = pl.trackIds.map(getSongById).filter(Boolean);
    const totalSeconds = trackSongs.reduce((sum, s) => sum + s.duration, 0);
    const totalPlays = trackSongs.reduce((sum, s) => sum + s.plays, 0);
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.round((totalSeconds % 3600) / 60);
    const durationLabel = hours > 0 ? `${hours} hr ${mins} min` : `${mins} min`;
    const meta = $('#heroMeta');
    if (meta) {
      meta.innerHTML = `
        <span>${pl.trackIds.length} songs</span>
        <span class="meta-dot">&middot;</span>
        <span>${durationLabel}</span>
        <span class="meta-dot">&middot;</span>
        <span class="meta-flame">${iconSvg('flame')}<span>${fmtPlays(totalPlays)} plays this week</span></span>`;
    }
  }

  function renderTrending() {
    const row = $('#trendingRow');
    if (!row) return;
    const top = trendingSongs(10);
    setContext(row, { type: 'list', ids: top.map(s => s.id) });
    row.innerHTML = top.map((s, i) => trendCardHTML(s, i + 1)).join('');
  }

  function renderAlbumsBento() {
    const grid = $('#albumsBento');
    if (!grid) return;
    const top = ALBUMS.slice(0, 8);
    grid.innerHTML = top.map((a, i) => {
      let variant = '';
      if (i === 0) variant = 'feature';
      else if (i === top.length - 1) variant = 'wide';
      return bentoCardHTML(a, variant);
    }).join('');
  }

  function renderRecentlyPlayed() {
    const row = $('#recentlyPlayedRow');
    if (!row) return;
    const ids = state.recentlyPlayed.length ? state.recentlyPlayed : RECENT_DEFAULT;
    const songs = ids.map(getSongById).filter(Boolean);
    if (!songs.length) {
      row.innerHTML = emptyStateHTML('clock', 'Songs you play will show up here.');
      return;
    }
    setContext(row, { type: 'list', ids: songs.map(s => s.id) });
    row.innerHTML = songs.map(mediaCardHTML).join('');
  }

  function renderLanguageRows() {
    const container = $('#languageRows');
    if (!container) return;
    container.innerHTML = LANGUAGES.map(lang => {
      const songs = SONGS.filter(s => s.language === lang.id).sort((a, b) => b.plays - a.plays).slice(0, 8);
      const ctx = JSON.stringify({ type: 'list', ids: songs.map(s => s.id) });
      return `
        <section class="row-section lang-row" data-reveal style="--lang-tint:${lang.tint}">
          <div class="row-head">
            <h2>Top ${lang.name} Hits</h2>
            <button class="row-see-all view-link" data-view="language" data-lang-id="${lang.id}">See all${iconSvg('arrow-right')}</button>
          </div>
          <div class="hscroll" data-context='${ctx}'>${songs.map(mediaCardHTML).join('')}</div>
        </section>`;
    }).join('');
  }

  function renderRecommended() {
    const grid = $('#recommendedGrid');
    if (!grid) return;
    grid.innerHTML = PLAYLISTS.map(playlistCardHTML).join('');
  }

  function renderHome() {
    renderHeroSection();
    renderTrending();
    renderAlbumsBento();
    renderRecentlyPlayed();
    renderLanguageRows();
    renderRecommended();
    initTilt();
  }

  /* ============================================================
     VIEW RENDERERS — SEARCH / LIBRARY / LIKED / LANGUAGE / PLAYLIST
  ============================================================ */
  function renderSearchInitial() {
    const recentChips = $('#recentSearchChips');
    if (recentChips) {
      recentChips.innerHTML = state.recentSearches.length
        ? state.recentSearches.map(q => `<button class="chip" data-search-term="${q}">${q}</button>`).join('')
        : `<p class="chip-empty">No recent searches yet.</p>`;
    }
    const langChips = $('#languageChips');
    if (langChips) {
      langChips.innerHTML = LANGUAGES.map(l => `<button class="chip" data-search-lang="${l.id}">${l.name}</button>`).join('');
    }
    const emptyState = $('#searchEmptyState');
    const results = $('#searchResults');
    if (emptyState) emptyState.hidden = false;
    if (results) results.hidden = true;
  }

  function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) { renderSearchInitial(); return; }

    const emptyState = $('#searchEmptyState');
    const results = $('#searchResults');
    if (emptyState) emptyState.hidden = true;
    if (results) results.hidden = false;

    const matchedSongs = SONGS.filter(s =>
      s.title.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.album.toLowerCase().includes(q)
    ).slice(0, 12);

    const matchedArtists = Array.from(new Set(
      SONGS.filter(s => s.artist.toLowerCase().includes(q)).map(s => s.artist)
    )).slice(0, 8);

    const matchedPlaylists = PLAYLISTS.filter(p =>
      p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );

    const songsGroup = $('#resultSongsGroup');
    const artistsGroup = $('#resultArtistsGroup');
    const playlistsGroup = $('#resultPlaylistsGroup');
    const noResults = $('#searchNoResults');

    if (matchedSongs.length) {
      if (songsGroup) songsGroup.hidden = false;
      const songsList = $('#resultSongs');
      setContext(songsList, { type: 'list', ids: matchedSongs.map(s => s.id) });
      songsList.innerHTML = matchedSongs.map((s, i) => trackRowHTML(s, i)).join('');
    } else if (songsGroup) {
      songsGroup.hidden = true;
    }

    if (matchedArtists.length) {
      if (artistsGroup) artistsGroup.hidden = false;
      $('#resultArtists').innerHTML = matchedArtists.map(a => `<span class="chip chip-static">${a}</span>`).join('');
    } else if (artistsGroup) {
      artistsGroup.hidden = true;
    }

    if (matchedPlaylists.length) {
      if (playlistsGroup) playlistsGroup.hidden = false;
      $('#resultPlaylists').innerHTML = matchedPlaylists.map(playlistCardHTML).join('');
    } else if (playlistsGroup) {
      playlistsGroup.hidden = true;
    }

    if (noResults) {
      noResults.hidden = !!(matchedSongs.length || matchedArtists.length || matchedPlaylists.length);
    }
  }

  function commitSearch(query) {
    const q = query.trim();
    if (!q) return;
    state.recentSearches = [q, ...state.recentSearches.filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 8);
    Store.set('recentSearches', state.recentSearches);
  }

  function renderLibraryView() {
    const grid = $('#libraryGrid');
    if (grid) {
      const likedCard = `
        <div class="media-card liked-songs-card" data-nav="liked" tabindex="0">
          <div class="media-cover liked-songs-cover">${iconSvg('heart')}</div>
          <div class="media-body">
            <h3 class="media-title">Liked Songs</h3>
            <p class="media-sub">${state.favorites.length} song${state.favorites.length === 1 ? '' : 's'}</p>
          </div>
        </div>`;
      grid.innerHTML = likedCard + PLAYLISTS.map(playlistCardHTML).join('');
    }
    const recentList = $('#libraryRecentList');
    if (recentList) {
      const ids = state.recentlyPlayed.length ? state.recentlyPlayed : RECENT_DEFAULT;
      const songs = ids.map(getSongById).filter(Boolean);
      if (songs.length) {
        setContext(recentList, { type: 'list', ids: songs.map(s => s.id) });
        recentList.innerHTML = songs.map((s, i) => trackRowHTML(s, i)).join('');
      } else {
        recentList.innerHTML = emptyStateHTML('clock', 'Your recently played tracks will appear here.');
      }
    }
  }

  function renderLikedView() {
    const list = $('#likedList');
    const empty = $('#likedEmpty');
    const count = $('#likedCount');
    const songs = state.favorites.map(getSongById).filter(Boolean);
    if (count) count.textContent = `${songs.length} song${songs.length === 1 ? '' : 's'}`;
    if (!songs.length) {
      if (list) list.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    setContext(list, { type: 'liked' });
    list.innerHTML = songs.map((s, i) => trackRowHTML(s, i)).join('');
  }

  function renderLanguageView(languageId) {
    const lang = LANGUAGE_MAP.get(languageId) || LANGUAGES[0];
    state.viewParam = lang.id;
    const art = $('#languageBannerArt');
    if (art) {
      art.style.backgroundImage = `linear-gradient(180deg, rgba(${lang.tint},.32), rgba(10,10,12,.88)), url(${languageBannerUrl(lang, 1600, 720)})`;
    }
    const title = $('#languageTitle');
    if (title) title.textContent = lang.name;
    const desc = $('#languageDesc');
    if (desc) desc.textContent = lang.blurb;

    const songs = SONGS.filter(s => s.language === lang.id).sort((a, b) => b.plays - a.plays);
    const list = $('#languageList');
    setContext(list, { type: 'language', id: lang.id });
    list.innerHTML = songs.map((s, i) => trackRowHTML(s, i)).join('');
  }

  function renderPlaylistView(playlistId) {
    const pl = PLAYLIST_MAP.get(playlistId) || PLAYLISTS[0];
    state.viewParam = pl.id;
    const art = $('#playlistBannerArt');
    if (art) {
      art.style.backgroundImage = `linear-gradient(180deg, rgba(10,10,12,.25), rgba(10,10,12,.92)), url(${playlistCoverUrl(pl, 1600, 720)})`;
    }
    const title = $('#playlistTitle');
    if (title) title.textContent = pl.title;
    const desc = $('#playlistDesc');
    if (desc) desc.textContent = pl.description;

    const songs = pl.trackIds.map(getSongById).filter(Boolean);
    const list = $('#playlistList');
    setContext(list, { type: 'playlist', id: pl.id });
    list.innerHTML = songs.map((s, i) => trackRowHTML(s, i)).join('');
  }

  /* ============================================================
     SIDEBAR
  ============================================================ */
  function populateSidebar() {
    const langList = $('#sidebarLangList');
    if (langList) {
      langList.innerHTML = LANGUAGES.map(lang => `
        <button class="rail-link rail-link--thumb view-link" data-view="language" data-lang-id="${lang.id}">
          <span class="rail-thumb"><img src="${languageBannerUrl(lang, 72, 72)}" alt="" loading="lazy" /></span>
          <span>${lang.name}</span>
        </button>`).join('');
    }
    const plList = $('#sidebarPlaylistList');
    if (plList) {
      plList.innerHTML = PLAYLISTS.map(pl => `
        <button class="rail-link rail-link--thumb view-link" data-view="playlist" data-playlist-id="${pl.id}">
          <span class="rail-thumb"><img src="${playlistCoverUrl(pl, 72, 72)}" alt="" loading="lazy" /></span>
          <span>${pl.title}</span>
        </button>`).join('');
    }
  }

  /* ============================================================
     PLAYER UI SYNC / VISUALIZER
  ============================================================ */
  function onTrackChanged(sng) {
    const coverImg = $('#playerCoverImg');
    if (coverImg) coverImg.style.backgroundImage = `url(${songCoverUrl(sng, 240, 240)})`;
    const titleEl = $('#playerTitle');
    if (titleEl) titleEl.textContent = sng.title;
    const artistEl = $('#playerArtist');
    if (artistEl) artistEl.textContent = sng.artist;

    const npArtImg = $('#npArtImg');
    if (npArtImg) npArtImg.src = songCoverUrl(sng, 720, 720);
    const npBg = $('#npBg');
    if (npBg) npBg.style.backgroundImage = `url(${songCoverUrl(sng, 320, 320)})`;
    const npTitle = $('#npTitle');
    if (npTitle) npTitle.textContent = sng.title;
    const npArtist = $('#npArtist');
    if (npArtist) npArtist.textContent = sng.artist;

    updateLikeIndicators(sng.id, isFavorite(sng.id));

    const timeTotal = $('#timeTotal');
    if (timeTotal) timeTotal.textContent = formatTime(sng.duration);
    const npTimeTotal = $('#npTimeTotal');
    if (npTimeTotal) npTimeTotal.textContent = formatTime(sng.duration);
    [$('#timeCurrent'), $('#npTimeCurrent')].forEach(el => { if (el) el.textContent = '0:00'; });
    [$('#seekFill'), $('#npSeekFill')].forEach(el => { if (el) el.style.width = '0%'; });
    [$('#seekHandle'), $('#npSeekHandle')].forEach(el => { if (el) el.style.left = '0%'; });
  }

  function onTimeUpdate() {
    if (state.isDraggingSeek) return;
    const current = AudioEngine.getCurrentTime();
    const cur = Player.currentSong();
    const duration = AudioEngine.getDuration() || (cur ? cur.duration : 0);
    const pct = duration > 0 ? clamp((current / duration) * 100, 0, 100) : 0;

    [$('#timeCurrent'), $('#npTimeCurrent')].forEach(el => { if (el) el.textContent = formatTime(current); });
    [$('#seekFill'), $('#npSeekFill')].forEach(el => { if (el) el.style.width = pct + '%'; });
    [$('#seekHandle'), $('#npSeekHandle')].forEach(el => { if (el) el.style.left = pct + '%'; });
  }

  function updatePlayPauseUI() {
    const icon = state.isPlaying ? 'pause' : 'play';
    [$('#playBtn'), $('#npPlayBtn')].forEach(btn => {
      if (!btn) return;
      const use = btn.querySelector('use');
      if (use) use.setAttribute('href', `#icon-${icon}`);
      btn.setAttribute('aria-label', state.isPlaying ? 'Pause' : 'Play');
    });
    document.body.classList.toggle('is-playing', state.isPlaying);
  }

  function updateAllPlayingIndicators() {
    $$('.media-card.is-playing, .trend-card.is-playing').forEach(el => {
      el.classList.remove('is-playing');
      const eq = el.querySelector('.eq-bars');
      if (eq) eq.remove();
    });
    $$('.track-row.is-playing').forEach(el => {
      el.classList.remove('is-playing');
      const idxEl = el.querySelector('.track-row-index');
      if (idxEl) idxEl.innerHTML = `<span class="track-row-num">${Number(idxEl.dataset.index) + 1}</span>`;
    });

    const cur = Player.currentSong();
    if (!cur) return;
    $$(`[data-song-id="${cur.id}"]`).forEach(el => {
      el.classList.add('is-playing');
      if (el.classList.contains('track-row')) {
        const idxEl = el.querySelector('.track-row-index');
        if (idxEl) idxEl.innerHTML = EQ_BARS;
      } else {
        const cover = el.querySelector('.media-cover');
        if (cover && !cover.querySelector('.eq-bars')) cover.insertAdjacentHTML('afterbegin', EQ_BARS);
      }
    });

    $$('#npQueueList .queue-item').forEach(el => {
      const qi = Number(el.dataset.queueIndex);
      const cover = el.querySelector('.queue-item-cover');
      const existingEq = cover && cover.querySelector('.eq-bars');
      if (qi === state.currentIndex) {
        el.classList.add('is-playing');
        if (cover && !existingEq) cover.insertAdjacentHTML('beforeend', EQ_BARS);
      } else {
        el.classList.remove('is-playing');
        if (existingEq) existingEq.remove();
      }
    });
  }

  function updateShuffleUI() {
    [$('#shuffleBtn'), $('#npShuffleBtn')].forEach(btn => {
      if (btn) btn.classList.toggle('active', state.shuffle);
    });
  }

  function updateRepeatUI() {
    const active = state.repeatMode !== 'off';
    const badgeText = state.repeatMode === 'one' ? '1' : '';
    [['#repeatBtn', '#repeatBadge'], ['#npRepeatBtn', '#npRepeatBadge']].forEach(([btnSel, badgeSel]) => {
      const btn = $(btnSel);
      const badge = $(badgeSel);
      if (btn) btn.classList.toggle('active', active);
      if (badge) badge.textContent = badgeText;
    });
  }

  function updateLikeIndicators(id, liked) {
    const cur = Player.currentSong();
    if (cur && cur.id === id) {
      [$('#playerLikeBtn'), $('#npLikeBtn')].forEach(btn => {
        if (btn) btn.classList.toggle('active', liked);
      });
    }
    $$(`.track-row-like[data-like-id="${id}"]`).forEach(btn => btn.classList.toggle('active', liked));
  }

  function renderQueuePanel() {
    const list = $('#npQueueList');
    if (!list) return;
    if (!state.queue.length) {
      list.innerHTML = emptyStateHTML('list', 'Your queue is empty.');
      return;
    }
    const upcoming = state.queue
      .map((id, i) => ({ id, i }))
      .filter(x => x.i >= state.currentIndex);
    list.innerHTML = upcoming.map(({ id, i }) => {
      const sng = getSongById(id);
      return sng ? queueItemHTML(sng, i) : '';
    }).join('');
  }

  const TOAST_ICONS = { like: 'heart', unlike: 'heart', shuffle: 'shuffle', info: 'sparkles' };
  function showToast(type, message) {
    const container = $('#toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `${iconSvg(TOAST_ICONS[type] || 'sparkles')}<span>${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 2600);
  }

  /* ---- visualizer ------------------------------------------- */
  const VIZ_GRADIENT_STOPS = [[0, '#D8AE6E'], [0.55, '#F2CE96'], [1, '#2FB286']];
  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function drawVisualizer(canvas, bars) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 64;
    const h = canvas.clientHeight || 28;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    const data = AudioEngine.getVisualizerData(bars);
    const gap = w > 200 ? 4 : 2;
    const barWidth = Math.max(1, (w - gap * (bars - 1)) / bars);
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    VIZ_GRADIENT_STOPS.forEach(([stop, color]) => grad.addColorStop(stop, color));
    ctx.fillStyle = grad;
    data.forEach((v, i) => {
      const barH = Math.max(2, v * h);
      const x = i * (barWidth + gap);
      const y = h - barH;
      drawRoundedRect(ctx, x, y, barWidth, barH, 2);
      ctx.fill();
    });
    ctx.restore();
  }
  function visualizerLoop() {
    drawVisualizer($('#miniVisualizer'), 24);
    if (document.body.classList.contains('np-open')) {
      drawVisualizer($('#npVisualizer'), 48);
    }
    requestAnimationFrame(visualizerLoop);
  }

  /* ============================================================
     ROUTER
  ============================================================ */
  function switchView(viewName, param, opts = {}) {
    const target = $(`#view-${viewName}`);
    if (!target) return;

    if (!opts.skipHistory) {
      state.viewHistory.push({ view: state.currentView, param: state.viewParam });
      state.viewFuture = [];
    }

    state.currentView = viewName;
    state.viewParam = param != null ? param : null;

    $$('.view').forEach(v => v.classList.remove('active', 'view-enter'));
    target.classList.add('active');
    requestAnimationFrame(() => target.classList.add('view-enter'));

    $$('.view-link[data-view]').forEach(link => {
      let active;
      if (link.dataset.langId) active = viewName === 'language' && link.dataset.langId === param;
      else if (link.dataset.playlistId) active = viewName === 'playlist' && link.dataset.playlistId === param;
      else active = link.dataset.view === viewName;
      link.classList.toggle('active', active);
    });

    switch (viewName) {
      case 'home': renderHome(); break;
      case 'search':
        renderSearchInitial();
        setTimeout(() => { const input = $('#searchInput'); if (input) input.focus(); }, 60);
        break;
      case 'library': renderLibraryView(); break;
      case 'liked': renderLikedView(); break;
      case 'language': renderLanguageView(param); break;
      case 'playlist': renderPlaylistView(param); break;
    }

    initScrollReveal();
    initTilt();
    initMagnetic();
    closeSidebarDrawer();
    updateNavArrows();
    const viewsEl = $('#views');
    if (viewsEl) viewsEl.scrollTop = 0;
  }

  function goBack() {
    if (!state.viewHistory.length) return;
    const prev = state.viewHistory.pop();
    state.viewFuture.unshift({ view: state.currentView, param: state.viewParam });
    switchView(prev.view, prev.param, { skipHistory: true });
  }
  function goForward() {
    if (!state.viewFuture.length) return;
    const next = state.viewFuture.shift();
    state.viewHistory.push({ view: state.currentView, param: state.viewParam });
    switchView(next.view, next.param, { skipHistory: true });
  }
  function updateNavArrows() {
    const back = $('#navBack');
    const fwd = $('#navForward');
    if (back) back.disabled = !state.viewHistory.length;
    if (fwd) fwd.disabled = !state.viewFuture.length;
  }

  /* ============================================================
     INTERACTIONS
  ============================================================ */
  function openSidebarDrawer() {
    $('#sidebar')?.classList.add('open');
    $('#sidebarBackdrop')?.classList.add('visible');
  }
  function closeSidebarDrawer() {
    $('#sidebar')?.classList.remove('open');
    $('#sidebarBackdrop')?.classList.remove('visible');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.theme = theme;
    Store.set('theme', theme);
  }
  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  function expandNowPlaying() {
    $('#npOverlay')?.classList.add('open');
    document.body.classList.add('np-open');
  }
  function collapseNowPlaying() {
    $('#npOverlay')?.classList.remove('open');
    document.body.classList.remove('np-open');
  }
  function toggleNpQueue() {
    $('#npOverlay')?.classList.toggle('queue-open');
  }

  function closePlayer() {
    AudioEngine.pause();
    state.isPlaying = false;
    state.queue = [];
    state.originalQueue = [];
    state.currentIndex = -1;
    state.queueContext = null;

    collapseNowPlaying();
    updatePlayPauseUI();
    updateAllPlayingIndicators();
    renderQueuePanel();

    const coverImg = $('#playerCoverImg');
    if (coverImg) coverImg.style.backgroundImage = '';
    const titleEl = $('#playerTitle');
    if (titleEl) titleEl.textContent = 'Nothing playing yet';
    const artistEl = $('#playerArtist');
    if (artistEl) artistEl.textContent = 'Pick a track to begin';
    [$('#timeCurrent'), $('#npTimeCurrent'), $('#timeTotal'), $('#npTimeTotal')].forEach(el => { if (el) el.textContent = '0:00'; });
    [$('#seekFill'), $('#npSeekFill')].forEach(el => { if (el) el.style.width = '0%'; });
    [$('#seekHandle'), $('#npSeekHandle')].forEach(el => { if (el) el.style.left = '0%'; });
    [$('#playerLikeBtn'), $('#npLikeBtn')].forEach(btn => btn && btn.classList.remove('active'));

    document.body.classList.add('player-closed');
  }

  function togglePlayback() {
    if (!Player.currentSong()) {
      const top = trendingSongs(10);
      if (top.length) Player.playSong(top[0].id, { type: 'list', ids: top.map(s => s.id) });
      return;
    }
    state.isPlaying = !state.isPlaying;
    AudioEngine.toggle();
    updatePlayPauseUI();
    updateAllPlayingIndicators();
  }

  /* ---- 3D tilt -------------------------------------------------- */
  const TILT_SELECTOR = '.media-card, .trend-card, .bento-card';
  const POINTER_FINE = window.matchMedia('(pointer: fine)').matches;
  function initTilt() {
    if (!POINTER_FINE) return;
    $$(TILT_SELECTOR).forEach(el => {
      if (el.dataset.tiltBound) return;
      el.dataset.tiltBound = '1';
      el.addEventListener('mousemove', handleTiltMove);
      el.addEventListener('mouseleave', () => resetTilt(el));
    });
  }
  function handleTiltMove(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - py) * 8;
    const rotateY = (px - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.015)`;
    el.style.setProperty('--glow-x', `${px * 100}%`);
    el.style.setProperty('--glow-y', `${py * 100}%`);
  }
  function resetTilt(el) {
    el.style.transform = '';
  }

  /* ---- magnetic buttons ------------------------------------------ */
  function initMagnetic() {
    if (!POINTER_FINE) return;
    $$('.btn-gold, .media-play, .play-btn').forEach(el => {
      if (el.dataset.magnetBound) return;
      el.dataset.magnetBound = '1';
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - (rect.left + rect.width / 2);
        const y = e.clientY - (rect.top + rect.height / 2);
        el.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---- mouse-reactive glow ---------------------------------------- */
  function initMouseGlow() {
    if (!POINTER_FINE) return;
    document.addEventListener('mousemove', (e) => {
      [$('#heroBanner'), $('#npOverlay')].forEach(el => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        el.style.setProperty('--mx', `${x}%`);
        el.style.setProperty('--my', `${y}%`);
      });
    });
  }

  /* ---- ambient particles ------------------------------------------- */
  function spawnParticles(container, count) {
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${Math.random() * 100}%`;
      p.style.setProperty('--dur', `${10 + Math.random() * 14}s`);
      p.style.setProperty('--delay', `${(Math.random() * -20).toFixed(2)}s`);
      p.style.setProperty('--size', `${2 + Math.random() * 3}px`);
      p.style.setProperty('--drift', `${((Math.random() - 0.5) * 60).toFixed(1)}px`);
      container.appendChild(p);
    }
  }

  /* ---- scroll reveal -------------------------------------------------- */
  let revealObserver = null;
  function initScrollReveal() {
    const targets = $$('[data-reveal]:not(.in-view)');
    if (!targets.length) return;
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    }
    targets.forEach(t => revealObserver.observe(t));
  }

  /* ---- keyboard shortcuts --------------------------------------------- */
  function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') {
        if (e.key === 'Escape') e.target.blur();
        return;
      }
      switch (e.key) {
        case ' ':
          e.preventDefault();
          togglePlayback();
          break;
        case 'ArrowRight':
          if (e.shiftKey) Player.next();
          else AudioEngine.seek(AudioEngine.getCurrentTime() + 5);
          break;
        case 'ArrowLeft':
          if (e.shiftKey) Player.prev();
          else AudioEngine.seek(AudioEngine.getCurrentTime() - 5);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolumeLevel(clamp(state.volume + 0.05, 0, 1));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolumeLevel(clamp(state.volume - 0.05, 0, 1));
          break;
        case 'm': case 'M':
          handleMuteToggle();
          break;
        case 'l': case 'L': {
          const cur = Player.currentSong();
          if (cur) Player.toggleLike(cur.id);
          break;
        }
        case 's': case 'S':
          Player.toggleShuffle();
          break;
        case 'r': case 'R':
          Player.cycleRepeat();
          break;
        case '/':
          e.preventDefault();
          switchView('search');
          break;
        case 'Escape':
          if ($('#npOverlay')?.classList.contains('open')) collapseNowPlaying();
          break;
      }
    });
  }

  /* ============================================================
     SEEK / VOLUME DRAG
  ============================================================ */
  function setVolumeLevel(vol) {
    state.volume = clamp(vol, 0, 1);
    if (state.volume > 0 && state.muted) {
      state.muted = false;
      AudioEngine.audio.muted = false;
    }
    AudioEngine.setVolume(state.volume);
    Store.set('volume', state.volume);
    Store.set('muted', state.muted);
    updateVolumeUI();
  }

  function handleMuteToggle() {
    state.muted = AudioEngine.toggleMute();
    Store.set('muted', state.muted);
    updateVolumeUI();
  }

  function updateVolumeUI() {
    const ratio = state.muted ? 0 : state.volume;
    const fill = $('#volumeFill');
    const handle = $('#volumeHandle');
    if (fill) fill.style.width = `${ratio * 100}%`;
    if (handle) handle.style.left = `${ratio * 100}%`;
    const muteBtn = $('#muteBtn');
    if (muteBtn) {
      const use = muteBtn.querySelector('use');
      if (use) use.setAttribute('href', state.muted || state.volume === 0 ? '#icon-volume-mute' : '#icon-volume');
    }
  }

  function initSeekBar(bar, fill, handle) {
    if (!bar) return;
    const apply = (clientX) => {
      const rect = bar.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      const duration = AudioEngine.getDuration() || (Player.currentSong() ? Player.currentSong().duration : 0);
      if (fill) fill.style.width = `${ratio * 100}%`;
      if (handle) handle.style.left = `${ratio * 100}%`;
      const time = ratio * duration;
      [$('#timeCurrent'), $('#npTimeCurrent')].forEach(el => { if (el) el.textContent = formatTime(time); });
      return time;
    };
    const onMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      apply(clientX);
    };
    const onUp = (e) => {
      const clientX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
      const time = apply(clientX);
      state.isDraggingSeek = false;
      AudioEngine.seek(time);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
    };
    const onDown = (e) => {
      if (!Player.currentSong()) return;
      state.isDraggingSeek = true;
      onMove(e);
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      document.addEventListener('touchmove', onMove, { passive: true });
      document.addEventListener('touchend', onUp);
    };
    bar.addEventListener('mousedown', onDown);
    bar.addEventListener('touchstart', onDown, { passive: true });
  }

  function initVolumeBar(bar) {
    if (!bar) return;
    const apply = (clientX) => {
      const rect = bar.getBoundingClientRect();
      const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
      setVolumeLevel(ratio);
    };
    const onMove = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      apply(clientX);
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('touchmove', onMove);
      document.removeEventListener('touchend', onUp);
    };
    const onDown = (e) => {
      onMove(e);
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      document.addEventListener('touchmove', onMove, { passive: true });
      document.addEventListener('touchend', onUp);
    };
    bar.addEventListener('mousedown', onDown);
    bar.addEventListener('touchstart', onDown, { passive: true });
  }

  /* ============================================================
     CONTENT CLICKS / PLAYER CONTROLS / NP / TOPBAR / SEARCH / INIT
  ============================================================ */
  function initContentClicks() {
    document.addEventListener('click', (e) => {
      const likeBtn = e.target.closest('.track-row-like[data-like-id]');
      if (likeBtn) {
        Player.toggleLike(likeBtn.dataset.likeId);
        return;
      }

      const playBtn = e.target.closest('.media-play');
      if (playBtn) {
        const card = playBtn.closest('[data-song-id], [data-album-id], [data-playlist-id]');
        if (card) {
          if (card.dataset.albumId) {
            const album = ALBUM_MAP.get(card.dataset.albumId);
            if (album) Player.playAll({ type: 'album', id: album.id });
          } else if (card.dataset.playlistId) {
            Player.playAll({ type: 'playlist', id: card.dataset.playlistId });
          } else if (card.dataset.songId) {
            Player.playSong(card.dataset.songId, getContext(card));
          }
        }
        return;
      }

      const queueItem = e.target.closest('#npQueueList .queue-item[data-queue-index]');
      if (queueItem) {
        const idx = Number(queueItem.dataset.queueIndex);
        if (!Number.isNaN(idx) && state.queue[idx]) {
          state.currentIndex = idx;
          Player.loadCurrent(true);
        }
        return;
      }

      const navLink = e.target.closest('.view-link[data-view]');
      if (navLink) {
        const view = navLink.dataset.view;
        const param = navLink.dataset.langId || navLink.dataset.playlistId || null;
        switchView(view, param);
        return;
      }

      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        switchView(navBtn.dataset.nav);
        return;
      }

      const termChip = e.target.closest('.chip[data-search-term]');
      if (termChip) {
        const term = termChip.dataset.searchTerm;
        const input = $('#searchInput');
        if (input) { input.value = term; input.focus(); }
        commitSearch(term);
        performSearch(term);
        return;
      }

      const langChip = e.target.closest('.chip[data-search-lang]');
      if (langChip) {
        switchView('language', langChip.dataset.searchLang);
        return;
      }

      const bentoCard = e.target.closest('.bento-card[data-album-id]');
      if (bentoCard) {
        const album = ALBUM_MAP.get(bentoCard.dataset.albumId);
        if (album) Player.playAll({ type: 'album', id: album.id });
        return;
      }

      const playlistCard = e.target.closest('.playlist-card[data-playlist-id]');
      if (playlistCard) {
        switchView('playlist', playlistCard.dataset.playlistId);
        return;
      }

      const songEl = e.target.closest('[data-song-id]');
      if (songEl) {
        Player.playSong(songEl.dataset.songId, getContext(songEl));
        return;
      }
    });
  }

  function initPlayerControls() {
    [$('#playBtn'), $('#npPlayBtn')].forEach(btn => btn && btn.addEventListener('click', togglePlayback));
    [$('#prevBtn'), $('#npPrevBtn')].forEach(btn => btn && btn.addEventListener('click', () => Player.prev()));
    [$('#nextBtn'), $('#npNextBtn')].forEach(btn => btn && btn.addEventListener('click', () => Player.next()));
    [$('#shuffleBtn'), $('#npShuffleBtn')].forEach(btn => btn && btn.addEventListener('click', () => Player.toggleShuffle()));
    [$('#repeatBtn'), $('#npRepeatBtn')].forEach(btn => btn && btn.addEventListener('click', () => Player.cycleRepeat()));
    [$('#playerLikeBtn'), $('#npLikeBtn')].forEach(btn => btn && btn.addEventListener('click', () => {
      const cur = Player.currentSong();
      if (cur) Player.toggleLike(cur.id);
    }));
    const muteBtn = $('#muteBtn');
    if (muteBtn) muteBtn.addEventListener('click', handleMuteToggle);
    const queueBtn = $('#queueBtn');
    if (queueBtn) queueBtn.addEventListener('click', () => {
      expandNowPlaying();
      $('#npOverlay')?.classList.add('queue-open');
      renderQueuePanel();
    });
    const expandBtn = $('#expandBtn');
    if (expandBtn) expandBtn.addEventListener('click', () => {
      expandNowPlaying();
      renderQueuePanel();
    });
    const closeBtn = $('#playerCloseBtn');
    if (closeBtn) closeBtn.addEventListener('click', closePlayer);
  }

  function initNowPlayingOverlay() {
    const collapseBtn = $('#npCollapseBtn');
    if (collapseBtn) collapseBtn.addEventListener('click', collapseNowPlaying);
    const queueToggle = $('#npQueueToggle');
    if (queueToggle) queueToggle.addEventListener('click', () => {
      toggleNpQueue();
      renderQueuePanel();
    });
  }

  function initTopbar() {
    const sidebarToggle = $('#sidebarToggle');
    if (sidebarToggle) sidebarToggle.addEventListener('click', () => {
      if ($('#sidebar')?.classList.contains('open')) closeSidebarDrawer();
      else openSidebarDrawer();
    });
    const backdrop = $('#sidebarBackdrop');
    if (backdrop) backdrop.addEventListener('click', closeSidebarDrawer);
    const navBack = $('#navBack');
    if (navBack) navBack.addEventListener('click', goBack);
    const navForward = $('#navForward');
    if (navForward) navForward.addEventListener('click', goForward);
    const searchTrigger = $('#searchTrigger');
    if (searchTrigger) searchTrigger.addEventListener('click', () => switchView('search'));
    const themeToggle = $('#themeToggle');
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
  }

  function initSearch() {
    const input = $('#searchInput');
    const clearBtn = $('#searchClear');
    if (input) {
      const debounced = debounce((value) => performSearch(value), 180);
      input.addEventListener('input', (e) => debounced(e.target.value));
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          commitSearch(input.value);
          performSearch(input.value);
        }
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', () => {
      if (input) { input.value = ''; input.focus(); }
      renderSearchInitial();
    });
  }

  function bindPlayShuffle(playSel, shuffleSel, contextFn) {
    const playBtn = $(playSel);
    const shuffleBtn = $(shuffleSel);
    if (playBtn) playBtn.addEventListener('click', () => Player.playAll(contextFn()));
    if (shuffleBtn) shuffleBtn.addEventListener('click', () => Player.playAll(contextFn(), { shuffle: true }));
  }

  function initActionButtons() {
    bindPlayShuffle('#heroPlayBtn', '#heroShuffleBtn', () => ({ type: 'playlist', id: state.heroPlaylistId }));
    bindPlayShuffle('#likedPlayBtn', '#likedShuffleBtn', () => ({ type: 'liked' }));
    bindPlayShuffle('#languagePlayBtn', '#languageShuffleBtn', () => ({ type: 'language', id: state.viewParam }));
    bindPlayShuffle('#playlistPlayBtn', '#playlistShuffleBtn', () => ({ type: 'playlist', id: state.viewParam }));
  }

  /* ============================================================
     BOOT
  ============================================================ */
  function init() {
    AudioEngine.init($('#audioPlayer'));
    AudioEngine.setOnTime(onTimeUpdate);
    AudioEngine.setOnEnded(() => Player.next());
    AudioEngine.setVolume(state.muted ? 0 : state.volume);
    if (state.muted) AudioEngine.audio.muted = true;

    populateSidebar();
    applyTheme(state.theme);
    switchView('home', null, { skipHistory: true });

    updateShuffleUI();
    updateRepeatUI();
    updateVolumeUI();

    spawnParticles($('#heroParticles'), 18);
    spawnParticles($('#npParticles'), 14);

    initContentClicks();
    initPlayerControls();
    initNowPlayingOverlay();
    initTopbar();
    initSearch();
    initActionButtons();

    initSeekBar($('#seekBar'), $('#seekFill'), $('#seekHandle'));
    initSeekBar($('#npSeekBar'), $('#npSeekFill'), $('#npSeekHandle'));
    initVolumeBar($('#volumeBar'));

    initMouseGlow();
    initKeyboardShortcuts();
    initMagnetic();

    requestAnimationFrame(visualizerLoop);

    setTimeout(() => $('#loader')?.classList.add('hidden'), 1000);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
