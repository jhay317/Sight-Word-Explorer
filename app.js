/* ==========================================================================
   SIGHT WORD EXPLORER - APPLICATION CORE
   ========================================================================== */

// 1. WORD DATASETS
const WORD_LISTS = {
  'kindergarten-easy': [
    'a', 'and', 'away', 'big', 'blue', 'can', 'come', 'down', 'find', 'for',
    'funny', 'go', 'help', 'here', 'I', 'in', 'is', 'it', 'jump', 'little',
    'look', 'make', 'me', 'my', 'not', 'one', 'play', 'red', 'run', 'said',
    'see', 'the', 'three', 'to', 'two', 'up', 'we', 'where', 'yellow', 'you'
  ],
  'kindergarten-hard': [
    'all', 'am', 'are', 'at', 'ate', 'be', 'black', 'brown', 'but', 'came',
    'did', 'do', 'eat', 'four', 'get', 'good', 'have', 'he', 'into', 'like',
    'must', 'new', 'no', 'now', 'on', 'our', 'out', 'please', 'pretty', 'ran',
    'ride', 'saw', 'say', 'she', 'so', 'soon', 'that', 'there', 'they', 'this',
    'too', 'under', 'want', 'was', 'well', 'went', 'what', 'white', 'who', 'will',
    'with', 'yes'
  ],
  'dolch-first-grade': [
    'after', 'again', 'an', 'any', 'as', 'ask', 'by', 'could', 'every', 'fly',
    'from', 'give', 'going', 'had', 'has', 'her', 'him', 'his', 'how', 'just',
    'know', 'let', 'live', 'may', 'of', 'old', 'once', 'open', 'over', 'put',
    'round', 'some', 'stop', 'take', 'thank', 'them', 'then', 'think', 'walk',
    'were', 'when'
  ],
  'dolch-second-grade': [
    'always', 'around', 'because', 'been', 'before', 'best', 'both', 'buy',
    'call', 'cold', 'does', "don't", 'fast', 'first', 'five', 'found', 'gave',
    'goes', 'green', 'its', 'made', 'many', 'off', 'or', 'pull', 'read',
    'right', 'sing', 'sit', 'sleep', 'tell', 'their', 'these', 'those', 'upon',
    'us', 'use', 'very', 'wash', 'which', 'why', 'wish', 'work', 'would',
    'write', 'your'
  ],
  'dolch-third-grade': [
    'about', 'better', 'bring', 'carry', 'clean', 'cut', 'done', 'draw',
    'drink', 'eight', 'fall', 'far', 'full', 'got', 'grow', 'hold', 'hot',
    'hurt', 'if', 'keep', 'kind', 'laugh', 'light', 'long', 'much', 'myself',
    'never', 'only', 'own', 'pick', 'seven', 'shall', 'show', 'six', 'small',
    'start', 'ten', 'today', 'together', 'try', 'warm'
  ],
  'dolch-nouns': [
    'apple', 'baby', 'back', 'ball', 'bear', 'bed', 'bell', 'bird', 'birthday',
    'boat', 'box', 'boy', 'bread', 'brother', 'cake', 'car', 'cat', 'chair',
    'chicken', 'children', 'Christmas', 'coat', 'corn', 'cow', 'day', 'dog',
    'doll', 'door', 'duck', 'egg', 'eye', 'farm', 'farmer', 'father', 'feet',
    'fire', 'fish', 'floor', 'flower', 'game', 'garden', 'girl', 'good-bye',
    'grass', 'ground', 'hand', 'head', 'hill', 'home', 'horse', 'house', 'kitty',
    'leg', 'letter', 'man', 'men', 'milk', 'money', 'morning', 'mother', 'name',
    'nest', 'night', 'paper', 'party', 'picture', 'pig', 'rabbit', 'rain', 'ring',
    'robin', 'Santa Claus', 'school', 'seed', 'sheep', 'shoe', 'sister', 'snow',
    'song', 'squirrel', 'stick', 'street', 'sun', 'table', 'thing', 'time', 'top',
    'toy', 'tree', 'watch', 'water', 'way', 'wind', 'window', 'wood'
  ],
  'fry-first-100': [
    'the', 'of', 'and', 'a', 'to', 'in', 'is', 'you', 'that', 'it',
    'he', 'was', 'for', 'on', 'are', 'as', 'with', 'his', 'they', 'I',
    'at', 'be', 'this', 'have', 'from', 'or', 'one', 'had', 'by', 'words',
    'but', 'not', 'what', 'all', 'were', 'we', 'when', 'your', 'can', 'said',
    'there', 'use', 'an', 'each', 'which', 'she', 'do', 'how', 'their', 'if',
    'will', 'up', 'other', 'about', 'out', 'many', 'then', 'them', 'these', 'so',
    'some', 'her', 'would', 'make', 'like', 'him', 'into', 'time', 'has', 'look',
    'two', 'more', 'write', 'go', 'see', 'number', 'no', 'way', 'could', 'people',
    'my', 'than', 'first', 'water', 'been', 'called', 'who', 'am', 'its', 'now',
    'find', 'long', 'down', 'day', 'did', 'get', 'come', 'made', 'may', 'part'
  ],
  'fry-second-100': [
    'after', 'again', 'air', 'also', 'America', 'animal', 'another', 'answer',
    'any', 'around', 'ask', 'away', 'back', 'because', 'before', 'big', 'boy',
    'came', 'change', 'different', 'does', 'end', 'even', 'follow', 'form',
    'found', 'give', 'good', 'great', 'hand', 'help', 'here', 'home', 'house',
    'just', 'kind', 'know', 'land', 'large', 'learn', 'letter', 'line',
    'little', 'live', 'man', 'me', 'mean', 'men', 'most', 'mother', 'move',
    'much', 'name', 'need', 'new', 'off', 'old', 'only', 'our', 'over', 'page',
    'picture', 'place', 'play', 'point', 'put', 'read', 'right', 'same', 'say',
    'see', 'sentence', 'set', 'should', 'show', 'small', 'sound', 'spell',
    'still', 'study', 'such', 'take', 'tell', 'than', 'things', 'think',
    'through', 'three', 'too', 'try', 'turn', 'us', 'very', 'want', 'well',
    'went', 'where', 'why', 'work', 'world', 'years'
  ],
  'fry-third-100': [
    'above', 'add', 'almost', 'along', 'always', 'began', 'being', 'below',
    'between', 'book', 'both', 'car', 'carry', 'children', 'city', 'close',
    'country', 'cut', "don't", 'earth', 'eat', 'enough', 'every', 'example',
    'eyes', 'face', 'family', 'far', 'father', 'feet', 'few', 'food', 'four',
    'girl', 'got', 'grow', 'group', 'hard', 'head', 'hear', 'high', 'idea',
    'important', 'Indians', "it's", 'keep', 'kept', 'last', 'later', 'leave',
    'left', 'let', 'life', 'light', 'list', 'long', 'might', 'mile', 'miss',
    'mountains', 'near', 'never', 'next', 'night', 'often', 'once', 'open',
    'own', 'paper', 'plants', 'really', 'river', 'run', 'saw', 'school', 'sea',
    'second', 'seemed', 'side', 'something', 'song', 'soon', 'started', 'state',
    'stop', 'talk', 'thought', 'those', 'together', 'took', 'trees', 'under',
    'until', 'walk', 'watch', 'white', 'while', 'without', 'young'
  ]
};

// Progression metadata for Level Up Skills Tests
const VOCAB_LEVEL_META = {
  'kindergarten-easy': { label: 'Kindergarten Standard', shortLabel: 'K Standard', next: 'kindergarten-hard' },
  'kindergarten-hard': { label: 'Kindergarten Advanced', shortLabel: 'K Advanced', next: 'dolch-first-grade' },
  'dolch-first-grade': { label: 'First Grade (Dolch 1st)', shortLabel: '1st Grade', next: 'dolch-second-grade' },
  'dolch-second-grade': { label: 'Second Grade (Dolch 2nd)', shortLabel: '2nd Grade', next: 'dolch-third-grade' },
  'dolch-third-grade': { label: 'Third Grade (Dolch 3rd)', shortLabel: '3rd Grade', next: null },
  'dolch-nouns': { label: 'Dolch Nouns', shortLabel: 'Nouns', next: 'dolch-first-grade' },
  'fry-first-100': { label: 'Fry First 100 Words', shortLabel: 'Fry 100', next: 'fry-second-100' },
  'fry-second-100': { label: 'Fry Second 100 Words', shortLabel: 'Fry 200', next: 'fry-third-100' },
  'fry-third-100': { label: 'Fry Third 100 Words', shortLabel: 'Fry 300', next: null }
};

const DIFFICULTY_LEVEL_META = {
  'easy': {
    label: 'Easy',
    next: 'medium',
    choices: 3,
    speechRate: 0.82,
    desc: 'Slower speech and 3 choices per word.'
  },
  'medium': {
    label: 'Medium',
    next: 'hard',
    choices: 4,
    speechRate: 0.92,
    desc: 'Normal speech speed and 4 choices per word.'
  },
  'hard': {
    label: 'Hard',
    next: null,
    choices: 5,
    speechRate: 1.02,
    desc: 'Faster speech speed and 5 choices per word.'
  }
};

const SKILLS_TEST_PASS_RATIO = 0.8;

// Available stickers database (35+ stickers across 6 categories with tiered pricing)
const STICKER_DATABASE = [
  // Space stickers
  { id: 'rocket', emoji: '🚀', name: 'Spaceship', cost: 5, category: 'space', tier: 'common' },
  { id: 'alien', emoji: '👽', name: 'Alien Friend', cost: 5, category: 'space', tier: 'common' },
  { id: 'astronaut', emoji: '🧑‍🚀', name: 'Astronaut', cost: 15, category: 'space', tier: 'rare' },
  { id: 'planet', emoji: '🪐', name: 'Ring Planet', cost: 15, category: 'space', tier: 'rare' },
  { id: 'ufo', emoji: '🛸', name: 'Flying Saucer', cost: 30, category: 'space', tier: 'epic' },
  { id: 'star_king', emoji: '🌟', name: 'Golden Star', cost: 50, category: 'space', tier: 'legendary' },
  
  // Jungle stickers
  { id: 'monkey', emoji: '🐒', name: 'Climbing Monkey', cost: 5, category: 'jungle', tier: 'common' },
  { id: 'banana', emoji: '🍌', name: 'Banana Bunch', cost: 5, category: 'jungle', tier: 'common' },
  { id: 'palm', emoji: '🌴', name: 'Palm Tree', cost: 5, category: 'jungle', tier: 'common' },
  { id: 'parrot', emoji: '🦜', name: 'Colorful Parrot', cost: 15, category: 'jungle', tier: 'rare' },
  { id: 'tiger', emoji: '🐅', name: 'Baby Tiger', cost: 15, category: 'jungle', tier: 'rare' },
  { id: 'gorilla', emoji: '🦍', name: 'Mighty Gorilla', cost: 30, category: 'jungle', tier: 'epic' },
  
  // Ocean stickers
  { id: 'fish', emoji: '🐠', name: 'Tropical Fish', cost: 5, category: 'ocean', tier: 'common' },
  { id: 'crab', emoji: '🦀', name: 'Tiny Crab', cost: 5, category: 'ocean', tier: 'common' },
  { id: 'octopus', emoji: '🐙', name: 'Friendly Octopus', cost: 15, category: 'ocean', tier: 'rare' },
  { id: 'shark', emoji: '🦈', name: 'Happy Shark', cost: 15, category: 'ocean', tier: 'rare' },
  { id: 'whale', emoji: '🐋', name: 'Giant Whale', cost: 30, category: 'ocean', tier: 'epic' },
  { id: 'trident', emoji: '🔱', name: 'Ocean Trident', cost: 50, category: 'ocean', tier: 'legendary' },

  // Dino stickers
  { id: 'stego', emoji: '🦕', name: 'Stegosaurus', cost: 5, category: 'dino', tier: 'common' },
  { id: 'dino_egg', emoji: '🥚', name: 'Dino Egg', cost: 5, category: 'dino', tier: 'common' },
  { id: 'trex', emoji: '🦖', name: 'T-Rex', cost: 15, category: 'dino', tier: 'rare' },
  { id: 'volcano', emoji: '🌋', name: 'Lava Volcano', cost: 30, category: 'dino', tier: 'epic' },
  { id: 'dino_king', emoji: '👑🦖', name: 'King T-Rex', cost: 50, category: 'dino', tier: 'legendary' },

  // Castle & Fantasy stickers
  { id: 'wand', emoji: '🪄', name: 'Magic Wand', cost: 5, category: 'castle', tier: 'common' },
  { id: 'castle_sm', emoji: '🏰', name: 'Fairytale Castle', cost: 15, category: 'castle', tier: 'rare' },
  { id: 'unicorn', emoji: '🦄', name: 'Rainbow Unicorn', cost: 30, category: 'castle', tier: 'epic' },
  { id: 'dragon', emoji: '🐉', name: 'Fire Dragon', cost: 50, category: 'castle', tier: 'legendary' },

  // Garage & Vehicle stickers
  { id: 'racecar', emoji: '🏎️', name: 'Speed Racecar', cost: 5, category: 'garage', tier: 'common' },
  { id: 'truck', emoji: '🛻', name: 'Monster Truck', cost: 15, category: 'garage', tier: 'rare' },
  { id: 'helicopter', emoji: '🚁', name: 'Sky Helicopter', cost: 30, category: 'garage', tier: 'epic' },
  { id: 'gold_car', emoji: '🏆🏎️', name: 'Trophy Car', cost: 50, category: 'garage', tier: 'legendary' }
];

// Helper to check audio-only mode display
function getDisplayTargetWord(word) {
  if (STATE.audioOnlyMode) {
    return '??? 🔊';
  }
  return word;
}

// Global Game Timeout & Animation Tracking Helper
const GAME_TIMEOUTS = [];
function safeSetTimeout(fn, delay) {
  const id = setTimeout(() => {
    const idx = GAME_TIMEOUTS.indexOf(id);
    if (idx !== -1) GAME_TIMEOUTS.splice(idx, 1);
    fn();
  }, delay);
  GAME_TIMEOUTS.push(id);
  return id;
}

function clearAllGameTimeouts() {
  GAME_TIMEOUTS.forEach(id => clearTimeout(id));
  GAME_TIMEOUTS.length = 0;
}

// 2. STATE MANAGER
class GameState {
  constructor() {
    this.playerName = 'Explorer';
    this.stars = 0;
    this.audioEnabled = true;
    this.audioOnlyMode = false;
    this.activeListKey = 'kindergarten-easy';
    this.voiceKidPitch = true;
    this.difficulty = 'easy';
    
    // Tracking word results: { "the": { correct: 3, incorrect: 0 } }
    this.wordStats = {};
    // Disabled words by parent: { "away": true }
    this.disabledWords = {};
    
    // Owned sticker IDs
    this.ownedStickers = ['rocket', 'palm', 'fish']; // starting stickers
    // Placed stickers in scenes
    this.placedStickers = {
      space: [],
      jungle: [],
      ocean: [],
      dino: [],
      castle: [],
      garage: []
    };
    
    this.load();
  }

  load() {
    const saved = localStorage.getItem('sight_word_explorer_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const rawName = typeof parsed.playerName === 'string' ? parsed.playerName.trim() : 'Explorer';
        this.playerName = rawName.substring(0, 12) || 'Explorer';
        this.stars = (typeof parsed.stars === 'number' && Number.isFinite(parsed.stars) && parsed.stars >= 0) ? Math.floor(parsed.stars) : 0;
        this.audioEnabled = parsed.audioEnabled !== undefined ? Boolean(parsed.audioEnabled) : true;
        this.audioOnlyMode = parsed.audioOnlyMode !== undefined ? Boolean(parsed.audioOnlyMode) : false;
        this.activeListKey = (typeof parsed.activeListKey === 'string' && WORD_LISTS[parsed.activeListKey]) ? parsed.activeListKey : 'kindergarten-easy';
        this.voiceKidPitch = parsed.voiceKidPitch !== undefined ? Boolean(parsed.voiceKidPitch) : true;
        this.difficulty = ['easy', 'medium', 'hard'].includes(parsed.difficulty) ? parsed.difficulty : 'easy';
        this.wordStats = (parsed.wordStats && typeof parsed.wordStats === 'object') ? parsed.wordStats : {};
        this.disabledWords = (parsed.disabledWords && typeof parsed.disabledWords === 'object') ? parsed.disabledWords : {};
        this.ownedStickers = Array.isArray(parsed.ownedStickers) ? parsed.ownedStickers : ['rocket', 'palm', 'fish'];
        this.placedStickers = Object.assign({
          space: [], jungle: [], ocean: [], dino: [], castle: [], garage: []
        }, parsed.placedStickers);
      } catch (e) {
        console.error("Error loading save state", e);
      }
    }
  }

  save() {
    localStorage.setItem('sight_word_explorer_state', JSON.stringify({
      playerName: this.playerName,
      stars: this.stars,
      audioEnabled: this.audioEnabled,
      audioOnlyMode: this.audioOnlyMode,
      activeListKey: this.activeListKey,
      voiceKidPitch: this.voiceKidPitch,
      difficulty: this.difficulty,
      wordStats: this.wordStats,
      disabledWords: this.disabledWords,
      ownedStickers: this.ownedStickers,
      placedStickers: this.placedStickers
    }));
  }

  recordAnswer(word, isCorrect) {
    if (!this.wordStats[word]) {
      this.wordStats[word] = { correct: 0, incorrect: 0 };
    }
    if (isCorrect) {
      this.wordStats[word].correct++;
    } else {
      this.wordStats[word].incorrect++;
    }
    this.save();
  }

  getWordStatus(word) {
    const stats = this.wordStats[word];
    if (!stats || (stats.correct === 0 && stats.incorrect === 0)) return 'new';
    if (stats.correct >= 3 && stats.incorrect === 0) return 'mastered';
    if (stats.correct >= 3 && stats.correct / (stats.correct + stats.incorrect) >= 0.75) return 'mastered';
    return 'learning';
  }

  reset() {
    localStorage.removeItem('sight_word_explorer_state');
    this.playerName = 'Explorer';
    this.stars = 0;
    this.audioEnabled = true;
    this.audioOnlyMode = false;
    this.activeListKey = 'kindergarten-easy';
    this.voiceKidPitch = true;
    this.difficulty = 'easy';
    this.wordStats = {};
    this.disabledWords = {};
    this.ownedStickers = ['rocket', 'palm', 'fish'];
    this.placedStickers = { space: [], jungle: [], ocean: [], dino: [], castle: [], garage: [] };
    this.save();
  }
}

const STATE = new GameState();

// 3. SOUND SYNTHESIS ENGINE (Web Audio API - 100% Offline)
class SoundSynth {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playPop() {
    if (!STATE.audioEnabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.12);
    
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playChime() {
    if (!STATE.audioEnabled) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // Double tone bell
    const playNote = (freq, delay, vol, duration) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(vol, now + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration);
    };

    playNote(523.25, 0, 0.25, 0.4); // C5
    playNote(659.25, 0.08, 0.25, 0.4); // E5
    playNote(783.99, 0.16, 0.25, 0.5); // G5
  }

  playError() {
    if (!STATE.audioEnabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(90, this.ctx.currentTime + 0.3);
    
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playFanfare() {
    if (!STATE.audioEnabled) return;
    this.init();
    const now = this.ctx.currentTime;
    
    // Quick ascending major arpeggio with square waves
    const playHorn = (freq, startTime, duration) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    };

    playHorn(261.63, now, 0.25); // C4
    playHorn(329.63, now + 0.08, 0.25); // E4
    playHorn(392.00, now + 0.16, 0.25); // G4
    playHorn(523.25, now + 0.24, 0.5); // C5
  }
}

const SOUNDS = new SoundSynth();

// 4. SPEECH SYNTHESIS ENGINE (Offline TTS with customized kids settings)
class SpeechEngine {
  constructor() {
    this.synth = window.speechSynthesis;
    this.voice = null;
    this.genderOption = true; // High pitch toggle
    this.loadVoices();
    if (this.synth && this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => this.loadVoices();
    }
  }

  loadVoices() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    // Prefer English female or kid-like sounding voices if available
    this.voice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Zira') || v.name.includes('Samantha'))) || 
                 voices.find(v => v.lang.startsWith('en')) || 
                 voices[0];
  }

  speak(text, onEndCallback = null, rateOverride = null) {
    if (!STATE.audioEnabled || !this.synth) {
      if (onEndCallback) onEndCallback();
      return;
    }
    
    // Stop currently speaking
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    if (this.voice) {
      utterance.voice = this.voice;
    }
    
    // Children standard setup: rate paced by difficulty (or override for tests), higher pitch
    let rate = 0.82;
    if (typeof rateOverride === 'number' && Number.isFinite(rateOverride)) {
      rate = rateOverride;
    } else if (STATE.difficulty === 'medium') {
      rate = 0.92;
    } else if (STATE.difficulty === 'hard') {
      rate = 1.02;
    }
    utterance.rate = rate;
    utterance.pitch = STATE.voiceKidPitch ? 1.35 : 1.0; 
    
    if (onEndCallback) {
      utterance.onend = onEndCallback;
      utterance.onerror = onEndCallback;
    }

    this.synth.speak(utterance);
  }
}

const SPEECH = new SpeechEngine();

// 5. APPLICATION FLOW & VIEW CONTROLLER
class AppController {
  constructor() {
    this.currentScreen = 'screen-welcome';
    this.currentGateAnswer = null;
    
    // DOM Cache
    this.screens = document.querySelectorAll('.game-screen');
    
    this.starsCountLabel = document.getElementById('stars-count');
    this.playerNameLabel = document.getElementById('player-name-label');
    this.avatarDisplay = document.getElementById('avatar-display');
    this.soundBtn = document.getElementById('sound-btn');
    
    this.initGlobalEvents();
    this.updateStarsUI();
  }

  navigateTo(screenId) {
    // Stop speech synthesis if running
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    
    // Stop active games and clear pending timeouts
    stopGameBubblePop();
    clearAllGameTimeouts();
    
    if (screenId !== 'screen-parent-gate') {
      this.prevScreen = this.currentScreen;
    }
    
    const allScreens = document.querySelectorAll('.game-screen');
    allScreens.forEach(s => {
      s.classList.remove('active');
    });
    
    const target = document.getElementById(screenId);
    if (target) {
      this.currentScreen = screenId;
      target.classList.add('active');
      
      // Perform screen specific setups
      this.onScreenActivated(screenId);
    }
  }

  onScreenActivated(screenId) {
    switch (screenId) {
      case 'screen-welcome':
        document.getElementById('player-name').value = STATE.playerName;
        break;
        
      case 'screen-dashboard':
        setupDashboard();
        break;
        
      case 'screen-assessment-init':
        document.getElementById('welcome-player-name').textContent = STATE.playerName;
        SPEECH.speak(`Hi ${STATE.playerName}! Let's do a quick fun challenge to see which words you already know! Click the big button when you are ready.`);
        break;
        
      case 'screen-assessment':
        startAssessmentFlow();
        break;

      case 'screen-skills-test-init':
        setupSkillsTestInitScreen();
        break;

      case 'screen-skills-test':
        startSkillsTestFlow();
        break;
        
      case 'screen-game-selection':
        document.getElementById('hub-player-name').textContent = STATE.playerName;
        updateHubLevelBanner();
        SPEECH.speak("Where do you want to go next? Choose a game or make a sticker scene!");
        break;
        
      case 'screen-game-bubble-pop':
        startGameBubblePop();
        break;
        
      case 'screen-game-safari':
        startGameSafari();
        break;

      case 'screen-game-ufo':
        startGameUFOBeam();
        break;

      case 'screen-game-memory':
        startGameMemoryMatch();
        break;

      case 'screen-game-dino':
        startGameDinoHatch();
        break;
        
      case 'screen-stickers':
        setupStickersScreen();
        break;
    }
  }

  updateStarsUI() {
    this.starsCountLabel.textContent = STATE.stars;
    this.playerNameLabel.textContent = STATE.playerName;
    // Set a cool emoji avatar based on stars!
    if (STATE.stars >= 50) this.avatarDisplay.textContent = '👑';
    else if (STATE.stars >= 30) this.avatarDisplay.textContent = '🚀';
    else if (STATE.stars >= 15) this.avatarDisplay.textContent = '🦁';
    else this.avatarDisplay.textContent = '⭐';

    // Update audio mode button active state
    const audioBtn = document.getElementById('audio-mode-btn');
    if (audioBtn) {
      if (STATE.audioOnlyMode) {
        audioBtn.classList.add('active');
        audioBtn.title = "Audio-Only Hard Mode (ACTIVE - Words Hidden)";
      } else {
        audioBtn.classList.remove('active');
        audioBtn.title = "Audio-Only Mode (Hide Words)";
      }
    }
  }

  initGlobalEvents() {
    // Sound Button
    this.soundBtn.addEventListener('click', () => {
      STATE.audioEnabled = !STATE.audioEnabled;
      this.soundBtn.textContent = STATE.audioEnabled ? '🔊' : '🔇';
      STATE.save();
      showToast(STATE.audioEnabled ? "Sound Enabled!" : "Sound Muted");
    });
    
    // Audio-Only Mode Toggle Button in Header
    const audioBtn = document.getElementById('audio-mode-btn');
    if (audioBtn) {
      audioBtn.addEventListener('click', () => {
        STATE.audioOnlyMode = !STATE.audioOnlyMode;
        STATE.save();
        this.updateStarsUI();
        showToast(STATE.audioOnlyMode ? "Audio-Only Hard Mode ON 👂 (Words Hidden)" : "Normal Mode ON 👁️ (Words Visible)");
      });
    }

    // Parent Gate Entrance
    document.getElementById('parent-lock-btn').addEventListener('click', () => {
      const val1 = Math.floor(Math.random() * 5) + 3;
      const val2 = Math.floor(Math.random() * 5) + 2;
      const isAdd = Math.random() > 0.3;
      
      let answer, questionStr;
      if (isAdd) {
        answer = val1 + val2;
        questionStr = `${val1} + ${val2} = ?`;
      } else {
        questionStr = `${val1 + val2} - ${val2} = ?`;
        answer = val1;
      }
      
      this.currentGateAnswer = answer;
      const gateQ = document.getElementById('gate-question');
      if (gateQ.dataset.answer) delete gateQ.dataset.answer;
      gateQ.textContent = questionStr;
      
      document.getElementById('gate-answer').value = '';
      document.getElementById('gate-error').classList.add('hide');
      this.navigateTo('screen-parent-gate');
    });

    // Parent Gate Cancel
    document.getElementById('gate-cancel').addEventListener('click', () => {
      this.navigateTo(this.prevScreen || 'screen-welcome');
    });
    
    // Parent Gate Submit & Enter key support
    const submitGate = () => {
      const inputVal = parseInt(document.getElementById('gate-answer').value, 10);
      const correctAnswer = this.currentGateAnswer;
      
      if (typeof correctAnswer === 'number' && inputVal === correctAnswer) {
        this.currentGateAnswer = null;
        this.navigateTo('screen-dashboard');
      } else {
        SOUNDS.playError();
        const errorMsg = document.getElementById('gate-error');
        errorMsg.classList.remove('hide');
      }
    };
    
    document.getElementById('gate-submit').addEventListener('click', submitGate);
    const gateInp = document.getElementById('gate-answer');
    if (gateInp) {
      gateInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          submitGate();
        }
      });
    }

    // Dashboard Back
    document.getElementById('dashboard-back').addEventListener('click', () => {
      this.navigateTo('screen-welcome');
    });

    // Start Journey Welcome Screen
    document.getElementById('start-journey-btn').addEventListener('click', () => {
      const rawInp = document.getElementById('player-name').value.trim();
      const sanitized = rawInp.replace(/[\x00-\x1F\x7F-\x9F<>&"']/g, '').substring(0, 12);
      STATE.playerName = sanitized || 'Explorer';
      STATE.save();
      this.updateStarsUI();
      
      const playedCount = Object.keys(STATE.wordStats).length;
      if (playedCount === 0) {
        this.navigateTo('screen-assessment-init');
      } else {
        this.navigateTo('screen-game-selection');
      }
    });

    // Start Assessment Challenge
    document.getElementById('start-assessment-btn').addEventListener('click', () => {
      this.navigateTo('screen-assessment');
    });

    // Skills Test Navigation Events
    document.getElementById('hub-goto-skills-test').addEventListener('click', () => {
      this.navigateTo('screen-skills-test-init');
    });
    document.getElementById('skills-init-back-btn').addEventListener('click', () => {
      this.navigateTo('screen-game-selection');
    });
    document.getElementById('skills-exit-btn').addEventListener('click', () => {
      this.navigateTo('screen-game-selection');
    });
    document.getElementById('start-skills-vocab-btn').addEventListener('click', () => {
      skillsTestConfig.mode = 'vocab';
      this.navigateTo('screen-skills-test');
    });
    document.getElementById('start-skills-diff-btn').addEventListener('click', () => {
      skillsTestConfig.mode = 'difficulty';
      this.navigateTo('screen-skills-test');
    });
    document.getElementById('start-skills-master-btn').addEventListener('click', () => {
      skillsTestConfig.mode = 'master';
      this.navigateTo('screen-skills-test');
    });

    // Hub Click Events
    document.getElementById('hub-goto-bubble-pop').addEventListener('click', () => {
      this.navigateTo('screen-game-bubble-pop');
    });
    document.getElementById('hub-goto-safari').addEventListener('click', () => {
      this.navigateTo('screen-game-safari');
    });
    document.getElementById('hub-goto-ufo').addEventListener('click', () => {
      this.navigateTo('screen-game-ufo');
    });
    document.getElementById('hub-goto-memory').addEventListener('click', () => {
      this.navigateTo('screen-game-memory');
    });
    document.getElementById('hub-goto-dino').addEventListener('click', () => {
      this.navigateTo('screen-game-dino');
    });
    document.getElementById('hub-goto-stickers').addEventListener('click', () => {
      this.navigateTo('screen-stickers');
    });
  }
}

let APP;
window.addEventListener('DOMContentLoaded', () => {
  APP = new AppController();
  
  // Register Service Worker for PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then(() => {
      console.log('Service Worker Registered!');
    }).catch(err => {
      console.warn('Service Worker registration failed', err);
    });
  }
});

// Toast Helper
function showToast(message) {
  const toast = document.getElementById('sound-toast');
  document.getElementById('toast-message').textContent = message;
  toast.classList.remove('hide');
  setTimeout(() => {
    toast.classList.add('hide');
  }, 2500);
}

// 6. ASSESSMENT PIPELINE FLOW
let currentAssessmentIndex = 0;
let assessmentQuestions = [];
let assessmentAnswers = []; // records boolean of correct choices

function startAssessmentFlow() {
  currentAssessmentIndex = 0;
  assessmentQuestions = [];
  assessmentAnswers = [];
  
  // Pick active word pool
  const wordPool = getActiveWordPool();
  let requiredWords = 3;
  if (STATE.difficulty === 'medium') requiredWords = 4;
  else if (STATE.difficulty === 'hard') requiredWords = 5;

  if (wordPool.length < requiredWords) {
    showToast("Warning: Word list too short!");
    APP.navigateTo('screen-game-selection');
    return;
  }
  
  // Shuffled copy of word pool, grab 10 words
  const shuffledPool = [...wordPool].sort(() => 0.5 - Math.random());
  const sampleCount = Math.min(10, shuffledPool.length);
  const targetWords = shuffledPool.slice(0, sampleCount);
  
  targetWords.forEach(word => {
    // Generate distractors
    let distCount = 2;
    if (STATE.difficulty === 'medium') distCount = 3;
    else if (STATE.difficulty === 'hard') distCount = 4;

    const distractors = wordPool.filter(w => w !== word).sort(() => 0.5 - Math.random()).slice(0, distCount);
    const options = [word, ...distractors].sort(() => 0.5 - Math.random());
    assessmentQuestions.push({
      target: word,
      options: options
    });
  });

  loadAssessmentQuestion();
}

function loadAssessmentQuestion() {
  if (currentAssessmentIndex >= assessmentQuestions.length) {
    finishAssessment();
    return;
  }

  const q = assessmentQuestions[currentAssessmentIndex];
  
  // Update Q counting label
  document.getElementById('assessment-q-count').textContent = `Word ${currentAssessmentIndex + 1} of ${assessmentQuestions.length}`;
  document.getElementById('assessment-progress-bar').style.width = `${(currentAssessmentIndex / assessmentQuestions.length) * 100}%`;
  
  // Render options
  const container = document.getElementById('assessment-options-container');
  container.className = `cards-layout options-${q.options.length}`;
  container.innerHTML = '';
  
  q.options.forEach(word => {
    const card = document.createElement('div');
    card.className = 'word-card';
    card.textContent = word;
    card.addEventListener('click', () => handleAssessmentChoice(card, word, q.target));
    container.appendChild(card);
  });

  // Speak prompt
  safeSetTimeout(() => {
    speakAssessmentWord();
  }, 300);

  // Setup repeat button
  const repeatBtn = document.getElementById('assessment-repeat-speech-btn');
  if (repeatBtn) {
    repeatBtn.onclick = speakAssessmentWord;
  }
}

function speakAssessmentWord() {
  const q = assessmentQuestions[currentAssessmentIndex];
  SPEECH.speak(`Find the word, ${q.target}`);
}

function handleAssessmentChoice(selectedCard, chosenWord, targetWord) {
  if (selectedCard.dataset.answered) return;
  
  // Prevent double click on other cards
  const cards = document.querySelectorAll('#assessment-options-container .word-card');
  cards.forEach(c => {
    c.dataset.answered = 'true';
    c.style.pointerEvents = 'none';
  });

  const isCorrect = (chosenWord === targetWord);
  assessmentAnswers.push(isCorrect);
  STATE.recordAnswer(targetWord, isCorrect);

  if (isCorrect) {
    selectedCard.classList.add('correct-feedback');
    SOUNDS.playChime();
  } else {
    selectedCard.classList.add('incorrect-feedback');
    // Also highlight correct answer softly
    cards.forEach(c => {
      if (c.textContent === targetWord) {
        c.classList.add('correct-feedback');
      }
    });
    SOUNDS.playError();
  }

  // Advance
  safeSetTimeout(() => {
    currentAssessmentIndex++;
    loadAssessmentQuestion();
  }, 1600);
}

function finishAssessment() {
  const correctCount = assessmentAnswers.filter(a => a === true).length;
  document.getElementById('assessment-correct-count').textContent = correctCount;
  
  // Award 10 stars for assessment completion
  STATE.stars += 10;
  STATE.save();
  APP.updateStarsUI();

  APP.navigateTo('screen-assessment-results');
  
  // Confetti/Win Sound
  safeSetTimeout(() => {
    SOUNDS.playFanfare();
    SPEECH.speak(`Amazing job, ${STATE.playerName}! You found ${correctCount} words. You earned 10 stars! Let's play a game!`);
  }, 500);

  // Handle results page button navigations
  const levelUpBtn = document.getElementById('results-goto-skills-test');
  if (levelUpBtn) {
    const canUpgradeVocab = Boolean(VOCAB_LEVEL_META[STATE.activeListKey]?.next);
    const canUpgradeDiff = Boolean(DIFFICULTY_LEVEL_META[STATE.difficulty]?.next);
    const highScore = correctCount >= Math.ceil(assessmentQuestions.length * SKILLS_TEST_PASS_RATIO);
    if (highScore && (canUpgradeVocab || canUpgradeDiff)) {
      levelUpBtn.classList.remove('hide');
      levelUpBtn.onclick = () => {
        APP.navigateTo('screen-skills-test-init');
      };
    } else {
      levelUpBtn.classList.add('hide');
    }
  }
  document.getElementById('results-goto-games').onclick = () => {
    APP.navigateTo('screen-game-selection');
  };
  document.getElementById('results-goto-stickers').onclick = () => {
    APP.navigateTo('screen-stickers');
  };
}

// 6B. LEVEL UP SKILLS TEST ENGINE
let skillsTestConfig = {
  mode: 'vocab', // 'vocab' | 'difficulty' | 'master'
  targetKey: null,
  choiceCount: 4,
  speechRate: null,
  goalLabel: ''
};
let skillsQuestions = [];
let skillsCurrentIndex = 0;
let skillsCorrectCount = 0;
let skillsMissedWords = [];

function updateHubLevelBanner() {
  const vocabMeta = VOCAB_LEVEL_META[STATE.activeListKey] || { label: STATE.activeListKey, next: null };
  const diffMeta = DIFFICULTY_LEVEL_META[STATE.difficulty] || { label: STATE.difficulty, next: null };

  const vocabEl = document.getElementById('hub-vocab-level');
  const diffEl = document.getElementById('hub-difficulty-level');
  const testBtn = document.getElementById('hub-goto-skills-test');

  if (vocabEl) vocabEl.textContent = vocabMeta.label;
  if (diffEl) diffEl.textContent = diffMeta.label;
  if (testBtn) {
    if (!vocabMeta.next && !diffMeta.next) {
      testBtn.textContent = '🏆 Master Challenge!';
    } else {
      testBtn.textContent = '🏆 Level Up Test!';
    }
  }
}

function setupSkillsTestInitScreen() {
  const vocabMeta = VOCAB_LEVEL_META[STATE.activeListKey] || { label: STATE.activeListKey, shortLabel: STATE.activeListKey, next: null };
  const diffMeta = DIFFICULTY_LEVEL_META[STATE.difficulty] || { label: STATE.difficulty, next: null };

  const vocabCard = document.getElementById('skills-option-vocab');
  const vocabFrom = document.getElementById('skills-vocab-from');
  const vocabTo = document.getElementById('skills-vocab-to');
  const vocabDesc = document.getElementById('skills-vocab-desc');
  const vocabBtn = document.getElementById('start-skills-vocab-btn');

  vocabFrom.textContent = vocabMeta.label;
  if (vocabMeta.next) {
    const nextVocab = VOCAB_LEVEL_META[vocabMeta.next];
    vocabCard.classList.remove('maxed');
    vocabTo.textContent = nextVocab.label;
    vocabDesc.textContent = 'Score 8/10 on words from your current list to unlock the next word level!';
    vocabBtn.disabled = false;
    vocabBtn.textContent = 'Start Word Test 🚀';
  } else {
    vocabCard.classList.add('maxed');
    vocabTo.textContent = 'Top Level! 👑';
    vocabDesc.textContent = 'You reached the highest word list in this track!';
    vocabBtn.disabled = true;
    vocabBtn.textContent = 'Max Level Reached';
  }

  const diffCard = document.getElementById('skills-option-difficulty');
  const diffFrom = document.getElementById('skills-diff-from');
  const diffTo = document.getElementById('skills-diff-to');
  const diffDesc = document.getElementById('skills-diff-desc');
  const diffBtn = document.getElementById('start-skills-diff-btn');

  diffFrom.textContent = diffMeta.label;
  if (diffMeta.next) {
    const nextDiff = DIFFICULTY_LEVEL_META[diffMeta.next];
    diffCard.classList.remove('maxed');
    diffTo.textContent = nextDiff.label;
    diffDesc.textContent = `Try ${nextDiff.choices} choices and ${nextDiff.label.toLowerCase()} speech speed to level up!`;
    diffBtn.disabled = false;
    diffBtn.textContent = 'Start Speed Test ⚡';
  } else {
    diffCard.classList.add('maxed');
    diffTo.textContent = 'Top Speed! 👑';
    diffDesc.textContent = 'You already play at the fastest difficulty!';
    diffBtn.disabled = true;
    diffBtn.textContent = 'Max Speed Reached';
  }

  const maxBox = document.getElementById('skills-max-box');
  if (!vocabMeta.next && !diffMeta.next) {
    maxBox.classList.remove('hide');
    SPEECH.speak('You reached the top level! Try the Master Review challenge to earn bonus stars!');
  } else {
    maxBox.classList.add('hide');
    SPEECH.speak('Ready to level up? Pick a test and get 8 out of 10 right to jump ahead!');
  }
}

function startSkillsTestFlow() {
  const vocabMeta = VOCAB_LEVEL_META[STATE.activeListKey];
  const diffMeta = DIFFICULTY_LEVEL_META[STATE.difficulty];

  if (skillsTestConfig.mode === 'vocab') {
    const nextKey = vocabMeta ? vocabMeta.next : null;
    if (!nextKey) {
      APP.navigateTo('screen-skills-test-init');
      return;
    }
    skillsTestConfig.targetKey = nextKey;
    skillsTestConfig.choiceCount = STATE.difficulty === 'hard' ? 5 : 4;
    skillsTestConfig.speechRate = null;
    skillsTestConfig.goalLabel = `📚 To ${VOCAB_LEVEL_META[nextKey].shortLabel}`;
  } else if (skillsTestConfig.mode === 'difficulty') {
    const nextKey = diffMeta ? diffMeta.next : null;
    if (!nextKey) {
      APP.navigateTo('screen-skills-test-init');
      return;
    }
    const nextDiff = DIFFICULTY_LEVEL_META[nextKey];
    skillsTestConfig.targetKey = nextKey;
    skillsTestConfig.choiceCount = nextDiff.choices;
    skillsTestConfig.speechRate = nextDiff.speechRate;
    skillsTestConfig.goalLabel = `⚡ To ${nextDiff.label} Speed`;
  } else {
    skillsTestConfig.targetKey = null;
    skillsTestConfig.choiceCount = 5;
    skillsTestConfig.speechRate = DIFFICULTY_LEVEL_META.hard.speechRate;
    skillsTestConfig.goalLabel = '🌟 Master Review';
  }

  const wordPool = getActiveWordPool();
  if (wordPool.length < skillsTestConfig.choiceCount) {
    showToast('Word list is too short for this test.');
    APP.navigateTo('screen-skills-test-init');
    return;
  }

  // Prioritize unmastered words first so words learned outside the app are verified
  const unmastered = wordPool.filter(w => STATE.getWordStatus(w) !== 'mastered').sort(() => 0.5 - Math.random());
  const mastered = wordPool.filter(w => STATE.getWordStatus(w) === 'mastered').sort(() => 0.5 - Math.random());
  const sampleCount = Math.min(10, wordPool.length);
  const targetWords = [...unmastered, ...mastered].slice(0, sampleCount);

  skillsQuestions = targetWords.map(word => {
    const distractors = wordPool
      .filter(w => w !== word)
      .sort(() => 0.5 - Math.random())
      .slice(0, skillsTestConfig.choiceCount - 1);
    const options = [word, ...distractors].sort(() => 0.5 - Math.random());
    return { target: word, options };
  });

  skillsCurrentIndex = 0;
  skillsCorrectCount = 0;
  skillsMissedWords = [];

  document.getElementById('skills-goal-pill').textContent = skillsTestConfig.goalLabel;
  document.getElementById('skills-live-score').textContent = '0';

  loadSkillsQuestion();
}

function loadSkillsQuestion() {
  if (skillsCurrentIndex >= skillsQuestions.length) {
    finishSkillsTest();
    return;
  }

  const q = skillsQuestions[skillsCurrentIndex];

  document.getElementById('skills-q-count').textContent = `Word ${skillsCurrentIndex + 1} of ${skillsQuestions.length}`;
  document.getElementById('skills-progress-bar').style.width = `${(skillsCurrentIndex / skillsQuestions.length) * 100}%`;
  document.getElementById('skills-live-score').textContent = String(skillsCorrectCount);

  const container = document.getElementById('skills-options-container');
  container.className = `cards-layout options-${q.options.length}`;
  container.innerHTML = '';

  q.options.forEach(word => {
    const card = document.createElement('div');
    card.className = 'word-card';
    card.textContent = word;
    card.addEventListener('click', () => handleSkillsChoice(card, word, q.target));
    container.appendChild(card);
  });

  const repeatBtn = document.getElementById('skills-repeat-speech-btn');
  if (repeatBtn) {
    repeatBtn.onclick = speakSkillsWord;
  }

  safeSetTimeout(() => {
    if (APP.currentScreen !== 'screen-skills-test') return;
    speakSkillsWord();
  }, 300);
}

function speakSkillsWord() {
  const q = skillsQuestions[skillsCurrentIndex];
  if (!q) return;
  SPEECH.speak(`Find the word, ${q.target}`, null, skillsTestConfig.speechRate);
}

function handleSkillsChoice(selectedCard, chosenWord, targetWord) {
  if (selectedCard.dataset.answered) return;

  const cards = document.querySelectorAll('#skills-options-container .word-card');
  cards.forEach(c => {
    c.dataset.answered = 'true';
    c.style.pointerEvents = 'none';
  });

  const isCorrect = (chosenWord === targetWord);
  STATE.recordAnswer(targetWord, isCorrect);

  if (isCorrect) {
    skillsCorrectCount++;
    document.getElementById('skills-live-score').textContent = String(skillsCorrectCount);
    selectedCard.classList.add('correct-feedback');
    SOUNDS.playChime();
  } else {
    skillsMissedWords.push(targetWord);
    selectedCard.classList.add('incorrect-feedback');
    cards.forEach(c => {
      if (c.textContent === targetWord) {
        c.classList.add('correct-feedback');
      }
    });
    SOUNDS.playError();
  }

  safeSetTimeout(() => {
    if (APP.currentScreen !== 'screen-skills-test') return;
    skillsCurrentIndex++;
    loadSkillsQuestion();
  }, 1400);
}

function finishSkillsTest() {
  const total = skillsQuestions.length;
  const passThreshold = Math.ceil(total * SKILLS_TEST_PASS_RATIO);
  const passed = skillsCorrectCount >= passThreshold;

  const prevVocabLabel = (VOCAB_LEVEL_META[STATE.activeListKey] || { label: STATE.activeListKey }).label;
  const prevDiffLabel = (DIFFICULTY_LEVEL_META[STATE.difficulty] || { label: STATE.difficulty }).label;
  let badgeText = '';

  if (passed) {
    if (skillsTestConfig.mode === 'vocab' && skillsTestConfig.targetKey) {
      STATE.activeListKey = skillsTestConfig.targetKey;
      const nextLabel = VOCAB_LEVEL_META[skillsTestConfig.targetKey].label;
      badgeText = `📚 ${prevVocabLabel} → ${nextLabel}`;
    } else if (skillsTestConfig.mode === 'difficulty' && skillsTestConfig.targetKey) {
      STATE.difficulty = skillsTestConfig.targetKey;
      const nextLabel = DIFFICULTY_LEVEL_META[skillsTestConfig.targetKey].label;
      badgeText = `⚡ ${prevDiffLabel} → ${nextLabel}`;
    } else {
      badgeText = '👑 Master Review Complete!';
    }
    STATE.stars += 15;
  } else {
    STATE.stars += 5;
  }

  STATE.save();
  APP.updateStarsUI();

  const graphicsEl = document.getElementById('skills-result-graphics');
  const titleEl = document.getElementById('skills-result-title');
  const badgeEl = document.getElementById('skills-result-badge');
  const msgEl = document.getElementById('skills-result-message');
  const missedBox = document.getElementById('skills-missed-words-box');
  const missedChips = document.getElementById('skills-missed-chips');
  const prizeText = document.getElementById('skills-prize-text');
  const nextTestBtn = document.getElementById('skills-results-next-test');
  const gamesBtn = document.getElementById('skills-results-goto-games');

  if (passed) {
    graphicsEl.textContent = '🎉🏆🚀';
    titleEl.textContent = skillsTestConfig.mode === 'master' ? 'Master Review Complete!' : 'Level Up Unlocked!';
    badgeEl.textContent = badgeText;
    badgeEl.classList.remove('hide');
    msgEl.textContent = `Awesome work, ${STATE.playerName}! You got ${skillsCorrectCount} out of ${total} right!`;
    prizeText.textContent = 'You earned +15 Bonus Stars! ⭐';
  } else {
    graphicsEl.textContent = '💪🌟📚';
    titleEl.textContent = 'Great Try! Keep Practicing!';
    badgeEl.classList.add('hide');
    msgEl.textContent = `You got ${skillsCorrectCount} out of ${total}. You need ${passThreshold} right to jump up a level—you're so close!`;
    prizeText.textContent = 'You earned +5 Effort Stars! ⭐';
  }

  missedChips.innerHTML = '';
  if (skillsMissedWords.length > 0) {
    skillsMissedWords.forEach(w => {
      const chip = document.createElement('span');
      chip.className = 'skills-missed-chip';
      chip.textContent = w;
      missedChips.appendChild(chip);
    });
    missedBox.classList.remove('hide');
  } else {
    missedBox.classList.add('hide');
  }

  const canUpgradeAgain = Boolean(VOCAB_LEVEL_META[STATE.activeListKey]?.next) || Boolean(DIFFICULTY_LEVEL_META[STATE.difficulty]?.next);
  if (passed && canUpgradeAgain) {
    nextTestBtn.classList.remove('hide');
    nextTestBtn.textContent = 'Jump Up Again! 🚀';
    nextTestBtn.onclick = () => {
      APP.navigateTo('screen-skills-test-init');
    };
  } else if (passed && !canUpgradeAgain) {
    nextTestBtn.classList.add('hide');
  } else {
    nextTestBtn.classList.remove('hide');
    nextTestBtn.textContent = 'Try Again 🔄';
    nextTestBtn.onclick = () => {
      APP.navigateTo('screen-skills-test');
    };
  }

  gamesBtn.onclick = () => {
    APP.navigateTo('screen-game-selection');
  };

  APP.navigateTo('screen-skills-test-results');

  safeSetTimeout(() => {
    if (APP.currentScreen !== 'screen-skills-test-results') return;
    if (passed) {
      SOUNDS.playFanfare();
      if (skillsTestConfig.mode === 'master') {
        SPEECH.speak(`Amazing job ${STATE.playerName}! You got ${skillsCorrectCount} out of ${total} on the Master Review and earned 15 stars!`);
      } else {
        SPEECH.speak(`Hooray ${STATE.playerName}! You got ${skillsCorrectCount} out of ${total} and leveled up! You earned 15 bonus stars!`);
      }
    } else {
      SOUNDS.playChime();
      SPEECH.speak(`Great try ${STATE.playerName}! You got ${skillsCorrectCount} out of ${total}. You earned 5 stars for practicing! You can try again anytime.`);
    }
  }, 450);
}

// 7. PARENT DASHBOARD MANAGER
function setupDashboard() {
  // Accuracy
  let totalTrials = 0;
  let correctTrials = 0;
  Object.keys(STATE.wordStats).forEach(w => {
    const s = STATE.wordStats[w];
    totalTrials += (s.correct + s.incorrect);
    correctTrials += s.correct;
  });

  const accuracy = totalTrials > 0 ? Math.round((correctTrials / totalTrials) * 100) : 0;
  document.getElementById('db-accuracy').textContent = `${accuracy}%`;

  // Count Mastery states
  let masteredCount = 0;
  let learningCount = 0;
  const wordPool = getActiveWordPool(true); // get entire active list ignoring parent checks to analyze status
  
  wordPool.forEach(w => {
    const status = STATE.getWordStatus(w);
    if (status === 'mastered') masteredCount++;
    else if (status === 'learning') learningCount++;
  });

  document.getElementById('db-words-mastered').textContent = masteredCount;
  document.getElementById('db-words-learning').textContent = learningCount;

  // Pie Chart Offset: 2 * PI * r = 251.2
  const strokeOffset = 251.2 - (251.2 * masteredCount / Math.max(1, wordPool.length));
  const slice = document.getElementById('chart-slice');
  slice.style.strokeDashoffset = strokeOffset;

  // Level selector
  const lvlSel = document.getElementById('word-list-selector');
  lvlSel.value = STATE.activeListKey;
  
  // Difficulty selector
  const diffSel = document.getElementById('game-difficulty-selector');
  diffSel.value = STATE.difficulty;
  
  // Checkbox voice
  const kidPitchCheck = document.getElementById('voice-gender');
  kidPitchCheck.checked = STATE.voiceKidPitch;

  // Checkbox Audio-Only
  const audioOnlyToggle = document.getElementById('audio-only-toggle');
  if (audioOnlyToggle) {
    audioOnlyToggle.checked = STATE.audioOnlyMode;
    audioOnlyToggle.onchange = (e) => {
      STATE.audioOnlyMode = e.target.checked;
      STATE.save();
      APP.updateStarsUI();
    };
  }

  // Reset Listeners
  lvlSel.onchange = (e) => {
    STATE.activeListKey = e.target.value;
    STATE.save();
    setupDashboard(); // Redraw matrix
  };

  diffSel.onchange = (e) => {
    STATE.difficulty = e.target.value;
    STATE.save();
  };

  kidPitchCheck.onchange = (e) => {
    STATE.voiceKidPitch = e.target.checked;
    STATE.save();
  };

  // Helper to prevent CSV Formula Injection
  const escapeCsvCell = (val) => {
    let str = String(val ?? '');
    if (/^[=\+\-@\t\r]/.test(str)) {
      str = "'" + str;
    }
    return `"${str.replace(/"/g, '""')}"`;
  };

  // Export CSV
  document.getElementById('db-export-csv').onclick = () => {
    let csv = 'Word,Correct Count,Incorrect Count,Status\n';
    wordPool.forEach(w => {
      const s = STATE.wordStats[w] || { correct: 0, incorrect: 0 };
      const status = STATE.getWordStatus(w);
      const safeWordCell = escapeCsvCell(w);
      const safeStatusCell = escapeCsvCell(status);
      const safeCorrect = (typeof s.correct === 'number' && Number.isFinite(s.correct)) ? s.correct : 0;
      const safeIncorrect = (typeof s.incorrect === 'number' && Number.isFinite(s.incorrect)) ? s.incorrect : 0;
      csv += `${safeWordCell},${safeCorrect},${safeIncorrect},${safeStatusCell}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    const safeName = String(STATE.playerName).replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 20) || 'Explorer';
    link.setAttribute("download", `sight_word_progress_${safeName}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Reset Progress
  document.getElementById('db-reset-progress').onclick = () => {
    if (confirm("Are you sure you want to delete all stars, sticker scenes, and sight word statistics for this child? This cannot be undone.")) {
      STATE.reset();
      APP.updateStarsUI();
      APP.navigateTo('screen-welcome');
      showToast("Progress Reset successfully!");
    }
  };

  // Render Master List Grid
  const grid = document.getElementById('dashboard-words-grid');
  grid.innerHTML = '';
  
  wordPool.forEach(w => {
    const status = STATE.getWordStatus(w);
    const badge = document.createElement('div');
    badge.className = `word-badge ${status}`;
    if (STATE.disabledWords[w]) {
      badge.classList.add('inactive');
    }
    badge.textContent = w;
    badge.title = `Practice counts: ${STATE.wordStats[w]?.correct || 0} Correct, ${STATE.wordStats[w]?.incorrect || 0} Mistakes`;
    
    // Toggle word inclusion
    badge.onclick = () => {
      if (STATE.disabledWords[w]) {
        delete STATE.disabledWords[w];
      } else {
        STATE.disabledWords[w] = true;
      }
      STATE.save();
      badge.classList.toggle('inactive');
    };
    grid.appendChild(badge);
  });
}

// 8. BUBBLE POP GAME ENGINE
let bubbleGameActive = false;
let bubbleSpawnTimer = null;
let bubbleAnimFrameId = null;
let bubbleTargetWord = '';
let bubbleEarnedStars = 0;
let bubbleCorrectStreak = 0;
let bubbleLevel = 1;
let bubblesPoppedInLevel = 0;
const BUBBLES_ON_SCREEN = [];

function startGameBubblePop() {
  stopGameBubblePop();
  bubbleGameActive = true;
  bubbleEarnedStars = 0;
  bubbleCorrectStreak = 0;
  bubbleLevel = 1;
  bubblesPoppedInLevel = 0;

  document.getElementById('bubble-earned-stars').textContent = bubbleEarnedStars;
  document.getElementById('bubble-level-display').textContent = `Level ${bubbleLevel}/5`;

  const canvas = document.getElementById('bubble-canvas');
  canvas.querySelectorAll('.bubble').forEach(b => b.remove());
  BUBBLES_ON_SCREEN.length = 0;

  chooseNextBubbleTarget();

  document.getElementById('bubble-back-btn').onclick = () => {
    stopGameBubblePop();
    APP.navigateTo('screen-game-selection');
  };

  if (bubbleSpawnTimer) clearInterval(bubbleSpawnTimer);
  let spawnInterval = 2200;
  if (STATE.difficulty === 'easy') spawnInterval = 2400;
  else if (STATE.difficulty === 'medium') spawnInterval = 1800;
  else if (STATE.difficulty === 'hard') spawnInterval = 1200;
  bubbleSpawnTimer = setInterval(spawnBubble, spawnInterval);

  safeSetTimeout(spawnBubble, 100);
  safeSetTimeout(spawnBubble, 800);
  safeSetTimeout(spawnBubble, 1500);

  bubbleAnimFrameId = requestAnimationFrame(updateBubblePhysics);
}

function chooseNextBubbleTarget() {
  const activePool = getActiveWordPool();
  if (activePool.length === 0) return;
  
  const weightedList = [];
  activePool.forEach(w => {
    const status = STATE.getWordStatus(w);
    if (status === 'new') weightedList.push(w, w);
    else if (status === 'learning') weightedList.push(w, w, w);
    else weightedList.push(w);
  });

  const nextWord = weightedList[Math.floor(Math.random() * weightedList.length)];
  bubbleTargetWord = nextWord;
  document.getElementById('bubble-target-word').textContent = getDisplayTargetWord(nextWord);
  
  speakBubbleTarget();

  const repBtn = document.getElementById('bubble-repeat-btn');
  if (repBtn) {
    repBtn.onclick = speakBubbleTarget;
  }
}

function speakBubbleTarget() {
  if (bubbleTargetWord) {
    SPEECH.speak(`Pop the bubble: ${bubbleTargetWord}`);
  }
}

function spawnBubble() {
  if (!bubbleGameActive) return;
  
  const activePool = getActiveWordPool();
  if (activePool.length === 0) return;

  const canvas = document.getElementById('bubble-canvas');
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  
  let wordVal = '';
  let targetChance = 0.35;
  if (STATE.difficulty === 'easy') targetChance = 0.40;
  else if (STATE.difficulty === 'medium') targetChance = 0.30;
  else if (STATE.difficulty === 'hard') targetChance = 0.20;

  if (Math.random() < targetChance) {
    wordVal = bubbleTargetWord;
  } else {
    wordVal = activePool[Math.floor(Math.random() * activePool.length)];
  }

  bubble.textContent = wordVal;
  
  const size = Math.floor(Math.random() * 30) + 75;
  bubble.style.width = `${size}px`;
  bubble.style.height = `${size}px`;
  bubble.style.fontSize = `${Math.floor(size * 0.22)}px`;
  
  const canvasWidth = canvas.clientWidth || 800;
  const leftX = Math.random() * (canvasWidth - size - 40) + 20;
  bubble.style.left = `${leftX}px`;
  bubble.style.bottom = `-${size}px`;
  
  let speed = Math.random() * 1.2 + 0.8;
  if (STATE.difficulty === 'easy') {
    speed = Math.random() * 1.0 + 0.7;
  } else if (STATE.difficulty === 'medium') {
    speed = Math.random() * 1.4 + 1.0;
  } else if (STATE.difficulty === 'hard') {
    speed = Math.random() * 2.0 + 1.4;
  }
  
  bubble.addEventListener('click', () => handleBubbleClick(bubble, wordVal, speed));
  
  canvas.appendChild(bubble);
  BUBBLES_ON_SCREEN.push({
    el: bubble,
    bottom: -size,
    size: size,
    speed: speed,
    word: wordVal
  });
}

function updateBubblePhysics() {
  if (!bubbleGameActive) return;

  for (let i = BUBBLES_ON_SCREEN.length - 1; i >= 0; i--) {
    const b = BUBBLES_ON_SCREEN[i];
    b.bottom += b.speed;
    b.el.style.bottom = `${b.bottom}px`;
    
    const canvasHeight = document.getElementById('bubble-canvas').clientHeight || 500;
    if (b.bottom > canvasHeight) {
      b.el.remove();
      BUBBLES_ON_SCREEN.splice(i, 1);
    }
  }

  bubbleAnimFrameId = requestAnimationFrame(updateBubblePhysics);
}

function handleBubbleClick(bubbleEl, wordVal, speed) {
  if (bubbleEl.dataset.popped) return;
  bubbleEl.dataset.popped = 'true';

  SOUNDS.playPop();
  
  const isCorrect = (wordVal === bubbleTargetWord);
  STATE.recordAnswer(bubbleTargetWord, isCorrect);
  
  bubbleEl.classList.add('popped');
  safeSetTimeout(() => bubbleEl.remove(), 200);

  const trackIdx = BUBBLES_ON_SCREEN.findIndex(b => b.el === bubbleEl);
  if (trackIdx !== -1) {
    BUBBLES_ON_SCREEN.splice(trackIdx, 1);
  }

  if (isCorrect) {
    bubbleEarnedStars++;
    bubbleCorrectStreak++;
    bubblesPoppedInLevel++;
    document.getElementById('bubble-earned-stars').textContent = bubbleEarnedStars;
    
    STATE.stars++;
    STATE.save();
    APP.updateStarsUI();
    
    if (bubblesPoppedInLevel >= 5) {
      if (bubbleLevel < 5) {
        bubbleLevel++;
        bubblesPoppedInLevel = 0;
        document.getElementById('bubble-level-display').textContent = `Level ${bubbleLevel}/5`;
        SOUNDS.playFanfare();
        showToast(`🎉 Level ${bubbleLevel - 1} Complete! +5 Bonus Stars ⭐`);
        STATE.stars += 5;
        STATE.save();
        APP.updateStarsUI();
      } else {
        stopGameBubblePop();
        SOUNDS.playFanfare();
        STATE.stars += 10;
        STATE.save();
        APP.updateStarsUI();
        SPEECH.speak(`Hooray! You completed all 5 levels of Bubble Pop! You earned 10 bonus stars!`);
        showToast("🏆 You completed all 5 levels! +10 Bonus Stars! 🌟");
        safeSetTimeout(() => {
          APP.navigateTo('screen-game-selection');
        }, 3000);
        return;
      }
    } else if (bubbleCorrectStreak % 3 === 0) {
      SOUNDS.playChime();
      showToast(`${bubbleCorrectStreak} Correct Words in a row! ⭐`);
    }

    chooseNextBubbleTarget();
  } else {
    bubbleCorrectStreak = 0;
    SOUNDS.playError();
    safeSetTimeout(() => {
      speakBubbleTarget();
    }, 500);
  }
}

function stopGameBubblePop() {
  bubbleGameActive = false;
  if (bubbleSpawnTimer) {
    clearInterval(bubbleSpawnTimer);
    bubbleSpawnTimer = null;
  }
  if (bubbleAnimFrameId) {
    cancelAnimationFrame(bubbleAnimFrameId);
    bubbleAnimFrameId = null;
  }
  BUBBLES_ON_SCREEN.forEach(b => b.el.remove());
  BUBBLES_ON_SCREEN.length = 0;
}

// 9. SAFARI PATH GAME ENGINE
let safariTargetWord = '';
let safariLevelIndex = 0;
let safariEarnedStars = 0;

function startGameSafari() {
  safariLevelIndex = 0;
  safariEarnedStars = 0;
  document.getElementById('safari-earned-stars').textContent = safariEarnedStars;

  const char = document.getElementById('safari-character');
  char.style.left = '5%';
  char.style.bottom = '12%';
  char.classList.remove('jumping');

  document.getElementById('safari-back-btn').onclick = () => {
    APP.navigateTo('screen-game-selection');
  };

  const chest = document.getElementById('safari-treasure');
  chest.className = 'treasure-chest';
  chest.textContent = '🎁';
  chest.onclick = null;

  generateSafariRound();
}

function generateSafariRound() {
  const activePool = getActiveWordPool();
  let stoneCount = 3;
  if (STATE.difficulty === 'medium') stoneCount = 4;
  else if (STATE.difficulty === 'hard') stoneCount = 5;

  if (activePool.length < stoneCount) return;

  const stonesRow = document.getElementById('safari-stones-row');
  stonesRow.className = `safari-stones-container stones-${stoneCount}`;
  stonesRow.innerHTML = '';

  const targetWord = activePool[Math.floor(Math.random() * activePool.length)];
  safariTargetWord = targetWord;
  document.getElementById('safari-target-word').textContent = getDisplayTargetWord(targetWord);

  const distractors = activePool.filter(w => w !== targetWord).sort(() => 0.5 - Math.random()).slice(0, stoneCount - 1);
  const words = [targetWord, ...distractors].sort(() => 0.5 - Math.random());

  words.forEach((word) => {
    const col = document.createElement('div');
    col.className = 'stone-column';

    const stone = document.createElement('button');
    stone.className = 'stone-btn';
    stone.textContent = word;
    stone.addEventListener('click', () => handleSafariStoneChoice(stone, word));
    
    col.appendChild(stone);
    stonesRow.appendChild(col);
  });

  setTimeout(() => {
    speakSafariTarget();
  }, 400);

  const repBtn = document.getElementById('safari-repeat-btn');
  const newBtn = repBtn.cloneNode(true);
  repBtn.replaceWith(newBtn);
  newBtn.addEventListener('click', speakSafariTarget);
}

function speakSafariTarget() {
  SPEECH.speak(`Help Leo jump on: ${safariTargetWord}`);
}

function handleSafariStoneChoice(stoneEl, wordVal) {
  if (stoneEl.dataset.answered) return;
  stoneEl.dataset.answered = 'true';

  const stones = document.querySelectorAll('.stone-btn');
  const isCorrect = (wordVal === safariTargetWord);
  
  STATE.recordAnswer(safariTargetWord, isCorrect);

  if (isCorrect) {
    stones.forEach(s => s.style.pointerEvents = 'none');
    stoneEl.classList.add('correct');
    
    const char = document.getElementById('safari-character');
    char.classList.add('jumping');
    
    const rect = stoneEl.getBoundingClientRect();
    const parentRect = document.getElementById('safari-canvas').getBoundingClientRect();
    const relativeLeftPct = parentRect.width > 0 ? ((rect.left - parentRect.left + (rect.width / 2) - 40) / parentRect.width) * 100 : 50;
    
    safeSetTimeout(() => {
      char.style.left = `${Math.max(2, Math.min(85, relativeLeftPct))}%`;
      char.style.bottom = '42%';
    }, 100);

    SOUNDS.playChime();
    
    safeSetTimeout(() => {
      char.classList.remove('jumping');
      safariLevelIndex++;
      safariEarnedStars += 2;
      document.getElementById('safari-earned-stars').textContent = safariEarnedStars;
      
      STATE.stars += 2;
      STATE.save();
      APP.updateStarsUI();

      if (safariLevelIndex >= 4) {
        finishSafariGame();
      } else {
        safeSetTimeout(() => {
          char.style.left = '5%';
          char.style.bottom = '12%';
          generateSafariRound();
        }, 800);
      }
    }, 600);

  } else {
    stoneEl.classList.add('incorrect');
    SOUNDS.playError();
    safeSetTimeout(() => {
      stoneEl.dataset.answered = '';
      speakSafariTarget();
    }, 500);
  }
}

function finishSafariGame() {
  const char = document.getElementById('safari-character');
  const chest = document.getElementById('safari-treasure');
  
  char.classList.add('jumping');
  char.style.left = '82%';
  char.style.bottom = '40%';
  
  document.getElementById('safari-stones-row').innerHTML = '<div class="canvas-instructions">You reached the end! Open the treasure box!</div>';

  safeSetTimeout(() => {
    char.classList.remove('jumping');
    SOUNDS.playFanfare();
    SPEECH.speak("Hooray! You crossed the river! Click the box to open your prize!");
    
    chest.onclick = () => {
      chest.textContent = '🔓✨';
      chest.classList.add('open');
      
      STATE.stars += 10;
      safariEarnedStars += 10;
      document.getElementById('safari-earned-stars').textContent = safariEarnedStars;
      STATE.save();
      APP.updateStarsUI();
      
      SOUNDS.playChime();
      showToast("+10 Bonus Stars Chest! 🌟");
      chest.onclick = null;
      
      SPEECH.speak("Incredible job! Go play again or custom create in the Sticker Scene!");
      
      safeSetTimeout(() => {
        APP.navigateTo('screen-game-selection');
      }, 3500);
    };
  }, 600);
}

// 10. UFO SPACE BEAM GAME ENGINE
let ufoGameActive = false;
let ufoTargetWord = '';
let ufoRoundIndex = 0;
let ufoEarnedStars = 0;

function startGameUFOBeam() {
  ufoGameActive = true;
  ufoRoundIndex = 1;
  ufoEarnedStars = 0;
  document.getElementById('ufo-earned-stars').textContent = ufoEarnedStars;
  document.getElementById('ufo-level-display').textContent = `Round 1/5`;

  document.getElementById('ufo-back-btn').onclick = () => {
    ufoGameActive = false;
    APP.navigateTo('screen-game-selection');
  };

  generateUFORound();
}

function generateUFORound() {
  if (!ufoGameActive) return;
  const activePool = getActiveWordPool();
  let crystalCount = 3;
  if (STATE.difficulty === 'medium') crystalCount = 4;
  else if (STATE.difficulty === 'hard') crystalCount = 5;

  if (activePool.length < crystalCount) return;

  const container = document.getElementById('ufo-crystals-container');
  container.innerHTML = '';
  const ray = document.getElementById('ufo-beam-ray');
  ray.classList.remove('active');

  const targetWord = activePool[Math.floor(Math.random() * activePool.length)];
  ufoTargetWord = targetWord;
  document.getElementById('ufo-target-word').textContent = getDisplayTargetWord(targetWord);

  const distractors = activePool.filter(w => w !== targetWord).sort(() => 0.5 - Math.random()).slice(0, crystalCount - 1);
  const words = [targetWord, ...distractors].sort(() => 0.5 - Math.random());

  words.forEach(word => {
    const crystal = document.createElement('div');
    crystal.className = 'ufo-crystal';
    crystal.textContent = word;
    crystal.addEventListener('click', () => handleUFOCrystalChoice(crystal, word));
    container.appendChild(crystal);
  });

  safeSetTimeout(() => speakUFOTarget(), 400);

  const repBtn = document.getElementById('ufo-repeat-btn');
  const newBtn = repBtn.cloneNode(true);
  repBtn.replaceWith(newBtn);
  newBtn.addEventListener('click', speakUFOTarget);
}

function speakUFOTarget() {
  SPEECH.speak(`Beam up the word: ${ufoTargetWord}`);
}

function handleUFOCrystalChoice(crystalEl, wordVal) {
  if (crystalEl.dataset.answered) return;
  crystalEl.dataset.answered = 'true';

  const crystals = document.querySelectorAll('.ufo-crystal');
  const isCorrect = (wordVal === ufoTargetWord);
  STATE.recordAnswer(ufoTargetWord, isCorrect);

  if (isCorrect) {
    crystals.forEach(c => c.style.pointerEvents = 'none');
    
    const ray = document.getElementById('ufo-beam-ray');
    ray.classList.add('active');
    crystalEl.classList.add('beamed');

    SOUNDS.playChime();
    ufoEarnedStars += 2;
    STATE.stars += 2;
    STATE.save();
    APP.updateStarsUI();
    document.getElementById('ufo-earned-stars').textContent = ufoEarnedStars;

    safeSetTimeout(() => {
      ray.classList.remove('active');
      if (ufoRoundIndex < 5) {
        ufoRoundIndex++;
        document.getElementById('ufo-level-display').textContent = `Round ${ufoRoundIndex}/5`;
        generateUFORound();
      } else {
        SOUNDS.playFanfare();
        STATE.stars += 10;
        STATE.save();
        APP.updateStarsUI();
        SPEECH.speak("Cosmic victory! You beamed up all 5 space crystals!");
        showToast("🛸 UFO Mission Complete! +10 Bonus Stars! 🌟");
        safeSetTimeout(() => APP.navigateTo('screen-game-selection'), 3000);
      }
    }, 1000);
  } else {
    SOUNDS.playError();
    crystalEl.style.opacity = '0.4';
    safeSetTimeout(() => {
      crystalEl.dataset.answered = '';
      speakUFOTarget();
    }, 500);
  }
}

// 11. SIGHT WORD MEMORY MATCH ENGINE
let memoryFlippedCards = [];
let memoryMatchedPairs = 0;
let memoryEarnedStars = 0;

function startGameMemoryMatch() {
  memoryFlippedCards = [];
  memoryMatchedPairs = 0;
  memoryEarnedStars = 0;
  document.getElementById('memory-earned-stars').textContent = memoryEarnedStars;
  document.getElementById('memory-matches-display').textContent = `Pairs Found: 0/4`;

  document.getElementById('memory-back-btn').onclick = () => {
    APP.navigateTo('screen-game-selection');
  };

  loadMemoryBoard();
}

function loadMemoryBoard() {
  const activePool = getActiveWordPool();
  if (activePool.length < 4) return;

  const board = document.getElementById('memory-board');
  board.innerHTML = '';

  const selectedWords = [...activePool].sort(() => 0.5 - Math.random()).slice(0, 4);
  const deck = [...selectedWords, ...selectedWords].sort(() => 0.5 - Math.random());

  deck.forEach((word) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.innerHTML = `
      <div class="memory-card-inner">
        <div class="memory-card-front">❓</div>
        <div class="memory-card-back">${word}</div>
      </div>
    `;

    card.addEventListener('click', () => handleMemoryCardClick(card, word));
    board.appendChild(card);
  });

  SPEECH.speak("Find matching sight word pairs!");
}

function handleMemoryCardClick(cardEl, word) {
  if (cardEl.classList.contains('flipped') || cardEl.classList.contains('matched') || memoryFlippedCards.length >= 2) {
    return;
  }

  cardEl.classList.add('flipped');
  SPEECH.speak(word);
  memoryFlippedCards.push({ el: cardEl, word: word });

  if (memoryFlippedCards.length === 2) {
    const [c1, c2] = memoryFlippedCards;
    if (c1.word === c2.word) {
      SOUNDS.playChime();
      c1.el.classList.add('matched');
      c2.el.classList.add('matched');
      memoryFlippedCards = [];
      memoryMatchedPairs++;
      memoryEarnedStars += 2;
      STATE.stars += 2;
      STATE.save();
      APP.updateStarsUI();

      document.getElementById('memory-earned-stars').textContent = memoryEarnedStars;
      document.getElementById('memory-matches-display').textContent = `Pairs Found: ${memoryMatchedPairs}/4`;

      STATE.recordAnswer(word, true);

      if (memoryMatchedPairs >= 4) {
        safeSetTimeout(() => {
          SOUNDS.playFanfare();
          STATE.stars += 10;
          STATE.save();
          APP.updateStarsUI();
          SPEECH.speak("Super Memory! You matched all pairs!");
          showToast("🃏 Memory Master! +10 Bonus Stars! 🌟");
          safeSetTimeout(() => APP.navigateTo('screen-game-selection'), 3000);
        }, 600);
      }
    } else {
      SOUNDS.playError();
      safeSetTimeout(() => {
        c1.el.classList.remove('flipped');
        c2.el.classList.remove('flipped');
        memoryFlippedCards = [];
      }, 1100);
    }
  }
}

// 12. DINO EGG HATCH GAME ENGINE
let dinoTargetWord = '';
let dinoHatchedCount = 0;
let dinoEarnedStars = 0;

function startGameDinoHatch() {
  dinoHatchedCount = 0;
  dinoEarnedStars = 0;
  document.getElementById('dino-earned-stars').textContent = dinoEarnedStars;
  document.getElementById('dino-level-display').textContent = `Hatched: 0/5`;

  document.getElementById('dino-back-btn').onclick = () => {
    APP.navigateTo('screen-game-selection');
  };

  generateDinoRound();
}

function generateDinoRound() {
  const activePool = getActiveWordPool();
  let eggCount = 3;
  if (STATE.difficulty === 'medium') eggCount = 4;
  else if (STATE.difficulty === 'hard') eggCount = 5;

  if (activePool.length < eggCount) return;

  const container = document.getElementById('dino-eggs-row');
  container.innerHTML = '';

  const targetWord = activePool[Math.floor(Math.random() * activePool.length)];
  dinoTargetWord = targetWord;
  document.getElementById('dino-target-word').textContent = getDisplayTargetWord(targetWord);

  const distractors = activePool.filter(w => w !== targetWord).sort(() => 0.5 - Math.random()).slice(0, eggCount - 1);
  const words = [targetWord, ...distractors].sort(() => 0.5 - Math.random());

  words.forEach(word => {
    const egg = document.createElement('div');
    egg.className = 'dino-egg';
    egg.textContent = word;
    egg.addEventListener('click', () => handleDinoEggChoice(egg, word));
    container.appendChild(egg);
  });

  safeSetTimeout(() => speakDinoTarget(), 400);

  const repBtn = document.getElementById('dino-repeat-btn');
  const newBtn = repBtn.cloneNode(true);
  repBtn.replaceWith(newBtn);
  newBtn.addEventListener('click', speakDinoTarget);
}

function speakDinoTarget() {
  SPEECH.speak(`Find and hatch: ${dinoTargetWord}`);
}

function handleDinoEggChoice(eggEl, wordVal) {
  if (eggEl.dataset.answered) return;
  eggEl.dataset.answered = 'true';

  const eggs = document.querySelectorAll('.dino-egg');
  const isCorrect = (wordVal === dinoTargetWord);
  STATE.recordAnswer(dinoTargetWord, isCorrect);

  if (isCorrect) {
    eggs.forEach(e => e.style.pointerEvents = 'none');
    SOUNDS.playPop();

    eggEl.classList.add('hatched');
    const dinos = ['🦖', '🦕', '🐊', '🐢'];
    const cuteDino = dinos[Math.floor(Math.random() * dinos.length)];
    eggEl.innerHTML = `<div class="baby-dino-hatched">${cuteDino}</div>`;

    SOUNDS.playChime();
    dinoHatchedCount++;
    dinoEarnedStars += 2;
    STATE.stars += 2;
    STATE.save();
    APP.updateStarsUI();

    document.getElementById('dino-earned-stars').textContent = dinoEarnedStars;
    document.getElementById('dino-level-display').textContent = `Hatched: ${dinoHatchedCount}/5`;

    safeSetTimeout(() => {
      if (dinoHatchedCount < 5) {
        generateDinoRound();
      } else {
        SOUNDS.playFanfare();
        STATE.stars += 10;
        STATE.save();
        APP.updateStarsUI();
        SPEECH.speak("Roar! Fantastic job! You hatched 5 baby dinosaurs!");
        showToast("🥚 Jurassic Champion! +10 Bonus Stars! 🌟");
        safeSetTimeout(() => APP.navigateTo('screen-game-selection'), 3000);
      }
    }, 1200);
  } else {
    SOUNDS.playError();
    eggEl.style.opacity = '0.4';
    safeSetTimeout(() => {
      eggEl.dataset.answered = '';
      speakDinoTarget();
    }, 500);
  }
}

// 13. STICKER SCENE CREATOR PIPELINE
let activeScene = 'space';
let selectedStickerElement = null;

function setupStickersScreen() {
  document.getElementById('stickers-back-btn').onclick = () => {
    APP.navigateTo('screen-game-selection');
  };

  const sceneSel = document.getElementById('scene-selector');
  sceneSel.value = activeScene;
  updateStickersWorkspaceBackground();
  
  sceneSel.onchange = (e) => {
    activeScene = e.target.value;
    updateStickersWorkspaceBackground();
    loadPlacedStickers();
  };

  document.getElementById('clear-scene-btn').onclick = () => {
    if (confirm("Do you want to clear all stickers from this scene?")) {
      STATE.placedStickers[activeScene] = [];
      STATE.save();
      loadPlacedStickers();
    }
  };

  const tabBuy = document.getElementById('tab-buy');
  const tabMy = document.getElementById('tab-my');
  const shelfBuy = document.getElementById('shelf-buy-stickers');
  const shelfMy = document.getElementById('shelf-my-stickers');

  tabBuy.onclick = () => {
    tabBuy.classList.add('active');
    tabMy.classList.remove('active');
    shelfBuy.classList.add('active');
    shelfMy.classList.remove('active');
  };

  tabMy.onclick = () => {
    tabMy.classList.add('active');
    tabBuy.classList.remove('active');
    shelfMy.classList.add('active');
    shelfBuy.classList.remove('active');
  };

  renderStickerShopShelf();
  renderStickerOwnedShelf();
  loadPlacedStickers();

  document.getElementById('stickers-canvas').addEventListener('pointerdown', (e) => {
    if (e.target.id === 'stickers-canvas' || e.target.id === 'canvas-empty-hint') {
      deselectSticker();
    }
  });
}

function updateStickersWorkspaceBackground() {
  const canvas = document.getElementById('stickers-canvas');
  canvas.className = `stickers-canvas ${activeScene}`;
}

function renderStickerShopShelf() {
  const shelf = document.getElementById('shelf-buy-stickers');
  shelf.innerHTML = '';

  STICKER_DATABASE.forEach(sticker => {
    const isOwned = STATE.ownedStickers.includes(sticker.id);
    const item = document.createElement('div');
    item.className = 'sticker-item';
    
    if (isOwned) {
      item.classList.add('disabled');
    }

    item.innerHTML = `
      <span class="tier-badge tier-${sticker.tier}">${sticker.tier}</span>
      <div class="sticker-item-icon">${sticker.emoji}</div>
      <div class="sticker-cost">${isOwned ? 'Owned' : `${sticker.cost} ⭐`}</div>
    `;

    if (!isOwned) {
      item.addEventListener('click', () => buySticker(sticker));
    }
    
    shelf.appendChild(item);
  });
}

function renderStickerOwnedShelf() {
  const shelf = document.getElementById('shelf-my-stickers');
  shelf.innerHTML = '';

  // Get owned stickers list
  const ownedList = STICKER_DATABASE.filter(s => STATE.ownedStickers.includes(s.id));
  
  if (ownedList.length === 0) {
    shelf.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 20px;">Buy some stickers with your stars!</div>';
    return;
  }

  ownedList.forEach(sticker => {
    const item = document.createElement('div');
    item.className = 'sticker-item';
    item.innerHTML = `
      <div class="sticker-item-icon">${sticker.emoji}</div>
      <div class="sticker-owned-label">Drag Me</div>
    `;

    // Implement double-tap/click to drop on scene, or dragging
    item.addEventListener('click', () => {
      // Spawn directly in the center of the canvas
      addStickerToCanvas(sticker.id, 100, 100, 1.0, 0);
    });

    shelf.appendChild(item);
  });
}

function buySticker(sticker) {
  if (STATE.stars >= sticker.cost) {
    STATE.stars -= sticker.cost;
    STATE.ownedStickers.push(sticker.id);
    STATE.save();
    APP.updateStarsUI();
    SOUNDS.playChime();
    showToast(`Unlocked ${sticker.name}! 🎨`);
    
    // Refresh
    renderStickerShopShelf();
    renderStickerOwnedShelf();
  } else {
    SOUNDS.playError();
    showToast("Need more stars! Play games to earn stars! ⭐");
  }
}

function addStickerToCanvas(stickerId, x, y, scale = 1, rotate = 0) {
  const sticker = STICKER_DATABASE.find(s => s.id === stickerId);
  if (!sticker) return;

  const canvas = document.getElementById('stickers-canvas');
  
  // Hide empty text hint
  const hint = document.getElementById('canvas-empty-hint');
  if (hint) hint.classList.add('hide');

  const el = document.createElement('div');
  el.className = 'canvas-sticker';
  el.dataset.stickerId = stickerId;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.innerHTML = `<span style="font-size: 55px;">${sticker.emoji}</span>`;
  
  // Transform scale/rotation properties
  el.dataset.scale = scale;
  el.dataset.rotate = rotate;
  applyStickerTransform(el);

  canvas.appendChild(el);
  
  // Save placement immediately
  saveStickersCoords();

  // Make interactive
  initStickerInteractions(el);
  
  // Select it
  selectSticker(el);
}

function applyStickerTransform(el) {
  const scale = el.dataset.scale || 1;
  const rotate = el.dataset.rotate || 0;
  el.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
}

function selectSticker(el) {
  deselectSticker();
  
  selectedStickerElement = el;
  el.classList.add('selected');

  // Append control indicators (Delete & Rotate)
  const delBtn = document.createElement('div');
  delBtn.className = 'sticker-control sticker-delete-btn';
  delBtn.textContent = '❌';
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    el.remove();
    selectedStickerElement = null;
    saveStickersCoords();
    
    // Check if canvas empty
    const canvas = document.getElementById('stickers-canvas');
    if (canvas.querySelectorAll('.canvas-sticker').length === 0) {
      document.getElementById('canvas-empty-hint').classList.remove('hide');
    }
  });

  const rotBtn = document.createElement('div');
  rotBtn.className = 'sticker-control sticker-rotate-btn';
  rotBtn.textContent = '🔄';
  
  // Click cycles rotation
  rotBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    let r = parseInt(el.dataset.rotate || 0, 10) + 45;
    if (r >= 360) r = 0;
    el.dataset.rotate = r;
    applyStickerTransform(el);
    saveStickersCoords();
  });

  el.appendChild(delBtn);
  el.appendChild(rotBtn);
}

function deselectSticker() {
  if (selectedStickerElement) {
    selectedStickerElement.classList.remove('selected');
    selectedStickerElement.querySelectorAll('.sticker-control').forEach(ctrl => ctrl.remove());
    selectedStickerElement = null;
  }
}

function initStickerInteractions(el) {
  let isDragging = false;
  let startX = 0, startY = 0;
  let elemX = 0, elemY = 0;

  el.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    selectSticker(el);
    
    isDragging = true;
    el.style.zIndex = '100';
    
    const parentRect = document.getElementById('stickers-canvas').getBoundingClientRect();
    
    startX = e.clientX;
    startY = e.clientY;
    
    elemX = el.offsetLeft;
    elemY = el.offsetTop;
    
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    e.stopPropagation();
    
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    
    const canvas = document.getElementById('stickers-canvas');
    const maxX = canvas.clientWidth - el.offsetWidth;
    const maxY = canvas.clientHeight - el.offsetHeight;
    
    let nextX = elemX + dx;
    let nextY = elemY + dy;
    
    // Bound clamps
    nextX = Math.max(0, Math.min(nextX, maxX));
    nextY = Math.max(0, Math.min(nextY, maxY));
    
    el.style.left = `${nextX}px`;
    el.style.top = `${nextY}px`;
  });

  const stopDrag = (e) => {
    if (isDragging) {
      isDragging = false;
      el.style.zIndex = '10';
      el.releasePointerCapture(e.pointerId);
      saveStickersCoords();
    }
  };

  el.addEventListener('pointerup', stopDrag);
  el.addEventListener('pointercancel', stopDrag);
}

function saveStickersCoords() {
  const canvas = document.getElementById('stickers-canvas');
  const stickers = canvas.querySelectorAll('.canvas-sticker');
  const savedList = [];
  
  stickers.forEach(s => {
    savedList.push({
      id: s.dataset.stickerId,
      x: s.offsetLeft,
      y: s.offsetTop,
      scale: s.dataset.scale || 1,
      rotate: s.dataset.rotate || 0
    });
  });

  STATE.placedStickers[activeScene] = savedList;
  STATE.save();
}

function loadPlacedStickers() {
  const canvas = document.getElementById('stickers-canvas');
  // Clear currently loaded stickers
  canvas.querySelectorAll('.canvas-sticker').forEach(s => s.remove());

  const savedList = STATE.placedStickers[activeScene] || [];
  const hint = document.getElementById('canvas-empty-hint');
  
  if (savedList.length === 0) {
    if (hint) hint.classList.remove('hide');
    return;
  }

  if (hint) hint.classList.add('hide');

  savedList.forEach(stickerData => {
    addStickerToCanvas(stickerData.id, stickerData.x, stickerData.y, stickerData.scale, stickerData.rotate);
  });
  
  // De-select immediately after loader
  deselectSticker();
}


// 11. GENERAL UTILITIES
function getActiveWordPool(includeDisabled = false) {
  const key = STATE.activeListKey;
  const list = WORD_LISTS[key] || WORD_LISTS['kindergarten-easy'];
  if (includeDisabled) return list;
  // Exclude words that are blocked by parent
  const filtered = list.filter(w => !STATE.disabledWords[w]);
  if (filtered.length < 5) {
    // Return full list if disabled list leaves fewer than 5 words to prevent game breaks
    return list;
  }
  return filtered;
}
