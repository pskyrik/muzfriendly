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
