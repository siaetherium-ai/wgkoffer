import React from 'react';
import { ShieldCheck, Search, Eye, BadgeCheck, FileCheck, Lock } from 'lucide-react';

export const AuthenticityPage = () => {
  const steps = [
    { icon: <Search size={32} />, title: "Inspección Visual", text: "Verificamos forma, silueta y postura general del sneaker contra pares retail de referencia." },
    { icon: <Eye size={32} />, title: "Materiales", text: "Tacto, olor y textura del cuero, gamuza o primeknit. La calidad premium no se puede falsificar." },
    { icon: <FileCheck size={32} />, title: "Etiquetado", text: "Escaneo de códigos UPC/EAN, verificación de fuentes (fonts) y espaciado en la etiqueta interior." },
    { icon: <BadgeCheck size={32} />, title: "Costuras", text: "Análisis de costuras bajo luz UV. Buscamos consistencia y patrones específicos de fábrica." },
    { icon: <ShieldCheck size={32} />, title: "Accesorios", text: "Caja original, papel de envoltura, extra laces y cualquier accesorio incluido." },
    { icon: <Lock size={32} />, title: "Sello WGK", text: "Una vez aprobado, colocamos nuestro tag de seguridad inviolable. Tu garantía de paz mental." }
  ];

  return (
    <div className="animate-fade-in bg-white">
      {/* Hero */}
      <div className="bg-brand-black text-white py-32 text-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=2012&auto=format&fit=crop" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <ShieldCheck className="mx-auto text-brand-gold mb-8" size={80} strokeWidth={1} />
          <h1 className="font-serif font-bold text-5xl md:text-7xl uppercase tracking-tighter mb-8 leading-none">
            100% Auténticos.<br/>
            <span className="text-brand-gold italic">Sin Excepciones.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-light">
            En WE GOT KICKS, tu confianza es nuestro activo más valioso. Hemos desarrollado un proceso de verificación de 12 puntos líder en la industria.
          </p>
        </div>
      </div>

      {/* Process Grid */}
      <section className="py-32 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-24">
          <span className="text-brand-gold font-mono text-sm tracking-widest uppercase mb-4 block">The Process</span>
          <h2 className="font-serif font-bold text-4xl md:text-5xl uppercase text-brand-black">El Estándar WGK</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              <div className="bg-brand-offwhite p-6 rounded-full mb-8 text-brand-black group-hover:bg-brand-gold group-hover:text-white transition-colors duration-500">
                {step.icon}
              </div>
              <h3 className="font-serif font-bold text-2xl mb-4 uppercase text-brand-black">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed font-sans">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Visual / Interactive Area (Mockup) */}
      <section className="bg-brand-offwhite py-32">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1 relative">
                <div className="absolute inset-0 border border-brand-black transform translate-x-4 translate-y-4"></div>
                <img 
                    src="https://images.unsplash.com/photo-1618677831708-0e7fda3148b4?q=80&w=1964&auto=format&fit=crop" 
                    alt="Inspection" 
                    className="relative z-10 w-full shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                />
            </div>
            <div className="flex-1 space-y-8">
                <h2 className="font-serif font-bold text-5xl uppercase leading-none text-brand-black">NO A LOS FAKES.<br/>NO A LOS B-GRADES.</h2>
                <p className="text-gray-600 text-lg leading-relaxed">
                    El mercado de sneakers está inundado de réplicas de alta calidad. Nuestro equipo entrena constantemente para identificar las diferencias más sutiles que escapan al ojo no entrenado.
                </p>
                <div className="bg-white p-8 border-l-4 border-brand-red shadow-lg">
                    <p className="font-bold text-brand-black mb-2 text-xl font-serif">Garantía de Devolución del 200%</p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                        Estamos tan seguros de nuestro proceso que si alguna vez recibes un par falso de nuestra parte, te devolvemos el doble de lo que pagaste. Sin preguntas.
                    </p>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};