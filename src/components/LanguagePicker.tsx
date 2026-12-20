import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Globe, Search, Check } from 'lucide-react';
import { LANGUAGE_LIST, LangCode, TRANSLATIONS } from '../data/i18n';

interface LanguagePickerProps {
  value: LangCode;
  onChange: (code: LangCode) => void;
}

export const LanguagePicker: React.FC<LanguagePickerProps> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LANGUAGE_LIST;
    return LANGUAGE_LIST.filter(
      (item) =>
        item.englishName.toLowerCase().includes(q) ||
        item.nativeName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q)
    );
  }, [query]);

  const current = TRANSLATIONS[value];

  return (
    <div ref={wrapRef} className="lang-picker-root">
      <button
        type="button"
        className={open ? 'util-pill is-playing' : 'util-pill'}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((o) => !o)}
        title="Search & switch language (24 languages)"
      >
        <Globe size={13} />
        <span>{current.shortCode}</span>
      </button>

      {open && (
        <div className="lang-popover" role="dialog" aria-label="Choose language">
          <div className="lang-search-row">
            <Search size={13} className="lang-search-icon" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 24 languages..."
              className="lang-search-input"
              aria-label="Search languages"
            />
          </div>

          <ul className="lang-list" role="listbox">
            {filtered.length === 0 ? (
              <li className="lang-empty">No matching language</li>
            ) : (
              filtered.map((item) => {
                const active = item.code === value;
                return (
                  <li key={item.code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={active ? 'lang-option is-active' : 'lang-option'}
                      onClick={() => {
                        onChange(item.code);
                        setOpen(false);
                      }}
                    >
                      <span className="lang-option-names">
                        <strong>{item.nativeName}</strong>
                        <small>{item.englishName}</small>
                      </span>
                      <span className="lang-option-right">
                        {active ? <Check size={13} /> : item.shortCode}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
