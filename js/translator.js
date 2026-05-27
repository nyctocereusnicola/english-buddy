// ============================================================
// English Buddy - Translation Module
// ============================================================

class Translator {
  constructor() {
    this.mode = 'learn'; // 'learn' or 'quick'
  }

  setMode(mode) {
    this.mode = mode;
  }

  /**
   * Quick translate (word or sentence)
   */
  async quickTranslate(text) {
    // Try AI first
    if (ai.hasKey()) {
      const isChinese = /[\u4e00-\u9fff]/.test(text);
      const result = await ai.translate(text, isChinese ? 'zh2en' : 'en2zh');
      if (result) {
        await storage.saveTranslation({ source: text, result, direction: isChinese ? 'zh2en' : 'en2zh' });
        return result;
      }
    }

    // Fallback: basic word lookup from vocab
    const lower = text.toLowerCase().trim();
    const found = VOCAB_DATA.find((w) => w.word.toLowerCase() === lower);
    if (found) {
      return `Translation: ${found.chinese}\nNotes: ${found.definition}\n\nExamples:\n${found.examples.map((e) => '· ' + e).join('\n')}`;
    }
    return null;
  }

  /**
   * Translate with learning scaffolding — show contrastive analysis
   */
  async learnTranslate(text, direction = 'zh2en') {
    if (!ai.hasKey()) return this.fallbackTranslate(text, direction);

    const prompt = direction === 'zh2en'
      ? `Translate this Chinese to English with a learning focus:
"${text}"

Return as JSON:
{
  "english": "natural English translation",
  "wordByWord": "word-by-word literal mapping",
  "keyExpressions": [{"expression": "key phrase", "chinese": "中文解释", "note": "usage note"}],
  "grammarTip": "any grammar point worth noting (or null)"
}`
      : `Analyze this English text for Chinese learners:
"${text}"

Return as JSON:
{
  "chinese": "natural Chinese translation",
  "keyExpressions": [{"expression": "key English phrase", "chinese": "中文解释", "note": "usage note"}],
  "difficultWords": [{"word": "word", "chinese": "中文", "level": "easy/medium/hard"}],
  "grammarTip": "any grammar point worth noting (or null)"
}`;

    try {
      const result = await ai.callAPI(prompt, 'You are a bilingual English-Chinese language teacher. Return valid JSON only.');
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        await storage.saveTranslation({ source: text, result: parsed, direction });
        return parsed;
      }
    } catch (e) {
      console.error('Learn translate failed:', e);
    }
    return null;
  }

  fallbackTranslate(text, direction) {
    if (direction === 'en2zh') {
      const word = VOCAB_DATA.find((w) => w.word.toLowerCase() === text.toLowerCase().trim());
      if (word) {
        return {
          chinese: word.chinese,
          keyExpressions: [{ expression: word.word, chinese: word.chinese, note: word.definition }],
          difficultWords: [],
          grammarTip: null
        };
      }
    }
    return null;
  }

  /**
   * Back-translation exercise: show Chinese, user translates to English, compare
   */
  async generateBackTranslation(vocabWords, difficulty = 1) {
    if (!ai.hasKey()) return null;

    const words = vocabWords.map((w) => w.word).join(', ');
    const prompt = `Create a back-translation exercise for a Chinese learner of English.
Target vocabulary: ${words}
Difficulty: ${difficulty}/3
Context: business and brand marketing.

Return as JSON:
{
  "chinese": "a natural Chinese sentence (10-20 characters) using the target vocabulary concepts",
  "referenceEnglish": "the natural English equivalent",
  "hints": ["hint 1", "hint 2"],
  "targetWords": ["word1", "word2"]
}`;

    try {
      const result = await ai.callAPI(prompt, 'You create back-translation exercises. Return valid JSON only.');
      const jsonMatch = result.match(/\{[\s\S]*\}/);
      return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
    } catch (e) {
      console.error('Back translation generation failed:', e);
      return null;
    }
  }
}

const translator = new Translator();
