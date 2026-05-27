// ============================================================
// English Buddy - IndexedDB Storage Layer
// ============================================================

class Storage {
  constructor() {
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(CONFIG.DB_NAME, CONFIG.DB_VERSION);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        Object.values(CONFIG.STORE_NAMES).forEach((name) => {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: 'id', autoIncrement: false });
          }
        });
      };
      request.onsuccess = (e) => {
        this.db = e.target.result;
        resolve(this.db);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async get(store, id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async getAll(store) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async put(store, data) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).put(data);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async delete(store, id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  }

  async count(store) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  // --- Vocabulary helpers ---
  async saveVocabProgress(wordId, data) {
    data.id = `vocab_${wordId}`;
    return this.put(CONFIG.STORE_NAMES.vocab, data);
  }

  async getVocabProgress(wordId) {
    return this.get(CONFIG.STORE_NAMES.vocab, `vocab_${wordId}`);
  }

  async getAllVocabProgress() {
    return this.getAll(CONFIG.STORE_NAMES.vocab);
  }

  // --- Session helpers ---
  async saveSession(data) {
    data.id = `session_${data.date || new Date().toISOString().slice(0, 10)}`;
    return this.put(CONFIG.STORE_NAMES.sessions, data);
  }

  async getTodaySession() {
    const today = new Date().toISOString().slice(0, 10);
    return this.get(CONFIG.STORE_NAMES.sessions, `session_${today}`);
  }

  // --- Settings helpers ---
  async saveSetting(key, value) {
    return this.put(CONFIG.STORE_NAMES.settings, { id: key, value });
  }

  async getSetting(key) {
    const result = await this.get(CONFIG.STORE_NAMES.settings, key);
    return result ? result.value : null;
  }

  // --- Translation history ---
  async saveTranslation(data) {
    data.id = `trans_${Date.now()}`;
    data.timestamp = Date.now();
    return this.put(CONFIG.STORE_NAMES.translations, data);
  }

  async getRecentTranslations(limit = 20) {
    const all = await this.getAll(CONFIG.STORE_NAMES.translations);
    return all.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }

  // --- Export / Import ---
  async exportAll() {
    const data = {};
    for (const name of Object.values(CONFIG.STORE_NAMES)) {
      data[name] = await this.getAll(name);
    }
    return JSON.stringify(data, null, 2);
  }
}

const storage = new Storage();
