// ============================================
// LocalMemo - Internationalization (i18n)
// ============================================

const i18n = {
  currentLanguage: 'en',

  translations: {
    en: {
      // Header
      settings: 'Settings',
      appSubtitle: 'Notes & tasks',
      themeAuto: 'Theme: follow system',
      themeLight: 'Theme: light',
      themeDark: 'Theme: dark',
      appearance: 'Appearance',
      appearanceDesc: 'Choose how LocalMemo looks. System follows your operating system preference.',
      themeSystem: 'System',
      themeLightChoice: 'Light',
      themeDarkChoice: 'Dark',
      dataTitle: 'Data',
      dataDesc: 'Everything is stored locally. Export a JSON backup or restore one you already have.',
      sortAscending: 'Ascending',
      sortDescending: 'Descending',

      // Buttons
      newNote: 'Add Note',
      newTask: 'Add Task',
      addItem: 'Add Item',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      ok: 'OK',
      close: 'Close',
      exportData: 'Export Data (JSON)',
      importData: 'Import Data (JSON)',
      deleteAllData: 'Delete All Local Data',

      // Sections
      all: 'All',
      notes: 'Notes',
      tasks: 'Tasks',
      archived: 'Archived',
      trash: 'Trash',

      // Labels
      search: 'Search notes and tasks...',
      noteContentPlaceholder: 'Write your note here... (Markdown supported)',
      bold: 'Bold',
      italic: 'Italic',
      heading1: 'Heading 1',
      heading2: 'Heading 2',
      heading3: 'Heading 3',
      bulletList: 'Bullet list',
      code: 'Inline code',
      livePreview: 'Live preview',
      previewEmpty: 'Start typing to see the preview.',
      reminderNotificationTitle: 'Reminder',
      reminderNotificationBody: 'Your reminder is due',
      bannerImage: 'Banner image',
      bannerUrl: 'Image URL',
      bannerUpload: 'Upload image',
      bannerPreview: 'Preview',
      clearBanner: 'Clear banner',
      noBannerSelected: 'No banner selected.',
      menu: 'Menu',
      itemList: 'List',
      itemTags: 'Tags',
      itemReminder: 'Reminder',
      listPlaceholder: 'Main list',
      tagsPlaceholder: 'work, ideas, personal',
      reminderPlaceholder: 'Select date and time',
      markdownHint: 'Markdown is supported in note content.',

      // Settings
      settingsTitle: 'Settings',
      dangerZone: 'Danger Zone',
      dangerZoneDesc: 'This action is IRREVERSIBLE and cannot be undone!',

      // Editor
      newNoteTitle: 'New Note',
      newTaskTitle: 'New Task',
      editNoteTitle: 'Edit Note',
      editTaskTitle: 'Edit Task',
      noteTab: 'Note',
      taskTab: 'Task',
      notePlaceholder: 'Note title (optional)',
      taskPlaceholder: 'Task title',
      taskItemPlaceholder: 'Type the task item...',

      // Messages
      emptyState: 'No notes or tasks yet.<br>Create one to get started!',
      noTitle: 'Untitled',
      noteTypeTag: 'Note',
      taskTypeTag: 'Task',
      pinnedTag: 'Pinned',
      archivedTag: 'Archived',
      trashedTag: 'Trash',
      reminderTag: 'Reminder',
      deleteConfirm: 'Are you sure you want to delete this item?',
      deleteAllConfirm: 'Are you sure you want to delete ALL data?',
      deleteAllFinal: 'Last confirmation: Delete ALL data?',
      emptyNoteWarning: 'The note cannot be empty!',
      emptyTaskTitle: 'The task needs a title!',
      emptyTaskItemsWarning: 'The task must have at least one item!',

      // Lists & View Modes
      enterListName: 'Enter list name:',

      // Context Menu
      edit: 'Edit',
      duplicate: 'Duplicate',
      delete: 'Delete',
      pin: 'Pin',
      unpin: 'Unpin',
      archive: 'Archive',
      unarchive: 'Unarchive',
      restore: 'Restore',
      print: 'Print',

      // GitHub Messages
      dataImported: 'Data imported successfully!',
      invalidFormat: 'Invalid file format!',
      importError: 'Error importing data',
      dataDeleted: 'All data has been deleted!',

      // Footer
      confirmTitle: 'Confirm',
      noticeTitle: 'Notice',
    },

    pt: {
      // Header
      settings: 'Configurações',
      appSubtitle: 'Notas e tarefas',
      themeAuto: 'Tema: seguir o sistema',
      themeLight: 'Tema: claro',
      themeDark: 'Tema: escuro',
      appearance: 'Aparência',
      appearanceDesc: 'Escolha a aparência do LocalMemo. Sistema segue a preferência do seu sistema operacional.',
      themeSystem: 'Sistema',
      themeLightChoice: 'Claro',
      themeDarkChoice: 'Escuro',
      dataTitle: 'Dados',
      dataDesc: 'Tudo é armazenado localmente. Exporte um backup JSON ou restaure um que você já tenha.',
      sortAscending: 'Crescente',
      sortDescending: 'Decrescente',

      // Buttons
      newNote: 'Adicionar Nota',
      newTask: 'Adicionar Tarefa',
      addItem: 'Adicionar Item',
      save: 'Salvar',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      ok: 'OK',
      close: 'Fechar',
      exportData: 'Exportar Dados (JSON)',
      importData: 'Importar Dados (JSON)',
      deleteAllData: 'Deletar Todos os Dados Locais',

      // Sections
      all: 'Tudo',
      notes: 'Notas',
      tasks: 'Tarefas',
      archived: 'Arquivados',
      trash: 'Lixeira',

      // Labels
      search: 'Pesquisar notas e tarefas...',
      noteContentPlaceholder: 'Escreva sua nota aqui... (Markdown suportado)',
      bold: 'Negrito',
      italic: 'Itálico',
      heading1: 'Título 1',
      heading2: 'Título 2',
      heading3: 'Título 3',
      bulletList: 'Lista com marcadores',
      code: 'Código em linha',
      livePreview: 'Pré-visualização ao vivo',
      previewEmpty: 'Comece a digitar para ver a pré-visualização.',
      reminderNotificationTitle: 'Lembrete',
      reminderNotificationBody: 'Seu lembrete está vencendo',
      bannerImage: 'Imagem de capa',
      bannerUrl: 'URL da imagem',
      bannerUpload: 'Enviar imagem',
      bannerPreview: 'Pré-visualização',
      clearBanner: 'Remover capa',
      noBannerSelected: 'Nenhuma capa selecionada.',
      menu: 'Menu',
      itemList: 'Lista',
      itemTags: 'Tags',
      itemReminder: 'Lembrete',
      listPlaceholder: 'Lista principal',
      tagsPlaceholder: 'trabalho, ideias, pessoal',
      reminderPlaceholder: 'Selecione data e hora',
      markdownHint: 'Markdown é suportado no conteúdo da nota.',

      // Settings
      settingsTitle: 'Configurações',
      dangerZone: 'Zona de Perigo',
      dangerZoneDesc: 'Esta ação é IRREVERSÍVEL e não pode ser desfeita!',

      // Editor
      newNoteTitle: 'Nova Nota',
      newTaskTitle: 'Nova Tarefa',
      editNoteTitle: 'Editar Nota',
      editTaskTitle: 'Editar Tarefa',
      noteTab: 'Nota',
      taskTab: 'Tarefa',
      notePlaceholder: 'Título da nota (opcional)',
      taskPlaceholder: 'Título da tarefa',
      taskItemPlaceholder: 'Digite o item da tarefa...',

      // Messages
      emptyState: 'Nenhuma nota ou tarefa ainda.<br>Crie uma para começar!',
      noTitle: 'Sem título',
      noteTypeTag: 'Nota',
      taskTypeTag: 'Tarefa',
      pinnedTag: 'Fixado',
      archivedTag: 'Arquivado',
      trashedTag: 'Lixeira',
      reminderTag: 'Lembrete',
      deleteConfirm: 'Tem certeza que quer deletar este item?',
      deleteAllConfirm: 'Tem certeza que quer deletar TODOS os dados?',
      deleteAllFinal: 'Última confirmação: Deletar TODOS os dados?',
      emptyNoteWarning: 'A nota não pode estar vazia!',
      emptyTaskTitle: 'A tarefa precisa de um título!',
      emptyTaskItemsWarning: 'A tarefa precisa ter pelo menos um item!',

      // Lists & View Modes
      enterListName: 'Digite o nome da lista:',

      // Context Menu
      edit: 'Editar',
      duplicate: 'Duplicar',
      delete: 'Deletar',
      pin: 'Fixar',
      unpin: 'Desafixar',
      archive: 'Arquivar',
      unarchive: 'Desarquivar',
      restore: 'Restaurar',
      print: 'Imprimir',

      // GitHub Messages
      dataImported: 'Dados importados com sucesso!',
      invalidFormat: 'Formato de arquivo inválido!',
      importError: 'Erro ao importar dados',
      dataDeleted: 'Todos os dados foram deletados!',

      // Footer
      confirmTitle: 'Confirmar',
      noticeTitle: 'Aviso',
    },

    es: {
      // Header
      settings: 'Configuración',
      appSubtitle: 'Notas y tareas',
      themeAuto: 'Tema: seguir el sistema',
      themeLight: 'Tema: claro',
      themeDark: 'Tema: oscuro',
      appearance: 'Apariencia',
      appearanceDesc: 'Elige cómo se ve LocalMemo. Sistema sigue la preferencia de tu sistema operativo.',
      themeSystem: 'Sistema',
      themeLightChoice: 'Claro',
      themeDarkChoice: 'Oscuro',
      dataTitle: 'Datos',
      dataDesc: 'Todo se guarda localmente. Exporta una copia JSON o restaura una que ya tengas.',
      sortAscending: 'Ascendente',
      sortDescending: 'Descendente',

      // Buttons
      newNote: 'Agregar nota',
      newTask: 'Agregar tarea',
      addItem: 'Agregar elemento',
      save: 'Guardar',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      ok: 'OK',
      close: 'Cerrar',
      exportData: 'Exportar datos (JSON)',
      importData: 'Importar datos (JSON)',
      deleteAllData: 'Eliminar todos los datos locales',

      // Sections
      all: 'Todo',
      notes: 'Notas',
      tasks: 'Tareas',
      archived: 'Archivado',
      trash: 'Papelera',

      // Labels
      search: 'Buscar notas y tareas...',
      noteContentPlaceholder: 'Escribe tu nota aquí... (Markdown compatible)',
      bold: 'Negrita',
      italic: 'Cursiva',
      heading1: 'Título 1',
      heading2: 'Título 2',
      heading3: 'Título 3',
      bulletList: 'Lista con viñetas',
      code: 'Código en línea',
      livePreview: 'Vista previa en vivo',
      previewEmpty: 'Empieza a escribir para ver la vista previa.',
      reminderNotificationTitle: 'Recordatorio',
      reminderNotificationBody: 'Tu recordatorio está vencido',
      bannerImage: 'Imagen de portada',
      bannerUrl: 'URL de la imagen',
      bannerUpload: 'Subir imagen',
      bannerPreview: 'Vista previa',
      clearBanner: 'Borrar portada',
      noBannerSelected: 'No hay portada seleccionada.',
      menu: 'Menú',
      itemList: 'Lista',
      itemTags: 'Etiquetas',
      itemReminder: 'Recordatorio',
      listPlaceholder: 'Lista principal',
      tagsPlaceholder: 'trabajo, ideas, personal',
      reminderPlaceholder: 'Selecciona fecha y hora',
      markdownHint: 'Markdown es compatible en el contenido de la nota.',

      // Settings
      settingsTitle: 'Configuración',
      dangerZone: 'Zona de peligro',
      dangerZoneDesc: '¡Esta acción es IRREVERSIBLE y no se puede deshacer!',

      // Editor
      newNoteTitle: 'Nueva nota',
      newTaskTitle: 'Nueva tarea',
      editNoteTitle: 'Editar nota',
      editTaskTitle: 'Editar tarea',
      noteTab: 'Nota',
      taskTab: 'Tarea',
      notePlaceholder: 'Título de la nota (opcional)',
      taskPlaceholder: 'Título de la tarea',
      taskItemPlaceholder: 'Escribe el elemento de la tarea...',

      // Messages
      emptyState: 'Aún no hay notas ni tareas.<br>¡Crea una para empezar!',
      noTitle: 'Sin título',
      noteTypeTag: 'Nota',
      taskTypeTag: 'Tarea',
      pinnedTag: 'Fijado',
      archivedTag: 'Archivado',
      trashedTag: 'Papelera',
      reminderTag: 'Recordatorio',
      deleteConfirm: '¿Seguro que quieres eliminar este elemento?',
      deleteAllConfirm: '¿Seguro que quieres eliminar TODOS los datos?',
      deleteAllFinal: 'Confirmación final: ¿Eliminar TODOS los datos?',
      emptyNoteWarning: '¡La nota no puede estar vacía!',
      emptyTaskTitle: '¡La tarea necesita un título!',
      emptyTaskItemsWarning: '¡La tarea debe tener al menos un elemento!',

      // Lists & View Modes
      enterListName: 'Ingresa el nombre de la lista:',

      // Context Menu
      edit: 'Editar',
      duplicate: 'Duplicar',
      delete: 'Eliminar',
      pin: 'Fijar',
      unpin: 'Desfijar',
      archive: 'Archivar',
      unarchive: 'Desarchivar',
      restore: 'Restaurar',
      print: 'Imprimir',

      // GitHub Messages
      dataImported: '¡Datos importados con éxito!',
      invalidFormat: '¡Formato de archivo inválido!',
      importError: 'Error al importar datos',
      dataDeleted: '¡Todos los datos han sido eliminados!',

      // Footer
      confirmTitle: 'Confirmar',
      noticeTitle: 'Aviso',
    }
  },

  // Get translation
  t(key) {
    return this.translations[this.currentLanguage]?.[key] || key;
  },

  // Set language
  setLanguage(lang) {
    if (this.translations[lang]) {
      this.currentLanguage = lang;
      localStorage.setItem('localmemo_language', lang);
      this.updatePageLanguage();
      return true;
    }
    return false;
  },

  // Get current language
  getLanguage() {
    const stored = localStorage.getItem('localmemo_language');
    if (stored && this.translations[stored]) {
      this.currentLanguage = stored;
      return stored;
    }
    return this.currentLanguage;
  },

  // Update page language
  updatePageLanguage() {
    document.documentElement.lang = this.currentLanguage;
    const titles = {
      en: 'LocalMemo - Notes and Tasks',
      pt: 'LocalMemo - Notas e Tarefas',
      es: 'LocalMemo - Notas y Tareas',
    };
    document.title = titles[this.currentLanguage] || titles.en;

    // Dispatch event for UI update
    window.dispatchEvent(new CustomEvent('language-changed', {
      detail: { language: this.currentLanguage }
    }));
  },

  // Initialize
  init() {
    this.getLanguage();
    this.updatePageLanguage();
  }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  i18n.init();
});

// Expose globally
window.i18n = i18n;
