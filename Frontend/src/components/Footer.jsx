import { Link } from 'react-router-dom';
import { Code2, MessageCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="surface border-t mt-auto">
      {/* <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-extrabold text-lg mb-3">
            <span className="w-8 h-8 rounded-lg bg-emerald/15 flex items-center justify-center">
              <Code2 size={18} className="text-emerald" />
            </span>
            AlgoTracker
          </Link>
          <p className="text-sm text-secondary mb-4 max-w-xs">
            Your ultimate companion for cracking technical interviews.
          </p>
          <div className="flex items-center gap-3 text-secondary">
            <GithubIcon size={17} className="hover:text-emerald cursor-pointer transition" />
            <LinkedinIcon size={17} className="hover:text-emerald cursor-pointer transition" />
            <TwitterIcon size={17} className="hover:text-emerald cursor-pointer transition" />
            <MessageCircle size={17} className="hover:text-emerald cursor-pointer transition" />
          </div>
        </div>

        <FooterCol
          title="Top Sheets"
          links={[
            { label: 'Striver SDE Sheet', to: '/sheets' },
            { label: 'Blind 75', to: '/sheets' },
            { label: 'Love Babbar 450', to: '/sheets' },
            { label: 'Topic-wise Practice', to: '/problems' },
          ]}
        />
        <FooterCol
          title="Resources"
          links={[
            { label: 'Interview Experiences', to: '/interview-experiences' },
            { label: 'About Us', to: '/about' },
            { label: 'Contact Us', to: '/contact' },
          ]}
        />
        <FooterCol
          title="Legal & Stack"
          links={[
            { label: 'Privacy Policy', to: '/about' },
            { label: 'Terms of Service', to: '/about' },
          ]}
          note="Built with Spring Boot & React"
        />
      </div> */}
      <div className="border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-secondary">
          <span>© {new Date().getFullYear()} HackSpace. All rights reserved.</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-difficulty-easy inline-block" /> API Server: Online
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, note }) {
  return (
    <div>
      <h4 className="font-semibold text-sm mb-3">{title}</h4>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-sm text-secondary hover:text-emerald transition">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      {note && <p className="text-xs text-secondary mt-3">{note}</p>}
    </div>
  );
}
