import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { ProblemAPI } from '../../api/endpoints';
import { useToast } from '../../context/ToastContext';
import DifficultyBadge from '../../components/DifficultyBadge';
import { SkeletonRow } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import Button from '../../components/Button';
import { Field, inputClass } from '../../components/Field';

const emptyForm = { title: '', difficulty: 'EASY', problemUrl: '', youtubeUrl: '' };

export default function AdminProblems() {
  const toast = useToast();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await ProblemAPI.getAll();
      setProblems(data || []);
    } catch {
      toast.error('Could not load problems.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (p) => { setEditing(p); setForm({ title: p.title, difficulty: p.difficulty, problemUrl: p.problemUrl || '', youtubeUrl: p.youtubeUrl || '' }); setModalOpen(true); };

  const save = async () => {
    setSaving(true);
    try {
      if (editing) {
        await ProblemAPI.update(editing.id, form);
        toast.success('Problem updated');
      } else {
        await ProblemAPI.create(form);
        toast.success('Problem created');
      }
      setModalOpen(false);
      load();
    } catch {
      toast.error('Could not save problem.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    try {
      await ProblemAPI.remove(id);
      toast.success('Problem Deleted');
      setProblems((prev) => prev.filter((p) => p.id !== id));
    } catch {
      toast.error('Could not delete problem.');
    } finally {
      setConfirmDelete(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-semibold text-lg">Problem Repository</h2>
          <p className="text-xs text-secondary">{problems.length} problems</p>
        </div>
        <Button onClick={openCreate}><Plus size={16} /> Add New Problem</Button>
      </div>

      <div className="surface border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-secondary uppercase tracking-wide border-b" style={{ borderColor: 'var(--border)' }}>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Difficulty</th>
                <th className="px-4 py-3">Link</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {loading && Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
              {!loading && problems.map((p) => (
                <tr key={p.id} className="hover:bg-emerald/5 transition">
                  <td className="px-4 py-3 text-secondary">#{p.id}</td>
                  <td className="px-4 py-3 font-medium">{p.title}</td>
                  <td className="px-4 py-3"><DifficultyBadge difficulty={p.difficulty} /></td>
                  <td className="px-4 py-3">
                    {p.problemUrl ? (
                      <a href={p.problemUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-emerald hover:underline">
                        Open <ExternalLink size={11} />
                      </a>
                    ) : <span className="text-xs text-secondary">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-emerald/10"><Pencil size={14} /></button>
                      <button onClick={() => setConfirmDelete(p)} className="p-1.5 rounded-lg hover:bg-difficulty-hard/10 text-difficulty-hard"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && problems.length === 0 && (
          <div className="p-10"><EmptyState title="No problems yet" description="Add your first problem to get started." action={<Button onClick={openCreate}><Plus size={16} /> Add New Problem</Button>} /></div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Problem' : 'Add New Problem'}>
        <Field label="Title">
          <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <Field label="Difficulty">
          <select value={form.difficulty} onChange={(e) => setForm((f) => ({ ...f, difficulty: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }}>
            <option value="EASY">EASY</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="HARD">HARD</option>
          </select>
        </Field>
        <Field label="LeetCode / Problem URL">
          <input value={form.problemUrl} onChange={(e) => setForm((f) => ({ ...f, problemUrl: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <Field label="YouTube Video URL (optional)">
          <input value={form.youtubeUrl} onChange={(e) => setForm((f) => ({ ...f, youtubeUrl: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <div className="flex justify-end gap-2 mt-2">
          <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
          <Button onClick={save} loading={saving} disabled={!form.title}>{editing ? 'Save Changes' : 'Create Problem'}</Button>
        </div>
      </Modal>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Delete Problem">
        <p className="text-sm text-secondary mb-5">
          Delete <strong className="text-current">{confirmDelete?.title}</strong>? This can't be undone and will remove it from any sheets.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setConfirmDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => remove(confirmDelete.id)}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}
