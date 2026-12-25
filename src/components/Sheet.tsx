import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';

export function Sheet({ open, title, onClose, children }: { open: boolean; title: string; onClose(): void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!open || !element) return;
    element.showModal();
    return () => element.close();
  }, [open]);

  // Keep the dialog mounted until close() restores focus to the opener.
  return <dialog ref={dialog} className="sheet-backdrop" aria-labelledby={titleId}
    onCancel={event => { event.preventDefault(); onClose(); }}
    onMouseDown={event => { if (event.currentTarget === event.target) onClose(); }}>
    {open && <section className="sheet">
      <div className="sheet-handle" aria-hidden="true" />
      <header className="sheet-header">
        <h2 id={titleId}>{title}</h2>
        <button type="button" className="icon-button" onClick={onClose} aria-label={`Close ${title}`}>×</button>
      </header>
      {children}
    </section>}
  </dialog>;
}
