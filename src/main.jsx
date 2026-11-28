import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { FileInput, FileOutput, FileText, GripVertical, ImagePlus, Moon, Palette, Plus, RotateCcw, RotateCw, Save, Sun, Trash2, LockKeyhole, X, Eye } from 'lucide-react';
import './styles.css';

const starter = {
  language: 'en',
  profile: { headerText: null, name: { en: 'Shriyan Jain', hi: '\u0936\u094D\u0930\u093F\u092F\u093E\u0928 \u091C\u0948\u0928' }, subtitle: { en: 'Personal Biodata', hi: '\u0935\u094D\u092F\u0915\u094D\u0924\u093F\u0917\u0924 \u0935\u093F\u0935\u0930\u0923' } },
  design: { headingSize: 17, labelSize: 12, valueSize: 13, headingColor: '#765225', labelColor: '#4f4030', valueColor: '#37332f', showHeadingLine: true, showTableLines: true, backgroundOpacity: .28, backgroundZoom: 1, backgroundRotation: 0, backgroundOffsetX: 0, backgroundOffsetY: 0, photoEnabled: true, photoWidth: 240, photoHeight: 336, photoTop: 42, photoRight: 48, photoZoom: 1, photoRotation: 0, photoOffsetX: 0, photoOffsetY: 0, photoBorder: true, photoShadow: true, background: '/assets/background.png', photo: '/assets/photo-placeholder.svg' },
  sections: [
    { id: 'personal', title: { en: 'Personal Details', hi: '\u0935\u094D\u092F\u0915\u094D\u0924\u093F\u0917\u0924 \u0935\u093F\u0935\u0930\u0923' }, rows: [['Date of Birth', '\u091C\u0928\u094D\u092E\u0924\u093F\u0925\u093F', '18-09-2023', '18-09-2023'], ['Birth Time', '\u091C\u0928\u094D\u092E \u0938\u092E\u092F', '08:15 PM', '\u0930\u093E\u0924 08:15 \u092C\u091C\u0947'], ['Birth Place', '\u091C\u0928\u094D\u092E \u0938\u094D\u0925\u093E\u0928', 'Shirpur, Maharashtra', '\u0936\u093F\u0930\u092A\u0941\u0930, \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930'], ['Height', '\u0915\u0926', '5 ft 10 in', '5 \u092B\u0940\u091F 10 \u0907\u0902\u091A'], ['Manglik', '\u092E\u093E\u0902\u0917\u0932\u093F\u0915', 'No', '\u0928\u0939\u0940\u0902'], ['Education', '\u0936\u093F\u0915\u094D\u0937\u093E', 'B.Com; MBA in Finance', '\u092C\u0940.\u0915\u0949\u092E; \u0935\u093F\u0924\u094D\u0924 \u092E\u0947\u0902 MBA'], ['Profession', '\u092A\u0947\u0936\u093E', 'Entrepreneur', '\u0909\u0926\u094D\u092F\u092E\u0940'], ['Annual Income', '\u0935\u093E\u0930\u094D\u0937\u093F\u0915 \u0906\u092F', 'INR 50-70 LPA', '50-70 LPA']] },
    { id: 'family', title: { en: 'Family Details', hi: '\u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u093E \u0935\u093F\u0935\u0930\u0923' }, rows: [['Gotra', '\u0917\u094B\u0924\u094D\u0930', 'Bhandari, Digambar (Taran Panth)', '\u092D\u0902\u0921\u093E\u0930\u0940, \u0926\u093F\u0917\u0902\u092C\u0930 (\u0924\u093E\u0930\u0923 \u092A\u0902\u0925)'], ['Father', '\u092A\u093F\u0924\u093E\u091C\u0940', 'Sandesh Jain', '\u0938\u0902\u0926\u0947\u0936 \u091C\u0948\u0928'], ['Mother', '\u092E\u093E\u0924\u093E\u091C\u0940', 'Rakhi Jain', '\u0930\u093E\u0916\u0940 \u091C\u0948\u0928'], ['Siblings', '\u092D\u093E\u0908-\u092C\u0939\u0928', 'Shrijita Jain (younger sister)', '\u0936\u094D\u0930\u093F\u091C\u093F\u0924\u093E \u091C\u0948\u0928 (\u091B\u094B\u091F\u0940 \u092C\u0939\u0928)'], ['Address', '\u092A\u0924\u093E', 'Shirpur, Maharashtra', '\u0936\u093F\u0930\u092A\u0941\u0930, \u092E\u0939\u093E\u0930\u093E\u0937\u094D\u091F\u094D\u0930'], ['Family Business', '\u0935\u094D\u092F\u0935\u0938\u093E\u092F', 'Jain family enterprise (sample)', '\u091C\u0948\u0928 \u092A\u0930\u093F\u0935\u093E\u0930 \u0915\u093E \u0935\u094D\u092F\u0935\u0938\u093E\u092F (\u0928\u092E\u0942\u0928\u093E)'], ['Grandfather', '\u0926\u093E\u0926\u093E\u091C\u0940', 'Rajendra Jain', '\u0930\u093E\u091C\u0947\u0902\u0926\u094D\u0930 \u091C\u0948\u0928'], ['Grandmother', '\u0926\u093E\u0926\u0940\u091C\u0940', 'Sima Jain', '\u0938\u0940\u092E\u093E \u091C\u0948\u0928'], ['Chacha', '\u091A\u093E\u091A\u093E', 'Kunal Jain, Swarnim Jain, Rishi Jain', '\u0915\u0941\u0928\u093E\u0932 \u091C\u0948\u0928, \u0938\u094D\u0935\u0930\u094D\u0923\u093F\u092E \u091C\u0948\u0928, \u090B\u0937\u093F \u091C\u0948\u0928'], ['Maternal Uncle', '\u092E\u093E\u092E\u093E\u091C\u0940', 'Harsh Jain', '\u0939\u0930\u094D\u0937 \u091C\u0948\u0928']] },
    { id: 'contact', title: { en: 'Contact Details', hi: '\u0938\u0902\u092A\u0930\u094D\u0915 \u0935\u093F\u0935\u0930\u0923' }, rows: [['Father', '\u092A\u093F\u0924\u093E\u091C\u0940', '00000 00000', '00000 00000'], ['Mother', '\u092E\u093E\u0924\u093E\u091C\u0940', '00000 00000', '00000 00000'], ['Chacha', '\u091A\u093E\u091A\u093E', '00000 00000', '00000 00000']] }]
};

const clone = (value) => JSON.parse(JSON.stringify(value));
function normalizePlaceholderPhotoSize(document) {
  const design = document?.design;
  const originalSizes = [[125, 175], [150, 210], [300, 420]];
  if (design?.photo === '/assets/photo-placeholder.svg' && originalSizes.some(([width, height]) => design.photoWidth === width && design.photoHeight === height)) {
    design.photoWidth = 240;
    design.photoHeight = 336;
  }
  return document;
}
const load = () => { try { const saved = JSON.parse(localStorage.getItem('biodata-react-v1')); if (!saved) return clone(starter); const crop = saved.design; if (crop && (Math.abs(crop.photoOffsetX ?? 0) > 70 || Math.abs(crop.photoOffsetY ?? 0) > 70)) { crop.photoOffsetX = 0; crop.photoOffsetY = 0; } return normalizePlaceholderPhotoSize(saved); } catch { return clone(starter); } };
const databaseName = 'biodata-builder';
const documentStore = 'documents';

function openDocumentDatabase() {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(documentStore);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open browser document storage.'));
  });
}

async function readStoredDocument() {
  const database = await openDocumentDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(documentStore, 'readonly');
    const request = transaction.objectStore(documentStore).get('current');
    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => reject(request.error || new Error('Could not read the saved document.'));
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => reject(transaction.error || new Error('Could not read the saved document.'));
  });
}

async function saveStoredDocument(document) {
  const database = await openDocumentDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(documentStore, 'readwrite');
    transaction.objectStore(documentStore).put(document, 'current');
    transaction.oncomplete = () => { database.close(); resolve(); };
    transaction.onerror = () => { database.close(); reject(transaction.error || new Error('Could not save the document.')); };
    transaction.onabort = () => { database.close(); reject(transaction.error || new Error('Could not save the document.')); };
  });
}

async function loadStoredDocument() {
  try {
    const saved = await readStoredDocument();
    if (saved) return normalizePlaceholderPhotoSize(saved);
  } catch { /* Fall back to the previous localStorage save if IndexedDB is unavailable. */ }

  const legacy = load();
  try {
    if (localStorage.getItem('biodata-react-v1')) {
      await saveStoredDocument(legacy);
      localStorage.removeItem('biodata-react-v1');
    }
  } catch { /* The editor can still open; later saves report a visible storage error. */ }
  return legacy;
}
const text = (value, language) => value?.[language] ?? '';
const exportFormat = 'biodata-builder';

async function embedImage(image) {
  if (typeof image !== 'string' || image.startsWith('data:')) return image;
  const response = await fetch(image);
  if (!response.ok) throw new Error(`Could not load image: ${image}`);
  const blob = await response.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not encode an image for export.'));
    reader.readAsDataURL(blob);
  });
}

function isPortableDocument(document) {
  const isLocalizedText = (value) => value && typeof value === 'object' && typeof value.en === 'string' && typeof value.hi === 'string';
  return document && typeof document === 'object' &&
    ['en', 'hi'].includes(document.language) &&
    document.profile && typeof document.profile === 'object' &&
    isLocalizedText(document.profile.name) && isLocalizedText(document.profile.subtitle) &&
    (document.profile.headerText === undefined || document.profile.headerText === null || typeof document.profile.headerText === 'string') &&
    document.design && typeof document.design === 'object' &&
    ['background', 'photo'].every((key) => typeof document.design[key] === 'string' && document.design[key].startsWith('data:image/')) &&
    Array.isArray(document.sections) && document.sections.length > 0 &&
    document.sections.every((section) => section && typeof section.id === 'string' && isLocalizedText(section.title) && Array.isArray(section.rows) &&
      section.rows.every((row) => Array.isArray(row) && row.length >= 3 && typeof row[0] === 'string' && typeof row[1] === 'string' && typeof row[2] === 'string'));
}

function App() {
  const [state, setState] = useState(null);
  const [hydrated, setHydrated] = useState(false);
  const [selectedId, setSelectedId] = useState('profile');
  const [tab, setTab] = useState('content');
  const [imageEditor, setImageEditor] = useState(null);
  const [dark, setDark] = useState(() => localStorage.getItem('biodata-theme') === 'dark');
  const [saved, setSaved] = useState(true);
  const [showPreview, setShowPreview] = useState(true);
  const [mobileView, setMobileView] = useState('editor');
  const [editorWidth, setEditorWidth] = useState(() => localStorage.getItem('biodata-editor-width') || '42%');
  const [storageError, setStorageError] = useState(false);
  const backgroundRef = useRef();
  const photoRef = useRef();
  const importRef = useRef();
  const language = state?.language ?? 'en';
  const selected = state?.sections?.find((section) => section.id === selectedId) || state?.sections?.[0];

  useEffect(() => {
    let active = true;
    loadStoredDocument().then((document) => { if (active) setState(document); }).catch(() => { if (active) setState(load()); }).finally(() => { if (active) setHydrated(true); });
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!hydrated || !state) return;
    setSaved(false);
    saveStoredDocument(state).then(() => { setSaved(true); setStorageError(false); }).catch(() => { setSaved(false); setStorageError(true); });
  }, [state, hydrated]);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); localStorage.setItem('biodata-theme', dark ? 'dark' : 'light'); }, [dark]);
  const update = (fn) => { setSaved(false); setState((current) => { const next = clone(current); fn(next); return next; }); };
  const setLanguage = (value) => update((next) => { next.language = value; });
  const updateLocalized = (path, value) => update((next) => { path(next)[language] = value; });
  const updateHeaderText = (value) => update((next) => { next.profile.headerText = value.trim() ? value : null; });
  const setDesign = (key, value) => update((next) => { next.design[key] = value; });
  const addSection = () => { const id = `section-${Date.now()}`; update((next) => next.sections.push({ id, title: { en: 'New Section', hi: 'नया अनुभाग' }, rows: [['New label', 'नया लेबल', 'New value']] })); setSelectedId(id); };
  const deleteSection = (id) => update((next) => { if (next.sections.length > 1) next.sections = next.sections.filter((section) => section.id !== id); });
  const addRow = () => update((next) => next.sections.find((section) => section.id === selectedId).rows.push(['New label', 'नया लेबल', 'New value']));
  const deleteRow = (index) => update((next) => next.sections.find((section) => section.id === selectedId).rows.splice(index, 1));
  const moveRow = (index, targetIndex) => update((next) => {
    const rows = next.sections.find((section) => section.id === selectedId).rows;
    if (targetIndex < 0 || targetIndex >= rows.length || index === targetIndex) return;
    const [row] = rows.splice(index, 1);
    rows.splice(targetIndex, 0, row);
  });
  const updateRow = (index, column, value) => update((next) => { next.sections.find((section) => section.id === selectedId).rows[index][column] = value; });
  const readImage = (file, key) => { if (!file) return; const reader = new FileReader(); reader.onload = () => update((next) => { next.design[key] = reader.result; if (key === 'photo') { next.design.photoZoom = 1; next.design.photoRotation = 0; next.design.photoOffsetX = 0; next.design.photoOffsetY = 0; } else { next.design.backgroundZoom = 1; next.design.backgroundRotation = 0; next.design.backgroundOffsetX = 0; next.design.backgroundOffsetY = 0; } }); reader.readAsDataURL(file); };
  const downloadJson = async () => {
    const document = clone(state);
    document.design.background = await embedImage(document.design.background);
    document.design.photo = await embedImage(document.design.photo);
    const payload = { format: exportFormat, version: 1, exportedAt: new Date().toISOString(), document };
    const date = new Date().toISOString().slice(0, 10);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement('a');
    link.href = url;
    link.download = `biodata-${date}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };
  const exportDocument = async () => {
    try {
      await downloadJson();
    } catch (error) {
      window.alert(`Could not export your biodata. ${error.message}`);
    }
  };
  const importDocument = async (file) => {
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      if (payload?.format !== exportFormat || payload?.version !== 1 || !isPortableDocument(payload.document)) {
        throw new Error('This file is not a supported Biodata Builder export.');
      }
      if (!window.confirm('Import this file and replace the biodata currently open in the editor?')) return;
      setState(payload.document);
      setSelectedId('profile');
      setImageEditor(null);
    } catch (error) {
      window.alert(`Could not import this file. ${error.message}`);
    } finally {
      if (importRef.current) importRef.current.value = '';
    }
  };
  const reset = () => { if (window.confirm('Reset this biodata to the starter template?')) { setState(clone(starter)); setSelectedId('profile'); } };
  const exportPdf = async () => {
    const restorePreview = !showPreview;
    const restoreMobileView = mobileView;
    if (restorePreview) setShowPreview(true);
    if (window.matchMedia('(max-width: 760px)').matches) setMobileView('preview');
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
    const paper = window.document.querySelector('.paper');
    if (!paper) {
      if (restorePreview) setShowPreview(false);
      if (window.matchMedia('(max-width: 760px)').matches) setMobileView(restoreMobileView);
      return;
    }
    window.document.documentElement.classList.add('pdf-exporting');
    try {
      await downloadJson();
      const { default: html2pdf } = await import('html2pdf.js');
      await html2pdf().set({
        margin: 0,
        filename: `biodata-${new Date().toISOString().slice(0, 10)}.pdf`,
        image: { type: 'jpeg', quality: .98 },
        html2canvas: { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: [] }
      }).from(paper).save();
    } catch (error) {
      window.alert(`Could not export your PDF. ${error.message}`);
    } finally {
      window.document.documentElement.classList.remove('pdf-exporting');
      if (restorePreview) setShowPreview(false);
      if (window.matchMedia('(max-width: 760px)').matches) setMobileView(restoreMobileView);
    }
  };

  if (!state) return <div className="grid min-h-screen place-items-center bg-[#f3f1ed] text-sm text-slate-500 dark:bg-[#15171b] dark:text-slate-400">Loading your biodata…</div>;

  return <div className="min-h-screen bg-[#f3f1ed] text-slate-800 transition-colors dark:bg-[#15171b] dark:text-slate-100">
    <header className="app-header flex min-h-[70px] flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-3 shadow-sm dark:border-slate-800 dark:bg-[#1b1e24] lg:px-7">
      <div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-[#efe4d3] text-lg text-[#765225] dark:bg-[#33291e]">✦</div><div><div className="font-bold tracking-tight">Biodata Builder</div><div className="hidden text-[10px] uppercase tracking-[.16em] text-slate-400 sm:block">Create something personal</div></div></div>
      <div className="flex flex-wrap items-center justify-end gap-2.5 text-xs"><div className={`mr-1 flex items-center gap-1.5 ${storageError ? 'text-rose-600' : 'text-emerald-600'}`} title={storageError ? 'The document is open but could not be saved in this browser.' : undefined}><Save size={13}/>{storageError ? 'Save failed' : saved ? 'Saved locally' : 'Saving…'}</div><select value={language} onChange={(event) => setLanguage(event.target.value)} className="control w-auto"><option value="en">English</option><option value="hi">हिन्दी</option></select><button className="ghost-button" onClick={() => setDark((value) => !value)} title="Toggle theme">{dark ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="secondary-button" onClick={exportDocument} title="Export biodata JSON"><FileOutput size={14}/> Export</button><button className="secondary-button" onClick={() => importRef.current.click()} title="Import biodata JSON"><FileInput size={14}/> Import</button><input ref={importRef} hidden type="file" accept=".json,application/json" onChange={(event) => importDocument(event.target.files[0])}/><button className="secondary-button" onClick={reset}><RotateCcw size={14}/> Reset</button><button className="primary-button" onClick={exportPdf}><FileOutput size={14}/> Export PDF</button></div>
    </header>
    <main className={`workspace ${showPreview ? '' : 'workspace-editor-only'}`} style={{ '--editor-width': editorWidth }}>
      <aside className={`editor-pane ${mobileView === 'preview' ? 'mobile-hidden' : ''}`}>
        <div className="editor-pane-head"><PanelTitle eyebrow="Your document" title="Sections" action={<button className="icon-button" onClick={addSection} aria-label="Add section"><Plus size={18}/></button>}/><div className="section-list"><div onClick={() => setSelectedId('profile')} className={`section-nav ${selectedId === 'profile' ? 'section-nav-active' : ''}`}><LockKeyhole size={14} className="text-slate-400"/><span className="flex-1 truncate">{language === 'en' ? 'Profile' : 'प्रोफ़ाइल'}</span></div>{state.sections.map((section) => <div key={section.id} onClick={() => setSelectedId(section.id)} className={`section-nav ${selectedId === section.id ? 'section-nav-active' : ''}`}><span className="flex-1 truncate">{text(section.title, language)}</span><button onClick={(event) => { event.stopPropagation(); deleteSection(section.id); }} aria-label="Delete section" className="rounded p-0.5 text-slate-300 hover:text-rose-500"><Trash2 size={14}/></button></div>)}</div><button className="add-section-button" onClick={addSection}><Plus size={15}/> Add section</button></div>
        <div className="editor-controls"><div className="editor-title-row"><PanelTitle eyebrow="Customize" title="Editor"/><div className="editor-tabs"><button className={`tab-button ${tab === 'content' ? 'tab-active' : ''}`} onClick={() => setTab('content')}><FileText size={14}/> Content</button><button className={`tab-button ${tab === 'design' ? 'tab-active' : ''}`} onClick={() => setTab('design')}><Palette size={14}/> Design</button></div></div>{tab === 'content' ? <ContentPanel state={state} selected={selected} selectedId={selectedId} language={language} updateLocalized={updateLocalized} updateHeaderText={updateHeaderText} updateRow={updateRow} deleteRow={deleteRow} moveRow={moveRow} addRow={addRow}/> : <DesignPanel state={state} setDesign={setDesign} openImageEditor={setImageEditor}/>}<input ref={backgroundRef} hidden type="file" accept="image/*" onChange={(event) => { readImage(event.target.files[0], 'background'); event.target.value = ''; }}/><input ref={photoRef} hidden type="file" accept="image/*" onChange={(event) => { readImage(event.target.files[0], 'photo'); event.target.value = ''; }}/><div className="editor-tip"><strong>Tip</strong><br/>Drag the grip beside a field to reorder it. Your work is saved in this browser.</div></div>
      </aside>
      {showPreview && <div className="workspace-resizer" role="separator" aria-label="Resize editor and preview panels" aria-orientation="vertical" aria-valuenow={editorWidth.endsWith('%') ? parseInt(editorWidth, 10) : Math.round((parseInt(editorWidth, 10) / window.innerWidth) * 100)} aria-valuemin="32" aria-valuemax="68" tabIndex={0} onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); event.currentTarget.dataset.resizing = 'true'; }} onPointerMove={(event) => { if (event.currentTarget.dataset.resizing !== 'true') return; const bounds = event.currentTarget.parentElement.getBoundingClientRect(); const nextWidth = Math.max(320, Math.min(bounds.width - 332, event.clientX - bounds.left)); const next = `${Math.round(nextWidth)}px`; setEditorWidth(next); localStorage.setItem('biodata-editor-width', next); }} onPointerUp={(event) => { event.currentTarget.dataset.resizing = 'false'; }} onPointerCancel={(event) => { event.currentTarget.dataset.resizing = 'false'; }} onKeyDown={(event) => { if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return; event.preventDefault(); const current = document.querySelector('.editor-pane')?.getBoundingClientRect().width ?? 420; const next = `${Math.max(320, current + (event.key === 'ArrowRight' ? 24 : -24))}px`; setEditorWidth(next); localStorage.setItem('biodata-editor-width', next); }} />}
      <section className={`preview-pane ${!showPreview ? 'preview-pane-hidden' : ''} ${mobileView === 'editor' ? 'mobile-preview-hidden' : ''}`}><Preview state={state} setDesign={setDesign} openImageEditor={setImageEditor}/></section>
      {!showPreview && <button className="show-preview-button" onClick={() => { setShowPreview(true); setMobileView('preview'); }}><Eye size={15}/> Show preview</button>}
      <div className="mobile-switcher"><button className={mobileView === 'editor' ? 'active' : ''} onClick={() => setMobileView('editor')}><FileText size={15}/> Editor</button><button className={mobileView === 'preview' ? 'active' : ''} onClick={() => { setShowPreview(true); setMobileView('preview'); }}><Eye size={15}/> Preview</button></div>
    </main>
    {imageEditor && <ImageEditorModal type={imageEditor} state={state} setDesign={setDesign} imageRef={imageEditor === 'background' ? backgroundRef : photoRef} close={() => setImageEditor(null)}/>}
  </div>;
}

const PanelTitle = ({ eyebrow, title, action }) => <div className="mb-5 flex items-start justify-between"><div><div className="eyebrow">{eyebrow}</div>{title && <h1 className="mt-1 text-xl font-bold tracking-tight">{title}</h1>}</div>{action}</div>;
function AutoGrowTextarea({ className, value, onChange, placeholder }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const textarea = ref.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [value]);
  return <textarea ref={ref} className={`${className} text-editor`} rows={1} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)}/>;
}
const Field = ({ label, value, onChange, hint }) => <label className="control-group"><span className="control-label">{label}</span><AutoGrowTextarea className="control" value={value} onChange={onChange}/>{hint && <span className="control-hint">{hint}</span>}</label>;
function ContentPanel({ state, selected, selectedId, language, updateLocalized, updateHeaderText, updateRow, deleteRow, moveRow, addRow }) { const [draggedRow, setDraggedRow] = useState(null); const [dropTarget, setDropTarget] = useState(null); if (selectedId === 'profile') return <div className="editor-card space-y-4"><div><h3 className="font-semibold">{language === 'en' ? 'Profile' : 'प्रोफ़ाइल'}</h3><p className="control-hint">{language === 'en' ? 'Fixed section · stays at the top of your document' : 'स्थिर अनुभाग · दस्तावेज़ के शीर्ष पर रहेगा'}</p></div><Field label="Centered header text (optional)" value={state.profile.headerText ?? ''} onChange={updateHeaderText} hint="Leave empty to hide it. Add a short heading if you want one."/><Field label={`Profile name (${language === 'en' ? 'English' : 'Hindi'})`} value={text(state.profile.name, language)} onChange={(value) => updateLocalized((next) => next.profile.name, value)} hint="Switch the language above to edit the other version."/><Field label={`Subtitle (${language === 'en' ? 'English' : 'Hindi'})`} value={text(state.profile.subtitle, language)} onChange={(value) => updateLocalized((next) => next.profile.subtitle, value)}/></div>; return <div className="space-y-5"><div className="editor-card"><div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">Selected section</h3><span className="text-[10px] text-slate-400">{selected.rows.length} rows</span></div><Field label="Section heading" value={text(selected.title, language)} onChange={(value) => updateLocalized((next) => next.sections.find((section) => section.id === selected.id).title, value)}/><div className="mt-4 space-y-2">{selected.rows.map((row, index) => <div key={`${selected.id}-${index}`} onDragOver={(event) => { event.preventDefault(); setDropTarget(index); }} onDrop={(event) => { event.preventDefault(); const from = Number(event.dataTransfer.getData('text/plain')); if (Number.isInteger(from)) moveRow(from, index); setDraggedRow(null); setDropTarget(null); }} className={`grid grid-cols-[20px_minmax(0,1fr)_minmax(0,1.2fr)_28px] gap-1.5 rounded-md ${dropTarget === index ? 'ring-2 ring-[#c8ad87]' : ''}`}><button type="button" className="mini-delete cursor-grab active:cursor-grabbing" draggable onDragStart={(event) => { event.dataTransfer.setData('text/plain', String(index)); event.dataTransfer.effectAllowed = 'move'; setDraggedRow(index); }} onDragEnd={() => { setDraggedRow(null); setDropTarget(null); }} aria-label={`Drag to reorder field ${index + 1}`} title="Drag to reorder"><GripVertical size={15}/></button><AutoGrowTextarea className="mini-control" value={row[language === 'en' ? 0 : 1]} placeholder="Label" onChange={(value) => updateRow(index, language === 'en' ? 0 : 1, value)}/><AutoGrowTextarea className="mini-control" value={row[language === 'en' ? 2 : 3] ?? row[2]} placeholder="Value" onChange={(value) => updateRow(index, language === 'en' ? 2 : 3, value)}/><button className="mini-delete" onClick={() => deleteRow(index)} aria-label="Delete field" title="Delete field"><X size={14}/></button></div>)}</div><button className="add-row-button" onClick={addRow}><Plus size={14}/> Add row</button></div></div>; }
function DesignPanel({ state, setDesign, openImageEditor }) {
  const d = state.design;
  return <div className="space-y-4">
    <div className="editor-card"><h3 className="mb-4 font-semibold">Typography</h3><Range label="Section headings" value={d.headingSize} min={12} max={28} onChange={(value) => setDesign('headingSize', Number(value))}/><Range label="Column 1 labels" value={d.labelSize} min={10} max={18} onChange={(value) => setDesign('labelSize', Number(value))}/><Range label="Column 2 values" value={d.valueSize} min={10} max={18} onChange={(value) => setDesign('valueSize', Number(value))}/></div>
    <div className="editor-card space-y-3"><h3 className="font-semibold">Colors</h3><Color label="Headings" value={d.headingColor} onChange={(value) => setDesign('headingColor', value)}/><Color label="Column 1" value={d.labelColor} onChange={(value) => setDesign('labelColor', value)}/><Color label="Column 2" value={d.valueColor} onChange={(value) => setDesign('valueColor', value)}/></div>
    <div className="editor-card space-y-3"><h3 className="font-semibold">Lines</h3><label className="line-toggle"><span><strong>Section heading line</strong><small>Divider under each section title</small></span><input type="checkbox" checked={d.showHeadingLine ?? true} onChange={(event) => setDesign('showHeadingLine', event.target.checked)}/></label><label className="line-toggle"><span><strong>Table row lines</strong><small>Dividers between table rows</small></span><input type="checkbox" checked={d.showTableLines ?? true} onChange={(event) => setDesign('showTableLines', event.target.checked)}/></label></div>
    <div className="editor-card space-y-4"><h3 className="font-semibold">Images</h3><Range label={`Background opacity ${Math.round(d.backgroundOpacity * 100)}%`} value={d.backgroundOpacity} min={0} max={1} step={.01} onChange={(value) => setDesign('backgroundOpacity', Number(value))}/><button className="upload-button" onClick={() => openImageEditor('background')}><ImagePlus size={14}/> Edit background</button><button className="upload-button" onClick={() => openImageEditor('photo')}><ImagePlus size={14}/> Edit portrait</button><label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={d.photoEnabled} onChange={(event) => setDesign('photoEnabled', event.target.checked)}/> Show portrait</label></div>
  </div>;
}

function ImageEditorModal({ type, state, setDesign, imageRef, close }) {
  const d = state.design;
  const background = type === 'background';
  const keys = background ? { image: 'background', x: 'backgroundOffsetX', y: 'backgroundOffsetY', zoom: 'backgroundZoom', rotation: 'backgroundRotation' } : { image: 'photo', x: 'photoOffsetX', y: 'photoOffsetY', zoom: 'photoZoom', rotation: 'photoRotation' };
  const zoom = d[keys.zoom] ?? 1;
  const offsetRange = background ? 400 : 150;
  const title = background ? 'Edit background' : 'Edit portrait';
  const rotation = d[keys.rotation] ?? (background ? 0 : 90);
  const rotate = (amount) => setDesign(keys.rotation, ((rotation + amount + 360) % 360));
  const rotated = Math.abs(rotation % 180) === 90;
  return <div className="photo-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div className="photo-modal" role="dialog" aria-modal="true" aria-labelledby="image-editor-title">
      <div className="mb-4 flex items-start justify-between"><div><div className="eyebrow">{background ? 'Background image' : 'Portrait image'}</div><h2 id="image-editor-title" className="mt-1 text-lg font-bold">{title}</h2><p className="mt-1 text-xs text-slate-400">Adjust position, rotation, and zoom in the preview.</p></div><button className="ghost-button" onClick={close}>Done</button></div>
      <div className="photo-adjust-layout"><div className="photo-adjust-main">
        <div className={`photo-crop-stage ${background ? 'background-crop-stage' : ''}`}><img className={rotated ? 'image-rotated' : ''} src={d[keys.image]} alt={`${background ? 'Background' : 'Portrait'} preview`} draggable="false" style={{ transform: `translate(-50%, -50%) translate(${(d[keys.x] ?? 0) * (background ? 1 : 2)}px, ${(d[keys.y] ?? 0) * (background ? 1 : 2)}px) rotate(${rotation}deg) scale(${zoom})` }}/></div>
        <label className="photo-horizontal-control"><input type="range" aria-label="Horizontal image position" min={-offsetRange} max={offsetRange} value={d[keys.x] ?? 0} onChange={(event) => setDesign(keys.x, Number(event.target.value))}/><span className="photo-axis-value">{d[keys.x] ?? 0}px</span></label>
      </div><label className="photo-vertical-control"><input className="photo-vertical-slider" type="range" aria-label="Vertical image position" min={-offsetRange} max={offsetRange} value={d[keys.y] ?? 0} onChange={(event) => setDesign(keys.y, Number(event.target.value))}/><span className="photo-axis-value">{d[keys.y] ?? 0}px</span></label></div>
      <div className="photo-rotate-control"><span className="control-label">Rotation</span><div className="flex gap-2"><button className="secondary-button" onClick={() => rotate(-90)}><RotateCcw size={14}/> Rotate left</button><button className="secondary-button" onClick={() => rotate(90)}><RotateCw size={14}/> Rotate right</button></div></div>
      <div className="photo-zoom-control"><Range label="Zoom" value={zoom} min={.5} max={background ? 2 : 5} step={.05} unit="×" onChange={(value) => setDesign(keys.zoom, Number(value))}/></div>
      {!background && <div className="photo-modal-actions"><span className="photo-modal-spacer"/><label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={d.photoBorder ?? true} onChange={(event) => setDesign('photoBorder', event.target.checked)}/> Border</label><label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={d.photoShadow ?? true} onChange={(event) => setDesign('photoShadow', event.target.checked)}/> Shadow</label></div>}
      <div className="mt-4 flex gap-2"><button className="upload-button" onClick={() => imageRef.current.click()}><ImagePlus size={14}/> Replace {background ? 'background' : 'portrait'}</button><button className="upload-button" onClick={() => { setDesign(keys.x, 0); setDesign(keys.y, 0); setDesign(keys.zoom, 1); setDesign(keys.rotation, 0); }}>Reset adjustments</button></div>
    </div>
  </div>;
}

const Range = ({ label, value, min, max, step = 1, unit, onChange }) => <label className="control-group"><div className="flex justify-between"><span className="control-label">{label}</span><span className="text-[11px] text-[#9d743d]">{typeof unit === 'function' ? unit(value) : `${value}${unit ?? (step < 1 ? '' : 'px')}`}</span></div><input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(event.target.value)}/></label>;
const Color = ({ label, value, onChange }) => <label className="flex items-center justify-between text-xs"><span className="control-label">{label}</span><span className="flex items-center gap-2"><input type="color" value={value} onChange={(event) => onChange(event.target.value)}/><code className="text-[10px] text-slate-400">{value}</code></span></label>;
function Preview({ state, setDesign, openImageEditor }) { const d = state.design; const [selected, setSelected] = useState(false); useEffect(() => { if (!selected) return; const dismissSelection = (event) => { if (!event.target.closest?.('.photo-widget')) setSelected(false); }; document.addEventListener('pointerdown', dismissSelection); return () => document.removeEventListener('pointerdown', dismissSelection); }, [selected]); const [gesture, setGesture] = useState(null); const photoWidth = d.photoWidth ?? 240; const photoHeight = d.photoHeight ?? 336; const photoLeft = Math.min(d.photoLeft ?? 621, 794 - photoWidth - 32); const photoTop = d.photoTop ?? 42; const framePointerDown = (event) => { if (event.target.closest('.photo-resize-handle, .photo-edit-action')) return; event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); setSelected(true); setGesture({ type: 'move', x: event.clientX, y: event.clientY, left: photoLeft, top: photoTop }); }; const resizePointerDown = (event) => { event.preventDefault(); event.stopPropagation(); event.currentTarget.setPointerCapture(event.pointerId); setSelected(true); setGesture({ type: 'resize', x: event.clientX, y: event.clientY, width: photoWidth, height: photoHeight }); }; const pointerMove = (event) => { if (!gesture) return; const dx = event.clientX - gesture.x; const dy = event.clientY - gesture.y; if (gesture.type === 'move') { setDesign('photoLeft', Math.max(0, Math.min(794 - photoWidth - 32, gesture.left + dx))); setDesign('photoTop', Math.max(0, gesture.top + dy)); } else { const factor = 794 / event.currentTarget.closest('.paper').getBoundingClientRect().width; setDesign('photoWidth', Math.max(80, gesture.width + dx * factor)); setDesign('photoHeight', Math.max(100, gesture.height + dy * factor)); } }; const pointerEnd = () => setGesture(null); return <div className="paper-wrap"><article className="paper" onClick={(event) => { if (event.target === event.currentTarget) setSelected(false); }} style={{ '--heading-size': `${d.headingSize}px`, '--label-size': `${d.labelSize}px`, '--value-size': `${d.valueSize}px`, '--heading-color': d.headingColor, '--label-color': d.labelColor, '--value-color': d.valueColor, '--heading-line-color': d.showHeadingLine === false ? 'transparent' : '#c6a56e', '--table-line-color': d.showTableLines === false ? 'transparent' : '#e3ded6' }}><div className="paper-background" style={{ backgroundImage: `url("${d.background}")`, opacity: d.backgroundOpacity, transform: `translate(${d.backgroundOffsetX ?? 0}px, ${d.backgroundOffsetY ?? 0}px) rotate(${d.backgroundRotation ?? 0}deg) scale(${d.backgroundZoom ?? 1})` }}/><div className="paper-content">{state.profile.headerText && <div className="paper-invocation">{state.profile.headerText}</div>}<header className="paper-header"><div><h2>{text(state.profile.name, state.language)}</h2><p>{text(state.profile.subtitle, state.language)}</p></div></header>{d.photoEnabled && <div className={`photo-widget ${selected ? 'photo-widget-selected' : ''}`} onPointerDown={framePointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onClick={(event) => { event.stopPropagation(); setSelected(true); }} style={{ left: `${photoLeft - 48}px`, top: `${photoTop - 42}px`, width: `${photoWidth}px`, height: `${photoHeight}px`, borderWidth: d.photoBorder ?? true ? '4px' : '0', boxShadow: d.photoShadow ?? true ? undefined : 'none' }}><div className="photo-widget-crop"><img className={Math.abs((d.photoRotation ?? 90) % 180) === 90 ? 'image-rotated' : ''} draggable="false" src={d.photo} alt="Profile" style={{ transform: `translate(-50%, -50%) translate(${d.photoOffsetX ?? 0}px, ${d.photoOffsetY ?? 0}px) rotate(${d.photoRotation ?? 90}deg) scale(${d.photoZoom ?? 1})` }}/></div>{selected && <><button className="photo-edit-action" onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); openImageEditor('photo'); }}>Edit portrait</button><button className="photo-resize-handle" aria-label="Resize photo" onPointerDown={resizePointerDown}/></>}</div>}{state.sections.map((section) => <section className="biodata-section" key={section.id}><div className="biodata-heading">{text(section.title, state.language)}</div><table><tbody>{section.rows.map((row, index) => <tr key={index}><td>{row[state.language === 'en' ? 0 : 1]}</td><td>{row[state.language === 'en' ? 2 : 3] ?? row[2]}</td></tr>)}</tbody></table></section>)}</div></article></div>; }

createRoot(document.getElementById('root')).render(<App/>);

