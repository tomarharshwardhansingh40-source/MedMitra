import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export default function GlossaryText({ text = '', glossary = [] }) {
  const [activeKey, setActiveKey] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveKey(null);
    };
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setActiveKey(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const validGlossary = useMemo(
    () =>
      Array.isArray(glossary)
        ? glossary.filter((g) => g?.term && g?.meaning)
        : [],
    [glossary]
  );

  const segments = useMemo(() => {
    if (!text || validGlossary.length === 0) return [text];

    const sortedTerms = [...validGlossary].sort(
      (a, b) => b.term.length - a.term.length
    );
    const pattern = sortedTerms.map((g) => escapeRegExp(g.term)).join('|');
    if (!pattern) return [text];

    const regex = new RegExp(`(${pattern})`, 'gi');
    const byLower = new Map(
      sortedTerms.map((g) => [g.term.toLowerCase(), g])
    );

    return text.split(regex).map((part, idx) => {
      const entry = byLower.get(part.toLowerCase());
      if (!entry) return part;
      return { part, entry, key: `${entry.term}-${idx}` };
    });
  }, [text, validGlossary]);

  return (
    <span ref={containerRef} className="relative">
      {segments.map((seg, idx) => {
        if (typeof seg === 'string') {
          return <span key={idx}>{seg}</span>;
        }
        const isOpen = activeKey === seg.key;
        return (
          <span
            key={seg.key}
            className="relative inline-block"
            onMouseEnter={() => setActiveKey(seg.key)}
            onMouseLeave={() => setActiveKey((cur) => (cur === seg.key ? null : cur))}
          >
            <button
              type="button"
              onClick={() => setActiveKey(isOpen ? null : seg.key)}
              aria-expanded={isOpen}
              className="border-b-2 border-dotted border-indigo-500 font-semibold text-indigo-700 underline-offset-4 transition-colors hover:text-pink-600 dark:border-cyan-400 dark:text-cyan-300 dark:hover:text-pink-400"
            >
              {seg.part}
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.span
                  role="tooltip"
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute bottom-full left-1/2 z-40 mb-2 w-56 max-w-[calc(100vw-3rem)] -translate-x-1/2 rounded-2xl border border-[var(--border)] bg-white p-3 text-left text-xs leading-relaxed text-[var(--text)] shadow-soft dark:bg-[#121231] sm:w-64"
                >
                  <span className="block font-bold capitalize text-indigo-600 dark:text-cyan-300">
                    {seg.entry.term}
                  </span>
                  <span className="mt-1 block text-[var(--muted)]">{seg.entry.meaning}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}
