// Leodega Landing Page — Header, Hero, Work, Choose, PopularStorage, Testimonial, Footer

const TESTIMONIALS = [
  { id:1, name:"Charlie Johnson", location:"From New York, US", rating:5,
    text:"Encontré una bodega perfecta cerca de mi casa en menos de 5 minutos. Todo el proceso de reserva fue súper fácil y rápido. ¡Muy recomendable!",
    image:"https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=80" },
  { id:2, name:"Sarah Wilson", location:"From California, US", rating:5,
    text:"Excelente atención y espacios muy bien cuidados. Definitivamente volveré a usar la plataforma.",
    image:"https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80" },
  { id:3, name:"Carlos Pérez", location:"From Quito, EC", rating:5,
    text:"El arrendador fue muy amable y el proceso muy rápido. ¡Todo tal como se anunciaba!",
    image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80" },
  { id:4, name:"María González", location:"From Bogotá, CO", rating:5,
    text:"Me encantó el sistema, pude reservar sin complicaciones y con excelente atención.",
    image:"https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80" },
];

const MOCK_POPULAR = [
  { id:1, title:"Bodega Industrial Norte", image:"img/Bodega1.jpg", price:"350", rating:5, reviews:24 },
  { id:2, title:"Bodega Centro Histórico", image:"img/bodega2.jpg", price:"220", rating:4, reviews:17 },
  { id:3, title:"Mini Storage Premium",   image:"img/storage.jpg",  price:"180", rating:5, reviews:31 },
];

// ─── HEADER ──────────────────────────────────────────────────────────────────
const LandingHeader = ({navigate}) => {
  const [open, setOpen] = React.useState(false);
  const navItems = [
    {label:"Conviértete en inquilino", href:"#inquilino"},
    {label:"Bodegas populares",        href:"#bodegas"},
    {label:"Cómo trabajamos",          href:"#trabajamos"},
    {label:"Por qué escogernos",       href:"#escogernos"},
  ];
  return (
    <nav className="sticky top-0 z-50 py-5 px-12 backdrop-blur-lg border-b border-neutral-300 bg-white">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0">
            <img className="h-10 mr-2" src="img/LOGO_H_1.png" alt="Leodega" />
          </div>
          <ul className="hidden lg:flex ml-14 space-x-12 list-none m-0 p-0">
            {navItems.map((item,i) => (
              <li key={i}>
                <a href={item.href} className="text-gray-700 hover:text-gray-900 no-underline">{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="hidden lg:flex justify-center space-x-6 items-center">
            <button onClick={() => navigate('login')}
              className="py-2 px-3 border border-gray-300 rounded-md text-center text-sm cursor-pointer bg-white hover:bg-gray-50">
              Iniciar Sesión
            </button>
            <button onClick={() => navigate('register')}
              className="py-2 px-3 rounded-md text-white text-center text-sm cursor-pointer"
              style={{background:'rgba(117,81,233,1)', border:'none', minWidth:150}}>
              Registrarse
            </button>
          </div>
          <div className="lg:hidden">
            <button onClick={() => setOpen(!open)} className="bg-transparent border-none cursor-pointer p-1">
              {open ? <IconX color="black" size={24}/> : <IconMenu color="black" size={24}/>}
            </button>
          </div>
        </div>

        {open && (
          <div className="fixed top-16 left-0 right-0 z-20 bg-white border-b border-gray-200 flex flex-col items-center py-6 space-y-4 lg:hidden shadow-lg">
            <ul className="flex flex-col items-center space-y-4 list-none m-0 p-0 w-full">
              {navItems.map((item,i) => (
                <li key={i}>
                  <a href={item.href} onClick={() => setOpen(false)} className="text-gray-700 hover:text-gray-900 no-underline py-2 block">{item.label}</a>
                </li>
              ))}
            </ul>
            <div className="flex space-x-4">
              <button onClick={() => {setOpen(false); navigate('login');}} className="py-2 px-4 border border-gray-300 rounded-md text-sm bg-white cursor-pointer">Iniciar Sesión</button>
              <button onClick={() => {setOpen(false); navigate('register');}} className="py-2 px-4 rounded-md text-white text-sm cursor-pointer" style={{background:'rgba(117,81,233,1)',border:'none'}}>Registrarse</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// ─── HERO ────────────────────────────────────────────────────────────────────
const HeroSection = () => (
  <section className="relative flex flex-col lg:flex-row items-center justify-between px-10 lg:px-28 py-20 overflow-hidden bg-white">
    <img src="img/LOGO_LEODEGAISO.png" alt="" aria-hidden="true"
      className="absolute right-0 top-0 w-[30%] pointer-events-none select-none"
      style={{opacity:0.15}} />

    <div className="relative z-10 flex-1 max-w-xl">
      <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
        Encuentra, bodegas y <br/>
        rentalas{" "}
        <span className="text-blue-600 relative inline-block">
          Fácilmente
          <span className="absolute bottom-0 left-0 w-full rounded-full" style={{height:7, background:'#93C5FD', zIndex:-1}}></span>
        </span>
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        Accede a una bodega donde y cuando la necesites desde tu dispositivo iOS o Android.
      </p>
      <div className="flex gap-5 flex-wrap">
        <img src="img/google_play.png" alt="Google Play" className="w-40 cursor-pointer" />
        <img src="img/appstore.png" alt="App Store" className="w-40 cursor-pointer" />
      </div>
    </div>

    <div className="relative z-10 flex-1 mt-16 lg:mt-0 flex justify-center">
      <img src="img/bodega.png" alt="Warehouse" className="w-[90%] max-w-[700px] drop-shadow-2xl" />
    </div>
  </section>
);

// ─── WORK ────────────────────────────────────────────────────────────────────
const WorkSection = () => (
  <section id="trabajamos" className="w-full bg-white py-8 my-8 px-4">
    <div className="text-center mb-6">
      <span className="text-sm font-medium px-4 py-1 rounded-full" style={{background:'#FFF3E0', color:'#E68A00'}}>CÓMO TRABAJAMOS</span>
    </div>
    <h2 className="text-center text-3xl font-semibold text-gray-900 mb-16">
      Alquila con los siguientes 3 pasos
    </h2>
    <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-14 text-center">
      {[
        {Icon: IconMapPin,   title:"Escoge la ubicación",   desc:"Escoge y busca la mejor bodega"},
        {Icon: IconCalendar, title:"Fecha de Inicio",       desc:"Selecciona tu fecha y hora de inicio para reservar la bodega"},
        {Icon: IconCar,      title:"Reserva tu bodega",     desc:"Reserva tu bodega y ponte en contacto con el arrendador"},
      ].map(({Icon, title, desc}, i) => (
        <div key={i}>
          <div className="flex justify-center mb-6">
            <div className="p-6 rounded-2xl shadow-md" style={{background:'#FFB800'}}>
              <Icon color="white" size={40}/>
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-gray-500 text-sm mt-3">{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

// ─── CHOOSE ──────────────────────────────────────────────────────────────────
const ChooseSection = () => (
  <section id="escogernos" className="relative w-full bg-white py-24 px-6 overflow-hidden">
    <img src="img/LOGO_LEODEGAISO.png" alt="" aria-hidden="true"
      className="absolute left-0 top-0 w-[30%] pointer-events-none select-none"
      style={{opacity:0.15}} />
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 relative z-10">
      <div className="relative flex-1 flex justify-center">
        <img src="img/bodegaa.webp" alt="Bodega" className="w-full max-w-md md:max-w-lg" />
      </div>
      <div className="flex-1">
        <div className="mb-4">
          <span className="text-sm font-medium px-4 py-1 rounded-full" style={{background:'#FFF3E0', color:'#E68A00'}}>POR QUÉ ESCOGERNOS</span>
        </div>
        <h2 className="text-3xl font-semibold text-gray-900 mb-10 leading-snug">
          Ofrecemos la mejor experiencia con las bodegas
        </h2>
        <ul className="space-y-6 list-none m-0 p-0">
          {[
            {Icon: IconDollarSign,   title:"Precios transparentes",      desc:"Consulta y compara precios sin costos ocultos."},
            {Icon: IconUser,         title:"Variedad de opciones",       desc:"Encuentra bodegas de diferentes tamaños, ubicaciones y precios, todas en un solo lugar."},
            {Icon: IconClock,        title:"Disponibilidad actualizada", desc:"Ve en tiempo real qué bodegas están libres para tus fechas."},
            {Icon: IconMessageSquare,title:"Mensajería directa",         desc:"Contacta fácilmente con el arrendador para resolver dudas antes de reservar."},
          ].map(({Icon, title, desc}, i) => (
            <li key={i} className="flex items-start gap-4">
              <div className="text-white p-3 rounded-xl flex-shrink-0" style={{background:'#6B4EFF'}}>
                <Icon size={24} color="white"/>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

// ─── POPULAR STORAGE ─────────────────────────────────────────────────────────
const PopularStorageSection = ({navigate}) => (
  <section id="bodegas" className="w-full bg-white py-14 px-6 text-center">
    <div className="mb-4">
      <span className="text-sm font-medium px-4 py-1 rounded-full" style={{background:'#F5E8FF', color:'#A855F7'}}>BODEGAS POPULARES</span>
    </div>
    <h2 className="text-3xl font-semibold text-gray-900 mb-16">
      Las ofertas de las bodegas más populares
    </h2>
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {MOCK_POPULAR.map(b => (
        <div key={b.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow text-left">
          <div className="relative">
            <img src={b.image} alt={b.title} className="w-full object-cover" style={{height:224}} />
            <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm border-none cursor-pointer">
              <IconHeart size={20} color="#FF4D6D"/>
            </button>
          </div>
          <div className="p-5">
            <h3 className="text-lg font-semibold text-gray-900">{b.title}</h3>
            <p className="font-semibold mt-1" style={{color:'#3B82F6'}}>${b.price} USD</p>
            <div className="flex items-center mt-2 text-sm text-gray-600">
              <div className="flex items-center">
                {[...Array(5)].map((_,i) => (
                  <IconStar key={i} size={16} color="#FFA500" fill={i < b.rating ? '#FFA500' : 'none'}/>
                ))}
              </div>
              <span className="ml-2 text-gray-500">({b.reviews})</span>
            </div>
            <button className="mt-5 bg-gray-100 text-gray-800 font-medium py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors text-sm border-none cursor-pointer">
              Ver Bodega
            </button>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-14">
      <button
        onClick={() => navigate('storage')}
        className="flex items-center gap-2 mx-auto bg-white border border-gray-300 shadow-sm hover:shadow-md px-5 py-2 rounded-lg font-medium text-gray-800 transition-shadow text-sm cursor-pointer">
        Mostrar todas las bodegas
        <IconArrowRight size={16}/>
      </button>
    </div>
  </section>
);

// ─── TESTIMONIAL ─────────────────────────────────────────────────────────────
const TestimonialSection = () => {
  const [current, setCurrent] = React.useState(0);
  const containerRef = React.useRef(null);
  const n = TESTIMONIALS.length;

  React.useEffect(() => {
    const timer = setInterval(() => setCurrent(c => (c+1) % n), 7000);
    return () => clearInterval(timer);
  }, [n]);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const card = container.children[current];
    if (!card) return;
    const cw = container.offsetWidth;
    const cardW = card.offsetWidth;
    const target = card.offsetLeft - (cw - cardW) / 2;
    container.scrollTo({left: target, behavior: 'smooth'});
  }, [current]);

  return (
    <section className="w-full py-20 flex flex-col items-center overflow-hidden" style={{background:'#faf7ff'}}>
      <div className="text-center mb-12">
        <span className="text-sm font-semibold px-3 py-1 rounded-full" style={{color:'#B45309', background:'#FEF9C3'}}>TESTIMONIOS</span>
        <h2 className="text-3xl font-bold text-gray-800 mt-4">¿Qué dice las personas de nosotros?</h2>
      </div>

      <div className="relative w-full max-w-6xl flex justify-center items-center">
        <button onClick={() => setCurrent(c => (c-1+n)%n)}
          className="absolute left-4 z-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-50 border-none cursor-pointer text-2xl font-light text-gray-500"
          style={{width:40,height:40}}>‹</button>

        <div ref={containerRef} className="w-full flex px-8" style={{overflowX:'hidden'}}>
          {TESTIMONIALS.map((t, idx) => (
            <div key={t.id}
              className="flex-shrink-0 mx-4 transition-all duration-500"
              style={{width:'70%', minWidth:'70%', opacity: idx===current ? 1 : 0.6, transform: idx===current ? 'scale(1)' : 'scale(0.9)'}}>
              <div className="bg-white rounded-2xl shadow-md p-5 text-center">
                <img src={t.image} alt={t.name} className="w-full rounded-xl mb-4 object-cover" style={{height:224}} />
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_,i) => (
                    <IconStar key={i} size={20} color="#FACC15" fill={i < Math.round(t.rating) ? '#FACC15' : 'none'}/>
                  ))}
                </div>
                <p className="text-sm text-gray-600 italic mb-4">"{t.text}"</p>
                <h3 className="text-base font-semibold text-gray-900">{t.name}</h3>
                <p className="text-xs text-gray-500">{t.location}</p>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => setCurrent(c => (c+1)%n)}
          className="absolute right-4 z-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-gray-50 border-none cursor-pointer text-2xl font-light text-gray-500"
          style={{width:40,height:40}}>›</button>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {TESTIMONIALS.map((_,i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="rounded-full border-none cursor-pointer transition-colors"
            style={{width:12, height:12, background: i===current ? '#EAB308' : '#D1D5DB'}} />
        ))}
      </div>
    </section>
  );
};

// ─── FOOTER ──────────────────────────────────────────────────────────────────
const FooterSection = () => (
  <footer className="py-10 px-6 md:px-16" style={{background:'#1E293B', color:'#D1D5DB'}}>
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 border-b pb-8" style={{borderColor:'#4B5563'}}>
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-white rounded-md p-2">
            <span className="font-bold text-sm" style={{color:'#1E293B'}}>leodega</span>
          </div>
        </div>
        <ul className="space-y-2 text-sm list-none m-0 p-0">
          <li className="flex items-start gap-2"><IconMapPin size={16} className="mt-1 flex-shrink-0"/>25668 Hc 1, Glenallen, Alaska, 99588, USA</li>
          <li className="flex items-center gap-2"><IconPhone size={16}/>+603 4784 273 12</li>
          <li className="flex items-center gap-2"><IconMail size={16}/>rentcars@gmail.com</li>
        </ul>
      </div>
      <div>
        <h3 className="font-semibold text-white mb-3">Our Product</h3>
        <ul className="space-y-2 text-sm list-none m-0 p-0">
          {['Career','Car','Packages','Features','Priceline'].map(x => <li key={x}>{x}</li>)}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold text-white mb-3">Resources</h3>
        <ul className="space-y-2 text-sm list-none m-0 p-0">
          {['Download','Help Centre','Guides','Partner Network','Cruises','Developer'].map(x => <li key={x}>{x}</li>)}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold text-white mb-3">About Rentcars</h3>
        <ul className="space-y-2 text-sm mb-4 list-none m-0 p-0">
          {['Why choose us','Our Story','Investor Relations','Press Center','Advertise'].map(x => <li key={x}>{x}</li>)}
        </ul>
        <h3 className="font-semibold text-white mb-2 mt-4">Follow Us</h3>
        <div className="flex gap-3">
          <a href="#" className="hover:text-white"><IconFacebook size={18}/></a>
          <a href="#" className="hover:text-white"><IconInstagram size={18}/></a>
          <a href="#" className="hover:text-white"><IconYoutube size={18}/></a>
        </div>
      </div>
    </div>
    <div className="text-center text-xs mt-6" style={{color:'#9CA3AF'}}>Copyright © 2023 • Rentcars, All Rights Reserved</div>
  </footer>
);

// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
const LandingPage = ({navigate}) => (
  <div>
    <LandingHeader navigate={navigate}/>
    <HeroSection/>
    <WorkSection/>
    <ChooseSection/>
    <PopularStorageSection navigate={navigate}/>
    <TestimonialSection/>
    <FooterSection/>
  </div>
);

Object.assign(window, {
  LandingPage,
  HeroSection, WorkSection, ChooseSection,
  PopularStorageSection, TestimonialSection, FooterSection
});
