// Leodega — Módulo 7 · Organizaciones — tokens, datos y componentes compartidos

const T = {
  primary:'#7551E9', primaryStrong:'#6342D6', primarySoft:'#F5F3FF', primary100:'#EDE9FE',
  ink:'#111827', t2:'#374151', t3:'#6B7280', t4:'#9CA3AF',
  line:'#E5E7EB', line2:'#D1D5DB', hair:'#F3F4F6', bg:'#F5F6FA',
  ok:'#16A34A', okBg:'#DCFCE7', warn:'#CA8A04', warnBg:'#FEF9C3',
  err:'#DC2626', errBg:'#FEE2E2', info:'#3B82F6', infoBg:'#DBEAFE',
  teal:'#0F766E', tealBg:'#CCFBF1',
};

// ── Datos de ejemplo, compartidos por las 5 pantallas ─────────────────────────
const ORG = {
  name:'Importadora Andina S.A.',
  short:'Importadora Andina',
  initials:'IA',
  ruc:'1792146739001',
  email:'operaciones@importadoraandina.com',
};

const USER = { name:'María López', email:'maria.lopez@gmail.com', avatar:'img/perfil.jpg' };

const MEMBERS = [
  { id:1, name:'María López',  email:'maria.lopez@gmail.com',  role:'admin',   since:'12 ene 2026', reservas:3, avatar:'img/perfil.jpg' },
  { id:2, name:'Diego Salas',  email:'diego.salas@gmail.com',  role:'member',  since:'18 ene 2026', reservas:2 },
  { id:3, name:'Andrea Vera',  email:'andrea.vera@gmail.com',  role:'member',  since:'02 feb 2026', reservas:1 },
  { id:4, name:'Jorge Tapia',  email:'jorge.tapia@gmail.com',  role:'member',  since:'20 feb 2026', reservas:0 },
];

const INVITES = [
  { id:1, email:'lucia.ramos@gmail.com',   name:'Lucía Ramos',  status:'pending',  date:'08 jun 2026' },
  { id:2, email:'compras@distrisur.com',   name:null,           status:'pending',  date:'07 jun 2026', noAccount:true },
  { id:3, email:'diego.salas@gmail.com',   name:'Diego Salas',  status:'accepted', date:'18 ene 2026' },
  { id:4, email:'pablo.ortiz@gmail.com',   name:'Pablo Ortiz',  status:'rejected', date:'02 feb 2026' },
];

const COMPANY_RES = [
  { id:1, bodega:'Bodega Industrial Vía a Daule', city:'Guayaquil', member:'María López', start:'01 feb 2026', end:'01 may 2026', price:780, status:'active', image:'img/bod2.png' },
  { id:2, bodega:'Galpón Logístico Centro',       city:'Guayaquil', member:'Diego Salas', start:'15 feb 2026', end:'15 ago 2026', price:540, status:'active', image:'img/bodega2.jpg' },
  { id:3, bodega:'Mini Storage Urdesa',           city:'Guayaquil', member:'Andrea Vera', start:'10 mar 2026', end:'10 jun 2026', price:160, status:'paid',   image:'img/storage.jpg' },
];

const HISTORY = [
  { id:1, kind:'res-add', text:'reservó', target:'Galpón Logístico Centro', author:'Diego Salas', date:'15 feb 2026 · 10:24' },
  { id:2, kind:'mem-add', text:'se unió a la organización', target:null,     author:'Jorge Tapia', date:'20 feb 2026 · 09:10' },
  { id:3, kind:'res-del', text:'canceló la reserva de', target:'Bodega Cumbayá', author:'Andrea Vera', date:'12 feb 2026 · 16:48' },
  { id:4, kind:'res-add', text:'reservó', target:'Mini Storage Urdesa',      author:'Andrea Vera', date:'10 mar 2026 · 11:30' },
  { id:5, kind:'mem-add', text:'agregó a Andrea Vera',     target:null,      author:'María López', date:'02 feb 2026 · 14:02' },
  { id:6, kind:'mem-del', text:'quitó a',  target:'Pablo Ortiz',             author:'María López', date:'05 mar 2026 · 08:15' },
];

const CAT_BODEGAS = [
  { id:5, title:'Bodega Industrial Vía a Daule', sector:'Vía a Daule', city:'Guayaquil', size:420, price:780, type:'Bodega Indep.', image:'img/bod2.png',    rating:4.8, reviews:32 },
  { id:6, title:'Galpón Logístico Centro',       sector:'Centro',      city:'Guayaquil', size:260, price:540, type:'Galpón',        image:'img/bodega2.jpg', rating:4.6, reviews:21 },
  { id:7, title:'Mini Storage Urdesa',           sector:'Urdesa',      city:'Guayaquil', size:18,  price:160, type:'Mini Storage',  image:'img/storage.jpg', rating:4.9, reviews:47 },
  { id:1, title:'Bodega Industrial Calderón',    sector:'Calderón',    city:'Quito',     size:380, price:720, type:'Bodega Indep.', image:'img/Bodega1.jpg', rating:4.7, reviews:28 },
  { id:2, title:'Galpón Sur Quitumbe',           sector:'Quitumbe',    city:'Quito',     size:240, price:520, type:'Galpón',        image:'img/bod1.png',    rating:4.5, reviews:19 },
  { id:9, title:'Bodega Parque Industrial',      sector:'P. Industrial',city:'Cuenca',   size:300, price:480, type:'Galpón',        image:'img/bod3.png',    rating:4.7, reviews:26 },
];

// ── Sello de organización (cuadrado con iniciales) ────────────────────────────
const OrgMark = ({ size=40, radius=11, fontSize }) => (
  <div style={{ width:size, height:size, borderRadius:radius, background:`linear-gradient(140deg, ${T.primary} 0%, #9B7BFF 100%)`,
    display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontWeight:700, flexShrink:0,
    fontSize: fontSize || Math.round(size*0.38), letterSpacing:'.01em', boxShadow:'0 2px 6px rgba(117,81,233,.28)' }}>
    {ORG.initials}
  </div>
);

// ── Avatar de persona con iniciales (cuando no hay foto) ──────────────────────
const PALETTE = ['#7551E9','#0F766E','#CA8A04','#3B82F6','#DB2777','#475569'];
const initialsOf = (name) => name.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase();
const Avatar = ({ name, src, size=38 }) => {
  if (src) return <img src={src} alt={name} style={{ width:size, height:size, borderRadius:'50%', objectFit:'cover', flexShrink:0 }}/>;
  let h=0; for (let i=0;i<name.length;i++) h=(h*31+name.charCodeAt(i))>>>0;
  const c = PALETTE[h % PALETTE.length];
  return (
    <div style={{ width:size, height:size, borderRadius:'50%', background:c+'1f', color:c, display:'flex', alignItems:'center',
      justifyContent:'center', fontWeight:600, fontSize:Math.round(size*0.36), flexShrink:0 }}>
      {initialsOf(name)}
    </div>
  );
};

// ── Botón ─────────────────────────────────────────────────────────────────────
const Btn = ({ variant='pri', size='md', icon:Icon, iconRight:IconR, children, style={}, ...rest }) => {
  const v = {
    pri:   { background:T.primary, color:'#fff', border:'1px solid '+T.primary },
    sec:   { background:'#fff', color:T.t2, border:'1px solid '+T.line2 },
    soft:  { background:T.primarySoft, color:T.primary, border:'1px solid '+T.primary100 },
    danger:{ background:T.errBg, color:T.err, border:'1px solid #FBD2D2' },
    ghost: { background:'transparent', color:T.t3, border:'1px solid transparent' },
  }[variant];
  const s = size==='sm' ? { padding:'8px 14px', fontSize:12.5 } : { padding:'11px 20px', fontSize:13.5 };
  return (
    <button {...rest} style={{ ...v, ...s, borderRadius:9, fontWeight:600, cursor: rest.disabled?'not-allowed':'pointer',
      display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, opacity: rest.disabled?0.55:1,
      transition:'filter .15s, background .15s', ...style }}
      onMouseEnter={e=>{ if(!rest.disabled && variant==='pri') e.currentTarget.style.background=T.primaryStrong; }}
      onMouseLeave={e=>{ if(!rest.disabled && variant==='pri') e.currentTarget.style.background=T.primary; }}>
      {Icon && <Icon size={size==='sm'?15:17} color={v.color}/>}
      {children}
      {IconR && <IconR size={size==='sm'?15:16} color={v.color}/>}
    </button>
  );
};

// ── Badge ─────────────────────────────────────────────────────────────────────
const TONES = {
  ok:{bg:T.okBg,c:T.ok}, warn:{bg:T.warnBg,c:T.warn}, err:{bg:T.errBg,c:T.err},
  info:{bg:T.infoBg,c:T.info}, purple:{bg:T.primary100,c:T.primary}, teal:{bg:T.tealBg,c:T.teal},
  neutral:{bg:T.hair,c:T.t3},
};
const Badge = ({ tone='neutral', dot=false, children, style={} }) => {
  const s = TONES[tone] || TONES.neutral;
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap:6, background:s.bg, color:s.c, padding: dot?'4px 11px 4px 9px':'4px 12px',
      borderRadius:20, fontSize:12, fontWeight:600, whiteSpace:'nowrap', ...style }}>
      {dot && <span style={{ width:7, height:7, borderRadius:'50%', background:s.c }}></span>}
      {children}
    </span>
  );
};

// ── Campo de texto ────────────────────────────────────────────────────────────
const Field = ({ label, value, onChange, placeholder, error, hint, prefixHint, readOnly, type='text', style={} }) => (
  <div style={{ ...style }}>
    <label style={{ display:'block', fontSize:12.5, color:T.t2, fontWeight:500, marginBottom:7 }}>{label}</label>
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} readOnly={readOnly}
      style={{ width:'100%', padding:'11px 13px', border:`1px solid ${error?T.err:T.line2}`, borderRadius:9, fontSize:14,
        color:T.ink, outline:'none', background: readOnly?T.bg:'#fff', transition:'border-color .15s, box-shadow .15s',
        boxShadow: error?`0 0 0 3px ${T.errBg}`:'none' }}
      onFocus={e=>{ if(!error){ e.target.style.borderColor=T.primary; e.target.style.boxShadow=`0 0 0 3px ${T.primarySoft}`; } }}
      onBlur={e=>{ if(!error){ e.target.style.borderColor=T.line2; e.target.style.boxShadow='none'; } }}/>
    {error && <div style={{ fontSize:12, color:T.err, marginTop:6, display:'flex', alignItems:'center', gap:5 }}><IconAlert size={13} color={T.err}/>{error}</div>}
    {!error && hint && <div style={{ fontSize:12, color:T.t4, marginTop:6 }}>{hint}</div>}
  </div>
);

// ── Aviso en línea (info / éxito / error / advertencia) ────────────────────────
const Notice = ({ tone='info', icon:Icon, title, children, style={} }) => {
  const map = { info:{bg:T.infoBg,c:T.info,bd:'#BFD7FE'}, ok:{bg:T.okBg,c:T.ok,bd:'#BBF0CB'},
    err:{bg:T.errBg,c:T.err,bd:'#FBD2D2'}, warn:{bg:T.warnBg,c:T.warn,bd:'#F4E3A0'}, purple:{bg:T.primarySoft,c:T.primary,bd:T.primary100} };
  const s = map[tone];
  return (
    <div className="m7-fade" style={{ display:'flex', gap:11, background:s.bg, border:`1px solid ${s.bd}`, borderRadius:11, padding:'13px 15px', ...style }}>
      {Icon && <span style={{ flexShrink:0, marginTop:1 }}><Icon size={17} color={s.c}/></span>}
      <div style={{ minWidth:0 }}>
        {title && <div style={{ fontSize:13.5, fontWeight:600, color:s.c, marginBottom: children?3:0 }}>{title}</div>}
        {children && <div style={{ fontSize:13, color:T.t2, lineHeight:1.5 }}>{children}</div>}
      </div>
    </div>
  );
};

// ── Toast flotante ────────────────────────────────────────────────────────────
const Toast = ({ tone='ok', icon:Icon, children }) => {
  const s = TONES[tone] || TONES.ok;
  return (
    <div style={{ position:'absolute', left:'50%', bottom:26, transform:'translateX(-50%)', zIndex:200,
      display:'flex', alignItems:'center', gap:10, background:T.ink, color:'#fff', padding:'12px 18px', borderRadius:11,
      boxShadow:'0 14px 34px rgba(0,0,0,.30)', fontSize:13.5, fontWeight:500, animation:'m7toast .28s ease both', maxWidth:'90%' }}>
      {Icon && <span style={{ display:'flex', background:s.c, borderRadius:'50%', width:22, height:22, alignItems:'center', justifyContent:'center', flexShrink:0 }}><Icon size={13} color="#fff"/></span>}
      {children}
    </div>
  );
};

// ── Segmented control ─────────────────────────────────────────────────────────
const Segmented = ({ options, value, onChange, style={} }) => (
  <div style={{ display:'inline-flex', background:T.hair, borderRadius:10, padding:3, gap:2, ...style }}>
    {options.map(o=>(
      <button key={o.v} onClick={()=>onChange(o.v)} style={{ border:'none', cursor:'pointer', borderRadius:8,
        padding:'7px 13px', fontSize:12.5, fontWeight:600, fontFamily:'inherit', whiteSpace:'nowrap',
        background: value===o.v ? '#fff':'transparent', color: value===o.v ? T.ink : T.t3,
        boxShadow: value===o.v ? '0 1px 3px rgba(0,0,0,.12)':'none', transition:'all .15s' }}>
        {o.l}
      </button>
    ))}
  </div>
);

Object.assign(window, {
  T, ORG, USER, MEMBERS, INVITES, COMPANY_RES, HISTORY, CAT_BODEGAS,
  OrgMark, Avatar, Btn, Badge, Field, Notice, Toast, Segmented, initialsOf,
});
