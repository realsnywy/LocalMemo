// modules/ui.js - Application entrypoint.
// Boots the data layer, then hands control to the UI manager.

import { DataManager } from './storage.js';
import { UIManager } from './ui-manager.js';

document.addEventListener('DOMContentLoaded', () => {
  const dataManager = new DataManager();
  const uiManager = new UIManager(dataManager);

  // Kept on window as a simple public entry point for extensions and debugging.
  window.LocalMemoApp = { dataManager, uiManager };
});

export { DataManager, UIManager };
