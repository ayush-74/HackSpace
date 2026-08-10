const styles = {
  EASY: 'text-difficulty-easy bg-difficulty-easy/10 border-difficulty-easy/30',
  MEDIUM: 'text-difficulty-medium bg-difficulty-medium/10 border-difficulty-medium/30',
  HARD: 'text-difficulty-hard bg-difficulty-hard/10 border-difficulty-hard/30',
};

export default function DifficultyBadge({ difficulty, size = 'sm' }) {
  if (!difficulty) return null;
  const pad = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';
  return (
    <span className={`inline-flex items-center rounded-full border font-semibold tracking-wide ${pad} ${styles[difficulty] || ''}`}>
      {difficulty}
    </span>
  );
}
