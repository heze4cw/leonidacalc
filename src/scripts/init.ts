import { initTools } from './tools';
import { initShareAndExport } from './share';
import { initPc } from './pc';
import { initTrackers } from './trackers';
import { initMicroCalculators } from './micro';

const d = document.documentElement.dataset;
initTools();
initShareAndExport({
  savedLabel: d.savedLabel || 'Saved',
  copiedLabel: d.copiedLabel || 'Copied',
  importedLabel: d.importedLabel || 'Paste share code or JSON',
});
initPc();
initTrackers();
initMicroCalculators();
