// modules/storage.js - Local persistence and CRUD for notes and tasks.
import { STORAGE_KEY, STORAGE_LISTS_KEY } from './constants.js';
import { normalizeMetadata } from './models.js';

/** Generate a reasonably unique ID without requiring a secure context. */
function createId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function nowIso() {
  return new Date().toISOString();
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
      const data = stored ? JSON.parse(stored) : { notes: [], tasks: [] };
      data.notes = (data.notes || []).map(note => ({ ...note, createdAt: note.createdAt || nowIso() }));
      data.tasks = (data.tasks || []).map(task => ({ ...task, createdAt: task.createdAt || nowIso() }));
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
      color,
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
    note.color = color;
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
    return item ? this.updateItemState(id, type, { pinned: !Boolean(item.pinned) }) : null;
  }

  toggleArchived(id, type) {
    const item = this.getItemById(id, type);
    if (!item) return null;
    return this.updateItemState(id, type, { archived: !Boolean(item.archived), trashed: false });
  }

  toggleTrash(id, type) {
    const item = this.getItemById(id, type);
    return item ? this.updateItemState(id, type, { trashed: !Boolean(item.trashed) }) : null;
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

      this.data = imported;
      this.saveToStorage();
      return true;
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }
}
