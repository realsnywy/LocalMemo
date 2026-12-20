// modules/storage.js - Local persistence and CRUD for notes and tasks.
import { STORAGE_KEY, STORAGE_LISTS_KEY, COLORS, COLORS_DEFAULT } from './constants.js';
import { normalizeMetadata } from './models.js';

/** Generate a reasonably unique ID without requiring a secure context. */
function createId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowIso() {
  return new Date().toISOString();
}

function normalizeOrder(value, fallback) {
  const order = Number(value);
  return Number.isFinite(order) ? order : fallback;
}

function normalizeId(value) {
  const id = value != null ? String(value) : '';
  return id || createId();
}

function normalizeNote(note, index = 0) {
  const source = note && typeof note === 'object' ? note : {};
  const timestamp = nowIso();
  const createdAt = source.createdAt || timestamp;
  return {
    ...source,
    id: normalizeId(source.id),
    type: 'note',
    title: String(source.title ?? ''),
    content: String(source.content ?? ''),
    color: COLORS.includes(source.color) ? source.color : COLORS_DEFAULT,
    order: normalizeOrder(source.order, index + 1),
    createdAt,
    updatedAt: source.updatedAt || createdAt,
    ...normalizeMetadata(source),
  };
}

function normalizeTask(task, index = 0) {
  const source = task && typeof task === 'object' ? task : {};
  const timestamp = nowIso();
  const createdAt = source.createdAt || timestamp;
  const sourceItems = Array.isArray(source.items) ? source.items : [];
  return {
    ...source,
    id: normalizeId(source.id),
    type: 'task',
    title: String(source.title ?? ''),
    items: sourceItems
      .filter(item => item && typeof item === 'object')
      .map((item, itemIndex) => ({
        id: normalizeId(item.id),
        text: String(item.text ?? ''),
        completed: Boolean(item.completed),
        order: normalizeOrder(item.order, itemIndex),
      })),
    order: normalizeOrder(source.order, index + 1),
    createdAt,
    updatedAt: source.updatedAt || createdAt,
    ...normalizeMetadata(source),
  };
}

/**
 * Owns the in-memory document and keeps localStorage in sync.
 * Every mutation calls saveToStorage(), which also emits `data-updated`.
 */
export class DataManager {
  constructor() {
    this.data = this.loadFromStorage();
  }

  loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed = stored ? JSON.parse(stored) : {};
      const data = parsed && typeof parsed === 'object' ? parsed : {};
      data.notes = (Array.isArray(data.notes) ? data.notes : []).map((note, index) => normalizeNote(note, index));
      data.tasks = (Array.isArray(data.tasks) ? data.tasks : []).map((task, index) => normalizeTask(task, index));
      return data;
    } catch (error) {
      console.error('Failed to load data from localStorage:', error);
      return { notes: [], tasks: [] };
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      window.dispatchEvent(new CustomEvent('data-updated', { detail: this.data }));
    } catch (error) {
      console.error('Failed to save data to localStorage:', error);
    }
  }

  // --------------------------------------------------------------------------
  // Notes
  // --------------------------------------------------------------------------
  createNote(title, content, color = 'yellow', metadata = {}) {
    const timestamp = nowIso();
    const note = {
      id: createId(),
      type: 'note',
      title: title.trim(),
      content: content.trim(),
      color: COLORS.includes(color) ? color : COLORS_DEFAULT,
      order: this.data.notes.length + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      ...normalizeMetadata(metadata),
    };
    this.data.notes.push(note);
    this.saveToStorage();
    return note;
  }

  updateNote(id, title, content, color, metadata = {}) {
    const note = this.data.notes.find(n => n.id === id);
    if (!note) return null;

    note.title = title.trim();
    note.content = content.trim();
    note.color = COLORS.includes(color) ? color : COLORS_DEFAULT;
    Object.assign(note, normalizeMetadata(metadata, note));
    note.updatedAt = nowIso();
    note.createdAt ||= note.updatedAt;
    this.saveToStorage();
    return note;
  }

  duplicateNote(id) {
    const source = this.getNoteById(id);
    if (!source) return null;

    const timestamp = nowIso();
    const copy = {
      ...source,
      id: createId(),
      order: this.data.notes.length + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      pinned: false,
      archived: false,
      trashed: false,
      tags: [...(source.tags || [])],
      orderByList: { ...(source.orderByList || {}) },
    };

    this.data.notes.push(copy);
    this.saveToStorage();
    return copy;
  }

  deleteNote(id) {
    const index = this.data.notes.findIndex(n => n.id === id);
    if (index === -1) return false;

    this.data.notes.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  getNoteById(id) {
    return this.data.notes.find(n => n.id === id);
  }

  // --------------------------------------------------------------------------
  // Tasks
  // --------------------------------------------------------------------------
  createTask(title, items = [], metadata = {}) {
    const timestamp = nowIso();
    const task = {
      id: createId(),
      type: 'task',
      title: title.trim(),
      items: items.map((item, index) => ({
        id: createId(),
        text: item.text || '',
        completed: Boolean(item.completed),
        order: index,
      })),
      order: this.data.tasks.length + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      ...normalizeMetadata(metadata),
    };
    this.data.tasks.push(task);
    this.saveToStorage();
    return task;
  }

  updateTask(id, title, items, metadata = {}) {
    const task = this.data.tasks.find(t => t.id === id);
    if (!task) return null;

    task.title = title.trim();
    task.items = items;
    Object.assign(task, normalizeMetadata(metadata, task));
    task.updatedAt = nowIso();
    task.createdAt ||= task.updatedAt;
    this.saveToStorage();
    return task;
  }

  duplicateTask(id) {
    const source = this.getTaskById(id);
    if (!source) return null;

    const timestamp = nowIso();
    const copy = {
      ...source,
      id: createId(),
      items: source.items.map(item => ({ ...item, id: createId() })),
      order: this.data.tasks.length + 1,
      createdAt: timestamp,
      updatedAt: timestamp,
      pinned: false,
      archived: false,
      trashed: false,
      tags: [...(source.tags || [])],
      orderByList: { ...(source.orderByList || {}) },
    };

    this.data.tasks.push(copy);
    this.saveToStorage();
    return copy;
  }

  deleteTask(id) {
    const index = this.data.tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    this.data.tasks.splice(index, 1);
    this.saveToStorage();
    return true;
  }

  getTaskById(id) {
    return this.data.tasks.find(t => t.id === id);
  }

  // --------------------------------------------------------------------------
  // Shared item helpers
  // --------------------------------------------------------------------------
  getItemById(id, type) {
    return type === 'task' ? this.getTaskById(id) : this.getNoteById(id);
  }

  updateItemState(id, type, patch = {}) {
    const item = this.getItemById(id, type);
    if (!item) return null;

    Object.assign(item, patch, { updatedAt: nowIso() });
    this.saveToStorage();
    return item;
  }

  togglePinned(id, type) {
    const item = this.getItemById(id, type);
    return item ? this.updateItemState(id, type, { pinned: !item.pinned }) : null;
  }

  toggleArchived(id, type) {
    const item = this.getItemById(id, type);
    if (!item) return null;
    return this.updateItemState(id, type, { archived: !item.archived, trashed: false });
  }

  toggleTrash(id, type) {
    const item = this.getItemById(id, type);
    return item ? this.updateItemState(id, type, { trashed: !item.trashed }) : null;
  }

  getAllItems() {
    return [...this.data.notes, ...this.data.tasks].sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  }

  // --------------------------------------------------------------------------
  // Backup / restore
  // --------------------------------------------------------------------------
  deleteAllData() {
    this.data = { notes: [], tasks: [] };
    this.saveToStorage();
    localStorage.removeItem(STORAGE_LISTS_KEY);
  }

  exportData() {
    return JSON.stringify(this.data, null, 2);
  }

  importData(jsonString) {
    try {
      const imported = JSON.parse(jsonString);
      const isValid = Array.isArray(imported?.notes) && Array.isArray(imported?.tasks);
      if (!isValid) return false;

      this.data = {
        notes: imported.notes.map((note, index) => normalizeNote(note, index)),
        tasks: imported.tasks.map((task, index) => normalizeTask(task, index)),
      };
      this.saveToStorage();
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }
}
