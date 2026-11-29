import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Wrench, 
  DollarSign, 
  Headphones, 
  ChevronLeft, 
  ChevronRight,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function LandingHome() {
  const [activeTab, setActiveTab] = useState('tab1');

  const [stopScroll, setStopScroll] = useState(false);

  const benefits = [
    {
      id: 'tab1',
      title: 'GARANTÍA DE SERVICIO',
      icon: ShieldCheck,
      desc: 'Nos dedicamos a garantizar la excelencia en cada uno de nuestros servicios. La solidez de nuestra trayectoria y la confianza continua de nuestros clientes avalan nuestro compromiso con la calidad.'
    },
    {
      id: 'tab2',
      title: 'SERVICIO TÉCNICO',
      icon: Wrench,
      desc: 'Contamos con los recursos necesarios para garantizar un diagnóstico preciso y una intervención rápida, asegurando la máxima satisfacción y el mínimo tiempo de inactividad para nuestros clientes.'
    },
    {
      id: 'tab3',
      title: 'PRECIOS CÓMODOS',
      icon: DollarSign,
      desc: 'Ofrecemos precios competitivos sin comprometer la calidad, asegurando a nuestros clientes el mejor valor por su inversión.'
    },
    {
      id: 'tab4',
      title: 'ASESORÍA PERSONALIZADA',
      icon: Headphones,
      desc: 'Ofrecemos asesoría experta y personalizada, diseñada para brindar soluciones estratégicas y prácticas, ayudando a optimizar procesos, mejorar resultados y tomar decisiones informadas.'
    },
  ];

  const portfolioImages = [
    "https://www.dropbox.com/scl/fi/tlakqs6ay3xfnpkwlqy20/21.jpeg?rlkey=1qfxsdotdpmlxp71ct3zaabzt&st=qoh6y83p&raw=1",
    "https://www.dropbox.com/scl/fi/xv81rznze0b2qqu2srhvv/22.jpeg?rlkey=fc053eq7y4eepqc40z28pc4ee&st=pw6obyr8&raw=1",
    "https://www.dropbox.com/scl/fi/iziricmzxkpag7gxxzveu/23.jpeg?rlkey=ubhgsywjn4likjsecyoblp3ud&st=ge93xdln&raw=1",
    "https://www.dropbox.com/scl/fi/uo91lxyoq2qdrchc62rbk/24.jpeg?rlkey=qhgfe2btylyhj4zmcwlu0bxwh&st=ny2jiaqo&raw=1",
    "https://www.dropbox.com/scl/fi/8ug933lqz7no2of5zileb/25.jpeg?rlkey=2aatynrwtfmfaetg3azz7iiu3&st=j1ypm704&raw=1",
    "https://www.dropbox.com/scl/fi/s6varmrxbzrg59naahk4x/26.jpeg?rlkey=illywuuisro08obu2zwqonby5&st=nec6bphw&raw=1",
    "https://www.dropbox.com/scl/fi/hej6xihdf5vd6p2mj2f82/27.jpeg?rlkey=d3kjgghzmd1gdalyo3xbbq1m9&st=eypl6yav&raw=1",
    "https://www.dropbox.com/scl/fi/ft7khf6cmaci6u416gk7h/28.jpeg?rlkey=grh56y0e4qxuxnc0c6v6m793a&st=mrr9zkfr&raw=1",
    "https://www.dropbox.com/scl/fi/985dfgwwvnjji538yyfw3/29.jpeg?rlkey=cq2b9md75uzyxpxcuoa2kujt4&st=rxpjibzn&raw=1",
    "https://www.dropbox.com/scl/fi/c6q69k4eqidcxgwiz2zpw/30.jpeg?rlkey=vrkdncz3u3psd45xm0opg6enp&st=56687isn&raw=1",
    "https://www.dropbox.com/scl/fi/xi5avp899b19hl1ylv662/31.jpeg?rlkey=5kd52ypbbdex2bayxuf93vt4f&st=kyq5cf1s&raw=1",
    "https://www.dropbox.com/scl/fi/ba6m4a4mxf3ci82lcy90q/33.jpeg?rlkey=tomujh6srls8351bs7jvdwz9s&st=4klkx71l&raw=1",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(portfolioImages.length / 4));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? Math.ceil(portfolioImages.length / 4) - 1 : prev - 1));
  };

  const currentBenefit = benefits.find(b => b.id === activeTab) || benefits[0];

  const brands = [
    { name: 'Whirlpool', logo: 'https://logos-world.net/wp-content/uploads/2022/12/Whirlpool-Logo-2010.png' },
    { name: 'General Electric', logo: 'https://logos-world.net/wp-content/uploads/2021/08/GE-Symbol.png' },
    { name: 'LG', logo: 'https://logos-world.net/wp-content/uploads/2020/05/LG-Logo-700x394.png' },
    { name: 'Frigidaire', logo: 'https://1000logos.net/wp-content/uploads/2017/12/Frigidaire-Logo.png' },
    { name: 'Milnor', logo: 'https://www.milnor.es/wp-content/uploads/2018/03/logo.png' },
    { name: 'Indurama', logo: 'https://creditazo.com.ec/wp-content/uploads/2023/01/Logo-Indurama.png' },
    { name: 'KitchenAid', logo: 'https://cdn.freelogovectors.net/wp-content/uploads/2023/01/kitchenaid-logo-freelogovectors.net_.png' },
    { name: 'Pacojet', logo: 'https://highsabatino.com/wp-content/uploads/pj.png' },
    { name: 'Robot Coupe', logo: 'https://www.static-src.com/wcsstore/Indraprastha/images/brandlogo//BRD-53488/robot-coupe-logo.png' },
  ];

  return (
    <div className="space-y-20 bg-white">
      
      {/* HERO SECTION */}
      <section className='relative md: pt-28 bg-white  dark:bg-darklight bg-cover' style={{ color: ' #0f172ad6' }}>
      <div className='container mx-auto max-w-6xl px-4 grid grid-cols-12 gap-4 relative z-10'>
        <div
          className='md:col-span-6 col-span-12 p-4 md:px-4 px-0 space-y-4 flex flex-col items-start justify-center'
          data-aos='fade-right'
          data-aos-delay='200'
          data-aos-duration='1000'>
          <div className='flex gap-2 items-center'>
            <span className='w-3 h-3 rounded-full bg-success'></span>
            <span className='font-medium text-midnight_text text-sm dark:text-white/50'>
              Servicio Técnico Garantizado
            </span>
          </div>
          <h1 className='text-midnight_text font-bold dark:text-white text-4xl  md:text-5xl md:leading-[1.15]'>
            Cada reparación es una obra de precisión. 
          </h1>
          <p className='text-grey dark:text-white/70 text-xl font-semibold'>
            Cuidamos hasta el último detalle en mantenimiento de línea blanca, refrigeración, placas electrónicas y más.
          </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/services"
              className="w-full sm:w-auto px-8 py-4 bg-[#1f6feb] hover:bg-[#1f6feb]/80 text-white font-bold rounded-2xl shadow-xl shadow-[#1f6feb]/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Ver Nuestras Especialidades</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-4 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-bold rounded-2xl transition-all"
            >
              Solicitar Cotización
            </Link>
          </div>
          <div className='flex items-center mt-12 gap-4'>
            
          </div>
        </div>

        <div className="md:col-span-6 col-span-12 relative before:absolute before:content-[''] before:bg-[url('https://www.dropbox.com/scl/fi/21xu6m95dv01e8tl5qgh9/line-leyar.svg?rlkey=0rwupur8qotpfia70uf1lle87&st=xzxcdgsf&raw=1')] before:bg-no-repeat before:left-100 before:bottom-80 before:h-30 before:w-80 before:-z-10 before:translate-x-70% before:-translate-y-40% lg:before:inline-block before:hidden after:absolute after:content-[''] after:bg-[url('https://www.dropbox.com/scl/fi/bo9mgr319b9x545kxzpoi/round-leyar.svg?rlkey=qc6p639crag6v1y10mhtmn6jf&st=k8iybdc2&raw=1')] after:bg-no-repeat xl:after:inline-block after:hidden after:left-0 after:bottom-0 after:h-52 after:w-27 after:-z-10 after:-translate-x-1/2 after:translate-y-1/2">
          <img
            src="https://www.dropbox.com/scl/fi/my9akqlsrod1x7q1ge42s/fondo.jpg?rlkey=84it583ip55t3a7q9oihv0if8&st=4chii7o1&raw=1"
            alt="Hero"
            width={20}
            height={20}
            quality={100}
            style={{ width: '100%', height: 'auto', borderRadius: '1rem' }}
          />
        </div>
      </div>
    </section>

      {/* BENEFITS SECTION */}
      <section className=" mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50  dark:bg-darklight bg-cover reveal" style={{ color: ' #0f172ad6' }}>
        <div className=" p-8 sm:p-12 space-y-8 reveal-content">
        
        <h2
          className='borderpass reveal-content sm:text-4xl text-[28px] leading-tight font-bold text-midnight_text md:text-center text-start pt-7 pb-20 md:w-4/6 w-full m-auto text-sm text-[#102d47]'
          data-aos='fade-up'
          data-aos-delay='200'
          data-aos-duration='1000'>
          Nuestro compromiso contigo
        </h2>

          {/* Benefit Content Display */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6 sm:p-10 transition-all fadein">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {React.createElement(currentBenefit.icon, { className: "w-16 h-16 text-slate-400 shrink-0 anim-1" })}
              <div key={currentBenefit.id} className="space-y-2 text-center sm:text-left anim-1">
                <h4 className="text-2xl font-bold text-white">{currentBenefit.title}</h4>
                <p className="text-slate-300 text-sm leading-relaxed">{currentBenefit.desc}</p>
              </div>
            </div>
          </div>

          {/* Tab Controls */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((b) => {
              const Icon = b.icon;
              const isActive = activeTab === b.id;
              return (
                <button
                  key={b.id}
                  onClick={() => setActiveTab(b.id)}
                  className={`
                    p-6 rounded-2xl border transition-all cursor-pointer flex flex-col items-center gap-3 text-center
                    ${isActive 
                      ? 'bg-[#1f6feb] text-white border-[#1f6feb] shadow-xl shadow-[#1f6feb]/30 scale-102' 
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'}
                  `}
                >
                  <Icon className="w-8 h-8" />
                  <span className="text-xs font-bold tracking-wider">{b.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTFOLIO CAROUSEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 reveal">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 reveal-content">
          <div>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nuestros Trabajos</h2>
            <h3 className="text-3xl font-extrabold text-[#102d47] mt-1">Portafolio de Reparaciones e Instalaciones</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              Soporte técnico, instalaciones y mantenimiento realizado para nuestros clientes satisfechos.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl text-slate-300 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="p-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl text-slate-300 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 reveal-content">
          {portfolioImages
            .slice(currentSlide * 4, currentSlide * 4 + 4)
            .map((imgUrl, idx) => (
              <div 
                key={idx}
                className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 aspect-3/4 shadow-xl"
              >
                <img
                  src={imgUrl}
                  alt={`Trabajo realizado ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-xs font-bold text-slate-200">
                  Inspección & Soporte Técnico
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* BRANDS SECTION */}
      <section className="bg-slate-50 border-slate-800/80 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-8">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Marcas Comerciales Atendidas
          </h3>
         <div
        className="overflow-hidden w-full relative max-w-6xl mx-auto"
        onMouseEnter={() => setStopScroll(true)}
        onMouseLeave={() => setStopScroll(false)}
      >
        

        <div
          className="marquee-inner flex w-fit"
          style={{
            animationPlayState: stopScroll ? "paused" : "running",
            animationDuration: brands.length * 2500 + "ms",
          }}
        >
          <div className="flex-grow flex gap-6 items-center">
            {[...brands, ...brands].map((brand, index) => (
              <div
                key={index}
                className="flex items-center justify-center border border-slate-800/60 rounded-xl w-56 mx-4 h-[5rem] grayscale hover:grayscale-0 transition-all duration-300"
                style={{ backgroundColor: 'aliceblue' }}
              >
                <img
                  src={brand.logo}
                  alt="card"
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

       
      </div>
      </div>





      </section>

    </div>
  );
}
