import { useEffect, useState } from 'react';
import { Plus, Search, Briefcase, Building2, Trash2 } from 'lucide-react';
import { InterviewExperienceAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SkeletonCard } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { Field, inputClass } from '../components/Field';

export default function InterviewExperiences() {
  const { user, isAdmin } = useAuth();
  const toast = useToast();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyQuery, setCompanyQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ companyName: '', role: '', yearsOfExperience: '', experience: '' });
  const [saving, setSaving] = useState(false);

  const load = async (company) => {
    setLoading(true);
    try {
      const { data } = company
        ? await InterviewExperienceAPI.searchByCompany(company)
        : await InterviewExperienceAPI.getAll();
      setExperiences(data || []);
    } catch {
      toast.error('Could not load interview experiences.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    load(companyQuery.trim() || undefined);
  };

  const submit = async () => {
    if (!user?.id) { toast.error('Link your account ID from your profile first.'); return; }
    setSaving(true);
    try {
      await InterviewExperienceAPI.add({
        companyName: form.companyName,
        role: form.role,
        yearsOfExperience: form.yearsOfExperience ? Number(form.yearsOfExperience) : null,
        experience: form.experience,
        userId: user.id,
      });
      toast.success('Your experience has been shared');
      setModalOpen(false);
      setForm({ companyName: '', role: '', yearsOfExperience: '', experience: '' });
      load();
    } catch {
      toast.error('Could not share your experience.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await InterviewExperienceAPI.remove(id);
      toast.success('Interview Experience Deleted');
      setExperiences((prev) => prev.filter((e) => e.id !== id));
    } catch {
      toast.error('Only admins can delete experiences.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1">Interview Experiences</h1>
          <p className="text-secondary text-sm">Real stories from candidates at top product companies.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}><Plus size={16} /> Share Your Experience</Button>
      </div>

      <form onSubmit={handleSearch} className="relative mb-8 max-w-sm">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary" />
        <input
          value={companyQuery}
          onChange={(e) => setCompanyQuery(e.target.value)}
          placeholder="Search by company (e.g. Amazon)…"
          className="w-full rounded-xl border bg-transparent pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald focus-ring"
          style={{ borderColor: 'var(--border)' }}
        />
      </form>

      {loading ? (
        <div className="space-y-4">{Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}</div>
      ) : experiences.length === 0 ? (
        <EmptyState icon={Briefcase} title="No experiences found" description="Be the first to share your interview journey." action={<Button onClick={() => setModalOpen(true)}><Plus size={16} /> Share Your Experience</Button>} />
      ) : (
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div key={exp.id} className="surface border rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-emerald/10 flex items-center justify-center shrink-0">
                    <Building2 size={18} className="text-emerald" />
                  </span>
                  <div>
                    <p className="font-semibold">{exp.companyName}</p>
                    <p className="text-xs text-secondary">{exp.role}{exp.yearsOfExperience != null ? ` · ${exp.yearsOfExperience} yrs experience` : ''}</p>
                  </div>
                </div>
                {isAdmin && (
                  <button onClick={() => remove(exp.id)} className="p-1.5 rounded-lg hover:bg-difficulty-hard/10 text-difficulty-hard shrink-0">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
              <p className={`text-sm text-secondary ${expanded === exp.id ? '' : 'line-clamp-3'}`}>{exp.experience}</p>
              {exp.experience?.length > 200 && (
                <button onClick={() => setExpanded(expanded === exp.id ? null : exp.id)} className="text-xs font-semibold text-emerald hover:underline mt-2">
                  {expanded === exp.id ? 'Show less' : 'Read Full Story'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Share Your Experience" wide>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Company Name">
            <input value={form.companyName} onChange={(e) => setForm((f) => ({ ...f, companyName: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Field label="Target Role">
            <input value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))} placeholder="SDE-1" className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
        </div>
        <Field label="Years of Experience">
          <input type="number" min="0" value={form.yearsOfExperience} onChange={(e) => setForm((f) => ({ ...f, yearsOfExperience: e.target.value }))} className={inputClass('max-w-[160px]')} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <Field label="Experience Details">
          <textarea rows={7} value={form.experience} onChange={(e) => setForm((f) => ({ ...f, experience: e.target.value }))} placeholder="Walk through your rounds, questions asked, and takeaways…" className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <div className="flex justify-end gap-2 mt-2">
          <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
          <Button onClick={submit} loading={saving} disabled={!form.companyName || !form.role || !form.experience}>Share Experience</Button>
        </div>
      </Modal>
    </div>
  );
}
