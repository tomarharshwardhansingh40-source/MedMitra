import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Chip from '../components/ui/Chip';
import SectionHeading from '../components/ui/SectionHeading';
import EmptyIllustration from '../components/ui/EmptyIllustration';
import { GLOSSARY_TERMS, LEARN_CATEGORIES } from '../data/learnGlossary';

export default function LearnPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.whatItChecks.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeading
        eyebrow="Health Library · 20 Common Tests"
        title="What does this lab test mean?"
        subtitle="Search plain-language explanations for common blood, sugar, thyroid, heart, and organ markers."
      />

      {/* Search + Category Chips */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search HbA1c, TSH, LDL, creatinine..."
            aria-label="Search health glossary"
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-3 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {LEARN_CATEGORIES.map((cat) => (
            <Chip
              key={cat}
              active={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Chip>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((item) => (
            <Card key={item.term} className="cv-auto space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-[var(--text)]">{item.term}</h3>
                <Badge tone="brand">{item.category}</Badge>
              </div>
              <p className="text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                Typical adult reference: {item.normalHint}
              </p>
              <p className="text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                {item.meaning}
              </p>
              <p className="rounded-xl bg-indigo-50/50 p-2.5 text-xs text-[var(--muted)] dark:bg-white/5">
                <span className="font-semibold text-[var(--text)]">What is this test for? </span>
                {item.whatItChecks}
              </p>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <EmptyIllustration
            variant="empty"
            title="No matching tests found"
            subtitle="Try searching a different term or switch category back to All."
          />
        </Card>
      )}
    </div>
  );
}
