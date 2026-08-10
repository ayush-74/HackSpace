import { useEffect, useState } from 'react';
import { Plus, StickyNote, Trash2, Pencil, Download, Lock, Crown } from 'lucide-react';
import { NoteAPI } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { SkeletonCard } from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import Button from '../components/Button';
import PremiumModal from '../components/PremiumModal';
import { Field, inputClass } from '../components/Field';

export default function Notes() {
  const { isAdmin, isPremium } = useAuth();
  const toast = useToast();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', file: null });
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [premiumModalOpen, setPremiumModalOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await NoteAPI.getAll();
      setNotes(data || []);
    } catch {
      toast.error('Could not load notes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const openCreate = () => { setEditing(null); setForm({ title: '', description: '', file: null }); setModalOpen(true); };
  const openEdit = (n) => { setEditing(n); setForm({ title: n.title, description: n.description, file: null }); setModalOpen(true); };

  const save = async () => {
    if (!editing && !form.file) {
      toast.error('Please attach a file for the note.');
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await NoteAPI.update(editing.id, { title: form.title, description: form.description });
        toast.success('Note updated');
      } else {
        const fd = new FormData();
        fd.append('title', form.title);
        fd.append('description', form.description);
        fd.append('file', form.file);
        await NoteAPI.upload(fd);
        toast.success('Note created');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save note.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;
    try {
      await NoteAPI.remove(deleteTarget.id);
      toast.success('Note Deleted');
      setNotes((prev) => prev.filter((n) => n.id !== deleteTarget.id));
    } catch {
      toast.error('Could not delete note.');
    } finally {
      setDeleteTarget(null);
    }
  };

  const download = async (note) => {
    if (!isPremium) {
      setPremiumModalOpen(true);
      return;
    }
    setDownloadingId(note.id);
    try {
      const { data: fileUrl } = await NoteAPI.download(note.id);
      window.open(fileUrl, '_blank', 'noreferrer');
    } catch (err) {
      const msg = err.response?.data?.message || (typeof err.response?.data === 'string' ? err.response.data : null);
      if (err.response?.status === 500 || /premium/i.test(msg || '')) {
        setPremiumModalOpen(true);
      } else {
        toast.error(msg || 'Could not download this note.');
      }
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Notes Library</h1>
          <p className="text-secondary text-sm">
            {isAdmin
              ? 'Curated study material for every AlgoTracker member. Only admins can publish, edit, or remove notes.'
              : 'Curated study material published by the AlgoTracker team.'}
          </p>
        </div>
        {isAdmin && <Button onClick={openCreate}><Plus size={16} /> New Note</Button>}
      </div>

      {!isAdmin && !isPremium && notes.length > 0 && (
        <div className="mb-6 surface border border-amber-500/40 bg-amber-500/5 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
              <Crown size={18} className="text-amber-500" />
            </span>
            <div>
              <p className="font-semibold text-sm">You're on the free plan</p>
              <p className="text-xs text-secondary">Upgrade to Premium to download any note in this library.</p>
            </div>
          </div>
          <Button onClick={() => setPremiumModalOpen(true)} size="sm">
            <Crown size={14} /> Upgrade
          </Button>
        </div>
      )}

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : notes.length === 0 ? (
        <EmptyState
          icon={StickyNote}
          title="No notes published yet"
          description={isAdmin ? 'Publish your first note for the community.' : 'Check back soon — admins are working on it.'}
          action={isAdmin ? <Button onClick={openCreate}><Plus size={16} /> Write your first note</Button> : undefined}
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {notes.map((n) => (
            <div key={n.id} className="surface border rounded-2xl p-5 flex flex-col">
              <h3 className="font-semibold mb-1.5 line-clamp-1">{n.title}</h3>
              <p className="text-sm text-secondary line-clamp-4 flex-1 mb-3">{n.description}</p>

              <button
                onClick={() => download(n)}
                disabled={downloadingId === n.id}
                className={`inline-flex items-center gap-1.5 text-xs font-semibold mb-3 self-start rounded-full px-3 py-1.5 transition ${
                  isPremium
                    ? 'text-emerald hover:bg-emerald/10'
                    : 'text-amber-500 hover:bg-amber-500/10'
                }`}
              >
                {isPremium ? <Download size={13} /> : <Lock size={13} />}
                {downloadingId === n.id ? 'Fetching…' : isPremium ? (n.fileName || 'Download') : 'Premium only'}
              </button>

              <div className="flex items-center justify-between text-xs text-secondary pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <span>{n.createdOn}</span>
                {isAdmin && (
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(n)} className="p-1.5 rounded-lg hover:bg-emerald/10"><Pencil size={14} /></button>
                    <button onClick={() => setDeleteTarget(n)} className="p-1.5 rounded-lg hover:bg-difficulty-hard/10 text-difficulty-hard"><Trash2 size={14} /></button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {isAdmin && (
        <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Note' : 'New Note'}>
          <Field label="Title">
            <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Field label="Description">
            <textarea rows={5} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          {!editing && (
            <Field label="Attach a file" hint="Required — this is what Premium members will download.">
              <input type="file" onChange={(e) => setForm((f) => ({ ...f, file: e.target.files?.[0] || null }))} className="text-sm" />
            </Field>
          )}
          <div className="flex justify-end gap-2 mt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={save} loading={saving} disabled={!form.title || !form.description}>Save</Button>
          </div>
        </Modal>
      )}

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Note">
        <p className="text-sm text-secondary mb-5">
          Delete <strong className="text-current">{deleteTarget?.title}</strong>? This can't be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="danger" onClick={remove}>Delete</Button>
        </div>
      </Modal>

      <PremiumModal open={premiumModalOpen} onClose={() => setPremiumModalOpen(false)} onSuccess={load} />
    </div>
  );
}
