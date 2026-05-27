// ============================================================
// English Buddy - Configuration
// ============================================================

const CONFIG = {
  // === AI 引擎（默认 DeepSeek，国内可用） ===
  AI_PROVIDER: 'deepseek', // 'deepseek' or 'gemini'

  // DeepSeek API（推荐，国内直接访问，免费额度）
  // 获取 Key: https://platform.deepseek.com/api_keys
  DEEPSEEK_API_KEY: '',
  DEEPSEEK_MODEL: 'deepseek-chat',
  DEEPSEEK_BASE_URL: 'https://api.deepseek.com',

  // Gemini API（备用，需翻墙）
  GEMINI_API_KEY: '',
  GEMINI_MODEL: 'gemini-2.0-flash',
  GEMINI_BASE_URL: 'https://generativelanguage.googleapis.com/v1beta/models/',

  // Learning defaults
  NEW_WORDS_PER_DAY: 5,
  REVIEW_MAX_PER_SESSION: 20,
  MAX_NEW_WORDS_TODAY: 8,

  // Spaced Repetition intervals (in days) - simplified SM-2
  SRS_INTERVALS: [1, 3, 7, 16, 35, 70],
  SRS_BONUS: 1.3,    // multiplier when answer is easy
  SRS_PENALTY: 0.5,  // multiplier when answer is hard

  // Speech
  SPEECH_RATE: 0.85,        // AI speaking speed
  SPEECH_PITCH: 1.0,
  SPEECH_LANG: 'en-US',
  RECOGNITION_LANG: 'en-US',

  // Storage keys
  DB_NAME: 'EnglishBuddyDB',
  DB_VERSION: 1,
  STORE_NAMES: {
    vocab: 'vocabulary',
    progress: 'progress',
    sessions: 'sessions',
    settings: 'settings',
    translations: 'translations'
  }
};
