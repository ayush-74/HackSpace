import { useEffect, useState } from 'react';
import { FileText, Pencil, Star, Save, Crown, ShieldCheck } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ProgressAPI } from '../api/endpoints';
import Modal from '../components/Modal';
import Button from '../components/Button';
import PremiumModal from '../components/PremiumModal';
import { Field, inputClass } from '../components/Field';
import { useLocalMap, useLocalSet } from '../utils/localState';

// Codeforces/LinkedIn/resume links, bio, and avatar aren't columns on the User
// entity yet — they're kept locally per-account until the backend adds them.
export default function Profile() {
  const { user, isPremium, updateProfile } = useAuth();
  const toast = useToast();

  const [socialsMap, setSocials] = useLocalMap('algotracker_socials');
  const socials = socialsMap[user?.email] || { bio: '', github: '', leetcode: '', codeforces: '', linkedin: '', resume: '' };

  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', ...socials });
  const [saving, setSaving] = useState(false);
  const [premiumModalOpen, setPremiumModalOpen] = useState(false);

  const [stats, setStats] = useState(null);
  const [bookmarks] = useLocalSet(`algotracker_bookmarks_${user?.id ?? 'guest'}`);

  useEffect(() => {
    if (user?.id) ProgressAPI.getDifficultyStats(user.id).then((r) => setStats(r.data)).catch(() => {});
  }, [user?.id]);

  const openEdit = () => {
    setForm({ name: user?.name || '', email: user?.email || '', ...socials });
    setEditOpen(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      if (user?.id) {
        await updateProfile({ name: form.name, email: form.email });
      }
      setSocials((prev) => ({ ...prev, [form.email]: { bio: form.bio, github: form.github, leetcode: form.leetcode, codeforces: form.codeforces, linkedin: form.linkedin, resume: form.resume } }));
      toast.success('Profile Updated Successfully');
      setEditOpen(false);
    } catch {
      toast.error('Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div
        className={`mb-6 surface border rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3 ${
          isPremium ? 'border-emerald/40 bg-emerald/5' : 'border-amber-500/40 bg-amber-500/5'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${isPremium ? 'bg-emerald/15' : 'bg-amber-500/15'}`}>
            {isPremium ? <ShieldCheck size={20} className="text-emerald" /> : <Crown size={20} className="text-amber-500" />}
          </span>
          <div>
            <p className="font-semibold text-sm">{isPremium ? "You're a Premium member" : 'Free plan'}</p>
            <p className="text-xs text-secondary">
              {isPremium ? 'You have full access to every note in the Notes Library.' : 'Upgrade to unlock downloads in the Notes Library.'}
            </p>
          </div>
        </div>
        {!isPremium && (
          <Button onClick={() => setPremiumModalOpen(true)} size="sm">
            <Crown size={14} /> Upgrade to Premium
          </Button>
        )}
      </div>

      <div className="surface border rounded-2xl p-6 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald to-electric flex items-center justify-center text-white text-2xl font-bold shrink-0">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </span>
            <div>
              <h1 className="text-xl font-bold">{user?.name}</h1>
              <p className="text-sm text-secondary">{user?.email}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full bg-emerald/10 text-emerald">{user?.role || 'USER'}</span>
                {isPremium && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wide px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                    <Crown size={10} /> PREMIUM
                  </span>
                )}
                {user?.createdOn && <span className="text-xs text-secondary">Joined {user.createdOn}</span>}
              </div>
            </div>
          </div>
          <Button variant="outline" onClick={openEdit}><Pencil size={14} /> Edit Profile</Button>
        </div>

        {socials.bio && <p className="text-sm text-secondary mt-4 border-t pt-4" style={{ borderColor: 'var(--border)' }}>{socials.bio}</p>}

        <div className="flex flex-wrap gap-2 mt-4">
          {socials.github && <SocialLink href={socials.github} icon={GithubIcon} label="GitHub" />}
          {socials.leetcode && <SocialLink href={socials.leetcode} icon={Star} label="LeetCode" />}
          {socials.codeforces && <SocialLink href={socials.codeforces} icon={FileText} label="Codeforces" />}
          {socials.linkedin && <SocialLink href={socials.linkedin} icon={LinkedinIcon} label="LinkedIn" />}
          {socials.resume && <SocialLink href={socials.resume} icon={FileText} label="Resume" />}
          {!socials.github && !socials.leetcode && !socials.linkedin && !socials.resume && (
            <p className="text-xs text-secondary">No social profiles added yet — click Edit Profile to add them.</p>
          )}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5 mb-6">
        <ProfileStat label="Easy Solved" value={stats?.easySolved ?? '—'} color="#22C55E" />
        <ProfileStat label="Medium Solved" value={stats?.mediumSolved ?? '—'} color="#F59E0B" />
        <ProfileStat label="Hard Solved" value={stats?.hardSolved ?? '—'} color="#EF4444" />
      </div>

      <div className="surface border rounded-2xl p-6">
        <h3 className="font-semibold mb-3">Starred Problems</h3>
        {bookmarks.size === 0 ? (
          <p className="text-sm text-secondary">No starred problems yet — star any problem from a sheet or the problem list.</p>
        ) : (
          <p className="text-sm text-secondary">{bookmarks.size} problem(s) starred. Visit All Problems to view them.</p>
        )}
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile" wide>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="Full Name">
            <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Field label="Email">
            <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
        </div>
        <Field label="Bio / Tagline">
          <input value={form.bio} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} placeholder="SDE-1 Aspirant | Target: FAANG" className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <div className="grid sm:grid-cols-2 gap-x-4">
          <Field label="GitHub Profile URL">
            <input value={form.github} onChange={(e) => setForm((f) => ({ ...f, github: e.target.value }))} placeholder="https://github.com/username" className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Field label="LeetCode Profile URL">
            <input value={form.leetcode} onChange={(e) => setForm((f) => ({ ...f, leetcode: e.target.value }))} placeholder="https://leetcode.com/username" className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Field label="Codeforces Profile URL">
            <input value={form.codeforces} onChange={(e) => setForm((f) => ({ ...f, codeforces: e.target.value }))} placeholder="https://codeforces.com/profile/username" className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
          <Field label="LinkedIn Profile URL">
            <input value={form.linkedin} onChange={(e) => setForm((f) => ({ ...f, linkedin: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
          </Field>
        </div>
        <Field label="Resume / Portfolio URL">
          <input value={form.resume} onChange={(e) => setForm((f) => ({ ...f, resume: e.target.value }))} className={inputClass()} style={{ borderColor: 'var(--border)' }} />
        </Field>
        <p className="text-xs text-secondary -mt-2 mb-4">Name &amp; email save to your account. Bio and social links are stored on this device only — the backend doesn't have columns for them yet.</p>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setEditOpen(false)}>Cancel</Button>
          <Button onClick={save} loading={saving}><Save size={14} /> Save Profile Changes</Button>
        </div>
      </Modal>

      <PremiumModal open={premiumModalOpen} onClose={() => setPremiumModalOpen(false)} />
    </div>
  );
}

function ProfileStat({ label, value, color }) {
  return (
    <div className="surface border rounded-2xl p-5 text-center">
      <p className="text-2xl font-bold mb-1" style={{ color }}>{value}</p>
      <p className="text-xs text-secondary">{label}</p>
    </div>
  );
}

function SocialLink({ href, icon: Icon, label }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-medium border rounded-full px-3 py-1.5 hover:bg-emerald/10 transition" style={{ borderColor: 'var(--border)' }}>
      <Icon size={13} /> {label}
    </a>
  );
}
