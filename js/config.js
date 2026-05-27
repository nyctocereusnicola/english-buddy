// ============================================================
// English Buddy - Configuration
// ============================================================

const CONFIG = {
  // === 多 AI 引擎（国内可用，按需切换） ===
  AI_DEFAULT_PROVIDER: 'deepseek',

  AI_PROVIDERS: {
    deepseek: {
      name: 'DeepSeek',
      baseURL: 'https://api.deepseek.com',
      model: 'deepseek-chat',
      type: 'openai',
      keyPrefix: 'sk-',
      getKeyUrl: 'https://platform.deepseek.com/api_keys',
      desc: '性价比高，中英文均衡'
    },
    qwen: {
      name: '通义千问',
      baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
      model: 'qwen-plus',
      type: 'openai',
      keyPrefix: 'sk-',
      getKeyUrl: 'https://dashscope.console.aliyun.com/apiKey',
      desc: '阿里出品，英文地道'
    },
    zhipu: {
      name: '智谱GLM',
      baseURL: 'https://open.bigmodel.cn/api/paas/v4',
      model: 'glm-4-flash',
      type: 'openai',
      keyPrefix: '',
      getKeyUrl: 'https://open.bigmodel.cn/usercenter/apikeys',
      desc: '清华系，免费额度足'
    },
    gemini: {
      name: 'Gemini',
      baseURL: 'https://generativelanguage.googleapis.com/v1beta/models/',
      model: 'gemini-2.0-flash',
      type: 'gemini',
      keyPrefix: 'AIza',
      getKeyUrl: 'https://aistudio.google.com/apikey',
      desc: 'Google 官方，需翻墙'
    }
  },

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
