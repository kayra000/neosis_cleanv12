import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: "Ürünler",      to: "/products" },
  { label: "Hizmetler",    to: "/services" },
  { label: "Başarılar",    to: "/more" },
  { label: "Hakkımızda",   to: "/about" },
];

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9um4d73f6yo0/conv-9um4eigcrbpc/20260310/file-a5x8r1q3xdz4.png"
            alt="Neosis Logo"
            className="w-12 h-12 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <span className="text-2xl font-bold tracking-tighter uppercase italic">Neosis</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-widest text-muted-foreground">
          {NAV_LINKS.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`hover:text-primary transition-colors ${location.pathname === link.to ? 'text-primary' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={scrollToContact}
            className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-4 py-2 transition-colors text-xs uppercase tracking-widest font-bold"
          >
            İletişim
          </button>
        </div>

        <button className="md:hidden text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 z-50">
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} onClick={() => setIsMenuOpen(false)}
              className={`text-lg font-semibold uppercase tracking-wider ${location.pathname === link.to ? 'text-primary' : ''}`}>
              {link.label}
            </Link>
          ))}
          <Button onClick={scrollToContact} className="w-full bg-primary text-primary-foreground">İletişim</Button>
        </div>
      )}
    </nav>
  );
};
