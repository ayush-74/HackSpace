import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Link2, X, Search } from 'lucide-react';
import { SheetAPI, SheetProblemsAPI } from '../../api/endpoints';
import { useToast } from '../../context/ToastContext';
import DifficultyBadge from '../../components/DifficultyBadge';
import { SkeletonCard } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import { Field, inputClass } from '../../components/Field';

export default function AdminSheets() {
  const toast = useToast();
  const [sheets, setSheets] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '' });
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [linkerSheet, setLinkerSheet] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await SheetAPI.getAll();
      setSheets(data || []);
    } catch {
      toast.error('Could not load sheets.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const openCreate = () => { setEditing(null); setForm({ title: '', description: '' }); setFormModalOpen(true); };
  const openEdit = (s) => { setEditing(s); setForm({ title: s.title, description: s.description || '' }); setFormModalOpen(true); };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) {
        await SheetAPI.update(editing.id, form);
        toast.success('Sheet updated');
      } else {
        await SheetAPI.create(form);
        toast.success('Sheet created');
      }
      setFormModalOpen(false);
      load();
    } catch {
      toast.error('Could not save sheet.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await SheetAPI.remove(id);
      toast.success('Sheet deleted');
      setSheets((prev) => prev.filter((s) => s.id !== id));
    } catch {
      toast.error('Could not delete sheet.');
    } finally {
      setConfirmDelete(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-semibold text-lg">Manage Sheets</h2>
          <p className="text-xs text-secondary">{sheets.length} sheets</p>
        </div>
        <Button onClick={openCreate}><Plus size={16} /> Create Sheet</Button>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 gap-4">{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</div>
      ) : sheets.length === 0 ? (
        <EmptyState title="No sheets found" description="Create your first sheet to start linking problems." action={<Button onClick={openCreate}><Plus size={16} /> Create Sheet</Button>} />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {sheets.map((s) => (
            <div key={s.id} className="surface border rounded-2xl p-5">
              <h3 className="font-semibold mb-1">{s.title}</h3>
              <p className="text-sm text-secondary line-clamp-2 mb-4">{s.description}</p>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={() => setLinkerSheet(s)}><Link2 size={13} /> Manage Problems</Button>
                <Button size="sm" variant="ghost" onClick={() => openEdit(s)}><Pencil size={13} /></Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirmDelete(s)} className="text-difficulty-hard"><Trash2 size={13} /></Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={formModalOpen} onClose={() => setFormModalOpen(false)} title={editing ? 'Edit Sheet' : 'Create Sheet'}>
        <Field label="Title">
          <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <Field label="Description">
          <textarea rows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <div className="flex justify-end gap-2 mt-2">
          <Button variant="outline" onClick={() => setFormModalOpen(false)}>Cancel</Button>
          <Button onClick={save} loading={saving} disabled={!form.title}>{editing ? 'Save Changes' : 'Create Sheet'}</Button>
        </div>
      </Modal>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Sheet">
        <p className="text-sm text-secondary mb-5">Delete <strong className="text-current">{confirmDelete?.title}</strong>? Its problem links will also be removed.</p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setConfirmDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => remove(confirmDelete.id)}>Delete</Button>
        </div>
      </Modal>

      {linkerSheet && <ProblemLinker sheet={linkerSheet} onClose={() => setLinkerSheet(null)} />}
    </div>
  );
}

function ProblemLinker({ sheet, onClose }) {
  const toast = useToast();
  const [linked, setLinked] = useState([]);
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const [linkedRes, availableRes] = await Promise.all([
        SheetProblemsAPI.getProblemsBySheet(sheet.id),
        SheetProblemsAPI.getAvailableProblems(sheet.id),
      ]);
      setLinked(linkedRes.data || []);
      setAvailable(availableRes.data || []);
    } catch {
      toast.error('Could not load problems for this sheet.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [sheet.id]);

  const add = async (problem) => {
    setBusyId(problem.id ?? problem.problemId);
    try {
      await SheetProblemsAPI.addProblemToSheet(sheet.id, problem.id ?? problem.problemId);
      toast.success(`${problem.title} added to sheet`);
      load();
    } catch {
      toast.error('Could not add problem.');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (problem) => {
    const id = problem.id ?? problem.problemId;
    setBusyId(id);
    try {
      await SheetProblemsAPI.removeProblemFromSheet(sheet.id, id);
      toast.success(`${problem.title} removed from sheet`);
      load();
    } catch {
      toast.error('Could not remove problem.');
    } finally {
      setBusyId(null);
    }
  };

  const filteredAvailable = available.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <Modal open onClose={onClose} title={`Manage Problems · ${sheet.title}`} wide>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <h4 className="text-sm font-semibold mb-2">In this sheet ({linked.length})</h4>
          <div className="border rounded-xl max-h-72 overflow-y-auto divide-y" style={{ borderColor: 'var(--border)' }}>
            {loading && <div className="p-4 text-sm text-secondary">Loading…</div>}
            {!loading && linked.length === 0 && <div className="p-4 text-sm text-secondary">No problems linked yet.</div>}
            {!loading && linked.map((p) => (
              <div key={p.id ?? p.problemId} className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{p.title}</p>
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
                <button disabled={busyId === (p.id ?? p.problemId)} onClick={() => remove(p)} className="p-1.5 rounded-lg hover:bg-difficulty-hard/10 text-difficulty-hard shrink-0">
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-2">Available to add ({available.length})</h4>
          <div className="relative mb-2">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" className={inputClass('pl-8 py-1.5 text-xs')} style={{ borderColor: 'var(--border)' }} />
          </div>
          <div className="border rounded-xl max-h-60 overflow-y-auto divide-y" style={{ borderColor: 'var(--border)' }}>
            {loading && <div className="p-4 text-sm text-secondary">Loading…</div>}
            {!loading && filteredAvailable.length === 0 && <div className="p-4 text-sm text-secondary">Nothing left to add.</div>}
            {!loading && filteredAvailable.map((p) => (
              <div key={p.id ?? p.problemId} className="flex items-center justify-between gap-2 px-3 py-2.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{p.title}</p>
                  <DifficultyBadge difficulty={p.difficulty} />
                </div>
                <button disabled={busyId === (p.id ?? p.problemId)} onClick={() => add(p)} className="p-1.5 rounded-lg hover:bg-emerald/10 text-emerald shrink-0">
                  <Plus size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-end mt-5">
        <Button variant="outline" onClick={onClose}>Close</Button>
      </div>
    </Modal>
  );
}
