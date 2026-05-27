// ============================================================
// English Buddy - UI Renderer
// ============================================================

class UI {
  constructor() {
    this.app = document.getElementById('app');
    this.currentScreen = 'setup';
    this.eventHandlers = {};
  }

  // ========== Navigation ==========
  showScreen(name) {
    this.currentScreen = name;
    document.querySelectorAll('.screen').forEach((s) => s.classList.add('hidden'));
    const screen = document.getElementById(`screen-${name}`);
    if (screen) screen.classList.remove('hidden');

    // Update bottom nav
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-screen="${name}"]`);
    if (navItem) navItem.classList.add('active');
  }

  // ========== Setup Screen ==========
  renderSetup() {
    const screen = document.getElementById('screen-setup');
    screen.innerHTML = `
      <div class="setup-container">
        <div class="logo-section">
          <div class="app-logo">🌟</div>
          <h1>English Buddy</h1>
          <p class="tagline">英语学习伴侣</p>
        </div>

        <div class="setup-card">
          <h3>🚀 AI 引擎配置</h3>
          <p class="setup-desc">多 AI 引擎可选：<strong>DeepSeek</strong> / <strong>通义千问</strong> / <strong>智谱GLM</strong> / <strong>Gemini</strong></p>

          <div class="api-key-section">
            <label for="ai-provider-select">AI 引擎</label>
            <select id="ai-provider-select">
              <option value="deepseek">DeepSeek — 性价比高</option>
              <option value="qwen">通义千问 — 英文地道</option>
              <option value="zhipu">智谱GLM — 免费额度足</option>
              <option value="gemini">Gemini — 需翻墙</option>
            </select>
            <a id="ai-get-key-link" href="https://platform.deepseek.com/api_keys" target="_blank" class="link-small">
              📎 点此免费获取 Key →
            </a>

            <label for="api-key-input" style="margin-top:12px;">API Key</label>
            <div class="input-row">
              <input type="password" id="api-key-input" placeholder="粘贴你的 API Key"
                autocomplete="off">
              <button id="btn-toggle-key" class="btn-icon" title="显示/隐藏">👁️</button>
            </div>
          </div>

          <button id="btn-start" class="btn-primary btn-full">开始学习</button>

          <div class="offline-notice">
            <p>💡 也可以<strong>跳过配置</strong>，先使用离线词汇库和发音功能学习</p>
            <button id="btn-skip" class="btn-text">跳过，先看看</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-toggle-key').onclick = () => {
      const input = document.getElementById('api-key-input');
      input.type = input.type === 'password' ? 'text' : 'password';
    };

    // AI 引擎切换时更新 Key 获取链接
    const providerSelect = document.getElementById('ai-provider-select');
    const keyLink = document.getElementById('ai-get-key-link');
    providerSelect.onchange = () => {
      const cfg = CONFIG.AI_PROVIDERS[providerSelect.value];
      if (cfg && keyLink) {
        keyLink.href = cfg.getKeyUrl;
        keyLink.textContent = `📎 去 ${cfg.name} 免费获取 Key →`;
      }
    };

    document.getElementById('btn-start').onclick = () => this.emit('setup:start');
    document.getElementById('btn-skip').onclick = () => this.emit('setup:skip');
  }

  updateApiKeyStatus(hasKey) {
    const input = document.getElementById('api-key-input');
    if (hasKey && input) {
      input.value = '••••••••••••••••';
      input.placeholder = '已配置 ✓';
    }
  }

  getApiKeyInput() {
    const input = document.getElementById('api-key-input');
    return input ? input.value : '';
  }

  getAISetupProvider() {
    const sel = document.getElementById('ai-provider-select');
    return sel ? sel.value : 'deepseek';
  }

  // ========== Home Screen ==========
  renderHome(stats, todaySession) {
    const screen = document.getElementById('screen-home');
    const newCount = todaySession?.newWords?.length || 0;
    const reviewCount = todaySession?.reviews?.length || 0;
    const completed = todaySession?.completed || false;

    screen.innerHTML = `
      <div class="home-header">
        <h2>👋 ${this.getGreeting()}</h2>
        <p class="home-subtitle">${this.getMotivationText(stats)}</p>
      </div>

      <div class="stats-row">
        <div class="stat-card">
          <div class="stat-number">${stats.learned || 0}</div>
          <div class="stat-label">已学词汇</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.mastered || 0}</div>
          <div class="stat-label">已掌握</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.dueToday || 0}</div>
          <div class="stat-label">待复习</div>
        </div>
      </div>

      <div class="today-section">
        <h3>📅 今日学习</h3>
        ${completed ? `
          <div class="completed-badge">
            <div class="completed-icon">✅</div>
            <p>今日学习已完成！</p>
            <p class="completed-detail">新词 ${newCount} 个 · 复习 ${reviewCount} 个</p>
          </div>
        ` : `
          <div class="today-tasks">
            ${reviewCount > 0 ? `
              <div class="task-item" id="btn-start-review">
                <span class="task-icon">🔄</span>
                <span class="task-text">复习 ${reviewCount} 个词汇</span>
                <span class="task-arrow">→</span>
              </div>
            ` : ''}
            <div class="task-item" id="btn-start-new">
              <span class="task-icon">🆕</span>
              <span class="task-text">学习 ${CONFIG.NEW_WORDS_PER_DAY} 个新词</span>
              <span class="task-arrow">→</span>
            </div>
          </div>
        `}
      </div>

      <div class="quick-actions">
        <h3>⚡ 快速入口</h3>
        <div class="action-grid">
          <div class="action-card" id="btn-shadow">
            <span class="action-icon">🎙️</span>
            <span>影子跟读</span>
          </div>
          <div class="action-card" id="btn-translate">
            <span class="action-icon">🌐</span>
            <span>翻译助手</span>
          </div>
          <div class="action-card" id="btn-vocab-list">
            <span class="action-icon">📖</span>
            <span>我的词库</span>
          </div>
          <div class="action-card" id="btn-settings">
            <span class="action-icon">⚙️</span>
            <span>设置</span>
          </div>
        </div>
      </div>
    `;

    // Bind events
    document.getElementById('btn-start-review')?.addEventListener('click', () => this.emit('home:startReview'));
    document.getElementById('btn-start-new')?.addEventListener('click', () => this.emit('home:startNew'));
    document.getElementById('btn-shadow')?.addEventListener('click', () => this.emit('home:shadow'));
    document.getElementById('btn-translate')?.addEventListener('click', () => this.emit('home:translate'));
    document.getElementById('btn-vocab-list')?.addEventListener('click', () => this.emit('home:vocabList'));
    document.getElementById('btn-settings')?.addEventListener('click', () => this.emit('home:settings'));
  }

  getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning!';
    if (h < 18) return 'Good Afternoon!';
    return 'Good Evening!';
  }

  getMotivationText(stats) {
    const texts = [
      'Every word you learn opens a new door.',
      'Small steps every day lead to big results.',
      'Your English journey is going great!',
      'Business English opens doors — keep going!',
    ];
    return texts[Math.floor(Math.random() * texts.length)];
  }

  // ========== Word Learning Screen ==========
  renderWordLearning(word, isReview = false, progress = { current: 0, total: 0 }) {
    const screen = document.getElementById('screen-learn');
    const examples = word.examples || [];

    screen.innerHTML = `
      <div class="learn-header">
        <button class="btn-back" id="btn-learn-back">← 返回</button>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progress.total > 0 ? (progress.current / progress.total * 100) : 0}%"></div>
        </div>
        <span class="progress-text">${progress.current}/${progress.total}</span>
      </div>

      <div class="word-card">
        <div class="word-main">
          <span class="word-text">${word.word}</span>
          <span class="word-pronunciation">/${word.word}/</span>
          <button class="btn-speak" id="btn-speak-word" title="听发音">🔊</button>
        </div>
        <div class="word-chinese">${word.chinese}</div>
        <div class="word-pos">${word.pos} ${word.definition || ''}</div>
        <div class="word-category">
          <span class="badge">${word.category || '通用'}</span>
        </div>

        <div class="word-examples">
          ${examples.map((ex, i) => `
            <div class="example-item">
              <p class="example-en">"${ex}"</p>
              <button class="btn-speak-small" data-text="${ex.replace(/"/g, '&quot;')}">🔊</button>
            </div>
          `).join('')}
        </div>

        <div class="word-actions">
          ${isReview ? `
            <p class="review-question">还记得这个词吗？</p>
            <div class="review-buttons">
              <button class="btn-review again" data-answer="again">😰 忘了</button>
              <button class="btn-review hard" data-answer="hard">🤔 有点难</button>
              <button class="btn-review good" data-answer="good">😊 记得</button>
              <button class="btn-review easy" data-answer="easy">😎 很简单</button>
            </div>
          ` : `
            <div class="learn-buttons">
              <button class="btn-primary btn-full" id="btn-learn-next">记住了，下一个 →</button>
              <button class="btn-text" id="btn-learn-speak">🎙️ 跟读一下</button>
              <div id="speak-result" class="speak-result hidden"></div>
            </div>
          `}
        </div>
      </div>
    `;

    document.getElementById('btn-learn-back')?.addEventListener('click', () => this.emit('learn:back'));
    document.getElementById('btn-speak-word')?.addEventListener('click', () => {
      speech.speak(word.word);
    });
    document.querySelectorAll('.btn-speak-small').forEach((btn) => {
      btn.addEventListener('click', () => speech.speak(btn.dataset.text));
    });

    if (isReview) {
      document.querySelectorAll('.btn-review').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          document.querySelectorAll('.btn-review').forEach((b) => b.disabled = true);
          this.emit('learn:review', { wordId: word.id, answer: e.target.dataset.answer });
        });
      });
    } else {
      document.getElementById('btn-learn-next')?.addEventListener('click', () => this.emit('learn:next'));
      document.getElementById('btn-learn-speak')?.addEventListener('click', () => this.emit('learn:speak', word));
    }
  }

  showSpeakResult(comparison) {
    const el = document.getElementById('speak-result');
    if (!el) return;
    el.classList.remove('hidden');
    const pct = comparison.accuracy;
    let emoji = pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪';
    el.innerHTML = `
      <div class="speak-score">
        <span class="score-emoji">${emoji}</span>
        <span class="score-number">${pct}%</span>
        <span class="score-label">匹配度</span>
      </div>
      <p class="speak-detail">你说的是: "${comparison.userText}"</p>
      <p class="speak-detail target">原句: "${comparison.targetText}"</p>
      <button class="btn-small" id="btn-speak-retry">🔄 再试一次</button>
    `;
    document.getElementById('btn-speak-retry')?.addEventListener('click', () => this.emit('learn:speakRetry'));
  }

  showSpeakUnavailable(sentence) {
    const el = document.getElementById('speak-result');
    if (!el) return;
    el.classList.remove('hidden');
    el.innerHTML = `
      <div class="speak-unavailable">
        <p class="unavailable-icon">🎙️</p>
        <p class="unavailable-title">语音识别不可用（国内暂不支持）</p>
        <p class="unavailable-hint">请跟着下面句子<strong>大声朗读</strong>练习：</p>
        <div class="manual-practice-text">"${sentence}"</div>
        <p class="unavailable-tip">💡 建议在手机 Chrome/Edge 浏览器中尝试，或使用 VPN 后重试</p>
      </div>
    `;
  }

  // ========== Shadow Reading Screen ==========
  renderShadowReading(sentences, currentIndex = 0) {
    const screen = document.getElementById('screen-shadow');
    const sentence = sentences[currentIndex] || '';

    screen.innerHTML = `
      <div class="learn-header">
        <button class="btn-back" id="btn-shadow-back">← 返回</button>
        <span class="progress-text">${currentIndex + 1}/${sentences.length}</span>
      </div>

      <div class="shadow-container">
        <h3>🎙️ 影子跟读</h3>
        <p class="shadow-guide">先听 AI 朗读，然后跟着重复</p>

        <div class="shadow-sentence-card">
          <p class="shadow-sentence" id="shadow-text">${sentence}</p>
          <div class="shadow-controls">
            <button class="btn-primary" id="btn-shadow-listen">🔊 听发音</button>
            <button class="btn-primary" id="btn-shadow-record">🎤 开始跟读</button>
          </div>
          <div id="shadow-result" class="speak-result hidden"></div>
          <div class="shadow-recording hidden" id="shadow-recording">
            <div class="recording-indicator"></div>
            <span>正在听你说...</span>
          </div>
        </div>

        <div class="shadow-progress">
          ${sentences.map((_, i) => `<span class="dot ${i === currentIndex ? 'active' : i < currentIndex ? 'done' : ''}"></span>`).join('')}
        </div>

        ${currentIndex < sentences.length - 1 ? `
          <button class="btn-primary btn-full" id="btn-shadow-next" ${currentIndex >= sentences.length ? 'disabled' : ''}>
            下一句 →
          </button>
        ` : `
          <button class="btn-primary btn-full" id="btn-shadow-finish">✅ 完成跟读</button>
        `}
      </div>
    `;

    document.getElementById('btn-shadow-back')?.addEventListener('click', () => this.emit('shadow:back'));
    document.getElementById('btn-shadow-listen')?.addEventListener('click', () => {
      speech.speakForShadow(sentence);
    });
    document.getElementById('btn-shadow-record')?.addEventListener('click', () => this.emit('shadow:record', sentence));
    document.getElementById('btn-shadow-next')?.addEventListener('click', () => this.emit('shadow:next'));
    document.getElementById('btn-shadow-finish')?.addEventListener('click', () => this.emit('shadow:finish'));
  }

  showShadowResult(comparison) {
    const el = document.getElementById('shadow-result');
    if (!el) return;
    el.classList.remove('hidden');
    const pct = comparison.accuracy;
    let emoji = pct >= 80 ? '🌟' : pct >= 50 ? '👏' : '📚';
    el.innerHTML = `
      <div class="speak-score">
        <span class="score-emoji">${emoji}</span>
        <span class="score-number">${pct}%</span>
      </div>
      <p class="speak-detail">你说的是: "${comparison.userText}"</p>
    `;
  }

  showShadowUnavailable(sentence) {
    const el = document.getElementById('shadow-result');
    if (!el) return;
    el.classList.remove('hidden');
    el.innerHTML = `
      <div class="speak-unavailable">
        <p class="unavailable-icon">🌐</p>
        <p class="unavailable-title">语音识别在国外暂不可用</p>
        <p class="unavailable-hint">请跟着下面句子<strong>大声跟读</strong>练习（手动模式）：</p>
        <div class="manual-practice-text">"${sentence}"</div>
        <p class="unavailable-tip">💡 用 🔊 按钮听发音，然后自己大声跟读即可</p>
      </div>
    `;
  }

  setRecordingState(isRecording) {
    const el = document.getElementById('shadow-recording');
    if (el) el.classList.toggle('hidden', !isRecording);
  }

  // ========== Translation Screen ==========
  renderTranslation() {
    const screen = document.getElementById('screen-translate');
    screen.innerHTML = `
      <div class="learn-header">
        <button class="btn-back" id="btn-translate-back">← 返回</button>
        <h3>🌐 翻译助手</h3>
      </div>

      <div class="translate-container">
        <div class="translate-tabs">
          <button class="tab active" data-mode="quick">快速翻译</button>
          <button class="tab" data-mode="learn">学习模式</button>
        </div>

        <textarea id="translate-input" placeholder="输入要翻译的文字...&#10;支持中英文混输" rows="3"></textarea>

        <div class="translate-actions">
          <button class="btn-primary btn-full" id="btn-translate-go">翻译</button>
          <button class="btn-icon" id="btn-translate-voice" title="语音输入">🎤</button>
          <button class="btn-icon" id="btn-translate-swap" title="切换方向">🔄</button>
        </div>

        <div id="translate-output" class="translate-output hidden">
          <div id="translate-content"></div>
          <button class="btn-small" id="btn-translate-copy">📋 复制</button>
        </div>

        <div class="translate-history" id="translate-history">
          <h4>最近翻译</h4>
          <div id="history-list"></div>
        </div>
      </div>
    `;

    document.getElementById('btn-translate-back')?.addEventListener('click', () => this.emit('translate:back'));
    document.getElementById('btn-translate-go')?.addEventListener('click', () => this.emit('translate:go'));
    document.getElementById('btn-translate-voice')?.addEventListener('click', () => this.emit('translate:voice'));
    document.getElementById('btn-translate-swap')?.addEventListener('click', () => this.emit('translate:swap'));
    document.getElementById('btn-translate-copy')?.addEventListener('click', () => {
      const content = document.getElementById('translate-content')?.innerText || '';
      navigator.clipboard.writeText(content).then(() => {
        const btn = document.getElementById('btn-translate-copy');
        btn.textContent = '✅ 已复制';
        setTimeout(() => { btn.textContent = '📋 复制'; }, 2000);
      });
    });

    document.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        this.emit('translate:modeChange', tab.dataset.mode);
      });
    });
  }

  renderTranslateResult(result, mode) {
    const output = document.getElementById('translate-output');
    const content = document.getElementById('translate-content');
    if (!output || !content) return;
    output.classList.remove('hidden');

    // 处理离线词汇查找结果
    if (result.type === 'vocab') {
      content.innerHTML = `
        <div class="t-result"><strong>${result.english}</strong> <span class="t-pos">${result.pos}</span></div>
        <div class="t-result">${result.chinese}</div>
        <div class="t-expressions"><strong>释义:</strong> ${result.definition}</div>
        ${result.examples?.length ? `<div class="t-expressions"><strong>例句:</strong><ul>${result.examples.map((e) => `<li>${e}</li>`).join('')}</ul></div>` : ''}
        <div class="t-note">📖 ${result.category}</div>
      `;
    } else if (result.type === 'fuzzy') {
      content.innerHTML = `
        <div class="t-result"><strong>🔍 未找到精确匹配，以下词条可能对你有帮助：</strong></div>
        ${result.matches.map((m) => `
          <div class="t-result" style="margin-bottom:6px;">
            <strong>${m.english}</strong> <span class="t-pos">${m.pos}</span> — ${m.chinese}
          </div>
        `).join('')}
      `;
    } else if (result.type === 'ai') {
      content.innerHTML = `<pre style="white-space:pre-wrap;font-family:inherit;">${result.content}</pre>`;
    } else if (mode === 'quick') {
      content.innerHTML = `<pre style="white-space:pre-wrap;font-family:inherit;">${result}</pre>`;
    } else if (typeof result === 'object') {
      let html = '';
      if (parsed.english) html += `<div class="t-result"><strong>English:</strong> ${parsed.english}</div>`;
      if (parsed.chinese) html += `<div class="t-result"><strong>中文:</strong> ${parsed.chinese}</div>`;
      if (parsed.keyExpressions?.length) {
        html += '<div class="t-expressions"><strong>关键表达:</strong><ul>';
        parsed.keyExpressions.forEach((e) => {
          html += `<li><b>${e.expression}</b> — ${e.chinese} <span class="t-note">${e.note || ''}</span></li>`;
        });
        html += '</ul></div>';
      }
      if (parsed.grammarTip) html += `<div class="t-grammar"><strong>📐 语法提示:</strong> ${parsed.grammarTip}</div>`;
      if (parsed.wordByWord) html += `<div class="t-wordbyword"><strong>逐词对应:</strong> ${parsed.wordByWord}</div>`;
      content.innerHTML = html;
    }
  }

  renderHistory(history) {
    const list = document.getElementById('history-list');
    if (!list) return;
    if (!history?.length) {
      list.innerHTML = '<p class="empty-text">暂无翻译记录</p>';
      return;
    }
    list.innerHTML = history.slice(0, 10).map((h) => `
      <div class="history-item">
        <span class="h-source">${h.source?.slice(0, 30)}${(h.source?.length > 30) ? '...' : ''}</span>
        <span class="h-time">${new Date(h.timestamp).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
      </div>
    `).join('');
  }

  getTranslateInput() {
    return document.getElementById('translate-input')?.value || '';
  }

  // ========== Vocab List Screen ==========
  renderVocabList(allProgress) {
    const screen = document.getElementById('screen-vocab');
    const progressMap = {};
    allProgress?.forEach((p) => { progressMap[p.wordId] = p; });

    const categories = getWordsByCategory();
    let html = `
      <div class="learn-header">
        <button class="btn-back" id="btn-vocab-back">← 返回</button>
        <h3>📖 我的词库</h3>
      </div>
      <div class="vocab-stats-bar">
        <span>已学: ${allProgress?.filter(p => p.stage > 0).length || 0} / ${VOCAB_DATA.length}</span>
        <span>掌握: ${allProgress?.filter(p => p.stage >= 3).length || 0}</span>
      </div>
      <div class="vocab-list">
    `;

    for (const [cat, words] of Object.entries(categories)) {
      html += `<div class="vocab-category"><h4>${cat}</h4>`;
      words.forEach((w) => {
        const p = progressMap[w.id];
        const status = p ? (p.stage >= 3 ? '✅' : p.stage > 0 ? '📝' : '⬜') : '⬜';
        html += `
          <div class="vocab-item" data-id="${w.id}">
            <span class="v-status">${status}</span>
            <span class="v-word">${w.word}</span>
            <span class="v-chinese">${w.chinese}</span>
            <span class="v-arrow">→</span>
          </div>
        `;
      });
      html += '</div>';
    }
    html += '</div>';
    screen.innerHTML = html;

    document.getElementById('btn-vocab-back')?.addEventListener('click', () => this.emit('vocab:back'));
    document.querySelectorAll('.vocab-item').forEach((item) => {
      item.addEventListener('click', () => this.emit('vocab:detail', parseInt(item.dataset.id)));
    });
  }

  // ========== Settings Screen ==========
  renderSettings() {
    const screen = document.getElementById('screen-settings');
    screen.innerHTML = `
      <div class="learn-header">
        <button class="btn-back" id="btn-settings-back">← 返回</button>
        <h3>⚙️ 设置</h3>
      </div>
      <div class="settings-container">
        <div class="setting-group">
          <h4>AI 引擎</h4>
          <div class="setting-item">
            <label>选择引擎</label>
            <select id="settings-ai-provider">
              <option value="deepseek">DeepSeek — 性价比高</option>
              <option value="qwen">通义千问 — 英文地道</option>
              <option value="zhipu">智谱GLM — 免费额度足</option>
              <option value="gemini">Gemini — 需翻墙</option>
            </select>
            <a id="settings-key-link" href="https://platform.deepseek.com/api_keys" target="_blank" class="link-small">📎 获取 Key →</a>
          </div>
          <div class="setting-item">
            <label>API Key</label>
            <input type="password" id="settings-api-key" placeholder="粘贴 API Key">
            <button class="btn-small" id="btn-save-key">保存</button>
          </div>
        </div>
        <div class="setting-group">
          <h4>学习设置</h4>
          <div class="setting-item">
            <label>每日新词数量</label>
            <select id="settings-new-words">
              <option value="3">3 个</option>
              <option value="5" selected>5 个</option>
              <option value="8">8 个</option>
              <option value="10">10 个</option>
            </select>
          </div>
          <div class="setting-item">
            <label>语速</label>
            <select id="settings-speed">
              <option value="0.7">慢速</option>
              <option value="0.85" selected>正常</option>
              <option value="1.0">快速</option>
            </select>
          </div>
        </div>
        <div class="setting-group">
          <h4>数据管理</h4>
          <button class="btn-secondary btn-full" id="btn-export">📥 导出学习数据</button>
          <button class="btn-danger btn-full" id="btn-reset">🗑️ 重置所有数据</button>
        </div>
      </div>
    `;

    document.getElementById('btn-settings-back')?.addEventListener('click', () => this.emit('settings:back'));
    document.getElementById('btn-save-key')?.addEventListener('click', () => this.emit('settings:saveKey'));
    document.getElementById('btn-export')?.addEventListener('click', () => this.emit('settings:export'));
    document.getElementById('btn-reset')?.addEventListener('click', () => {
      if (confirm('确定要重置所有学习数据吗？此操作不可撤销！')) {
        this.emit('settings:reset');
      }
    });
    document.getElementById('settings-new-words')?.addEventListener('change', (e) => {
      this.emit('settings:newWords', parseInt(e.target.value));
    });
    document.getElementById('settings-speed')?.addEventListener('change', (e) => {
      this.emit('settings:speed', parseFloat(e.target.value));
    });

    // AI provider selector in settings
    const providerSel = document.getElementById('settings-ai-provider');
    const keyLink = document.getElementById('settings-key-link');
    providerSel?.addEventListener('change', () => {
      const cfg = CONFIG.AI_PROVIDERS[providerSel.value];
      if (cfg && keyLink) {
        keyLink.href = cfg.getKeyUrl;
        keyLink.textContent = `📎 获取 ${cfg.name} Key →`;
      }
      this.emit('settings:switchProvider', providerSel.value);
    });
  }

  getSettingsApiKey() {
    return document.getElementById('settings-api-key')?.value || '';
  }

  getSettingsAIProvider() {
    return document.getElementById('settings-ai-provider')?.value || 'deepseek';
  }

  setSettingsAIProvider(providerId) {
    const sel = document.getElementById('settings-ai-provider');
    if (sel) sel.value = providerId;
  }

  // ========== Toast / Loading ==========
  showToast(message, duration = 2000) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
  }

  // ========== Event System ==========
  on(event, handler) {
    if (!this.eventHandlers[event]) this.eventHandlers[event] = [];
    this.eventHandlers[event].push(handler);
  }

  emit(event, data) {
    (this.eventHandlers[event] || []).forEach((h) => h(data));
  }
}

const ui = new UI();
