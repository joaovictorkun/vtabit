import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import PricingTable from './components/PricingTable';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import RevealOnScroll from './components/RevealOnScroll';
import Testimonials from './components/Testimonials';
import ServiceDetailModal from './components/ServiceDetailModal';
import { SERVICES } from './constants';
import { ServiceItem } from './types';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenDetails = (service: ServiceItem) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseDetails = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-purple-500 selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Services Section */}
        <section id="services" className="py-24 relative overflow-hidden">
          {/* Background Grid Accent */}
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-900/50 to-transparent pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <RevealOnScroll width="100%">
              <div className="mb-16">
                <h2 className="text-3xl md:text-5xl font-['Orbitron'] font-bold text-white mb-6">
                  Nossas <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Soluções</span>
                </h2>
                <div className="w-24 h-1 bg-purple-600 rounded-full"></div>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {SERVICES.map((service, index) => (
                <RevealOnScroll key={service.id} delay={index * 100} width="100%">
                  <ServiceCard 
                    service={service} 
                    index={index} 
                    onOpenDetails={handleOpenDetails}
                  />
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Value Proposition Strip */}
        <section className="py-16 bg-purple-900/10 border-y border-purple-500/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <RevealOnScroll>
                    <h3 className="text-2xl md:text-3xl font-light text-white italic">
                        "Não entregamos apenas serviços, entregamos <span className="font-bold text-purple-400">escalabilidade</span> e a certeza de retorno."
                    </h3>
                </RevealOnScroll>
            </div>
        </section>

        {/* Testimonials ID anchor */}
        <div id="testimonials">
            <Testimonials />
        </div>

        <PricingTable />
        
        {/* About Section (Brief) */}
        <section id="about" className="py-24 bg-black relative">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(50,50,50,0.2)_0%,transparent_70%)]"></div>
             <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
                <RevealOnScroll>
                    <h2 className="text-3xl md:text-4xl font-['Orbitron'] font-bold text-white mb-8">Sobre a VTAbit</h2>
                    <p className="text-gray-400 leading-relaxed text-lg mb-8">
                        Nascida em 2024, a VTAbit surgiu com uma missão clara: eliminar o amadorismo do marketing digital. 
                        Acreditamos que dados superam opiniões. Com tecnologia de ponta, processos validados e uma equipe 
                        obcecada por performance, ajudamos empresas a saírem da estagnação para o crescimento exponencial em tempo recorde.
                    </p>
                    <div className="inline-block p-[2px] rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500">
                        <div className="bg-black rounded-lg px-8 py-4">
                            <span className="text-white font-bold uppercase tracking-widest text-sm">Pronto para escalar?</span>
                        </div>
                    </div>
                </RevealOnScroll>
             </div>
        </section>

      </main>

      <Footer />
      <WhatsAppButton />
      
      {/* Service Detail Modal */}
      <ServiceDetailModal 
        isOpen={isModalOpen} 
        onClose={handleCloseDetails} 
        service={selectedService} 
      />
    </div>
  );
};

export default App;