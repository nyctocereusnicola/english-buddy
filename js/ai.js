// ============================================================
// English Buddy - Gemini AI Integration
// ============================================================

class AI {
  constructor() {
    this.apiKey = '';
    this.model = CONFIG.GEMINI_MODEL;
    this.baseUrl = CONFIG.GEMINI_BASE_URL;
    this.loadedKey = false;
  }

  async init() {
    this.apiKey = await storage.getSetting('gemini_api_key') || '';
    this.loadedKey = !!this.apiKey;
    return this.loadedKey;
  }

  async setApiKey(key) {
    this.apiKey = key.trim();
    await storage.saveSetting('gemini_api_key', this.apiKey);
    this.loadedKey = !!this.apiKey;
  }

  hasKey() {
    return this.loadedKey;
  }

  async callAPI(prompt, systemInstruction) {
    if (!this.apiKey) throw new Error('API key not set');

    const url = `${this.baseUrl}${this.model}:generateContent?key=${this.apiKey}`;

    const contents = [];
    if (systemInstruction) {
      contents.push({ role: 'user', parts: [{ text: systemInstruction }] });
      contents.push({ role: 'model', parts: [{ text: 'Understood. I will follow these instructions.' }] });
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
   * Generate a learning conversation using learned words
   */
  async generateDialogue(knownWords, newWords, scene) {
    const prompt = `Create a short business English dialogue (brand marketing context) using these words. 
Mark NEW words with **word**.

Words the learner knows: ${knownWords.join(', ')}
New words to introduce: ${newWords.join(', ')}

Scene context: ${scene || 'A client meeting at a brand marketing agency'}

Format:
- 6-8 exchanges between two speakers (labeled A: and B:)
- Include exactly ${newWords.length} new words marked with **word**
- Keep sentences natural but not too complex
- Add a brief Chinese summary at the end

Return ONLY the dialogue, no other text.`;

    try {
      return await this.callAPI(prompt, 'You are a professional English teacher specializing in business and marketing English. Create realistic, natural dialogues suitable for intermediate learners. Always mark new vocabulary with **word**.');
    } catch (e) {
      console.error('AI dialogue generation failed:', e);
      return null;
    }
  }

  /**
   * Translate with learning notes
   */
  async translate(text, direction = 'zh2en') {
    const prompt = direction === 'zh2en'
      ? `Translate this Chinese to natural business English. Also provide a brief note on any key expressions used:\n\n"${text}"\n\nReturn format:\nTranslation: <english>\nNotes: <brief explanation of key expressions>`
      : `Translate this English to Chinese. If there are any idioms or phrasal verbs, explain them:\n\n"${text}"\n\nReturn format:\nTranslation: <chinese>\nNotes: <explanation of any idioms or tricky parts>`;

    try {
      return await this.callAPI(prompt, 'You are a professional translator specializing in business and marketing. Provide accurate, natural translations with helpful learning notes.');
    } catch (e) {
      console.error('Translation failed:', e);
      return null;
    }
  }

  /**
   * Generate example sentences for a word in brand marketing context
   */
  async generateExamples(word, chinese) {
    const prompt = `Generate 2 natural, business-context example sentences using the word "${word}" (${chinese}). The sentences should be relevant for someone working in brand marketing, advertising, or business development. Keep sentences at an intermediate English level.\n\nReturn ONLY the sentences, one per line. No numbering.`;

    try {
      return await this.callAPI(prompt, 'You are a brand marketing professional. Generate realistic, natural-sounding example sentences.');
    } catch (e) {
      console.error('Example generation failed:', e);
      return null;
    }
  }

  /**
   * Grammar correction and explanation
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
   * Generate a learning report / encouragement
   */
  async generateReport(progressData) {
    const prompt = `The learner is studying business English for brand marketing. Here's their progress:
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
   * Create a shadow reading exercise
   */
  async generateShadowReading(knownWords, difficulty = 1) {
    const prompt = `Create 5 short English sentences for a shadow reading exercise. 
The learner knows these words: ${knownWords.join(', ')}. 
Context: business and brand marketing.
Difficulty level: ${difficulty} (1=easy, 2=moderate, 3=challenging).

Requirements:
- Each sentence should be 8-15 words long
- Use mostly words the learner knows
- Each sentence should be a natural, useful business phrase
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
