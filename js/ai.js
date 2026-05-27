// ============================================================
// English Buddy - AI Integration (multi-provider)
// Supports: DeepSeek / 通义千问 / 智谱GLM / Gemini
// ============================================================

class AI {
  constructor() {
    this.apiKey = '';
    this.provider = CONFIG.AI_DEFAULT_PROVIDER;
    this.providerConfig = CONFIG.AI_PROVIDERS[this.provider];
    this.loadedKey = false;
  }

  async init() {
    // 加载之前保存的 provider 和 key
    const savedProvider = await storage.getSetting('ai_provider') || CONFIG.AI_DEFAULT_PROVIDER;
    const savedKey = await storage.getSetting('ai_api_key') || '';

    this.provider = CONFIG.AI_PROVIDERS[savedProvider] ? savedProvider : CONFIG.AI_DEFAULT_PROVIDER;
    this.providerConfig = CONFIG.AI_PROVIDERS[this.provider];
    this.apiKey = savedKey;
    this.loadedKey = !!savedKey;
    return this.loadedKey;
  }

  async setApiKey(key, provider) {
    const trimmed = key.trim();
    this.apiKey = trimmed;

    // 如果指定了 provider，用它；否则自动判断
    if (provider && CONFIG.AI_PROVIDERS[provider]) {
      this.provider = provider;
    } else if (trimmed.startsWith('AIza')) {
      this.provider = 'gemini';
    } else if (trimmed.startsWith('sk-')) {
      // sk- 开头的可能是 DeepSeek, 通义千问等，保持默认或已选
      // 不自动改 provider，让用户在下拉菜单里选
    }

    this.providerConfig = CONFIG.AI_PROVIDERS[this.provider];
    await storage.saveSetting('ai_api_key', trimmed);
    await storage.saveSetting('ai_provider', this.provider);
    this.loadedKey = !!trimmed;
  }

  /** 切换 AI 引擎 */
  async switchProvider(providerId) {
    if (!CONFIG.AI_PROVIDERS[providerId]) return false;
    this.provider = providerId;
    this.providerConfig = CONFIG.AI_PROVIDERS[providerId];
    await storage.saveSetting('ai_provider', providerId);
    return true;
  }

  hasKey() {
    return this.loadedKey;
  }

  getProviderName() {
    return this.providerConfig?.name || this.provider;
  }

  getProviderList() {
    return Object.entries(CONFIG.AI_PROVIDERS).map(([id, cfg]) => ({
      id, name: cfg.name, desc: cfg.desc, getKeyUrl: cfg.getKeyUrl
    }));
  }

  /**
   * 调用 AI API（自动适配多引擎）
   */
  async callAPI(prompt, systemInstruction) {
    if (!this.apiKey) throw new Error('API key not set');

    const cfg = this.providerConfig;
    if (cfg.type === 'gemini') {
      return this._callGemini(prompt, systemInstruction);
    } else {
      return this._callOpenAICompatible(prompt, systemInstruction);
    }
  }

  /**
   * OpenAI 兼容接口（DeepSeek / 通义千问 / 智谱 通用）
   */
  async _callOpenAICompatible(prompt, systemInstruction) {
    const cfg = this.providerConfig;
    const url = `${cfg.baseURL}/chat/completions`;

    const messages = [];
    if (systemInstruction) {
      messages.push({ role: 'system', content: systemInstruction });
    }
    messages.push({ role: 'user', content: prompt });

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model,
        messages,
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.95,
        stream: false
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      const msg = err.error?.message || `API 错误: ${response.status}`;
      if (response.status === 401) throw new Error(`${cfg.name} Key 无效，请检查后重试`);
      throw new Error(msg);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || '';
  }

  /**
   * Gemini API
   */
  async _callGemini(prompt, systemInstruction) {
    const cfg = this.providerConfig;
    const url = `${cfg.baseURL}${cfg.model}:generateContent?key=${this.apiKey}`;

    const contents = [];
    if (systemInstruction) {
      contents.push({ role: 'user', parts: [{ text: systemInstruction }] });
      contents.push({ role: 'model', parts: [{ text: 'Understood.' }] });
    }
    contents.push({ role: 'user', parts: [{ text: prompt }] });

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
          topP: 0.95
        },
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  /**
   * 生成学习对话（含已学词汇）
   */
  async generateDialogue(knownWords, newWords, scene) {
    const prompt = `Create a short business English dialogue using these words.
Mark NEW words with **word**.

Words the learner knows: ${knownWords.join(', ')}
New words to introduce: ${newWords.join(', ')}

Scene context: ${scene || 'A business meeting'}

Format:
- 6-8 exchanges between two speakers (labeled A: and B:)
- Include exactly ${newWords.length} new words marked with **word**
- Keep sentences natural but not too complex
- Add a brief Chinese summary at the end

Return ONLY the dialogue, no other text.`;

    try {
      return await this.callAPI(prompt, 'You are a professional English teacher specializing in business English. Create realistic, natural dialogues suitable for intermediate learners. Always mark new vocabulary with **word**.');
    } catch (e) {
      console.error('AI dialogue generation failed:', e);
      return null;
    }
  }

  /**
   * 翻译 + 学习笔记
   */
  async translate(text, direction = 'zh2en') {
    const prompt = direction === 'zh2en'
      ? `Translate this Chinese to natural English. Also provide a brief note on any key expressions used:\n\n"${text}"\n\nReturn format:\nTranslation: <english>\nNotes: <brief explanation of key expressions>`
      : `Translate this English to Chinese. If there are any idioms or phrasal verbs, explain them:\n\n"${text}"\n\nReturn format:\nTranslation: <chinese>\nNotes: <explanation of any idioms or tricky parts>`;

    try {
      return await this.callAPI(prompt, 'You are a professional translator. Provide accurate, natural translations with helpful learning notes.');
    } catch (e) {
      console.error('Translation failed:', e);
      return null;
    }
  }

  /**
   * 生词造句
   */
  async generateExamples(word, chinese) {
    const prompt = `Generate 2 natural example sentences using the word "${word}" (${chinese}). Sentences should be in a business/work context, at an intermediate English level.\n\nReturn ONLY the sentences, one per line. No numbering.`;

    try {
      return await this.callAPI(prompt, 'You generate realistic, natural-sounding English example sentences for learners.');
    } catch (e) {
      console.error('Example generation failed:', e);
      return null;
    }
  }

  /**
   * 语法纠错
   */
  async correctGrammar(sentence) {
    const prompt = `Analyze this English sentence and provide corrections with explanations. If it's correct, say so.\n\nSentence: "${sentence}"\n\nReturn format:\nCorrected: <corrected version or "Already correct!">\nMistakes:\n- <mistake 1> → <correction> (<explanation>)\n- <mistake 2> → <correction> (<explanation>)`;

    try {
      return await this.callAPI(prompt, 'You are an encouraging English grammar teacher. Be kind and constructive. Focus on the most important 1-3 corrections.');
    } catch (e) {
      console.error('Grammar check failed:', e);
      return null;
    }
  }

  /**
   * 学习报告 / 鼓励语
   */
  async generateReport(progressData) {
    const prompt = `The learner is studying English. Here's their progress:
- Words learned: ${progressData.learned}/${progressData.totalWords}
- Words mastered: ${progressData.mastered}
- Today's session: ${progressData.todayWords} new words, ${progressData.todayReviews} reviews
- Streak: ${progressData.streak || 0} days

Write a short, encouraging message in Chinese (2-3 sentences). Acknowledge their progress and motivate them for tomorrow. Keep it warm and personal, like a study partner.`;

    try {
      return await this.callAPI(prompt, 'You are a warm, encouraging English study partner. Write in Chinese, be specific about their progress, and motivate them naturally.');
    } catch (e) {
      return '今天的学习很棒！坚持每一天，你的英语能力正在稳步提升。明天继续加油！';
    }
  }

  /**
   * 影子跟读句子
   */
  async generateShadowReading(knownWords, difficulty = 1) {
    const prompt = `Create 5 short English sentences for a shadow reading exercise.
The learner knows these words: ${knownWords.join(', ')}.
Context: business and workplace English.
Difficulty level: ${difficulty} (1=easy, 2=moderate, 3=challenging).

Requirements:
- Each sentence should be 8-15 words long
- Use mostly words the learner knows
- Each sentence should be a natural, useful phrase for work
- Format: one sentence per line, no numbering

Return ONLY the 5 sentences.`;

    try {
      return await this.callAPI(prompt, 'You create English shadow reading exercises. Output only the sentences, one per line, no numbering or extra text.');
    } catch (e) {
      console.error('Shadow reading generation failed:', e);
      return null;
    }
  }
}

const ai = new AI();
