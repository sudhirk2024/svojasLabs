import { useMemo, useState } from 'react';
import { Send } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '@/services/contact';
import { trackEvent } from '@/services/analytics';
import { cn } from '@/lib/cn';

const EXPERIENCE_OPTIONS = ['3–5 yrs', '5–10 yrs', '10+ yrs'];
const MODE_OPTIONS = ['Viman Nagar in-person (Pune)', 'Live online (pan-India)'];
const TOPIC_OPTIONS = [
  '6-month syllabus PDF',
  '1-on-1 career-fit call',
  'Upcoming cohort dates',
  'Free 90-minute masterclass',
];

interface RadioGroupProps {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  columns: string;
  activeClassName: string;
  idleClassName: string;
}

/** Accessible radio group: real inputs, styled labels, keyboard support. */
function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  columns,
  activeClassName,
  idleClassName,
}: RadioGroupProps) {
  return (
    <fieldset>
      <legend className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
        {legend}
      </legend>
      <div className={cn('mt-2 grid gap-2.5', columns)}>
        {options.map((option) => {
          const active = value === option;
          return (
            <label
              key={option}
              className={cn(
                'cursor-pointer rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-all',
                'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-indigo-500 has-[:focus-visible]:ring-offset-2',
                active ? activeClassName : idleClassName
              )}
            >
              <input
                type="radio"
                name={name}
                value={option}
                checked={active}
                onChange={() => onChange(option)}
                className="sr-only"
              />
              {option}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function EnquiryBuilder() {
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('5–10 yrs');
  const [mode, setMode] = useState(MODE_OPTIONS[0]);
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [note, setNote] = useState('');

  const message = useMemo(() => {
    const greeting = name.trim()
      ? `Hi ${CONTACT_CONFIG.instructorName}, I'm ${name.trim()}.`
      : `Hi ${CONTACT_CONFIG.instructorName},`;
    const parts = [
      `${greeting} I'm reaching out regarding ${CONTACT_CONFIG.brandName}.`,
      `• Experience: ${experience}`,
      `• Preferred mode: ${mode}`,
      `• Enquiry topic: ${topic}`,
    ];
    if (note.trim()) parts.push(`• Note: ${note.trim()}`);
    return parts.join('\n');
  }, [name, experience, mode, topic, note]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 shadow-sm lg:col-span-7">
      <h3 className="text-xl font-bold text-slate-900">Quick WhatsApp enquiry builder</h3>
      <p className="mt-1 text-sm text-slate-600">
        Pick your options to generate a structured message instantly. Nothing is stored on a server.
      </p>

      <form className="mt-6 space-y-5" onSubmit={(event) => event.preventDefault()}>
        <RadioGroup
          legend="1. Your engineering experience"
          name="experience"
          options={EXPERIENCE_OPTIONS}
          value={experience}
          onChange={setExperience}
          columns="grid-cols-3"
          activeClassName="border-indigo-600 bg-indigo-600 text-white shadow-sm"
          idleClassName="border-slate-300 bg-white text-slate-700 hover:border-indigo-400"
        />

        <RadioGroup
          legend="2. Preferred learning mode"
          name="mode"
          options={MODE_OPTIONS}
          value={mode}
          onChange={setMode}
          columns="grid-cols-1 sm:grid-cols-2"
          activeClassName="border-indigo-600 bg-indigo-600 text-white shadow-sm"
          idleClassName="border-slate-300 bg-white text-slate-700 hover:border-indigo-400"
        />

        <RadioGroup
          legend="3. Enquiry topic"
          name="topic"
          options={TOPIC_OPTIONS}
          value={topic}
          onChange={setTopic}
          columns="grid-cols-1 sm:grid-cols-2"
          activeClassName="border-emerald-600 bg-emerald-600 text-white shadow-sm"
          idleClassName="border-slate-300 bg-white text-slate-700 hover:border-emerald-400"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="builder-name"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Your name (optional)
            </label>
            <input
              id="builder-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g., Rohan Kulkarni"
              autoComplete="name"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div>
            <label
              htmlFor="builder-note"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-600"
            >
              Specific question (optional)
            </label>
            <input
              id="builder-note"
              type="text"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="e.g., currently working in Java/Spring"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              WhatsApp message preview
            </span>
            <span className="font-mono text-[11px] text-emerald-600">Ready to send</span>
          </div>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
            {message}
          </pre>
        </div>

        <a
          href={buildWhatsAppUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('whatsapp_click', { placement: 'enquiry_builder', topic, mode })
          }
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500 focus-visible:ring-emerald-400 sm:text-base"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          Send on WhatsApp
        </a>
      </form>
    </div>
  );
}
