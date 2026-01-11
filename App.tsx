
import React from 'react';
import { 
  Zap, 
  Target, 
  Smartphone, 
  TrendingUp, 
  MousePointerClick, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  Layout, 
  ChevronRight,
  ArrowRight
} from 'lucide-react';

// --- Constants ---
const WHATSAPP_LINK = "https://wa.me/558688413395?text=Ol%C3%A1%2C%20desejo%20adquirir%20minha%20p%C3%A1gina%20de%20alta%20convers%C3%A3o";
const LOGO_URL = "https://i.postimg.cc/8kYPvVMZ/561624894-17924508387140879-8967461552294046655-n.jpg";

// --- Components ---

const WhatsAppButton: React.FC<{ text: string, className?: string, pulse?: boolean }> = ({ text, className = "", pulse = false }) => (
  <a 
    href={WHATSAPP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1eb956] text-white font-bold text-lg rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-xl ${pulse ? 'whatsapp-pulse' : ''} ${className}`}
  >
    <MessageCircle size={24} fill="currentColor" />
    {text}
  </a>
);

const SectionTitle: React.FC<{ title: string, subtitle?: string, light?: boolean }> = ({ title, subtitle, light = false }) => (
  <div className="text-center mb-16 px-4">
    <h2 className={`text-3xl md:text-5xl font-extrabold mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
    {subtitle && <p className={`text-lg md:text-xl max-w-2xl mx-auto ${light ? 'text-gray-400' : 'text-gray-600'}`}>{subtitle}</p>}
  </div>
);

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-all hover:-translate-y-1 group">
    <div className="w-14 h-14 bg-zinc-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#25D366]/10 transition-colors">
      <div className="text-white group-hover:text-[#25D366] transition-colors">{icon}</div>
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </div>
);

// --- Sections ---

const Header: React.FC = () => (
  <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
    <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-center relative">
      {/* Logo positioned to the left */}
      <div className="absolute left-4 flex items-center gap-3">
        <img src={LOGO_URL} alt="denisdigital.pro" className="h-10 w-10 md:h-12 md:w-12 rounded-full object-cover border-2 border-zinc-700 shadow-lg" />
        <span className="hidden sm:block font-black text-lg md:text-xl tracking-tighter text-white">denisdigital<span className="text-[#25D366]">.pro</span></span>
      </div>
      
      {/* Centralized Button */}
      <div className="flex items-center">
        <a 
          href={WHATSAPP_LINK} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-xs md:text-sm font-bold bg-[#25D366] hover:bg-[#1eb956] text-white px-4 md:px-6 py-2.5 rounded-full shadow-lg shadow-[#25D366]/20 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
        >
          <MessageCircle size={16} fill="currentColor" className="md:w-5 md:h-5" />
          Orçamento Rápido no WhatsApp
        </a>
      </div>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 px-4 overflow-hidden">
    {/* Decorative blur elements */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#25D366]/10 rounded-full blur-[120px] pointer-events-none"></div>
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>
    
    <div className="max-w-6xl mx-auto text-center relative z-10">
      <div className="inline-flex items-center gap-2 bg-zinc-800/50 border border-zinc-700 rounded-full px-4 py-1.5 mb-8 animate-bounce">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#25D366]"></span>
        </span>
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-300">Agenda aberta para novos projetos</span>
      </div>
      
      <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
        Pare de jogar dinheiro no lixo com uma página que <span className="text-[#25D366]">não vende.</span>
      </h1>
      
      <p className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed">
        Seu negócio está perdendo vendas agora mesmo por falta de uma estrutura profissional. Criamos Landing Pages de alta performance focadas 100% em <strong>conversão e geração de leads qualificados.</strong>
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <WhatsAppButton text="Quero minha landing page agora" pulse />
      </div>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 max-w-4xl mx-auto">
         <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold">100%</span>
            <span className="text-xs uppercase tracking-widest">Responsivo</span>
         </div>
         <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold">+2x</span>
            <span className="text-xs uppercase tracking-widest">Conversão</span>
         </div>
         <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold">Turbo</span>
            <span className="text-xs uppercase tracking-widest">Velocidade</span>
         </div>
         <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-bold">Direct</span>
            <span className="text-xs uppercase tracking-widest">WhatsApp</span>
         </div>
      </div>
    </div>
  </section>
);

const Problem: React.FC = () => (
  <section className="py-24 bg-white text-zinc-900">
    <div className="max-w-7xl mx-auto px-4">
      <SectionTitle 
        title="Por que seu site atual está falhando?" 
        subtitle="O problema não é o seu tráfego, é para onde você está mandando ele."
      />
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: "Sites Genéricos",
            desc: "Sites comuns têm excesso de informação e distrações. O cliente entra, se perde e sai sem comprar nada.",
            icon: <Layout className="text-red-500" />
          },
          {
            title: "Lentidão Fatal",
            desc: "Se sua página demora mais de 3 segundos para carregar, você já perdeu 50% dos seus potenciais clientes.",
            icon: <Clock className="text-red-500" />
          },
          {
            title: "Falta de Estratégia",
            desc: "Ter um design bonito não basta. Se não houver gatilhos mentais e uma jornada de vendas clara, não há conversão.",
            icon: <Target className="text-red-500" />
          }
        ].map((item, i) => (
          <div key={i} className="p-8 rounded-2xl bg-zinc-50 border border-zinc-200">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-6">
              {item.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{item.title}</h3>
            <p className="text-zinc-600">{item.desc}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-16 p-8 md:p-12 bg-zinc-900 rounded-3xl text-center">
        <h3 className="text-white text-2xl md:text-3xl font-bold mb-6">Você está deixando dinheiro na mesa todos os dias.</h3>
        <p className="text-zinc-400 mb-10 max-w-2xl mx-auto">Não espere seu concorrente se profissionalizar primeiro. Tome o controle do seu marketing agora mesmo.</p>
        <WhatsAppButton text="Solicitar orçamento no WhatsApp" />
      </div>
    </div>
  </section>
);

const Solution: React.FC = () => (
  <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="inline-block px-4 py-1.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-xs font-bold uppercase tracking-wider mb-6">
        A Solução Definitiva
      </div>
      <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8">Nossas Landing Pages são máquinas de vender.</h2>
      <p className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto mb-16">
        Combinamos design de elite, psicologia de vendas e tecnologia de ponta para criar páginas que transformam desconhecidos em clientes apaixonados.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <FeatureCard 
          icon={<TrendingUp size={32} />}
          title="Mais Leads"
          description="Estratégia focada em capturar o contato do cliente de forma rápida e eficiente."
        />
        <FeatureCard 
          icon={<MousePointerClick size={32} />}
          title="Mais Conversões"
          description="Layout otimizado para guiar o olhar do visitante diretamente para o botão de compra."
        />
        <FeatureCard 
          icon={<ShieldCheck size={32} />}
          title="Design Profissional"
          description="Sua marca com a autoridade que ela merece. Credibilidade instantânea para o seu negócio."
        />
        <FeatureCard 
          icon={<Target size={32} />}
          title="Foco em Resultado"
          description="Não fazemos 'pagininhas'. Criamos ferramentas de guerra para o seu faturamento."
        />
        <FeatureCard 
          icon={<MessageCircle size={32} />}
          title="Integração WhatsApp"
          description="Direcionamos o lead pronto para fechar diretamente para o seu chat em um clique."
        />
        <FeatureCard 
          icon={<Smartphone size={32} />}
          title="100% Responsivas"
          description="Páginas leves e perfeitas em qualquer celular, tablet ou computador."
        />
      </div>
    </div>
  </section>
);

const WhyUs: React.FC = () => (
  <section className="py-24 bg-zinc-900 relative overflow-hidden">
     <div className="absolute top-0 right-0 w-1/3 h-full bg-[#25D366]/5 blur-[120px] pointer-events-none"></div>
     
     <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
                Por que escolher a <span className="text-[#25D366]">denisdigital.pro?</span>
              </h2>
              
              <ul className="space-y-6">
                 {[
                   { title: "Estratégia Personalizada", desc: "Cada negócio é único. Analisamos seu público-alvo para criar a mensagem perfeita." },
                   { title: "Foco Total em Conversão", desc: "Nossa métrica de sucesso é o seu ROI. Se não vende, não serve." },
                   { title: "Atendimento Direto e Rápido", desc: "Sem burocracia. Você fala direto com quem executa o seu projeto." },
                   { title: "Páginas Ultra-Rápidas", desc: "Utilizamos as tecnologias mais modernas para garantir que ninguém saia por lentidão." }
                 ].map((item, i) => (
                   <li key={i} className="flex gap-4">
                      <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-[#25D366] flex items-center justify-center text-[#0a0a0a]">
                         <ChevronRight size={16} />
                      </div>
                      <div>
                         <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                         <p className="text-zinc-400">{item.desc}</p>
                      </div>
                   </li>
                 ))}
              </ul>
              
              <div className="mt-12">
                 <WhatsAppButton text="Falar com um especialista no WhatsApp" />
              </div>
           </div>
           
           <div className="relative">
              <div className="aspect-video bg-zinc-800 rounded-2xl border border-zinc-700 overflow-hidden shadow-2xl relative">
                 <img src="https://picsum.photos/800/600?random=1" alt="Performance Dashboard" className="object-cover w-full h-full opacity-40" />
                 <div className="absolute inset-0 flex items-center justify-center flex-col p-8">
                    <Zap size={64} className="text-[#25D366] mb-4" />
                    <span className="text-3xl font-black text-white">+300%</span>
                    <span className="text-zinc-400 uppercase tracking-widest text-sm">Aumento médio em conversão</span>
                 </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl border border-zinc-200 hidden md:block">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                       <TrendingUp />
                    </div>
                    <div>
                       <p className="text-xs text-zinc-500 uppercase font-bold">Resultado Real</p>
                       <p className="text-lg font-black text-zinc-900">Performance Ativa</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
     </div>
  </section>
);

const CTA: React.FC = () => (
  <section className="py-24 relative overflow-hidden bg-[#25D366]">
    <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
    <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
      <h2 className="text-4xl md:text-7xl font-black text-[#0a0a0a] mb-8 tracking-tighter">
        VAMOS TRANSFORMAR SEU NEGÓCIO HOJE?
      </h2>
      <p className="text-[#0a0a0a]/80 text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto">
        Não deixe para amanhã a página que pode mudar o jogo do seu faturamento ainda este mês.
      </p>
      
      <div className="flex flex-col items-center gap-6">
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center gap-3 px-12 py-6 bg-[#0a0a0a] hover:bg-zinc-900 text-white font-black text-2xl rounded-full transition-all transform hover:scale-105 shadow-2xl shadow-black/20"
        >
          <MessageCircle size={32} />
          SOLICITAR MEU ORÇAMENTO AGORA
          <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </a>
        <p className="text-[#0a0a0a]/60 text-sm font-bold flex items-center gap-2">
           <ShieldCheck size={16} /> Atendimento imediato no WhatsApp
        </p>
      </div>
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="py-12 bg-[#0a0a0a] border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-3">
        <img src={LOGO_URL} alt="denisdigital.pro" className="h-10 w-10 rounded-full object-cover grayscale opacity-50" />
        <span className="font-bold text-lg tracking-tighter text-zinc-500">denisdigital<span className="text-zinc-600">.pro</span></span>
      </div>
      
      <p className="text-zinc-600 text-sm text-center">
        © {new Date().getFullYear()} denisdigital.pro - Todos os direitos reservados. <br className="md:hidden" />
        Focado em Conversão e Performance.
      </p>
      
      <div className="flex gap-6">
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-zinc-600 hover:text-white transition-colors text-sm font-medium">WhatsApp</a>
        <a href="#" className="text-zinc-600 hover:text-white transition-colors text-sm font-medium">Privacidade</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <WhyUs />
        <CTA />
      </main>
      <Footer />
      
      {/* Floating Sticky Mobile CTA */}
      <div className="fixed bottom-6 left-6 right-6 z-50 md:hidden">
         <WhatsAppButton text="Falar no WhatsApp" className="w-full shadow-2xl py-5" pulse />
      </div>
    </div>
  );
}
