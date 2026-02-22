import { useState, useEffect, useRef, useCallback } from "react";
import { Particles } from "./components/Particles";

const SKULL_IMG = "https://png.pngtree.com/png-vector/20240314/ourmid/pngtree-skull-t-shirt-prints-isolated-png-image_11963940.png";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

function HeroSection() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowContent(true), 300);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background radial */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#ffffff08_0%,_#000_70%)]" />

      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full border border-white/5 animate-[pulse_6s_ease-in-out_infinite]" />
        <div className="absolute w-[450px] h-[450px] rounded-full border border-white/[0.07] animate-[pulse_5s_ease-in-out_infinite_0.5s]" />
        <div className="absolute w-[300px] h-[300px] rounded-full border border-white/10 animate-[pulse_4s_ease-in-out_infinite_1s]" />
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          width: '100%',
        }}
      >
        {/* Skull + Title — mathematically centered container */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          className={`transition-all duration-1000 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}
        >
          <img
            src={SKULL_IMG}
            alt="Skull"
            className="skull-breathe object-contain"
            style={{
              width: '144px',
              height: '144px',
              marginBottom: '16px',
              filter: 'drop-shadow(0 0 40px rgba(255,255,255,0.15))',
            }}
          />
          <h1
            className={`glitch-text transition-all duration-1000 delay-300 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            data-text="DEATH"
            style={{
              fontSize: 'clamp(5rem, 12vw, 10rem)',
              fontWeight: 900,
              fontFamily: "'Arial Black', 'Impact', sans-serif",
              color: '#fff',
              lineHeight: '1',
              letterSpacing: '0.3em',
              paddingLeft: '0.3em',
              textShadow: '0 0 40px rgba(255,255,255,0.15), 0 0 80px rgba(255,255,255,0.05)',
              margin: 0,
              textAlign: 'center',
            }}
          >
            DEATH
          </h1>
        </div>

        {/* Subtitle */}
        <div
          className={`transition-all duration-1000 delay-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          style={{ marginTop: '24px' }}
        >
          <div className="divider-line" style={{ width: '160px', margin: '0 auto 24px auto' }} />
          <p
            className="text-flicker"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              letterSpacing: '0.5em',
              paddingLeft: '0.5em',
              textTransform: 'uppercase',
              color: '#6b7280',
              textAlign: 'center',
            }}
          >
            Bem-vindo ao Vazio
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className={`transition-all duration-1000 delay-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}
          style={{ marginTop: '80px' }}
        >
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span
              style={{
                fontSize: '0.75rem',
                letterSpacing: '0.3em',
                paddingLeft: '0.3em',
                textTransform: 'uppercase',
                color: '#4b5563',
              }}
            >
              Desça
            </span>
            <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const { ref, isVisible } = useInView();

  return (
    <section ref={ref} className="relative py-32 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-2" style={{ textShadow: '0 0 30px rgba(255,255,255,0.1)' }}>
            O QUE É <span className="text-gray-300">DEATH</span>?
          </h2>
          <div className="divider-line w-24 mx-auto my-8" />
        </div>

        <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            <span className="text-white font-bold">DEATH</span> não é apenas um servidor.
            É um <span className="text-gray-200 font-semibold">refúgio</span> para aqueles que buscam algo além do comum.
            Uma comunidade forjada nas sombras, onde cada membro é parte de algo
            <span className="text-gray-200 font-semibold"> maior</span>. Aqui, a escuridão é nossa aliada e a
            lealdade é nossa marca.
          </p>
        </div>
      </div>
    </section>
  );
}

function StatsSection() {
  const { ref, isVisible } = useInView();
  const [counts, setCounts] = useState({ members: 0, messages: 0, online: 0, channels: 0 });
  const [onlineNow, setOnlineNow] = useState(37);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;
    const targets = { members: 200, messages: 10000, online: 37, channels: 20 };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts({
        members: Math.floor(targets.members * eased),
        messages: Math.floor(targets.messages * eased),
        online: Math.floor(targets.online * eased),
        channels: Math.floor(targets.channels * eased),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [isVisible]);

  useEffect(() => {
    const scheduleNext = () => {
      const delay = Math.floor(Math.random() * 20000) + 10000;
      return setTimeout(() => {
        const newOnline = Math.floor(Math.random() * 7) + 35;
        setOnlineNow(newOnline);
        timerRef.current = scheduleNext();
      }, delay);
    };

    const timerRef = { current: scheduleNext() };
    return () => clearTimeout(timerRef.current);
  }, []);

  const displayOnline = hasAnimated.current ? onlineNow : counts.online;

  const stats = [
    { label: "MEMBROS", value: `${hasAnimated.current && counts.members >= 200 ? 200 : counts.members}+`, icon: "💀" },
    { label: "MENSAGENS", value: `${(counts.messages / 1000).toFixed(0)}K+`, icon: "⚰️" },
    { label: "ONLINE AGORA", value: `${displayOnline}`, icon: "🟢", pulse: true },
    { label: "CANAIS", value: `${hasAnimated.current && counts.channels >= 20 ? 20 : counts.channels}+`, icon: "⛓️" },
  ];

  return (
    <section ref={ref} className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div
                className={`text-3xl md:text-5xl font-black text-white mb-2 ${stat.pulse ? 'online-pulse' : ''}`}
                style={{ textShadow: '0 0 20px rgba(255,255,255,0.1)' }}
              >
                {stat.value}
              </div>
              <div className="text-xs tracking-[0.3em] text-gray-500 uppercase flex items-center gap-2">
                {stat.label}
                {stat.pulse && (
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const { ref, isVisible } = useInView();

  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "COMUNIDADE ATIVA",
      desc: "Membros ativos 24/7, sempre há alguém nas sombras esperando por você.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      ),
      title: "CALLS INSANAS",
      desc: "Calls de voz e vídeo que duram a noite inteira. O caos nunca para.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "MEMES & ZUEIRA",
      desc: "O humor mais negro e os memes mais sombrios. Sem limites, sem filtros.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ),
      title: "EVENTOS EXCLUSIVOS",
      desc: "Sorteios, competições e eventos que só quem está dentro pode participar.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
        </svg>
      ),
      title: "MÚSICA 24/7",
      desc: "Bots de música configurados para qualquer vibe. Do lo-fi ao heavy metal.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "CONTEÚDO EXCLUSIVO",
      desc: "Canais secretos e conteúdo que você não encontra em nenhum outro lugar.",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className={`flex flex-col items-center text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-2" style={{ textShadow: '0 0 30px rgba(255,255,255,0.1)' }}>
            POR QUE <span className="text-gray-300">ENTRAR</span>?
          </h2>
          <div className="divider-line w-24 my-8" />
          <p className="text-gray-500 text-lg tracking-wider">Descubra o que te espera nas profundezas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className={`card-dark rounded-xl p-8 group cursor-default flex flex-col items-center text-center transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${i * 100 + 200}ms` }}
            >
              <div className="text-gray-500 mb-4 group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold tracking-wider mb-3 group-hover:text-gray-200 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors duration-300">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { ref, isVisible } = useInView();

  const testimonials = [
    {
      text: "Não existem escolhas, apenas decisões e consequências.",
      author: "1nox.exe",
      role: "Dono do Servidor",
    },
    {
      text: "Quem odeia a si mesmo, nunca será capaz de amar e confiar nos outros.",
      author: "vamp.br",
      role: "Moderador",
    },
    {
      text: "Aquele que muito fala, pouco produz, siga seu próprio caminho.",
      author: "pyreblox",
      role: "Dono do Site & Moderador",
    },
  ];

  return (
    <section ref={ref} className="relative py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <div className={`flex flex-col items-center text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-2" style={{ textShadow: '0 0 30px rgba(255,255,255,0.1)' }}>
            VOZES DAS <span className="text-gray-300">SOMBRAS</span>
          </h2>
          <div className="divider-line w-24 my-8" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`card-dark rounded-xl p-8 flex flex-col items-center text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 200 + 200}ms` }}
            >
              <div className="text-gray-600 text-4xl mb-4">&ldquo;</div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 italic">{t.text}</p>
              <div className="flex flex-col items-center gap-2 mt-auto">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border border-gray-700/50">
                  <img src={SKULL_IMG} alt="Skull" className="w-5 h-5 object-contain" />
                </div>
                <div className="text-center">
                  <div className="text-sm font-bold text-white">{t.author}</div>
                  <div className="text-xs text-gray-600">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RulesSection() {
  const { ref, isVisible } = useInView();

  const rules = [
    { number: "I", text: "Respeite todos os membros. Somos uma família, não inimigos." },
    { number: "II", text: "Sem spam ou flood. A escuridão tem ordem." },
    { number: "III", text: "Conteúdo NSFW é estritamente proibido. Sem exceções." },
    { number: "IV", text: "Lealdade acima de tudo. Traição não é tolerada." },
  ];

  return (
    <section ref={ref} className="relative py-32 px-4">
      <div className="max-w-3xl mx-auto">
        <div className={`flex flex-col items-center text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-6xl font-black tracking-wider mb-2" style={{ textShadow: '0 0 30px rgba(255,255,255,0.1)' }}>
            AS <span className="text-gray-300">REGRAS</span>
          </h2>
          <div className="divider-line w-24 my-8" />
          <p className="text-gray-500 text-lg tracking-wider">Até nas trevas existem leis</p>
        </div>

        <div className="space-y-4">
          {rules.map((rule, i) => (
            <div
              key={i}
              className={`card-dark rounded-lg p-6 flex flex-col items-center text-center gap-3 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150 + 200}ms` }}
            >
              <div className="text-3xl font-black text-gray-500 min-w-[50px]" style={{ fontFamily: "'Georgia', serif" }}>
                {rule.number}
              </div>
              <div className="w-12 h-px bg-gray-700/50" />
              <p className="text-gray-400 text-sm md:text-base">{rule.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { ref, isVisible } = useInView();
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [showPortal, setShowPortal] = useState(false);

  const handleClick = useCallback(() => {
    setIsClicked(true);
    setShowPortal(true);
    setTimeout(() => {
      window.open("https://discord.gg/7PtzcXBwNf", "_blank");
      setTimeout(() => {
        setIsClicked(false);
        setShowPortal(false);
      }, 1000);
    }, 800);
  }, []);

  return (
    <section ref={ref} className="relative py-40 px-4 overflow-hidden">
      {/* Portal effect */}
      {showPortal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 transition-opacity duration-500">
          <div className="relative flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border-2 border-white/20 animate-ping opacity-20" />
            <div className="absolute w-64 h-64 rounded-full border border-white/30 animate-spin" />
            <div className="absolute inset-8 w-48 h-48 rounded-full bg-gradient-to-br from-gray-900 to-black animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-lg tracking-[0.3em] animate-pulse">ABRINDO PORTAL...</span>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#ffffff05_0%,_transparent_70%)]" />

      <div className="max-w-3xl mx-auto flex flex-col items-center text-center relative z-10">
        <div className={`flex flex-col items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <img src={SKULL_IMG} alt="Skull" className="w-20 h-20 mx-auto mb-8 skull-breathe object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]" />

          <h2 className="text-4xl md:text-7xl font-black tracking-wider mb-6" style={{ textShadow: '0 0 40px rgba(255,255,255,0.1)' }}>
            ESTÁ PRONTO?
          </h2>

          <p className="text-gray-400 text-lg md:text-xl mb-4 max-w-xl">
            O portal está aberto. A escuridão te chama.
            <span className="text-white font-bold"> A decisão é sua.</span>
          </p>
          <p className="text-gray-600 text-sm mb-12 tracking-wider">
            Uma vez dentro, não há volta.
          </p>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            disabled={isClicked}
            className={`cta-button text-white font-black text-lg md:text-xl tracking-[0.3em] uppercase px-12 py-5 rounded-lg shake-hover relative ${
              isClicked ? 'opacity-50' : ''
            }`}
          >
            <span className="relative z-10 flex items-center gap-4">
              <svg className={`w-6 h-6 transition-transform duration-300 ${isHovered ? 'scale-125 rotate-12' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              ENTRAR NO VOID
              <svg className={`w-6 h-6 transition-transform duration-300 ${isHovered ? 'translate-x-2' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>

          <p className="text-gray-700 text-xs mt-6 tracking-wider animate-pulse">
            ⚠️ {isHovered ? "Você tem coragem..." : "Clique se não tiver medo"}
          </p>
        </div>
      </div>
    </section>
  );
}

function DiscordIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="relative py-16 px-4 border-t border-gray-900/50">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <img src={SKULL_IMG} alt="Skull" className="w-6 h-6 object-contain" />
          <span className="text-lg font-black tracking-[0.3em]">DEATH</span>
        </div>
        <div className="divider-line w-16 my-4" />
        <p className="text-gray-700 text-xs tracking-wider mb-8">
          © {new Date().getFullYear()} DEATH SERVER — TODOS OS DIREITOS RESERVADOS
        </p>

        {/* Discord credit section */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <DiscordIcon className="w-8 h-8 text-gray-600 hover:text-[#5865F2] transition-colors duration-300" />

          <div className="flex items-center gap-2 mt-1">
            <span className="text-gray-600/40 text-xs tracking-wider">Meu discord</span>
            <svg className="w-4 h-4 text-gray-600/40 animate-bounce-right" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="text-white font-bold tracking-wider text-sm hover:text-gray-400 transition-colors duration-300 cursor-default">
              pyreblox
            </span>
          </div>
        </div>

        <p className="text-gray-800 text-[10px] tracking-wider mt-6">
          FORJADO NAS TREVAS
        </p>
      </div>
    </footer>
  );
}

export function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-gray-700 selection:text-white">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Vignette */}
      <div className="vignette" />

      {/* Cursor glow effect */}
      <div
        className="fixed w-[300px] h-[300px] rounded-full pointer-events-none z-[9998] transition-transform duration-75"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
          left: cursorPos.x - 150,
          top: cursorPos.y - 150,
        }}
      />

      {/* Particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10">
        <HeroSection />

        <div className="divider-line" />

        <AboutSection />

        <StatsSection />

        <div className="divider-line" />

        <FeaturesSection />

        <div className="divider-line" />

        <TestimonialsSection />

        <RulesSection />

        <div className="divider-line" />

        <CTASection />

        <Footer />
      </div>
    </div>
  );
}
