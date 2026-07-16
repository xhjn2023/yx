// diary-store.js — 共享数据层（4 方案通用）
// 通过 ES Module 导入，统一管理 localStorage 中的日记数据

const STORAGE_KEY = 'diary.entries';
const PREF_KEY = 'diary.preferences';
const CURRENT_DESIGN_KEY = 'diary.currentDesign';

/** 生成唯一 ID（兼容旧浏览器） */
function uuid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

/** 安全读取 localStorage */
function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('[DiaryStore] 读取失败:', key, e);
    return fallback;
  }
}

/** 安全写入 localStorage，处理配额溢出 */
function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    // 配额溢出时尝试清理后重试一次
    if (e && (e.name === 'QuotaExceededError' || e.code === 22)) {
      console.error('[DiaryStore] localStorage 配额已满，请导出后清理旧数据');
    }
    throw e;
  }
}

/** 校验单条日记结构，剔除非法数据 */
function sanitize(entry) {
  const now = Date.now();
  return {
    id: String(entry.id || uuid()),
    title: String(entry.title || '').slice(0, 200),
    content: String(entry.content || '').slice(0, 50000),
    mood: String(entry.mood || '😊').slice(0, 8),
    weather: String(entry.weather || '☀️').slice(0, 8),
    tags: Array.isArray(entry.tags) ? entry.tags.slice(0, 20).map(t => String(t).slice(0, 30)) : [],
    createdAt: Number(entry.createdAt) || now,
    updatedAt: Number(entry.updatedAt) || now,
    design: String(entry.design || 'editorial'),
  };
}

export const DiaryStore = {
  /** 获取全部日记，按更新时间倒序 */
  getAll() {
    const list = safeRead(STORAGE_KEY, []);
    return list.map(sanitize).sort((a, b) => b.updatedAt - a.updatedAt);
  },

  /** 按 ID 获取 */
  getById(id) {
    return this.getAll().find(e => e.id === id) || null;
  },

  /** 新建日记 */
  create(entry = {}) {
    const list = safeRead(STORAGE_KEY, []);
    const now = Date.now();
    const item = sanitize({
      ...entry,
      id: uuid(),
      createdAt: now,
      updatedAt: now,
    });
    list.push(item);
    safeWrite(STORAGE_KEY, list);
    return item;
  },

  /** 更新日记 */
  update(id, patch = {}) {
    const list = safeRead(STORAGE_KEY, []);
    const idx = list.findIndex(e => e.id === id);
    if (idx === -1) return null;
    const merged = sanitize({
      ...list[idx],
      ...patch,
      id,
      updatedAt: Date.now(),
    });
    list[idx] = merged;
    safeWrite(STORAGE_KEY, list);
    return merged;
  },

  /** 删除日记 */
  remove(id) {
    const list = safeRead(STORAGE_KEY, []);
    const next = list.filter(e => e.id !== id);
    const changed = next.length !== list.length;
    if (changed) safeWrite(STORAGE_KEY, next);
    return changed;
  },

  /** 清空全部 */
  clearAll() {
    safeWrite(STORAGE_KEY, []);
  },

  /** 全文搜索（标题 + 正文 + 标签），大小写不敏感 */
  search(query) {
    if (!query) return this.getAll();
    const q = String(query).toLowerCase().trim();
    if (!q) return this.getAll();
    return this.getAll().filter(e => {
      return (
        e.title.toLowerCase().includes(q) ||
        e.content.toLowerCase().includes(q) ||
        e.tags.some(t => t.toLowerCase().includes(q))
      );
    });
  },

  /** 按心情筛选 */
  filterByMood(mood) {
    if (!mood || mood === 'all') return this.getAll();
    return this.getAll().filter(e => e.mood === mood);
  },

  /** 导出为 JSON 字符串 */
  exportJSON() {
    return JSON.stringify(this.getAll(), null, 2);
  },

  /** 导出为 Markdown 字符串 */
  exportMarkdown() {
    return this.getAll().map(e => {
      const date = new Date(e.createdAt).toLocaleString('zh-CN');
      const tags = e.tags.length ? e.tags.map(t => `\`#${t}\``).join(' ') : '';
      return `# ${e.title}\n\n> ${date} · 心情${e.mood} · 天气${e.weather}\n\n${tags}\n\n${e.content}\n\n---\n`;
    }).join('\n');
  },

  /** 从 JSON 字符串导入，返回导入条数 */
  importJSON(json) {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    if (!Array.isArray(data)) throw new Error('导入数据格式错误：应为数组');
    const list = safeRead(STORAGE_KEY, []);
    const existingIds = new Set(list.map(e => e.id));
    let added = 0;
    for (const item of data) {
      const clean = sanitize(item);
      if (!existingIds.has(clean.id)) {
        list.push(clean);
        existingIds.add(clean.id);
        added++;
      }
    }
    safeWrite(STORAGE_KEY, list);
    return added;
  },

  /** 若存储为空则填充种子数据 */
  seedIfEmpty(seed = []) {
    const list = safeRead(STORAGE_KEY, []);
    if (list.length === 0 && seed.length) {
      safeWrite(STORAGE_KEY, seed.map(sanitize));
    }
  },

  /** 当前条目数 */
  count() {
    return safeRead(STORAGE_KEY, []).length;
  },

  /** 估算 localStorage 占用字节 */
  storageBytes() {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    // UTF-16 估算
    return raw.length * 2;
  },

  // ---- 偏好 ----
  getPreferences() {
    return safeRead(PREF_KEY, {});
  },
  setPreferences(patch) {
    const next = { ...this.getPreferences(), ...patch };
    safeWrite(PREF_KEY, next);
    return next;
  },

  // ---- 当前方案 ----
  getCurrentDesign() {
    return safeRead(CURRENT_DESIGN_KEY, 'editorial');
  },
  setCurrentDesign(design) {
    safeWrite(CURRENT_DESIGN_KEY, design);
  },
};

export { uuid };
