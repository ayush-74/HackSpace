import { useState } from 'react';
import { Mail, MessageCircle, MapPin, Send } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { Field, inputClass } from '../components/Field';
import Button from '../components/Button';

export default function Contact() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: 'General Query', message: '' });
  const [sending, setSending] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    // No backend endpoint for contact submissions yet — this simulates the send.
    setTimeout(() => {
      toast.success('Message sent — we will get back to you soon!');
      setForm({ name: '', email: '', subject: 'General Query', message: '' });
      setSending(false);
    }, 700);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-3">Contact Us</h1>
        <p className="text-secondary">Questions, feedback, or bug reports — we'd love to hear from you.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <ContactRow icon={Mail} label="Support Email" value="support@hackspace.com" />
          <ContactRow icon={MessageCircle} label="Discord Server" value="discord.gg/hackspace" />
          <ContactRow icon={MapPin} label="Headquarters" value="Pune, Maharashtra, India" />
        </div>

        <form onSubmit={submit} className="lg:col-span-3 surface border rounded-2xl p-6">
          <div className="grid sm:grid-cols-2 gap-x-4">
            <Field label="Full Name">
              <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
            </Field>
            <Field label="Email">
              <input required type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
            </Field>
          </div>
          <Field label="Subject">
            <select value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }}>
              <option>Bug Report</option>
              <option>Feature Request</option>
              <option>General Query</option>
            </select>
          </Field>
          <Field label="Message">
            <textarea required rows={5} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Button type="submit" loading={sending} className="w-full"><Send size={14} /> Send Message</Button>
        </form>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="surface border rounded-2xl p-5 flex items-center gap-4">
      <span className="w-11 h-11 rounded-xl bg-emerald/10 flex items-center justify-center shrink-0">
        <Icon size={18} className="text-emerald" />
      </span>
      <div>
        <p className="text-xs text-secondary">{label}</p>
        <p className="text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}
