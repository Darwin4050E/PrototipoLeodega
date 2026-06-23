// Leodeguita — Módulo 9 · app móvil. Tokens, datos y componentes compartidos.

const L = {
  primary:'#7551E9', primaryStrong:'#6342D6', soft:'#F5F3FF', p100:'#EDE9FE',
  ink:'#111827', t2:'#374151', t3:'#6B7280', t4:'#9CA3AF',
  line:'#E5E7EB', line2:'#D1D5DB', hair:'#F3F4F6', bg:'#F5F6FA',
  ok:'#16A34A', okBg:'#DCFCE7', warn:'#CA8A04', warnBg:'#FEF9C3',
  err:'#DC2626', errBg:'#FEE2E2', info:'#3B82F6', infoBg:'#DBEAFE',
};

const LG_USER = { name:'María López', email:'maria.lopez@gmail.com', avatar:'img/perfil.jpg' };

// Cliente pertenece a >1 empresa → se muestra el selector
const LG_EMPRESAS = [
  { id:'personal', name:'Modo personal', sub:'Reservas a tu nombre', initials:'ML', personal:true },
  { id:'andina',   name:'Importadora Andina S.A.', sub:'Administrador', initials:'IA' },
  { id:'pacifico', name:'Comercial del Pacífico S.A.', sub:'Miembro', initials:'CP' },
];

const LG_SPACES = [
  { id:1, title:'Bodega Industrial Vía a Daule', sector:'Vía a Daule', city:'Guayaquil', cap:420, price:780, type:'Bodega', rating:4.8, reviews:32, image:'img/bod2.png',
    desc:'Galpón de hormigón con acceso para tráiler, andén de carga y vigilancia 24/7. Ideal para distribución y almacenamiento de volumen.' },
  { id:2, title:'Galpón Logístico Centro', sector:'Centro', city:'Guayaquil', cap:260, price:540, type:'Galpón', rating:4.6, reviews:21, image:'img/bodega2.jpg',
    desc:'Espacio techado a nivel de calle, cerca del puerto. Buena ventilación y energía trifásica.' },
  { id:3, title:'Mini Storage Urdesa', sector:'Urdesa', city:'Guayaquil', cap:18, price:160, type:'Mini Storage', rating:4.9, reviews:47, image:'img/storage.jpg',
    desc:'Módulo individual con control de acceso por código. Perfecto para inventario pequeño o documentos.' },
  { id:4, title:'Bodega Parque Industrial', sector:'P. Industrial', city:'Cuenca', cap:300, price:480, type:'Galpón', rating:4.7, reviews:26, image:'img/bod3.png',
    desc:'Dentro de parque industrial con seguridad perimetral. Patio de maniobras compartido.' },
];

const LG_MIS_BODEGAS = [
  { id:'g1', title:'Bodega Vía a Daule', city:'Guayaquil', cap:420, price:780, status:'aprobada', image:'img/bod2.png', reservas:2 },
  { id:'g2', title:'Galpón Logístico Centro', city:'Guayaquil', cap:260, price:540, status:'ocupada', image:'img/bodega2.jpg', reservas:1 },
  { id:'g3', title:'Bodega Sur Km 16', city:'Guayaquil', cap:340, price:610, status:'pendiente', image:'img/bod1.png', reservas:0 },
  { id:'g4', title:'Depósito Mapasingue', city:'Guayaquil', cap:120, price:300, status:'inactiva', image:'img/bod3.png', reservas:0 },
];

const LG_STATUS = {
  pendiente:{ label:'Pendiente de verificación', tone:'warn' },
  aprobada:{ label:'Aprobada', tone:'ok' },
  ocupada:{ label:'Ocupada', tone:'info' },
  inactiva:{ label:'Inactiva', tone:'neutral' },
};

// Reservas de ejemplo
const LG_RES_CLIENTE = [
  { id:'rc1', title:'Mini Storage Urdesa', image:'img/storage.jpg', start:'10 mar 2026', end:'10 jun 2026', price:160, status:'active' },
  { id:'rc2', title:'Bodega Parque Industrial', image:'img/bod3.png', start:'01 abr 2026', end:'01 oct 2026', price:480, status:'active' },
  { id:'rc3', title:'Galpón Logístico Centro', image:'img/bodega2.jpg', start:'05 nov 2025', end:'05 feb 2026', price:540, status:'finished' },
];
const LG_RES_GESTOR = [
  { id:'rg1', bodega:'Galpón Logístico Centro', image:'img/bodega2.jpg', cliente:'Diego Salas', start:'15 feb 2026', end:'15 ago 2026', price:540, status:'active' },
  { id:'rg2', bodega:'Bodega Vía a Daule', image:'img/bod2.png', cliente:'Andrea Vera', start:'01 feb 2026', end:'01 may 2026', price:780, status:'active' },
  { id:'rg3', bodega:'Bodega Vía a Daule', image:'img/bod2.png', cliente:'Comercial del Pacífico', start:'02 oct 2025', end:'02 ene 2026', price:780, status:'finished' },
];

// Conversaciones de ejemplo
const LG_CHATS = {
  cliente:[
    { id:'c1', name:'Roberto Andrade', role:'Gestor · Vía a Daule', unread:2, time:'10:24', last:'Claro, la bodega está disponible desde el 1.',
      msgs:[ {f:'them',t:'Hola María, gracias por tu interés.',time:'10:18'}, {f:'me',t:'Hola, ¿la bodega sigue disponible para junio?',time:'10:20'}, {f:'them',t:'Claro, la bodega está disponible desde el 1.',time:'10:24'} ] },
    { id:'c2', name:'Soporte Leodega', role:'Equipo Leodega', unread:0, time:'Ayer', last:'Tu comprobante fue enviado a tu correo.',
      msgs:[ {f:'them',t:'¡Bienvenida a Leodega! ¿En qué te ayudamos?',time:'Lun'}, {f:'me',t:'¿Dónde descargo mi comprobante?',time:'Lun'}, {f:'them',t:'Tu comprobante fue enviado a tu correo.',time:'Ayer'} ] },
    { id:'c3', name:'Marcela Cobo', role:'Gestor · Urdesa', unread:0, time:'02 feb', last:'Gracias por tu reserva, fue un gusto.', finished:true,
      msgs:[ {f:'me',t:'Buenas, ya entregué el espacio limpio.',time:'01 feb'}, {f:'them',t:'Gracias por tu reserva, fue un gusto.',time:'02 feb'} ] },
  ],
  gestor:[
    { id:'g1', name:'Diego Salas', role:'Cliente · Galpón Centro', unread:1, time:'09:10', last:'¿Puedo agendar una visita mañana?',
      msgs:[ {f:'them',t:'Hola, me interesa el galpón del centro.',time:'09:02'}, {f:'me',t:'Hola Diego, con gusto. Está disponible.',time:'09:06'}, {f:'them',t:'¿Puedo agendar una visita mañana?',time:'09:10'} ] },
    { id:'g2', name:'Andrea Vera', role:'Cliente · Vía a Daule', unread:0, time:'Ayer', last:'Perfecto, muchas gracias.',
      msgs:[ {f:'them',t:'¿La bodega tiene andén de carga?',time:'Ayer'}, {f:'me',t:'Sí, andén para tráiler y vigilancia 24/7.',time:'Ayer'}, {f:'them',t:'Perfecto, muchas gracias.',time:'Ayer'} ] },
    { id:'g3', name:'Comercial del Pacífico', role:'Cliente · finalizada', unread:0, time:'02 ene', last:'Listo, espacio desocupado.', finished:true,
      msgs:[ {f:'them',t:'Listo, espacio desocupado.',time:'02 ene'}, {f:'me',t:'Recibido, gracias por el arriendo.',time:'02 ene'} ] },
  ],
};

// ── UI ────────────────────────────────────────────────────────────────────────
const LTONE = { ok:{bg:L.okBg,c:L.ok}, warn:{bg:L.warnBg,c:L.warn}, err:{bg:L.errBg,c:L.err}, info:{bg:L.infoBg,c:L.info}, purple:{bg:L.p100,c:L.primary}, neutral:{bg:L.hair,c:L.t3} };

const LBadge = ({ tone='neutral', dot, children, style={} }) => {
  const s = LTONE[tone]||LTONE.neutral;
  return <span style={{ display:'inline-flex', alignItems:'center', gap:5, background:s.bg, color:s.c, padding: dot?'4px 10px 4px 8px':'4px 10px', borderRadius:20, fontSize:11.5, fontWeight:600, whiteSpace:'nowrap', ...style }}>
    {dot && <span style={{ width:6, height:6, borderRadius:'50%', background:s.c }}/>}{children}
  </span>;
};

const LBtn = ({ variant='pri', icon:Icon, iconRight:IconR, children, style={}, ...rest }) => {
  const v = { pri:{background:L.primary,color:'#fff',border:'none'}, sec:{background:'#fff',color:L.t2,border:`1px solid ${L.line2}`}, soft:{background:L.soft,color:L.primary,border:'none'}, ghost:{background:'transparent',color:L.t3,border:'none'} }[variant];
  return <button {...rest} style={{ ...v, width:'100%', padding:'14px 18px', borderRadius:13, fontWeight:600, fontSize:15, fontFamily:"'Poppins',sans-serif", cursor:'pointer', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, ...style }}>
    {Icon && <Icon size={18} color={v.color}/>}{children}{IconR && <IconR size={18} color={v.color}/>}
  </button>;
};

const LField = ({ label, value, onChange, placeholder, type='text', icon:Icon }) => (
  <div>
    {label && <label style={{ display:'block', fontSize:13, color:L.t2, fontWeight:500, marginBottom:7 }}>{label}</label>}
    <div style={{ position:'relative' }}>
      {Icon && <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', display:'flex' }}><Icon size={17} color={L.t4}/></span>}
      <input type={type} value={value} onChange={onChange} placeholder={placeholder}
        style={{ width:'100%', padding: Icon?'14px 14px 14px 42px':'14px 14px', border:`1px solid ${L.line2}`, borderRadius:12, fontSize:15, color:L.ink, outline:'none', boxSizing:'border-box', fontFamily:"'Poppins',sans-serif", background:'#fff' }}
        onFocus={e=>{ e.target.style.borderColor=L.primary; e.target.style.boxShadow=`0 0 0 3px ${L.soft}`; }}
        onBlur={e=>{ e.target.style.borderColor=L.line2; e.target.style.boxShadow='none'; }}/>
    </div>
  </div>
);

const LMark = ({ initials, size=42, radius=12 }) => (
  <div style={{ width:size, height:size, borderRadius:radius, background:`linear-gradient(140deg, ${L.primary} 0%, #9B7BFF 100%)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, fontSize:Math.round(size*0.36), flexShrink:0 }}>{initials}</div>
);

const LStars = ({ rating, size=13 }) => (
  <span style={{ display:'inline-flex', alignItems:'center', gap:3, color:L.ink, fontWeight:600, fontSize:size }}>
    <IconStar size={size} color={L.warn}/>{rating}
  </span>
);

// Imagen con placeholder de carga
const LImg = ({ src, alt, style }) => <img src={src} alt={alt} style={{ background:L.hair, ...style }}/>;

// Navegación inferior
const LBottomNav = ({ items, active, onChange }) => (
  <div style={{ flexShrink:0, background:'rgba(255,255,255,0.94)', backdropFilter:'blur(12px)', WebkitBackdropFilter:'blur(12px)', borderTop:`1px solid ${L.line}`, paddingBottom:30 }}>
    <div style={{ display:'flex', padding:'9px 8px 4px' }}>
      {items.map(it=>{
        const on = active===it.key;
        return (
          <button key={it.key} onClick={()=>onChange(it.key)} style={{ flex:1, border:'none', background:'none', cursor:'pointer', display:'flex', flexDirection:'column', alignItems:'center', gap:4, padding:'4px 0', fontFamily:"'Poppins',sans-serif" }}>
            <it.icon size={23} color={on?L.primary:L.t4}/>
            <span style={{ fontSize:10.5, fontWeight: on?600:500, color: on?L.primary:L.t4 }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  </div>
);

// Encabezado de pantalla simple (no la nav grande de iOS)
const LHeader = ({ title, sub, right, onBack }) => (
  <div style={{ padding:'50px 20px 14px', display:'flex', alignItems:'center', gap:12, flexShrink:0 }}>
    {onBack && (
      <button onClick={onBack} style={{ width:38, height:38, borderRadius:11, border:`1px solid ${L.line}`, background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <IconArrowLeft size={18} color={L.t2}/>
      </button>
    )}
    <div style={{ flex:1, minWidth:0 }}>
      <h1 style={{ fontSize:23, fontWeight:700, color:L.ink, margin:0, letterSpacing:'-.02em', lineHeight:1.15 }}>{title}</h1>
      {sub && <p style={{ fontSize:12.5, color:L.t3, margin:'2px 0 0' }}>{sub}</p>}
    </div>
    {right}
  </div>
);

Object.assign(window, { L, LG_USER, LG_EMPRESAS, LG_SPACES, LG_MIS_BODEGAS, LG_STATUS, LG_RES_CLIENTE, LG_RES_GESTOR, LG_CHATS, LTONE,
  LBadge, LBtn, LField, LMark, LStars, LImg, LBottomNav, LHeader });
