/**
 * Ukládání pracovních dat jen v prohlížeči uživatele (localStorage, prefix „mf-“).
 * Žádná data neodcházejí na server, není potřeba registrace.
 */
export function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem('mf-' + key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem('mf-' + key, JSON.stringify(value));
  } catch {
    /* plné úložiště nebo zakázané cookies – práce pokračuje bez ukládání */
  }
}

export function remove(key: string): void {
  try {
    localStorage.removeItem('mf-' + key);
  } catch {
    /* nic */
  }
}

/** Stáhne text jako soubor Markdown. */
export function downloadText(filename: string, text: string): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }));
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 0);
}

/** Zkopíruje text do schránky a krátce to oznámí na tlačítku. */
export async function copyText(button: HTMLButtonElement, text: string): Promise<void> {
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = 'Zkopírováno';
  } catch {
    button.textContent = 'Kopírování se nepovedlo';
  }
  setTimeout(() => (button.textContent = original), 2000);
}

/** Náhodný index, který se neopakuje dvakrát po sobě. */
export function randomIndex(length: number, current: number): number {
  if (length < 2) return 0;
  let i = current;
  while (i === current) i = Math.floor(Math.random() * length);
  return i;
}

/**
 * Vytiskne jen zadaný text (Markdown-light: `# `, `## `, `- `, odstavce) jako samostatný list.
 * List se přidá přímo do <body>; tiskové CSS v global.css skryje zbytek stránky.
 */
export function printSheet(markdown: string): void {
  document.querySelector('.print-sheet-root')?.remove();
  const sheet = document.createElement('div');
  sheet.className = 'print-sheet-root';
  let ul: HTMLUListElement | null = null;
  for (const line of markdown.split('\n')) {
    if (!line.trim()) { ul = null; continue; }
    let el: HTMLElement;
    if (line.startsWith('- ')) {
      if (!ul) { ul = document.createElement('ul'); sheet.append(ul); }
      el = document.createElement('li'); el.textContent = line.slice(2); ul.append(el); continue;
    }
    ul = null;
    if (line.startsWith('## ')) { el = document.createElement('h3'); el.textContent = line.slice(3); }
    else if (line.startsWith('# ')) { el = document.createElement('h2'); el.textContent = line.slice(2); }
    else { el = document.createElement('p'); el.textContent = line; }
    sheet.append(el);
  }
  document.body.append(sheet);
  document.documentElement.classList.add('print-sheet');
  window.addEventListener('afterprint', () => { document.documentElement.classList.remove('print-sheet'); sheet.remove(); }, { once: true });
  window.print();
}

/** Stáhne data jako soubor JSON. */
export function downloadJson(filename: string, data: unknown): void {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' }));
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 0);
}
