// Leodega — Módulo 7: Organizaciones (integrado al flujo real del cliente)
// Provee OrgProvider/useOrg + el selector de contexto y las 5 vistas reales.

const O = {
  primary:'#7551E9', primaryStrong:'#6342D6', soft:'#F5F3FF', p100:'#EDE9FE',
  ink:'#111827', t2:'#374151', t3:'#6B7280', t4:'#9CA3AF',
  line:'#E5E7EB', line2:'#D1D5DB', hair:'#F3F4F6', bg:'#F5F6FA',
  ok:'#16A34A', okBg:'#DCFCE7', warn:'#CA8A04', warnBg:'#FEF9C3',
  err:'#DC2626', errBg:'#FEE2E2', info:'#3B82F6', infoBg:'#DBEAFE',
  teal:'#0F766E', tealBg:'#CCFBF1',
};
const ME = { name:'María López', email:'maria.lopez@gmail.com', avatar:'img/perfil.jpg' };

// ── datos sembrados ───────────────────────────────────────────────────────────
const ORG_SEED = {
  andina: {
    id:'andina', name:'Importadora Andina S.A.', short:'Importadora Andina', initials:'IA',
    ruc:'1792146739001', email:'operaciones@importadoraandina.com', role:'admin',
    members:[
      { id:'m1', name:'María López',  email:ME.email,                role:'admin',  since:'12 ene 2026', avatar:ME.avatar },
      { id:'m2', name:'Diego Salas',  email:'diego.salas@gmail.com', role:'member', since:'18 ene 2026' },
      { id:'m3', name:'Andrea Vera',  email:'andrea.vera@gmail.com', role:'member', since:'02 feb 2026' },
      { id:'m4', name:'Jorge Tapia',  email:'jorge.tapia@gmail.com', role:'member', since:'20 feb 2026' },
    ],
    invites:[
      { id:'i1', email:'lucia.ramos@gmail.com', name:'Lucía Ramos', status:'pending',  date:'08 jun 2026' },
      { id:'i2', email:'compras@distrisur.com', name:null,          status:'pending',  date:'07 jun 2026', noAccount:true },
      { id:'i3', email:'diego.salas@gmail.com', name:'Diego Salas', status:'accepted', date:'18 ene 2026' },
      { id:'i4', email:'pablo.ortiz@gmail.com', name:'Pablo Ortiz', status:'rejected', date:'02 feb 2026' },
    ],
    reservations:[
      { id:'r1', bodega:'Bodega Industrial Vía a Daule', city:'Guayaquil', member:'María López', start:'01 feb 2026', end:'01 may 2026', price:780, status:'active', image:'img/bod2.png' },
      { id:'r2', bodega:'Galpón Logístico Centro',       city:'Guayaquil', member:'Diego Salas', start:'15 feb 2026', end:'15 ago 2026', price:540, status:'active', image:'img/bodega2.jpg' },
      { id:'r3', bodega:'Mini Storage Urdesa',           city:'Guayaquil', member:'Andrea Vera', start:'10 mar 2026', end:'10 jun 2026', price:160, status:'paid',   image:'img/storage.jpg' },
    ],
    history:[
      { id:'h1', kind:'res-add', author:'Diego Salas', text:'reservó', target:'Galpón Logístico Centro', date:'15 feb 2026 · 10:24' },
      { id:'h2', kind:'mem-add', author:'Jorge Tapia', text:'se unió a la organización', target:null, date:'20 feb 2026 · 09:10' },
      { id:'h3', kind:'res-del', author:'Andrea Vera', text:'canceló la reserva de', target:'Bodega Cumbayá', date:'12 feb 2026 · 16:48' },
      { id:'h4', kind:'mem-add', author:'María López', text:'agregó a Andrea Vera', target:null, date:'02 feb 2026 · 14:02' },
    ],
  },
  pacifico: {
    id:'pacifico', name:'Comercial del Pacífico S.A.', short:'Comercial del Pacífico', initials:'CP',
    ruc:'0992765431001', email:'admin@comercialpacifico.com', role:'member',
    members:[
      { id:'p1', name:'Roberto Andrade', email:'roberto.andrade@gmail.com', role:'admin',  since:'05 mar 2026' },
      { id:'p2', name:'María López',      email:ME.email,                    role:'member', since:'20 jun 2026', avatar:ME.avatar },
      { id:'p3', name:'Sofía Vinueza',    email:'sofia.vinueza@gmail.com',   role:'member', since:'12 abr 2026' },
    ],
    invites:[],
    reservations:[
      { id:'pr1', bodega:'Bodega Industrial Calderón', city:'Quito', member:'Roberto Andrade', start:'01 abr 2026', end:'01 oct 2026', price:720, status:'active', image:'img/Bodega1.jpg' },
    ],
    history:[
      { id:'ph1', kind:'res-add', author:'Roberto Andrade', text:'reservó', target:'Bodega Industrial Calderón', date:'01 abr 2026 · 11:00' },
      { id:'ph2', kind:'mem-add', author:'Roberto Andrade', text:'agregó a María López', target:null, date:'20 jun 2026 · 09:30' },
    ],
  },
};

const INCOMING_SEED = [
  { id:'in1', orgId:'pacifico', name:'Comercial del Pacífico S.A.', short:'Comercial del Pacífico', initials:'CP', invitedBy:'Roberto Andrade', role:'Miembro', date:'18 jun 2026', status:'pending', expires:'en 5 días' },
  { id:'in2', orgId:'litoral',  name:'Logística del Litoral Cía. Ltda.', short:'Logística del Litoral', initials:'LL', invitedBy:'Marcela Cobo', role:'Miembro', date:'02 may 2026', status:'expired' },
];

// clasificación de correos al invitar
const KNOWN_CLIENTS = ['lucia.ramos@gmail.com','andrea.vera@gmail.com','diego.salas@gmail.com','pablo.ortiz@gmail.com','sofia.vinueza@gmail.com'];
const isGestorEmail = (e) => /@leodega\.com$/i.test(e) || /gestor/i.test(e);
const hasAccount = (e) => KNOWN_CLIENTS.includes(e.toLowerCase());

// ── contexto React ────────────────────────────────────────────────────────────
const OrgCtx = React.createContext(null);
const useOrg = () => React.useContext(OrgCtx);

const OrgProvider = ({ children }) => {
  const [orgsData, setOrgsData] = React.useState(() => JSON.parse(JSON.stringify(ORG_SEED)));
  const [joined, setJoined]     = React.useState(['andina']);           // orgs a las que pertenezco
  const [incoming, setIncoming] = React.useState(INCOMING_SEED);
  const [context, setContextRaw]= React.useState('personal');
  const [activeOrgId, setActive]= React.useState('andina');
  const [toast, setToast]       = React.useState(null);

  React.useEffect(() => { if (!toast) return; const id=setTimeout(()=>setToast(null),2800); return ()=>clearTimeout(id); }, [toast]);
  const showToast = (msg, tone='ok') => setToast({ msg, tone });

  const orgs = joined.map(id => orgsData[id]).filter(Boolean);
  const activeOrg = orgsData[activeOrgId];

  const setContext = (ctx, orgId) => {
    if (ctx === 'company') { setActive(orgId || activeOrgId || joined.find(id=>id!=='__')); setContextRaw('company'); }
    else setContextRaw('personal');
  };

  const pushHistory = (orgId, entry) => setOrgsData(d => ({ ...d, [orgId]: { ...d[orgId], history:[{ id:'h'+Date.now(), ...entry }, ...d[orgId].history] } }));

  const removeMember = (orgId, memberId) => {
    const m = orgsData[orgId].members.find(x=>x.id===memberId);
    setOrgsData(d => ({ ...d, [orgId]: { ...d[orgId], members:d[orgId].members.filter(x=>x.id!==memberId) } }));
    if (m) pushHistory(orgId, { kind:'mem-del', author:ME.name, text:'quitó a', target:m.name, date:'hoy · ahora' });
    showToast(`${m?m.name:'Miembro'} fue removido de la organización`);
  };

  const sendInvite = (orgId, email) => {
    const e = email.trim().toLowerCase();
    if (!e) return { ok:false, tone:'err', title:'Ingresa un correo', body:'Escribe el correo del cliente que quieres invitar.' };
    if (isGestorEmail(e)) return { ok:false, blocked:true, tone:'err', title:'No puedes invitar a este correo', body:'Solo puedes invitar a clientes; los gestores de bodega no pueden unirse a organizaciones.' };
    const noAccount = !hasAccount(e);
    setOrgsData(d => ({ ...d, [orgId]: { ...d[orgId], invites:[{ id:'i'+Date.now(), email:e, name:null, status:'pending', date:'hoy', noAccount }, ...d[orgId].invites] } }));
    if (noAccount) return { ok:true, noAccount:true, tone:'info', title:'Invitación enviada', body:<>Ese correo no tiene cuenta en Leodega. Le enviamos un correo para que <b>se registre y se una automáticamente al aceptar</b>.</> };
    return { ok:true, tone:'ok', title:'Invitación enviada', body:<>Le avisamos a <b>{e}</b> en su cuenta de cliente. Aparecerá en su bandeja de invitaciones.</> };
  };

  const createOrg = ({ razon, ruc, email, logo }) => {
    const errs = {};
    if (!razon.trim()) errs.razon = 'La razón social es obligatoria';
    if (!ruc.trim()) errs.ruc = 'El RUC es obligatorio';
    else if (!/^\d{13}$/.test(ruc.trim())) errs.ruc = 'El RUC debe tener 13 dígitos';
    else if (Object.values(orgsData).some(o=>o.ruc===ruc.trim())) errs.ruc = 'Ya existe una organización registrada con este RUC';
    if (!email.trim() || !/.+@.+\..+/.test(email.trim())) errs.email = 'Ingresa un correo válido para la organización';
    if (Object.keys(errs).length) return { ok:false, errs };
    const id = 'org'+Date.now();
    const initials = razon.trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
    const newOrg = { id, name:razon.trim(), short:razon.trim().replace(/\s+(S\.A\.|Cía\.|Ltda\.|C\.A\.).*$/i,'').trim(), initials, logo:logo||null,
      ruc:ruc.trim(), email:email.trim(), role:'admin',
      members:[{ id:'m1', name:ME.name, email:ME.email, role:'admin', since:'hoy', avatar:ME.avatar }],
      invites:[], reservations:[],
      history:[{ id:'h0', kind:'mem-add', author:ME.name, text:'creó la organización', target:null, date:'hoy · ahora' }] };
    setOrgsData(d => ({ ...d, [id]: newOrg }));
    setJoined(j => [...j, id]);
    return { ok:true, org:newOrg };
  };

  const acceptInvite = (inv) => {
    setIncoming(list => list.filter(x=>x.id!==inv.id));
    if (orgsData[inv.orgId]) { setJoined(j => j.includes(inv.orgId)?j:[...j, inv.orgId]); }
    showToast(`Te uniste a ${inv.short}`);
  };
  const rejectInvite = (inv) => { setIncoming(list => list.filter(x=>x.id!==inv.id)); };

  const addCompanyReservation = ({ b, start, months, code }) => {
    const sd = bkParse(start), ed = bkAddM(sd, months);
    const row = { id:code, bodega:b.title, city:b.city, member:ME.name, start:bkFmt(sd), end:bkFmt(ed), price:b.price, status:'active', image:b.image };
    setOrgsData(d => ({ ...d, [activeOrgId]: { ...d[activeOrgId], reservations:[row, ...d[activeOrgId].reservations] } }));
    pushHistory(activeOrgId, { kind:'res-add', author:ME.name, text:'reservó', target:b.title, date:'hoy · ahora' });
  };

  const incomingPending = incoming.filter(i=>i.status==='pending').length;

  const value = { context, setContext, orgs, joined, activeOrg, activeOrgId, setActiveOrg:setActive,
    removeMember, sendInvite, createOrg, incoming, acceptInvite, rejectInvite, addCompanyReservation, showToast, incomingPending };

  return (
    <OrgCtx.Provider value={value}>
      {children}
      {toast && <OrgToast tone={toast.tone} msg={toast.msg} onDone={()=>setToast(null)}/>}
    </OrgCtx.Provider>
  );
};

// ── UI compartida ─────────────────────────────────────────────────────────────
const OrgMark = ({ org, size=40, radius=11 }) => (
  org && org.logo ? (
    <img src={org.logo} alt={org.name||'logo'} style={{ width:size, height:size, borderRadius:radius, objectFit:'cover', flexShrink:0, border:`1px solid ${O.line}` }}/>
  ) : (
  <div style={{ width:size, height:size, borderRadius:radius, background:`linear-gradient(140deg, ${O.primary} 0%, #9B7BFF 100%)`,
    display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:700, flexShrink:0,
    fontSize:Math.round(size*0.38), boxShadow:'0 2px 6px rgba(117,81,233,.28)' }}>{org.initials}</div>
  )
);
const OPAL = ['#7551E9','#0F766E','#CA8A04','#3B82F6','#DB2777','#475569'];
const OrgAvatar = ({ name, src, size=38 }) => {
  if (src) return <img src={src} alt={name} style={{ width:size, height:size, borderRadius:'50%', objectFit:'cover', flexShrink:0 }}/>;
  let h=0; for (let i=0;i<name.length;i++) h=(h*31+name.charCodeAt(i))>>>0;
  const c = OPAL[h % OPAL.length];
  return <div style={{ width:size, height:size, borderRadius:'50%', background:c+'24', color:c, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:Math.round(size*0.36), flexShrink:0 }}>{name.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase()}</div>;
};
const OTONE = { ok:{bg:O.okBg,c:O.ok}, warn:{bg:O.warnBg,c:O.warn}, err:{bg:O.errBg,c:O.err}, info:{bg:O.infoBg,c:O.info}, purple:{bg:O.p100,c:O.primary}, teal:{bg:O.tealBg,c:O.teal}, neutral:{bg:O.hair,c:O.t3} };
const OrgBadge = ({ tone='neutral', dot, children }) => { const s=OTONE[tone]||OTONE.neutral; return (
  <span style={{ display:'inline-flex', alignItems:'center', gap:6, background:s.bg, color:s.c, padding:dot?'4px 11px 4px 9px':'4px 12px', borderRadius:20, fontSize:12, fontWeight:600, whiteSpace:'nowrap' }}>
    {dot && <span style={{ width:7, height:7, borderRadius:'50%', background:s.c }}></span>}{children}
  </span>
); };
const OrgBtn = ({ variant='pri', size='md', icon:Icon, iconRight:IconR, children, style={}, ...rest }) => {
  const v = { pri:{background:O.primary,color:'#fff',border:'1px solid '+O.primary}, sec:{background:'#fff',color:O.t2,border:'1px solid '+O.line2},
    soft:{background:O.soft,color:O.primary,border:'1px solid '+O.p100}, danger:{background:O.errBg,color:O.err,border:'1px solid #FBD2D2'} }[variant];
  const s = size==='sm'?{padding:'8px 14px',fontSize:12.5}:{padding:'11px 20px',fontSize:13.5};
  return <button {...rest} style={{ ...v, ...s, borderRadius:9, fontWeight:600, cursor:rest.disabled?'not-allowed':'pointer', display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8, opacity:rest.disabled?0.55:1, fontFamily:'inherit', ...style }}
    onMouseEnter={e=>{ if(!rest.disabled&&variant==='pri') e.currentTarget.style.background=O.primaryStrong; }}
    onMouseLeave={e=>{ if(!rest.disabled&&variant==='pri') e.currentTarget.style.background=O.primary; }}>
    {Icon && <Icon size={size==='sm'?15:17} color={v.color}/>}{children}{IconR && <IconR size={size==='sm'?15:16} color={v.color}/>}
  </button>;
};
const OrgField = ({ label, value, onChange, placeholder, error, hint, type='text' }) => (
  <div>
    <label style={{ display:'block', fontSize:12.5, color:O.t2, fontWeight:500, marginBottom:7 }}>{label}</label>
    <input type={type} value={value} onChange={onChange} placeholder={placeholder}
      style={{ width:'100%', padding:'11px 13px', border:`1px solid ${error?O.err:O.line2}`, borderRadius:9, fontSize:14, color:O.ink, outline:'none', boxSizing:'border-box', background:'#fff', boxShadow:error?`0 0 0 3px ${O.errBg}`:'none' }}
      onFocus={e=>{ if(!error){ e.target.style.borderColor=O.primary; e.target.style.boxShadow=`0 0 0 3px ${O.soft}`; } }}
      onBlur={e=>{ if(!error){ e.target.style.borderColor=O.line2; e.target.style.boxShadow='none'; } }}/>
    {error && <div style={{ fontSize:12, color:O.err, marginTop:6, display:'flex', alignItems:'center', gap:5 }}><IconAlert size={13} color={O.err}/>{error}</div>}
    {!error && hint && <div style={{ fontSize:12, color:O.t4, marginTop:6 }}>{hint}</div>}
  </div>
);
const OrgNotice = ({ tone='info', icon:Icon, title, children, style={} }) => {
  const map={ info:{bg:O.infoBg,c:O.info,bd:'#BFD7FE'}, ok:{bg:O.okBg,c:O.ok,bd:'#BBF0CB'}, err:{bg:O.errBg,c:O.err,bd:'#FBD2D2'}, warn:{bg:O.warnBg,c:O.warn,bd:'#F4E3A0'}, purple:{bg:O.soft,c:O.primary,bd:O.p100} };
  const s=map[tone];
  return <div style={{ display:'flex', gap:11, background:s.bg, border:`1px solid ${s.bd}`, borderRadius:11, padding:'13px 15px', ...style }}>
    {Icon && <span style={{ flexShrink:0, marginTop:1 }}><Icon size={17} color={s.c}/></span>}
    <div style={{ minWidth:0 }}>{title && <div style={{ fontSize:13.5, fontWeight:600, color:s.c, marginBottom:children?3:0 }}>{title}</div>}{children && <div style={{ fontSize:13, color:O.t2, lineHeight:1.5 }}>{children}</div>}</div>
  </div>;
};
const OrgToast = ({ tone='ok', msg, onDone }) => {
  React.useEffect(()=>{ const id=setTimeout(onDone,2800); return ()=>clearTimeout(id); },[]);
  const s = OTONE[tone]||OTONE.ok;
  return <div style={{ position:'fixed', left:'50%', bottom:26, transform:'translateX(-50%)', zIndex:3000, display:'flex', alignItems:'center', gap:10, background:O.ink, color:'#fff', padding:'12px 18px', borderRadius:11, boxShadow:'0 14px 34px rgba(0,0,0,.30)', fontSize:13.5, fontWeight:500 }}>
    <span style={{ display:'flex', background:s.c, borderRadius:'50%', width:22, height:22, alignItems:'center', justifyContent:'center' }}><IconCheck size={13} color="#fff"/></span>{msg}
  </div>;
};
const histMeta = (k) => ({ 'res-add':{icon:IconCalendar,tone:'purple'}, 'res-del':{icon:IconX,tone:'err'}, 'mem-add':{icon:IconUser,tone:'ok'}, 'mem-del':{icon:IconTrash,tone:'neutral'} }[k] || {icon:IconClock,tone:'neutral'});

Object.assign(window, { OrgProvider, useOrg, OrgMark, OrgAvatar, OrgBadge, OrgBtn, OrgField, OrgNotice, OrgToast, histMeta, O, ME });
