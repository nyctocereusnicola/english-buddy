// ============================================================
// English Buddy - Main Application
// ============================================================

class App {
  constructor() {
    this.state = {
      initialized: false,
      apiConfigured: false,
      todaySession: null,
      currentWords: [],     // words being learned now
      currentWordIndex: 0,
      isReviewMode: false,
      shadowSentences: [],
      shadowIndex: 0,
      translateMode: 'quick',
      translateDirection: 'zh2en'
    };
  }

  async init() {
    await storage.init();
    await ai.init();
    this.state.apiConfigured = ai.hasKey();
    this.state.initialized = true;

    // Load today's session
    this.state.todaySession = await storage.getTodaySession();
    if (!this.state.todaySession) {
      this.state.todaySession = {
        date: new Date().toISOString().slice(0, 10),
        newWords: [],
        reviews: [],
        shadowDone: false,
        completed: false
      };
    }

    // Bind bottom nav
    document.querySelectorAll('.nav-item').forEach((item) => {
      item.addEventListener('click', () => {
        const screen = item.dataset.screen;
        if (screen === 'home') this.showHome();
        else if (screen === 'learn') {
          this.state.isReviewMode = false;
          this.state.currentWords = [];
          this.startNewWords();
        }
        else if (screen === 'shadow') this.startShadowReading();
        else if (screen === 'translate') this.showTranslation();
        else if (screen === 'settings') this.showSettings();
      });
    });

    // Bind UI events
    this.bindEvents();

    // Show appropriate screen
    if (this.state.apiConfigured) {
      ui.updateApiKeyStatus(true);
      await this.showHome();
    } else {
      ui.renderSetup();
      ui.showScreen('setup');
    }
  }

  bindEvents() {
    // Setup
    ui.on('setup:start', async () => {
      const key = ui.getApiKeyInput();
      const provider = ui.getAISetupProvider();
      if (key && key !== '••••••••••••••••') {
        await ai.setApiKey(key, provider);
        this.state.apiConfigured = true;
        ui.showToast(`✅ 已连接 ${ai.getProviderName()}！`);
      }
      await this.showHome();
    });

    ui.on('setup:skip', async () => {
      await this.showHome();
    });

    // Home
    ui.on('home:startReview', () => this.startReview());
    ui.on('home:startNew', () => this.startNewWords());
    ui.on('home:shadow', () => this.startShadowReading());
    ui.on('home:translate', () => this.showTranslation());
    ui.on('home:vocabList', () => this.showVocabList());
    ui.on('home:settings', () => this.showSettings());

    // Learning
    ui.on('learn:back', () => this.showHome());
    ui.on('learn:next', () => this.nextWord(true));
    ui.on('learn:review', (data) => this.handleReview(data));
    ui.on('learn:speak', (word) => this.handleLearnSpeak(word));
    ui.on('learn:speakRetry', () => {
      const word = this.state.currentWords[this.state.currentWordIndex];
      if (word) this.handleLearnSpeak(word);
    });

    // Shadow
    ui.on('shadow:back', () => this.showHome());
    ui.on('shadow:record', (sentence) => this.handleShadowRecord(sentence));
    ui.on('shadow:next', () => {
      this.state.shadowIndex++;
      ui.renderShadowReading(this.state.shadowSentences, this.state.shadowIndex);
    });
    ui.on('shadow:finish', async () => {
      this.state.todaySession.shadowDone = true;
      await storage.saveSession(this.state.todaySession);
      ui.showToast('🎉 影子跟读完成！');
      this.showHome();
    });

    // Translation
    ui.on('translate:back', () => this.showHome());
    ui.on('translate:go', () => this.handleTranslate());
    ui.on('translate:voice', () => this.handleTranslateVoice());
    ui.on('translate:swap', () => {
      this.state.translateDirection = this.state.translateDirection === 'zh2en' ? 'en2zh' : 'zh2en';
      ui.showToast(this.state.translateDirection === 'zh2en' ? '中文 → 英文' : '英文 → 中文');
    });
    ui.on('translate:modeChange', (mode) => {
      this.state.translateMode = mode;
    });

    // Vocab
    ui.on('vocab:back', () => this.showHome());
    ui.on('vocab:detail', (wordId) => this.showWordDetail(wordId));

    // Settings
    ui.on('settings:back', () => this.showHome());
    ui.on('settings:saveKey', async () => {
      const key = ui.getSettingsApiKey();
      const provider = ui.getSettingsAIProvider();
      if (key) {
        await ai.setApiKey(key, provider);
        this.state.apiConfigured = true;
        ui.showToast(`✅ 已更新 — 当前引擎: ${ai.getProviderName()}`);
      }
    });
    ui.on('settings:switchProvider', async (providerId) => {
      await ai.switchProvider(providerId);
      ui.showToast(`🔀 已切换至 ${ai.getProviderName()}`);
    });
    ui.on('settings:export', async () => {
      const data = await storage.exportAll();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `english-buddy-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      ui.showToast('✅ 数据已导出');
    });
    ui.on('settings:reset', async () => {
      for (const name of Object.values(CONFIG.STORE_NAMES)) {
        const all = await storage.getAll(name);
        for (const item of all) {
          await storage.delete(name, item.id);
        }
      }
      this.state.todaySession = {
        date: new Date().toISOString().slice(0, 10),
        newWords: [],
        reviews: [],
        shadowDone: false,
        completed: false
      };
      ui.showToast('🔄 数据已重置');
      this.showHome();
    });
    ui.on('settings:newWords', (val) => {
      CONFIG.NEW_WORDS_PER_DAY = val;
      storage.saveSetting('new_words_per_day', val);
      ui.showToast(`每日新词设为 ${val} 个`);
    });
    ui.on('settings:speed', (val) => {
      CONFIG.SPEECH_RATE = val;
      storage.saveSetting('speech_rate', val);
    });
  }

  // ========== Navigation ==========
  async showHome() {
    const stats = await srs.getStats();
    ui.renderHome(stats, this.state.todaySession);
    ui.showScreen('home');
  }

  // ========== Review ==========
  async startReview() {
    const dueWords = await srs.getDueReviews();
    if (dueWords.length === 0) {
      ui.showToast('没有需要复习的词汇');
      return;
    }
    const limit = Math.min(dueWords.length, CONFIG.REVIEW_MAX_PER_SESSION);
    const toReview = dueWords.slice(0, limit);

    this.state.currentWords = toReview.map((r) => {
      const vocab = VOCAB_DATA.find((v) => v.id === r.wordId);
      return { ...vocab, srsEntry: r };
    });
    this.state.currentWordIndex = 0;
    this.state.isReviewMode = true;

    this.renderCurrentWord();
    ui.showScreen('learn');
  }

  // ========== New Words ==========
  async startNewWords() {
    const newWords = await srs.getNewWords(CONFIG.NEW_WORDS_PER_DAY);
    if (newWords.length === 0) {
      ui.showToast('🎉 你已经学完了所有预设词汇！试试用 AI 扩展更多词汇。');
      return;
    }
    this.state.currentWords = newWords;
    this.state.currentWordIndex = 0;
    this.state.isReviewMode = false;

    this.renderCurrentWord();
    ui.showScreen('learn');
  }

  renderCurrentWord() {
    const word = this.state.currentWords[this.state.currentWordIndex];
    if (!word) return;
    ui.renderWordLearning(word, this.state.isReviewMode, {
      current: this.state.currentWordIndex + 1,
      total: this.state.currentWords.length
    });
  }

  async nextWord(wasLearned) {
    if (wasLearned && !this.state.isReviewMode) {
      const word = this.state.currentWords[this.state.currentWordIndex];
      const entry = srs.initEntry(word.id, word);
      srs.processReview(entry, 'good');
      await storage.saveVocabProgress(word.id, entry);
      this.state.todaySession.newWords.push(word.id);
      await storage.saveSession(this.state.todaySession);
    }

    this.state.currentWordIndex++;
    if (this.state.currentWordIndex >= this.state.currentWords.length) {
      await this.finishLearning();
      return;
    }
    this.renderCurrentWord();
  }

  async handleReview(data) {
    const word = this.state.currentWords[this.state.currentWordIndex];
    if (!word?.srsEntry) return;

    const entry = srs.processReview(word.srsEntry, data.answer);
    await storage.saveVocabProgress(word.id, entry);
    this.state.todaySession.reviews.push(word.id);
    await storage.saveSession(this.state.todaySession);

    // Show feedback briefly
    const feedback = { again: '😰', hard: '🤔', good: '😊', easy: '😎' };
    ui.showToast(`${feedback[data.answer] || ''} ${data.answer === 'again' ? '下次再试！' : '很好！'}`, 800);

    setTimeout(() => {
      this.state.currentWordIndex++;
      if (this.state.currentWordIndex >= this.state.currentWords.length) {
        this.finishLearning();
        return;
      }
      this.renderCurrentWord();
    }, 900);
  }

  async handleLearnSpeak(word) {
    // Play the first example sentence
    const sentence = word.examples?.[0] || word.word;
    await speech.speakForShadow(sentence);

    // Start listening (may not work in China due to Google block)
    speech.start({
      onResult: (userText) => {
        if (userText === '__RECOGNITION_UNAVAILABLE__') {
          ui.showSpeakUnavailable(sentence);
        } else {
          const comparison = speech.compareSpeech(userText, sentence);
          ui.showSpeakResult(comparison);
        }
      }
    });
  }

  async finishLearning() {
    this.state.todaySession.completed = true;
    this.state.isReviewMode = false;
    this.state.currentWords = [];
    await storage.saveSession(this.state.todaySession);

    const stats = await srs.getStats();
    ui.showToast(`🎉 学习完成！新词 ${this.state.todaySession.newWords.length} 个 · 复习 ${this.state.todaySession.reviews.length} 个`);
    this.showHome();
  }

  // ========== Shadow Reading ==========
  async startShadowReading() {
    // Generate shadow reading sentences
    let sentences;
    if (ai.hasKey()) {
      const allProgress = await storage.getAllVocabProgress();
      const knownIds = allProgress.filter((p) => p.stage > 0).map((p) => p.wordId);
      const knownWords = VOCAB_DATA.filter((w) => knownIds.includes(w.id)).map((w) => w.word);
      const aiSentences = await ai.generateShadowReading(knownWords.length > 5 ? knownWords : ['meeting', 'project', 'strategy', 'deadline', 'client']);
      if (aiSentences) {
        sentences = aiSentences.split('\n').filter((s) => s.trim());
      }
    }

    // Fallback sentences
    if (!sentences?.length) {
      sentences = [
        "We need to develop a clear brand strategy for this quarter.",
        "The client is looking for innovative marketing solutions.",
        "Let me walk you through our creative proposal.",
        "I'd like to schedule a follow-up meeting next week.",
        "Our main goal is to increase brand awareness in the market."
      ];
    }

    this.state.shadowSentences = sentences;
    this.state.shadowIndex = 0;
    ui.renderShadowReading(sentences, 0);
    ui.showScreen('shadow');
  }

  async handleShadowRecord(sentence) {
    ui.setRecordingState(true);
    speech.start({
      onResult: (userText) => {
        ui.setRecordingState(false);
        if (userText === '__RECOGNITION_UNAVAILABLE__') {
          ui.showShadowUnavailable(sentence);
        } else {
          const comparison = speech.compareSpeech(userText, sentence);
          ui.showShadowResult(comparison);
        }
      }
    });
    // Auto-stop after 5 seconds
    setTimeout(() => {
      speech.stop();
      ui.setRecordingState(false);
    }, 5000);
  }

  // ========== Translation ==========
  async showTranslation() {
    ui.renderTranslation();
    const history = await storage.getRecentTranslations();
    ui.renderHistory(history);
    ui.showScreen('translate');
  }

  async handleTranslate() {
    const text = ui.getTranslateInput();
    if (!text.trim()) {
      ui.showToast('请输入要翻译的文字');
      return;
    }

    const hasKey = ai.hasKey();
    if (!hasKey) {
      ui.showToast('⚡ 离线模式（查词库）...', 1000);
    } else {
      ui.showToast(`${ai.getProviderName()} 翻译中...`, 1500);
    }

    if (this.state.translateMode === 'quick') {
      const result = await translator.quickTranslate(text);
      if (result) {
        ui.renderTranslateResult(result, 'quick');
      } else {
        ui.showToast('❌ 未找到翻译，请尝试输入单个词或配置 AI Key');
      }
    } else {
      if (!hasKey) {
        ui.showToast('💡 学习模式需要配置 AI Key，请去设置页配置');
        return;
      }
      const result = await translator.learnTranslate(text, this.state.translateDirection);
      if (result) {
        ui.renderTranslateResult(result, 'learn');
      } else {
        ui.showToast('❌ 翻译失败，请检查网络或 API Key');
      }
    }

    // Refresh history
    const history = await storage.getRecentTranslations();
    ui.renderHistory(history);
  }

  async handleTranslateVoice() {
    if (!speech.isSupported()) {
      ui.showToast('你的浏览器不支持语音输入');
      return;
    }
    ui.showToast('🎤 正在听...', 3000);
    speech.start({
      onResult: (text) => {
        const input = document.getElementById('translate-input');
        if (input) {
          input.value = (input.value + ' ' + text).trim();
        }
        ui.showToast('✅ 已识别');
      }
    });
    setTimeout(() => speech.stop(), 5000);
  }

  // ========== Vocab List ==========
  async showVocabList() {
    const allProgress = await storage.getAllVocabProgress();
    ui.renderVocabList(allProgress);
    ui.showScreen('vocab');
  }

  showWordDetail(wordId) {
    const word = VOCAB_DATA.find((w) => w.id === wordId);
    if (!word) return;
    this.state.currentWords = [word];
    this.state.currentWordIndex = 0;
    this.state.isReviewMode = false;
    this.renderCurrentWord();
    ui.showScreen('learn');
    // Override back button behavior
    document.getElementById('btn-learn-back').onclick = () => this.showVocabList();
  }

  // ========== Settings ==========
  async showSettings() {
    ui.renderSettings();
    ui.showScreen('settings');
  }
}

// ========== Boot ==========
const app = new App();

document.addEventListener('DOMContentLoaded', () => {
  app.init().catch((e) => {
    console.error('App initialization failed:', e);
    ui.showToast('初始化失败，请刷新重试');
  });
});

// PWA registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Silently fail for local development
    });
  });
}
