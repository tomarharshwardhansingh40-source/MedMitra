import Accordion from '../components/ui/Accordion';
import SectionHeading from '../components/ui/SectionHeading';
import { FAQ_ITEMS } from '../data/learnGlossary';

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeading
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        subtitle="Everything you should know about privacy, accuracy, languages, and safe medical use."
      />

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => (
          <Accordion
            key={item.q}
            defaultOpen={idx === 0}
            header={
              <span className="text-sm font-bold text-[var(--text)] sm:text-base">
                {item.q}
              </span>
            }
          >
            <p className="text-xs leading-relaxed text-[var(--muted)] sm:text-sm">
              {item.a}
            </p>
          </Accordion>
        ))}
      </div>
    </div>
  );
}
