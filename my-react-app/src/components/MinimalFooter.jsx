import { Link } from 'react-router-dom';

const GithubIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);
const TwitterIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function MinimalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-border-clean py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-12 border-b border-border-clean/60">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tight text-text-primary">
            NEXUS<span className="text-accent-violet">.</span>
          </Link>

          {/* Navigation */}
          <div className="flex gap-8 flex-wrap justify-center">
            {[
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
              { name: 'Services', path: '/services' },
              { name: 'Contact', path: '/contact' },
            ].map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors uppercase tracking-wider"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex gap-4">
            {[
              { icon: GithubIcon, href: '#' },
              { icon: TwitterIcon, href: '#' },
              { icon: LinkedinIcon, href: '#' },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                className="w-9 h-9 rounded-full border border-border-clean text-text-secondary hover:text-text-primary hover:border-text-primary flex items-center justify-center transition-all duration-300"
              >
                <social.icon />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Area */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-text-secondary gap-4">
          <p>© {currentYear} NEXUS Studio. All rights reserved. Precision web crafting.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
