# LocalMemo

<p align="center">
  <img src="assets/localmemo.svg" width="150" alt="LocalMemo Logo">
</p>

LocalMemo is a lightweight notes and tasks app built with vanilla HTML, CSS, and JavaScript. Everything is stored locally in the browser, and JSON export/import is available for backups.

The interface follows the **Material 3 Expressive** design guidelines: tonal color roles, large soft shapes, variable typography, expressive motion, and a full light/dark theme.

<p align="center">
  <img src="screenshot.png" alt="LocalMemo screenshot" width="900">
</p>

## Highlights

- MD3 Expressive design system with light, dark, and system-following themes.
- Notes and tasks with tonal colors, tags, reminders, pinning, archive, and trash.
- Custom lists for organizing and filtering your items.
- Markdown editing with live preview and a formatting toolbar.
- Multiple view modes (grid/list) and advanced search/filters.
- JSON export/import for local backups.
- Browser notifications for reminders.
- Multi-language support (English, Portuguese, Spanish).
- Responsive layout and accessible controls.

## Quick Start

1. Open `index.html` in a modern browser.
2. Click the **+** button (bottom right) to create a note or task.
3. Use list chips at the top to organize items into custom lists, or create new ones.
4. Toggle between grid and list view modes using the buttons in the search bar.
5. Use the theme button in the header to cycle system → light → dark.
6. Open Settings to switch themes, export data, or import a backup.

No build step or dependencies are required.

## Data Storage

- Notes, tasks, and metadata are saved in `localStorage`.
- Settings, theme, and language preference are also stored locally.
- Export/import uses JSON files for backups and migration.

## Backups

- Export a JSON file from Settings whenever you want a snapshot.
- Import a JSON backup to restore or migrate your data.
- LocalMemo has no cloud sync or account system; nothing leaves your browser unless you export it yourself.

## Project Layout

```
LocalMemo/
├── index.html            # app markup
├── styles.css            # MD3 Expressive design tokens and component styles
├── i18n.js               # translations and language switching
├── assets/               # app logo (light and dark variants)
├── modules/              # ES module sources
│   ├── constants.js      # shared constants (storage keys, colors, themes)
│   ├── models.js         # model helpers (normalization, markdown)
│   ├── storage.js        # DataManager (load/save, CRUD)
│   ├── ui-manager.js     # UIManager (rendering, events, UI logic)
│   └── ui.js             # bootstrap and app initialization
└── README.md
```

## Notes

- Markdown is supported in note content; there is a live preview in the editor.
- Custom lists are created and managed through the list chips.
- Each item tracks creation date and last updated date.
- Archived items and trash remain stored locally until restored or removed.
- Printing uses the browser dialog and reflects the current filtered view.
- Icons use Material Symbols Rounded; typography uses Roboto Flex.

## Contributing

- Open an issue or submit a PR.
- `window.LocalMemoApp` is exposed as a small public entry point for debugging and extensions.

## License

Open source and free to use. Inspired by Google Keep and Google Tasks.
