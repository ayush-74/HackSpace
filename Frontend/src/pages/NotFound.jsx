import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <span className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center mb-5">
        <Compass size={28} className="text-emerald" />
      </span>
      <h1 className="text-3xl font-bold mb-2">404</h1>
      <p className="text-secondary mb-6">This page doesn't exist — even our binary search couldn't find it.</p>
      <Link to="/" className="bg-emerald text-white font-semibold px-5 py-2.5 rounded-xl hover:shadow-glow transition">
        Back to Home
      </Link>
    </div>
  );
}
