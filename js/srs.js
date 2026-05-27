// ============================================================
// English Buddy - Spaced Repetition System (SM-2 simplified)
// ============================================================

class SRS {
  constructor() {
    this.intervals = CONFIG.SRS_INTERVALS; // [1, 3, 7, 16, 35, 70]
  }

  /**
   * Initialize a new vocabulary entry for SRS tracking
   */
  initEntry(wordId, vocabWord) {
    return {
      wordId,
      word: vocabWord.word,
      stage: 0,           // 0=not learned, 1+ = stages completed
      interval: 0,        // days until next review
      easeFactor: 2.5,    // SM-2 ease factor
      nextReview: null,   // ISO date string
      lastReview: null,
      reviewCount: 0,
      correctCount: 0
    };
  }

  /**
   * Process a review answer: 'easy', 'good', 'hard', 'again'
   * Returns updated entry
   */
  processReview(entry, answer) {
    const now = new Date();
    entry.lastReview = now.toISOString();
    entry.reviewCount++;

    switch (answer) {
      case 'easy':
        entry.correctCount++;
        if (entry.stage === 0) {
          entry.stage = 1;
          entry.interval = this.intervals[0]; // 1 day
        } else {
          const idx = Math.min(entry.stage - 1, this.intervals.length - 1);
          entry.interval = Math.round(this.intervals[idx] * CONFIG.SRS_BONUS);
          entry.stage++;
        }
        entry.easeFactor += 0.15;
        break;

      case 'good':
        entry.correctCount++;
        if (entry.stage === 0) {
          entry.stage = 1;
          entry.interval = this.intervals[0];
        } else {
          const idx = Math.min(entry.stage - 1, this.intervals.length - 1);
          entry.interval = this.intervals[idx];
          entry.stage++;
        }
        break;

      case 'hard':
        if (entry.stage === 0) {
          entry.interval = 1;
        } else {
          entry.interval = Math.max(1, Math.round(
            this.intervals[Math.min(entry.stage - 1, this.intervals.length - 1)] * CONFIG.SRS_PENALTY
          ));
          entry.stage = Math.max(1, entry.stage - 1);
        }
        entry.easeFactor = Math.max(1.3, entry.easeFactor - 0.15);
        break;

      case 'again':
        entry.stage = Math.max(0, entry.stage - 1);
        entry.interval = 0;
        entry.easeFactor = Math.max(1.3, entry.easeFactor - 0.2);
        break;
    }

    entry.nextReview = new Date(now.getTime() + entry.interval * 86400000).toISOString();
    return entry;
  }

  /**
   * Get words that are due for review today
   */
  async getDueReviews() {
    const all = await storage.getAllVocabProgress();
    const now = new Date();
    return all.filter((entry) => {
      if (!entry.nextReview) return false;
      return new Date(entry.nextReview) <= now;
    });
  }

  /**
   * Get words that haven't been started yet
   */
  async getNewWords(limit) {
    const allProgress = await storage.getAllVocabProgress();
    const startedIds = new Set(allProgress.map((e) => e.wordId));
    const notStarted = VOCAB_DATA
      .filter((w) => !startedIds.has(w.id))
      .sort(() => Math.random() - 0.5); // shuffle
    return notStarted.slice(0, limit);
  }

  /**
   * Get stats summary
   */
  async getStats() {
    const all = await storage.getAllVocabProgress();
    const totalWords = VOCAB_DATA.length;
    const learned = all.filter((e) => e.stage > 0).length;
    const mastered = all.filter((e) => e.stage >= 3).length;
    const dueToday = (await this.getDueReviews()).length;
    return { totalWords, learned, mastered, dueToday, inProgress: all.length };
  }
}

const srs = new SRS();
