
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, X, ArrowRight, Instagram, Facebook, Twitter, User as UserIcon, LogOut, Settings, BarChart2, Cpu, Shield, Lock } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CartDropdown } from './CartDropdown';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAdminShortcutVisible, setIsAdminShortcutVisible] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { toggleCart, totalItems } = useCart();
  const { user, isAuthenticated, logout, isAdminAuthenticated } = useAuth();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Admin Shortcut Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + Alt + A
      if (e.ctrlKey && e.altKey && (e.key === 'a' || e.key === 'A')) {
        setIsAdminShortcutVisible(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'Collections', path: '/collections' },
    { name: 'New Arrivals', path: '/collections/new' },
    { name: 'Simulator', path: '/simulator' }, // New Public Tool
    { name: 'Community', path: '/community' },
  ];

  const isHome = location.pathname === '/';
  const textColor = isHome && !isScrolled ? 'text-white' : 'text-brand-black';
  const logoColor = isHome && !isScrolled ? 'text-white' : 'text-brand-black';
  const headerBg = isScrolled ? 'glass-dark bg-white/95 text-brand-black shadow-sm' : 'bg-transparent';
  const finalTextColor = isScrolled ? 'text-brand-black' : textColor;

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${headerBg}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2 -ml-2 ${finalTextColor}`}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
            <Link to="/" className="group">
              <span className={`font-serif font-bold text-2xl tracking-tighter uppercase ${isScrolled ? 'text-brand-black' : logoColor} transition-colors duration-300`}>
                WGK<span className="text-brand-gold animate-pulse">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-10 ml-16">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xs font-bold tracking-[0.2em] uppercase hover:text-brand-gold transition-all duration-300 relative group ${finalTextColor}`}
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            
            {/* Hidden Admin Shortcut */}
            {isAdminShortcutVisible && (
              <Link
                to="/admin"
                className="text-xs font-bold tracking-[0.2em] uppercase text-red-500 hover:text-red-600 transition-colors flex items-center gap-1 animate-fade-in"
              >
                <Lock size={12} /> Admin
              </Link>
            )}
          </nav>

          {/* Icons & User */}
          <div className={`flex items-center space-x-6 relative ${finalTextColor}`}>
            <button className="hidden sm:block hover:text-brand-gold transition-colors transform hover:scale-110 duration-200">
              <Search size={20} strokeWidth={1.5} />
            </button>
            
            <div className="relative group">
              <button 
                className="hover:text-brand-gold transition-colors relative z-10 py-2 flex items-center transform hover:scale-110 duration-200"
                onClick={toggleCart}
              >
                <ShoppingBag size={20} strokeWidth={1.5} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-2 bg-brand-gold text-brand-black text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-bounce">
                    {totalItems}
                  </span>
                )}
              </button>
              <CartDropdown />
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              {isAuthenticated && user ? (
                <button 
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 hover:opacity-80 transition-all transform hover:scale-105"
                >
                    <img src={user.avatar || 'https://via.placeholder.com/40'} alt={user.name} className="w-8 h-8 rounded-full border border-gray-200 object-cover" />
                </button>
              ) : (
                <Link to="/auth" className="hover:text-brand-gold transition-colors transform hover:scale-110 duration-200 block">
                    <UserIcon size={20} strokeWidth={1.5} />
                </Link>
              )}

              {isProfileOpen && isAuthenticated && (
                <div className="absolute top-full right-0 mt-4 w-72 bg-white shadow-2xl border border-gray-100 animate-fade-in-up py-2 z-50 rounded-lg overflow-hidden">
                   <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
                      <p className="font-bold text-sm text-brand-black truncate">{user?.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] bg-brand-black text-white px-2 py-0.5 rounded-full uppercase tracking-wider">{user?.tier}</span>
                          <span className="text-[10px] text-gray-500 font-bold">{user?.points} pts</span>
                      </div>
                   </div>
                   <div className="py-2">
                      {isAdminAuthenticated && (
                        <Link to="/admin" onClick={() => setIsProfileOpen(false)} className="px-6 py-3 text-sm hover:bg-gray-50 flex items-center gap-3 text-brand-gold font-bold">
                            <Shield size={16} /> Admin Panel
                        </Link>
                      )}
                      <Link to="/profile" onClick={() => setIsProfileOpen(false)} className="px-6 py-3 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700">
                        <UserIcon size={16} /> Dashboard
                      </Link>
                      <button onClick={() => {navigate('/profile'); setIsProfileOpen(false);}} className="w-full text-left px-6 py-3 text-sm hover:bg-gray-50 flex items-center gap-3 text-gray-700">
                         <BarChart2 size={16} /> Portfolio Tracker
                      </button>
                   </div>
                   <div className="border-t border-gray-100 mt-2 pt-2">
                      <button onClick={handleLogout} className="w-full text-left px-6 py-3 text-sm hover:bg-red-50 flex items-center gap-3 text-red-600 transition-colors">
                         <LogOut size={16} /> Cerrar Sesión
                      </button>
                   </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-black fixed inset-0 z-40 animate-fade-in flex flex-col justify-center items-center backdrop-blur-md bg-opacity-95">
          <div className="space-y-8 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-3xl font-serif text-white hover:text-brand-gold transition-all transform hover:scale-105"
              >
                {link.name}
              </Link>
            ))}
             {!isAuthenticated ? (
                 <Link 
                    to="/auth"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-xl font-serif text-brand-gold mt-12 border border-brand-gold px-8 py-3"
                >
                    Iniciar Sesión
                </Link>
             ) : (
                <Link 
                    to="/profile"
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-xl font-serif text-white mt-12 border border-white px-8 py-3"
                >
                    Mi Cuenta
                </Link>
             )}
          </div>
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-6 text-white p-2">
            <X size={32} />
          </button>
        </div>
      )}
    </header>
  );
};

export const Footer = () => (
  <footer className="bg-brand-black text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
    {/* Decorative background element */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold opacity-5 rounded-full blur-[100px] pointer-events-none"></div>

    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20 border-b border-white/10">
        
        {/* Brand Column */}
        <div className="md:col-span-4 space-y-8">
          <span className="font-serif font-bold text-3xl tracking-tighter">
            WE GOT KICKS<span className="text-brand-gold">.</span>
          </span>
          <p className="text-gray-400 font-sans text-sm leading-relaxed max-w-sm">
            Ecosistema de lujo para la cultura sneaker en Puerto Rico. 
            Autenticidad garantizada, curaduría experta y una experiencia de compra sin precedentes.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors transform hover:-translate-y-1 duration-200"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors transform hover:-translate-y-1 duration-200"><Facebook size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors transform hover:-translate-y-1 duration-200"><Twitter size={20} /></a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="font-serif text-lg text-brand-gold">Explorar</h4>
          <ul className="space-y-4 text-sm font-sans text-gray-400">
            <li><Link to="/collections/new" className="hover:text-white transition-colors hover:pl-2 duration-200 block">New Arrivals</Link></li>
            <li><Link to="/simulator" className="hover:text-white transition-colors hover:pl-2 duration-200 block">Portfolio Sim</Link></li>
            <li><Link to="/collections/vintage" className="hover:text-white transition-colors hover:pl-2 duration-200 block">The Vault</Link></li>
          </ul>
        </div>

        {/* Tools Columns */}
        <div className="md:col-span-2 space-y-6">
          <h4 className="font-serif text-lg text-brand-gold">Herramientas</h4>
          <ul className="space-y-4 text-sm font-sans text-gray-400">
            <li><Link to="/autenticidad" className="hover:text-white transition-colors hover:pl-2 duration-200 block">Authenticity Lab</Link></li>
            <li><a href="#" className="hover:text-white transition-colors hover:pl-2 duration-200 block">Price Tracker</a></li>
            <li><a href="#" className="hover:text-white transition-colors hover:pl-2 duration-200 block">AR Try-On</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-4 space-y-6">
          <h4 className="font-serif text-lg text-brand-gold">The Inner Circle</h4>
          <p className="text-gray-400 text-sm">Acceso anticipado a drops exclusivos y reportes de mercado.</p>
          <div className="relative border-b border-white/20 pb-2 group focus-within:border-brand-gold transition-colors">
            <input 
              type="email" 
              placeholder="Tu correo electrónico" 
              className="bg-transparent w-full focus:outline-none text-white placeholder-gray-600 font-sans text-sm py-2"
            />
            <button className="absolute right-0 bottom-2 text-brand-gold hover:text-white transition-colors uppercase text-xs font-bold tracking-widest flex items-center gap-2">
              Unirse <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-mono">
        <div className="flex items-center gap-4">
           <p>&copy; 2026 WGK STUDIOS.</p>
        </div>
        <p className="mt-4 md:mt-0">DESIGNED IN DOMINICAN REPUBLIC BY AETHERIUM.</p>
      </div>
    </div>
  </footer>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-brand-offwhite selection:bg-brand-gold selection:text-black">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};
