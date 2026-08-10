import { useEffect, useState } from 'react';
import { Trash2, ShieldAlert, Crown } from 'lucide-react';
import { UserAPI } from '../../api/endpoints';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { SkeletonRow } from '../../components/Skeleton';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/Modal';
import Button from '../../components/Button';

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await UserAPI.getAll();
      setUsers(data || []);
    } catch {
      toast.error('Could not load users.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const remove = async (id) => {
    try {
      await UserAPI.remove(id);
      toast.success('User removed');
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch {
      toast.error('Could not remove user.');
    } finally {
      setConfirmDelete(null);
    }
  };

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-semibold text-lg">User Management</h2>
        <p className="text-xs text-secondary">{users.length} registered users</p>
      </div>

      <div className="mb-4 flex items-start gap-2 text-xs text-secondary surface border rounded-xl p-3" style={{ borderColor: 'var(--border)' }}>
        <ShieldAlert size={14} className="shrink-0 mt-0.5 text-amber-500" />
        Role switching isn't wired up here — the backend's update-user endpoint currently only accepts
        name and email, not role. Add a role field to <code>UpdateUserRequest</code> to enable it.
        Premium status is set automatically by a successful Razorpay payment and can't be toggled manually here.
      </div>

      <div className="surface border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-secondary uppercase tracking-wide border-b" style={{ borderColor: 'var(--border)' }}>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Premium</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {loading && Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
              {!loading && users.map((u) => (
                <tr key={u.id} className="hover:bg-emerald/5 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald to-electric flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {u.name?.[0]?.toUpperCase() || 'U'}
                      </span>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-secondary">{u.email}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full ${u.role === 'ADMIN' ? 'bg-violet/15 text-violet' : 'bg-emerald/10 text-emerald'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {u.isPremium ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                        <Crown size={10} /> PREMIUM
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-secondary">
                        FREE
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      disabled={u.id === currentUser?.id}
                      onClick={() => setConfirmDelete(u)}
                      className="p-1.5 rounded-lg hover:bg-difficulty-hard/10 text-difficulty-hard disabled:opacity-30 disabled:cursor-not-allowed"
                      title={u.id === currentUser?.id ? "You can't remove yourself" : 'Delete user'}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && users.length === 0 && <div className="p-10"><EmptyState title="No users found" /></div>}
      </div>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Remove User">
        <p className="text-sm text-secondary mb-5">
          Remove <strong className="text-current">{confirmDelete?.name}</strong> ({confirmDelete?.email})? This can't be undone.
        </p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setConfirmDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => remove(confirmDelete.id)}>Remove</Button>
        </div>
      </Modal>
    </div>
  );
}
