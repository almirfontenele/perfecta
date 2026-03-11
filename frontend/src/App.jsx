import { Code2, Building2, HardHat, Cog, ShieldCheck, Mail, Phone, MapPin, ChevronRight, Menu, X, Instagram } from 'lucide-react';
import { useState } from 'react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-800 selection:bg-amber-500 selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo placeholder */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-amber-600 rounded-sm flex items-center justify-center text-white font-bold text-xl shadow-md">
                P
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-2xl tracking-tighter text-neutral-900 leading-none">PERFECTA</span>
                <span className="text-[0.65rem] tracking-widest text-neutral-500 uppercase font-medium leading-tight">Soluções 360°</span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#sobre" className="text-sm font-semibold text-neutral-600 hover:text-amber-600 transition-colors">Sobre Nós</a>
              <a href="#servicos" className="text-sm font-semibold text-neutral-600 hover:text-amber-600 transition-colors">Nossos Serviços</a>
              <a href="#diferenciais" className="text-sm font-semibold text-neutral-600 hover:text-amber-600 transition-colors">Diferenciais</a>
              <a href="#contato" className="bg-amber-600 text-white px-5 py-2.5 rounded-sm text-sm font-semibold hover:bg-amber-700 transition-colors shadow-md hover:shadow-lg">
                Fale Conosco
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-neutral-500 hover:text-neutral-900 focus:outline-none p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 absolute w-full left-0 shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#sobre" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-neutral-700 hover:text-amber-600 hover:bg-amber-50">Sobre Nós</a>
              <a href="#servicos" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-neutral-700 hover:text-amber-600 hover:bg-amber-50">Nossos Serviços</a>
              <a href="#diferenciais" onClick={() => setIsMenuOpen(false)} className="block px-3 py-3 rounded-md text-base font-medium text-neutral-700 hover:text-amber-600 hover:bg-amber-50">Diferenciais</a>
              <a href="#contato" onClick={() => setIsMenuOpen(false)} className="block mt-4 text-center bg-amber-600 text-white px-5 py-3 rounded-sm text-base font-medium hover:bg-amber-700">Fale Conosco</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-neutral-900 border-b-8 border-amber-600">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/90 to-neutral-900/50 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1541881431653-a759083236e3?q=80&w=2938&auto=format&fit=crop" 
            alt="Empreendimento Moderno" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-neutral-200 text-xs font-semibold tracking-wider uppercase mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              Construtora & Incorporadora
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
              Soluções 360° do projeto à <span className="text-amber-500">gestão patrimonial.</span>
            </h1>
            <p className="text-lg md:text-xl text-neutral-300 mb-10 max-w-2xl leading-relaxed font-light">
              Excelência técnica em construção, incorporação e administração inteligente de imóveis e condomínios para quem busca segurança e transparência.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contato" className="inline-flex justify-center items-center bg-amber-600 text-white px-8 py-4 rounded-sm text-base font-bold hover:bg-amber-500 transition-all shadow-xl hover:shadow-amber-600/20 hover:-translate-y-0.5">
                Transforme seu projeto
                <ChevronRight size={20} className="ml-2" />
              </a>
              <a href="#servicos" className="inline-flex justify-center items-center bg-white/10 text-white border border-white/20 px-8 py-4 rounded-sm text-base font-bold hover:bg-white/20 transition-all backdrop-blur-sm">
                Conheça nossos serviços
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Nós */}
      <section id="sobre" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-100/50 rounded-tr-3xl rounded-bl-3xl -z-10 transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop" 
                alt="Engenharia de Precisão" 
                className="rounded-sm shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-xl border-l-4 border-amber-600 rounded-sm z-20">
                <div className="text-4xl font-black text-neutral-900 mb-1">10+</div>
                <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider">Anos de Experiência</div>
              </div>
            </div>
            
            <div>
              <h2 className="text-sm font-bold text-amber-600 tracking-widest uppercase mb-3">Nossa História</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 leading-tight">
                Desde 2009: Mais de uma década de segurança para você.
              </h3>
              <div className="w-20 h-1.5 bg-amber-600 mb-8 rounded-full"></div>
              <p className="text-neutral-600 text-lg mb-6 leading-relaxed">
                A Perfecta nasceu para simplificar a complexidade do setor imobiliário. Entendemos que uma obra é mais do que tijolos; é um investimento e um sonho. 
              </p>
              <p className="text-neutral-600 text-lg mb-8 leading-relaxed">
                Por isso, unimos engenharia de precisão com uma gestão transparente, garantindo que cada detalhe seja perfeito, do alicerce à administração.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="bg-neutral-50 px-5 py-3 rounded-sm border border-neutral-100 flex items-center gap-3">
                  <ShieldCheck className="text-amber-600" size={24} />
                  <span className="font-bold text-neutral-800">Solidez</span>
                </div>
                <div className="bg-neutral-50 px-5 py-3 rounded-sm border border-neutral-100 flex items-center gap-3">
                  <Building2 className="text-amber-600" size={24} />
                  <span className="font-bold text-neutral-800">Transparência</span>
                </div>
                <div className="bg-neutral-50 px-5 py-3 rounded-sm border border-neutral-100 flex items-center gap-3">
                  <Code2 className="text-amber-600" size={24} />
                  <span className="font-bold text-neutral-800">Inovação</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-amber-600 tracking-widest uppercase mb-3">O Ecossistema Perfecta</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">Nossos Serviços</h3>
            <div className="w-20 h-1.5 bg-amber-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-10 rounded-sm shadow-lg border border-neutral-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 bg-amber-50 rounded-sm flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                <HardHat className="text-amber-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-4">Construção e Incorporação</h4>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Obras residenciais, comerciais e industriais com engenharia de alto desempenho e cumprimento rigoroso de prazos.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-neutral-600">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  Pequeno, médio e grande porte
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-600">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  Qualidade superior de materiais
                </li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-10 rounded-sm shadow-lg border border-neutral-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 bg-amber-50 rounded-sm flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                <Code2 className="text-amber-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-4">Projetos "Chave na Mão"</h4>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Transformamos metros quadrados em experiências aliando estética moderna à funcionalidade máxima.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-neutral-600">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  Planta ➔ Obra ➔ Decoração ➔ Entrega
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-600">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  Personalização total para o investidor
                </li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-10 rounded-sm shadow-lg border border-neutral-100 hover:shadow-xl hover:-translate-y-1 transition-all group">
              <div className="w-16 h-16 bg-amber-50 rounded-sm flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
                <Building2 className="text-amber-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-4">Administração de Imóveis</h4>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                Nossa inteligência vai além da entrega das chaves com gestão condominial estratégica e eficiente.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-neutral-600">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  Redução de custos operacionais
                </li>
                <li className="flex items-start gap-3 text-sm text-neutral-600">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></div>
                  Valorização constante do patrimônio
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-24 bg-neutral-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-amber-500 tracking-widest uppercase mb-3">Diferenciais Competitivos</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">A Vantagem Perfecta</h3>
              
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-sm bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                      <ShieldCheck className="text-amber-500" size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Solução Full Service</h4>
                    <p className="text-neutral-400 leading-relaxed">Cuidamos de tudo, do alicerce à administração. Um ecossistema completo para o seu investimento imobiliário.</p>
                  </div>
                </div>
                
                <div className="flex gap-5">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-sm bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                      <Cog className="text-amber-500" size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Equipe Multidisciplinar</h4>
                    <p className="text-neutral-400 leading-relaxed">Arquitetos, engenheiros e gestores trabalhando de forma integrada e sinérgica no seu projeto do início ao fim.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="shrink-0 mt-1">
                    <div className="w-12 h-12 rounded-sm bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                      <Code2 className="text-amber-500" size={24} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Tecnologia Avançada</h4>
                    <p className="text-neutral-400 leading-relaxed">Uso de softwares de ponta para acompanhamento da obra e gestão condominial 100% transparente.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-amber-600 rounded-sm absolute -inset-6 -z-10 rotate-6 opacity-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2940&auto=format&fit=crop" 
                alt="Detalhe Arquitetônico" 
                className="rounded-sm shadow-2xl border border-neutral-800 object-cover w-full h-[600px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contato & Footer */}
      <section id="contato" className="py-24 bg-white border-b-8 border-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-neutral-50 rounded-sm shadow-2xl border border-neutral-200 overflow-hidden relative">
            {/* Decoração de fundo sutil */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

            <div className="grid md:grid-cols-5 h-full">
              {/* Info Column */}
              <div className="bg-neutral-900 text-white p-10 md:p-12 md:col-span-2 relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-2">Vamos conversar?</h3>
                  <p className="text-neutral-400 mb-10 leading-relaxed">Transforme seu projeto em realidade ou ocupe nossa inteligência na gestão do seu patrimônio.</p>
                  
                  <div className="space-y-8">
                    <div className="flex items-start gap-4">
                      <Phone className="text-amber-500 shrink-0 mt-1" size={24} />
                      <div>
                        <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3">Telefones e WhatsApp</div>
                        
                        <div className="mb-3">
                          <div className="text-xs text-neutral-400">WhatsApp da Perfecta</div>
                          <a href="https://wa.me/5511915746591" className="text-base font-medium hover:text-amber-400 transition-colors block">+55 11 91574-6591</a>
                        </div>
                        
                        <div className="mb-3">
                          <div className="text-xs text-neutral-400">Fixo da Perfecta</div>
                          <a href="tel:+551123675954" className="text-base font-medium hover:text-amber-400 transition-colors block">+55 11 2367-5954</a>
                        </div>

                        <div>
                          <div className="text-xs text-neutral-400">Fixo da Fumagalli Contabilidade</div>
                          <a href="tel:+551123623525" className="text-base font-medium hover:text-amber-400 transition-colors block">+55 11 2362-3525</a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <MapPin className="text-amber-500 shrink-0 mt-1" size={24} />
                      <div>
                        <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-1">Nosso Escritório</div>
                        <p className="text-neutral-300 leading-relaxed text-sm">
                          Edifício The Hill Office | Conj. 21<br/>
                          Rua Dep. João Sussumo Hirata, 940<br/>
                          Jd. Ampliação - São Paulo/SP<br/>
                          CEP: 05715-010
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Mail className="text-amber-500 shrink-0 mt-1" size={24} />
                      <div>
                        <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-1">Site & Legal</div>
                        <a href="https://grupoperfecta.com.br" className="block text-neutral-300 hover:text-amber-400 transition-colors text-sm mb-1">grupoperfecta.com.br</a>
                        <p className="text-neutral-500 text-sm">CNPJ: 11.098.625/0001-54</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <Instagram className="text-amber-500 shrink-0 mt-1" size={24} />
                      <div>
                        <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-1">Redes Sociais</div>
                        <a href="https://www.instagram.com/perfecta_adm/" target="_blank" rel="noopener noreferrer" className="block text-neutral-300 hover:text-amber-400 transition-colors text-sm mb-1">@perfecta_adm</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Form Column */}
              <div className="p-10 md:p-12 md:col-span-3 bg-white relative z-10">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-neutral-700">Nome Completo</label>
                      <input type="text" className="w-full bg-neutral-50 border border-neutral-200 rounded-sm px-4 py-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all" placeholder="Seu nome" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-neutral-700">E-mail Corporativo</label>
                      <input type="email" className="w-full bg-neutral-50 border border-neutral-200 rounded-sm px-4 py-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all" placeholder="seu@email.com" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-neutral-700">Telefone / WhatsApp</label>
                      <input type="tel" className="w-full bg-neutral-50 border border-neutral-200 rounded-sm px-4 py-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all" placeholder="(11) 90000-0000" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-neutral-700">Assunto / Serviço</label>
                      <select className="w-full bg-neutral-50 border border-neutral-200 rounded-sm px-4 py-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all appearance-none cursor-pointer">
                        <option>Construção e Incorporação</option>
                        <option>Projetos e Design de Interiores (Turnkey)</option>
                        <option>Administração de Imóveis e Condomínios</option>
                        <option>Outros Assuntos</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-neutral-700">Como podemos ajudar?</label>
                    <textarea rows={4} className="w-full bg-neutral-50 border border-neutral-200 rounded-sm px-4 py-3 text-neutral-800 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all resize-none" placeholder="Conte-nos um pouco sobre seu projeto ou necessidade..."></textarea>
                  </div>

                  <button type="submit" className="w-full bg-amber-600 text-white font-bold py-4 rounded-sm hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20">
                    Enviar Mensagem
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/5511915746591?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20as%20soluções%20da%20Perfecta." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center justify-center group"
        aria-label="Contato via WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.066.376-.05c.101-.114.433-.502.549-.675.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.827z" fill="white"/>
        </svg>
      </a>

    </div>
  );
}

export default App;
