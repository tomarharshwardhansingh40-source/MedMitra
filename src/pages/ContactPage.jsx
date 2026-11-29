import { useState } from 'react';
import toast from 'react-hot-toast';
import { Send } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please fill in all fields.');
      return;
    }
    toast.success('Thanks for reaching out! Your message has been received.');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      <SectionHeading
        eyebrow="Feedback & Support"
        title="Contact ReportSaathi"
        subtitle="Have a suggestion, language feedback, or question? Send us a note."
      />

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-[var(--text)]">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-indigo-500 focus:outline-none dark:bg-white/5"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold text-[var(--text)]">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="aarav@example.com"
              className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-indigo-500 focus:outline-none dark:bg-white/5"
            />
          </div>

          <div>
            <label htmlFor="contact-msg" className="mb-1.5 block text-xs font-bold text-[var(--text)]">
              Message
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can improve ReportSaathi..."
              className="w-full rounded-xl border border-[var(--border)] bg-slate-50/70 px-3.5 py-2.5 text-sm text-[var(--text)] focus:border-indigo-500 focus:outline-none dark:bg-white/5"
            />
          </div>

          <Button type="submit">
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send message</span>
          </Button>
        </form>
      </Card>
    </div>
  );
}
