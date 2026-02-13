import React, { useState, useEffect } from 'react';
import { 
  Feather, 
  Mic, 
  Coffee, 
  Home, 
  ChevronDown, 
  Moon, 
  Star, 
  MapPin, 
  Instagram, 
  Mail, 
  ArrowRight, 
  Menu, 
  X,
  Calendar,
  ShieldCheck,
  Music,
  Users
} from 'lucide-react';

const AagazESukhan = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('flagship');

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const experienceData = {
    flagship: {
      number: '01',
      title: "The Grand Mehfil",
      subtitle: "The Flagship Gala",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
      description: "Our signature monthly event held at Bangalore's finest heritage venues. A choreographed evening of high-art, featuring curated recitals, a sit-down multi-course dinner, and a live classical music finale.",
      perks: [
        { icon: Moon, text: "Formal/Ethnic Black-Tie" },
        { icon: Star, text: "Curated 3-Course Dinner" },
        { icon: Mic, text: "4K Cinematic Recording" }
      ],
      cta: "Request Invitation"
    },
    cafe: {
      number: '02',
      title: "The Raw Verse",
      subtitle: "The Talent Foundry",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
      description: "The proving ground. Held at artisanal coffee houses across the city. This is where the barrier between speaker and listener thins, and new voices are forged in the fires of honest feedback.",
      perks: [
        { icon: Coffee, text: "Intimate Cafe Setting" },
        { icon: Users, text: "Open Community Dialogue" },
        { icon: Music, text: "Acoustic Jam Sessions" }
      ],
      cta: "Register to Perform"
    },
    house: {
      number: '03',
      title: "The Secret Diwan",
      subtitle: "The Inner Circle",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
      description: "Invite-only gatherings at private residences. No microphones, no stage—just the proximity of breath and word. Reserved for our most dedicated community members and patrons of the arts.",
      perks: [
        { icon: Home, text: "Founder's Residence" },
        { icon: ShieldCheck, text: "Private & Confidential" },
        { icon: Feather, text: "Experimental Workshop" }
      ],
      cta: "Join Waitlist"
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f4f4f4] font-serif selection:bg-[#c5a059] selection:text-black">
      {/* Visual & Technical Polish */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@200;300;400;600&display=swap');
          
          :root {
            --gold-primary: #c5a059;
            --gold-light: #e2c99d;
          }

          .font-display { font-family: 'Cormorant Garamond', serif; }
          .font-sans-alt { font-family: 'Montserrat', sans-serif; }
          
          .gold-text { color: var(--gold-primary); }
          .gold-bg { background-color: var(--gold-primary); }
          .gold-border { border-color: var(--gold-primary); }
          
          .text-shadow-luxe {
            text-shadow: 0 4px 12px rgba(0,0,0,0.5);
          }

          .glass-card {
            background: rgba(20, 20, 20, 0.6);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(197, 160, 89, 0.1);
          }

          .btn-primary {
            background-color: var(--gold-primary);
            color: black;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .btn-primary:hover {
            background-color: white;
            letter-spacing: 0.1em;
          }

          @keyframes reveal {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .animate-reveal {
            animation: reveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#050505]/95 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative">
                <Feather className="gold-text w-6 h-6 transform group-hover:rotate-12 transition-transform duration-500" />
                <div className="absolute inset-0 gold-bg blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <span className="font-display text-2xl tracking-[0.2em] font-medium gold-text">AAGAZ-E-SUKHAN</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-12 font-sans-alt text-[10px] tracking-[0.3em] uppercase font-light">
            {['Manifesto', 'Experiences', 'Etiquette', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-[#c5a059] transition-colors relative group py-2"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] gold-bg transition-all duration-500 group-hover:w-full"></span>
              </button>
            ))}
            <button className="gold-border border gold-text px-8 py-2.5 hover:bg-[#c5a059] hover:text-black transition-all duration-500">
              Join Waitlist
            </button>
          </div>

          <button className="md:hidden gold-text p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-[#0a0a0a] z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-700 md:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
            {['Manifesto', 'Experiences', 'Etiquette', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="font-display text-4xl hover:gold-text transition-colors"
              >
                {item}
              </button>
            ))}
            <button className="btn-primary px-12 py-4 font-sans-alt text-xs tracking-widest uppercase font-bold mt-4">
              Join Waitlist
            </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover scale-105"
            alt="Cinematic stage lighting"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] z-10"></div>
        </div>

        <div className="relative z-20 text-center px-6 max-w-5xl space-y-8">
          <div className="animate-reveal opacity-0 [animation-delay:200ms] flex flex-col items-center">
            <span className="font-sans-alt tracking-[0.5em] text-[10px] uppercase gold-text mb-6">Bengaluru • Est. 2026</span>
            <div className="h-px w-20 gold-bg opacity-30"></div>
          </div>
          
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] text-shadow-luxe animate-reveal opacity-0 [animation-delay:500ms]">
            Where Words <br /> Find Their <span className="italic gold-text">Sanctuary</span>
          </h1>
          
          <p className="font-sans-alt text-sm md:text-base text-gray-400 max-w-xl mx-auto tracking-widest leading-relaxed uppercase font-light animate-reveal opacity-0 [animation-delay:800ms]">
            Reviving the lost art of the Mehfil in the heart of the modern city.
          </p>

          <div className="pt-12 flex flex-col md:flex-row gap-6 justify-center items-center animate-reveal opacity-0 [animation-delay:1100ms]">
            <button onClick={() => scrollToSection('experiences')} className="btn-primary px-10 py-4 font-sans-alt text-[10px] tracking-[0.3em] uppercase font-bold">
              Explore The Seasons
            </button>
            <button className="border border-white/20 px-10 py-4 font-sans-alt text-[10px] tracking-[0.3em] uppercase hover:gold-border hover:gold-text transition-all duration-500">
              Apply to Perform
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/20 animate-bounce cursor-pointer" onClick={() => scrollToSection('manifesto')}>
          <ChevronDown size={32} />
        </div>
      </header>

      {/* Manifesto */}
      <section id="manifesto" className="py-32 px-6 bg-[#0a0a0a]">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-12 text-center space-y-12">
              <div className="inline-block relative">
                 <Feather className="gold-text w-12 h-12 mx-auto mb-4" />
              </div>
              
              <h2 className="font-display text-4xl md:text-6xl text-white">The <span className="italic">Manifesto</span></h2>
              
              <div className="space-y-10 font-display text-2xl md:text-4xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
                <p>
                  "We believe that a poem is only half-written on paper. The other half is born in the <span className="text-white">hushed breath</span> of an audience that knows how to listen."
                </p>
                <div className="h-px w-24 gold-bg mx-auto opacity-20"></div>
                <p className="font-sans-alt text-sm uppercase tracking-[0.2em] text-gray-500 leading-loose">
                  Bangalore has enough open mics where poetry is noise. <br/>
                  Aagaz-e-Sukhan is a return to <span className="gold-text">Tehzeeb</span>. <br/>
                  A curated space where silence is a luxury, <br/>
                  and every word carries weight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <section id="experiences" className="py-32 px-6 bg-[#050505]">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <span className="font-sans-alt gold-text text-xs tracking-[0.4em] uppercase">Ecosphere</span>
              <h2 className="font-display text-5xl md:text-7xl text-white">Ways of Being</h2>
            </div>
            <div className="hidden md:flex gap-4">
              {Object.keys(experienceData).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-8 py-3 font-sans-alt text-[10px] tracking-widest uppercase transition-all duration-500 ${
                    activeTab === key ? 'gold-bg text-black' : 'border border-white/10 text-gray-500 hover:gold-border hover:gold-text'
                  }`}
                >
                  {experienceData[key].subtitle}
                </button>
              ))}
            </div>
          </div>

          <div className="relative glass-card rounded-sm overflow-hidden min-h-[600px] flex flex-col md:flex-row items-center">
            {/* Image Section */}
            <div className="w-full md:w-1/2 h-[400px] md:h-full relative overflow-hidden group">
              <img 
                key={activeTab}
                src={experienceData[activeTab].image} 
                alt={experienceData[activeTab].title}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
              <div className="absolute bottom-12 left-12">
                <span className="font-display text-8xl text-white/10">{experienceData[activeTab].number}</span>
              </div>
            </div>

            {/* Content Section */}
            <div className="w-full md:w-1/2 p-8 md:p-16 space-y-8">
              <div className="space-y-2">
                <span className="gold-text font-sans-alt text-[10px] tracking-[0.4em] uppercase">{experienceData[activeTab].subtitle}</span>
                <h3 className="font-display text-5xl md:text-6xl text-white">{experienceData[activeTab].title}</h3>
              </div>
              
              <p className="font-sans-alt text-sm text-gray-400 leading-relaxed tracking-wide font-light">
                {experienceData[activeTab].description}
              </p>

              <div className="grid grid-cols-1 gap-6 pt-4">
                {experienceData[activeTab].perks.map((perk, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="p-3 border border-white/10 gold-text group-hover:gold-bg group-hover:text-black transition-all duration-300">
                      <perk.icon size={18} />
                    </div>
                    <span className="font-sans-alt text-xs tracking-widest text-gray-300 uppercase">{perk.text}</span>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                <button className="btn-primary w-full md:w-auto px-12 py-4 font-sans-alt text-[10px] tracking-[0.3em] uppercase font-bold">
                  {experienceData[activeTab].cta}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Etiquette (The Adab) */}
      <section id="etiquette" className="py-32 px-6 bg-[#0a0a0a] border-y border-white/5">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-24 space-y-6">
            <h2 className="font-display text-5xl md:text-7xl">The <span className="italic gold-text">Adab</span> of the Room</h2>
            <div className="h-px w-24 gold-bg mx-auto opacity-30"></div>
            <p className="font-sans-alt text-xs tracking-[0.3em] uppercase text-gray-500">Protocols for a Sacred Space</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Vastra (Attire)",
                desc: "We encourage Ethnic Wear or Formal Western. Dressing for the art signifies your respect for the soul of the speaker.",
                val: "DIGNITY"
              },
              {
                title: "Maun (Silence)",
                desc: "No side chatter. No phone illumination. We curate silence as the primary canvas upon which words are painted.",
                val: "PRESENCE"
              },
              {
                title: "Daad (Praise)",
                desc: "We practice the Urdu tradition of 'Daad'—vocal appreciation during a performance rather than just applause at the end.",
                val: "CONNECTION"
              }
            ].map((item, idx) => (
              <div key={idx} className="text-center space-y-6 p-8 glass-card border-none hover:bg-white/5 transition-all duration-500">
                <span className="font-sans-alt text-[8px] tracking-[0.5em] gold-text block">{item.val}</span>
                <h3 className="font-display text-3xl text-white">{item.title}</h3>
                <p className="font-sans-alt text-xs text-gray-500 leading-loose tracking-widest uppercase font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-[#050505] pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-24 mb-24">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <Feather className="gold-text w-8 h-8" />
                <span className="font-display text-3xl tracking-[0.2em] font-medium gold-text">AAGAZ-E-SUKHAN</span>
              </div>
              <p className="font-sans-alt text-sm text-gray-500 leading-loose tracking-widest uppercase">
                A movement to restore depth, silence, and dignity to the spoken word. Join us in the quiet revolution.
              </p>
              <div className="flex gap-6">
                <Instagram className="text-gray-500 hover:gold-text cursor-pointer transition-colors" />
                <Mail className="text-gray-500 hover:gold-text cursor-pointer transition-colors" />
                <MapPin className="text-gray-500 hover:gold-text cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="font-sans-alt text-[10px] tracking-[0.4em] uppercase gold-text">The Season</h4>
                <ul className="space-y-4 font-sans-alt text-xs tracking-widest text-gray-400 uppercase">
                  <li className="hover:text-white cursor-pointer transition-colors">Spring Schedule</li>
                  <li className="hover:text-white cursor-pointer transition-colors">The Gala Dinner</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Archive Recordings</li>
                </ul>
              </div>
              <div className="space-y-6">
                <h4 className="font-sans-alt text-[10px] tracking-[0.4em] uppercase gold-text">Collaborate</h4>
                <ul className="space-y-4 font-sans-alt text-xs tracking-widest text-gray-400 uppercase">
                  <li className="hover:text-white cursor-pointer transition-colors">Call for Poets</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Sponsorships</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Volunteering</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-sans-alt text-[10px] tracking-widest text-gray-600 uppercase">
              © 2026 Aagaz-e-Sukhan. Designed for the Seekers.
            </p>
            <div className="flex items-center gap-2 font-sans-alt text-[8px] tracking-[0.4em] text-gray-600 uppercase">
              <Calendar size={12} className="gold-text" /> Next Gala: 14th March, Bangalore
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AagazESukhan;
