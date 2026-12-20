import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProjectItem } from '../types/portfolio';

interface CommandPaletteProps {
  projects: ProjectItem[];
  onSelectProject: (slug: string) => void;
  onJumpSection: (sectionId?: string) => void;
  onOpenAbout: () => void;
}

interface CommandItem {
  id: string;
  kicker: string;
  label: string;
  keywords: string;
  action: () => void;
}

/**
 * Minimal Cmd+K / Ctrl+K Command Palette for jumping to projects, sections, About, and Print/PDF.
 */
export function CommandPalette({
  projects,
  onSelectProject,
  onJumpSection,
  onOpenAbout,
}: CommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [isOpen]);

  const commands = useMemo<CommandItem[]>(() => {
    const projectCmds: CommandItem[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      kicker: `PLATE ${p.indexNumber}`,
      label: p.title,
      keywords: `${p.indexNumber} ${p.title} ${p.subtitle || ''} ${p.oneLiner} ${p.slug}`,
      action: () => onSelectProject(p.slug),
    }));

    const navCmds: CommandItem[] = [
      {
        id: 'sec-hero',
        kicker: '00 SECTION',
        label: 'Hero · Opening Portal',
        keywords: 'hero top opening 00',
        action: () => onJumpSection(),
      },
      {
        id: 'sec-works',
        kicker: '01 SECTION',
        label: 'Selected Works',
        keywords: 'works projects archive gallery 01',
        action: () => onJumpSection('works'),
      },
      {
        id: 'sec-about',
        kicker: 'PRACTICE',
        label: 'About · Jinseok Jeong',
        keywords: 'about profile resume cv contact',
        action: () => onOpenAbout(),
      },
      {
        id: 'act-print',
        kicker: 'EXPORT',
        label: 'Print / PDF Summary',
        keywords: 'print pdf export summary a4',
        action: () => window.print(),
      },
    ];

    return [...projectCmds, ...navCmds];
  }, [projects, onSelectProject, onJumpSection, onOpenAbout]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.kicker.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!isOpen) return null;

  const runItem = (item: CommandItem | undefined) => {
    if (!item) return;
    setIsOpen(false);
    item.action();
  };

  return (
    <div
      className="jt-cmd-backdrop no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div className="jt-cmd-panel">
        <input
          ref={inputRef}
          type="text"
          className="jt-cmd-input"
          placeholder="Search plates (01–04), #hero, #works, About, Print..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && filtered.length > 0) {
              e.preventDefault();
              setActiveIdx((i) => (i + 1) % filtered.length);
            } else if (e.key === 'ArrowUp' && filtered.length > 0) {
              e.preventDefault();
              setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
            } else if (e.key === 'Enter') {
              e.preventDefault();
              runItem(filtered[activeIdx]);
            }
          }}
        />
        <div className="jt-cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="jt-cmd-item" style={{ opacity: 0.55 }}>
              No matching commands
            </div>
          ) : (
            filtered.map((cmd, idx) => (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className={`jt-cmd-item ${idx === activeIdx ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => runItem(cmd)}
              >
                <span className="mono-index">{cmd.kicker}</span>
                <span>{cmd.label}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
