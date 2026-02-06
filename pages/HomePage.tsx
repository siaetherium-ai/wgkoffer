
import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Star, TrendingUp, Globe, Clock, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { TESTIMONIALS } from '../constants';
import { StorageService } from '../services/storage';

// --- COMPONENTS ---

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const phrases = ["UN LEGADO.", "UNA CULTURA.", "UN ESTILO DE VIDA."];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full bg-brand-black overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
          poster="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070"
        >
           {/* Using a high quality stock footage URL for demo. In production, serve from CDN */}
          <source src="https://videos.pexels.com/video-files/5955675/5955675-uhd_2560_1440_25fps.mp4" type="video/mp4" />
        </video>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 lg:px-20 max-w-[1440px] mx-auto">
        <div className="max-w-4xl space-y-6">
          <div className="flex items-center gap-4 text-brand-gold font-mono text-sm tracking-[0.3em] uppercase animate-fade-in">
            <span className="w-12 h-[1px] bg-brand-gold"></span>
            <span>Est. 2024 San Juan</span>
          </div>
          
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-white leading-[0.9] tracking-tighter animate-slide-up">
            MÁS QUE <br/>
            <span className="text-outline">ZAPATOS</span>, <br/>
            <span className="text-brand-offwhite italic">{phrases[textIndex]}</span>
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl max-w-xl font-sans font-light leading-relaxed mt-8 animate-fade-in opacity-0" style={{animationDelay: '0.4s'}}>
            La colección más exclusiva del Caribe. Jordan, Yeezy y Off-White autenticados por expertos para el coleccionista moderno.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 mt-12 animate-fade-in opacity-0" style={{animationDelay: '0.8s'}}>
            <Link 
              to="/collections" 
              className="group bg-brand-offwhite text-brand-black px-10 py-5 font-bold tracking-widest uppercase hover:bg-brand-gold transition-colors flex items-center justify-center gap-3 text-sm"
            >
              Explorar Colección <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/collections/jordan" 
              className="group border border-white text-white px-10 py-5 font-bold tracking-widest uppercase hover:bg-white hover:text-brand-black transition-colors flex items-center justify-center gap-3 text-sm backdrop-blur-sm"
            >
              Colección Jordan
            </Link>
          </div>
        </div>

        {/* Animated Stats Footer */}
        <div className="absolute bottom-12 left-0 w-full px-6 lg:px-20 border-t border-white/10 pt-8 hidden md:flex justify-between text-white/80 font-mono text-xs tracking-widest animate-fade-in opacity-0" style={{animationDelay: '1.2s'}}>
            <div className="flex items-center gap-3">
                <Globe size={16} className="text-brand-gold"/>
                <span>Envíos Globales</span>
            </div>
             <div className="flex items-center gap-3">
                <TrendingUp size={16} className="text-brand-gold"/>
                <span>+500 Modelos Exclusivos</span>
            </div>
             <div className="flex items-center gap-3">
                <Clock size={16} className="text-brand-gold"/>
                <span>Soporte 24/7</span>
            </div>
        </div>
      </div>
    </section>
  );
};

const NewArrivals = ({ products }: { products: any[] }) => {
  // Asymmetric Grid Logic
  const featured = products[0];
  const list = products.slice(1, 5);

  return (
    <section className="py-24 bg-brand-offwhite">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-brand-gold font-mono text-sm tracking-widest uppercase mb-2 block">Curated Selection</span>
            <h2 className="font-serif text-5xl md:text-6xl text-brand-black">New Arrivals</h2>
          </div>
          <Link to="/collections/new" className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors">
            Ver Todo <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Featured Item (Left Large) */}
            <div className="lg:col-span-5 h-full">
               {featured && <ProductCard product={featured} variant="featured" />}
            </div>
            
            {/* Grid Items (Right) */}
            <div className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 h-full">
                    {list.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

const TheVault = () => (
    <section className="py-32 bg-brand-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('https://images.unsplash.com/photo-1607522370275-f14bc3a5d288?q=80&w=2070')] bg-cover bg-center opacity-20 grayscale mix-blend-overlay"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <span className="inline-block px-3 py-1 border border-brand-gold text-brand-gold font-mono text-xs uppercase tracking-widest">
                        Access Restricted
                    </span>
                    <h2 className="font-serif text-6xl md:text-8xl leading-none">
                        THE <br/> <span className="text-brand-gold italic">VAULT</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-md font-light leading-relaxed">
                        Piezas de museo. Colaboraciones friends & family. Muestras no lanzadas. 
                        Accede a nuestra colección más exclusiva de sneakers vintage y rarezas.
                    </p>
                    <Link 
                        to="/collections/vintage" 
                        className="inline-flex items-center gap-4 text-white border-b border-white pb-2 hover:text-brand-gold hover:border-brand-gold transition-colors text-sm font-bold tracking-[0.2em] uppercase mt-8"
                    >
                        Solicitar Acceso <ArrowUpRight size={18} />
                    </Link>
                </div>
                {/* Decorative Elements */}
                <div className="hidden lg:block relative">
                    <div className="absolute top-10 right-10 w-64 h-64 border border-white/10 rounded-full animate-spin-slow"></div>
                    <div className="absolute bottom-10 left-10 w-32 h-32 border border-brand-gold/30 rounded-full"></div>
                </div>
            </div>
        </div>
    </section>
);

const MagazineSection = () => (
    <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
            <h2 className="font-serif text-5xl mb-12 text-center">Sneaker Culture</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-[600px] md:h-[500px]">
                {/* Main Article */}
                <div className="md:col-span-2 relative group overflow-hidden cursor-pointer h-full">
                    <img 
                        src="https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=2079" 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        alt="Article"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
                    <div className="absolute bottom-0 left-0 p-8 text-white">
                        <span className="font-mono text-xs bg-brand-gold text-black px-2 py-1 uppercase font-bold mb-4 inline-block">Historia</span>
                        <h3 className="font-serif text-3xl md:text-4xl mb-2">La Evolución del Air Jordan 1</h3>
                        <p className="hidden md:block text-gray-200 max-w-lg">Desde su prohibición en la NBA hasta convertirse en un icono global.</p>
                    </div>
                </div>

                {/* Side Articles */}
                <div className="flex flex-col gap-8 h-full">
                    <div className="relative flex-1 group overflow-hidden cursor-pointer">
                        <img 
                            src="https://images.unsplash.com/photo-1555529733-0e670560f7e1?q=80&w=2070" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            alt="Article"
                        />
                         <div className="absolute bottom-0 left-0 p-6 text-white w-full bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="font-serif text-xl">Guía de Inversión 2024</h3>
                        </div>
                    </div>
                    <div className="relative flex-1 group overflow-hidden cursor-pointer">
                        <img 
                            src="https://images.unsplash.com/photo-1547449557-4148e42666a7?q=80&w=2070" 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            alt="Article"
                        />
                         <div className="absolute bottom-0 left-0 p-6 text-white w-full bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="font-serif text-xl">Entrevista: Virgil Abloh</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export const HomePage = () => {
  const allProducts = StorageService.getProducts().filter(p => p.status !== 'draft');
  const featuredProducts = allProducts.slice(0, 5);

  return (
    <div className="bg-brand-offwhite">
      <Hero />
      <div className="h-2 w-full bg-brand-gold"></div> {/* Accent Line */}
      <NewArrivals products={featuredProducts} />
      <TheVault />
      <MagazineSection />
      
      {/* Newsletter / Community CTA */}
      <section className="py-32 px-6 bg-brand-offwhite text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-6">Join The Movement</h2>
        <p className="font-sans text-gray-600 max-w-xl mx-auto mb-8">
            Sé parte de la comunidad más exclusiva de Puerto Rico. Sin spam, solo heat.
        </p>
        <Link 
            to="/auth" 
            state={{ initialTab: 'register' }}
            className="inline-block bg-brand-black text-white px-12 py-4 font-bold tracking-widest uppercase hover:bg-brand-gold hover:text-black transition-all"
        >
            Crear Cuenta
        </Link>
      </section>
    </div>
  );
};
