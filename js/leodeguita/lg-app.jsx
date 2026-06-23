// Leodeguita — Módulo 9 · orquestador: login → (selector) → app con navegación inferior

const LG_LS = 'leodeguita_v1';

const Leodeguita = () => {
  const [role, setRole] = React.useState('cliente');     // cliente | gestor
  const [screen, setScreen] = React.useState('login');   // login | selector | app | detalle | reservaOk | publicar | publicadoOk
  const [tab, setTab] = React.useState('explorar');
  const [empresa, setEmpresa] = React.useState(LG_EMPRESAS[0]);
  const [openSpace, setOpenSpace] = React.useState(null);
  const [lastReserva, setLastReserva] = React.useState(null);
  const [bodegas, setBodegas] = React.useState(LG_MIS_BODEGAS);

  // Cambiar de rol reinicia el flujo
  const switchRole = (r) => { setRole(r); setScreen('login'); setTab(r==='gestor'?'bodegas':'explorar'); setEmpresa(LG_EMPRESAS[0]); setOpenSpace(null); };

  const login = () => {
    if (role==='gestor') { setTab('bodegas'); setScreen('app'); }
    else { setScreen('selector'); } // cliente pertenece a >1 empresa
  };

  const navCliente = [
    { key:'explorar', label:'Explorar', icon:IconSearch },
    { key:'reservas', label:'Reservas', icon:IconCalendar },
    { key:'mensajes', label:'Mensajes', icon:IconMessageCircle },
    { key:'perfil',   label:'Perfil',   icon:IconUser },
  ];
  const navGestor = [
    { key:'bodegas',  label:'Mis bodegas', icon:IconBuilding },
    { key:'reservas', label:'Reservas', icon:IconCalendar },
    { key:'mensajes', label:'Mensajes', icon:IconMessageCircle },
    { key:'perfil',   label:'Perfil',   icon:IconUser },
  ];
  const nav = role==='gestor' ? navGestor : navCliente;

  // ── Render del contenido del teléfono ──
  let content;
  if (screen==='login') content = <LgLogin role={role} onLogin={login}/>;
  else if (screen==='selector') content = <LgSelectorEmpresa onPick={(e)=>{ setEmpresa(e); setTab('explorar'); setScreen('app'); }}/>;
  else if (screen==='detalle') content = <LgDetalle space={openSpace} empresa={empresa} onBack={()=>setScreen('app')} onReserve={()=>{ setLastReserva(openSpace); setScreen('reservaOk'); }}/>;
  else if (screen==='reservaOk') content = <LgReservaOk space={lastReserva} empresa={empresa} onDone={()=>{ setTab('reservas'); setScreen('app'); }}/>;
  else if (screen==='publicar') content = <LgPublicar onCancel={()=>setScreen('app')} onDone={(data)=>{ setBodegas(b=>[{ id:'g'+Date.now(), title:data.nombre||'Nuevo espacio', city:data.ciudad||'Guayaquil', cap:Number(data.cap)||0, price:Number(data.price)||0, status:'pendiente', image:'img/bod1.png', reservas:0 }, ...b]); setLastReserva(data); setScreen('publicadoOk'); }}/>;
  else if (screen==='publicadoOk') content = <LgPublicadoOk data={lastReserva||{}} onDone={()=>{ setTab('bodegas'); setScreen('app'); }}/>;
  else {
    // screen === 'app' → según tab
    if (tab==='explorar') content = <LgExplorar empresa={empresa} onOpen={(s)=>{ setOpenSpace(s); setScreen('detalle'); }}/>;
    else if (tab==='bodegas') content = <LgMisBodegas bodegas={bodegas} onPublicar={()=>setScreen('publicar')}/>;
    else if (tab==='reservas') content = <LgReservas role={role} live={role==='cliente'?lastReserva:null}/>;
    else if (tab==='mensajes') content = <LgMensajes role={role}/>;
    else content = <LgPerfilScreen role={role} empresa={empresa} onSwitchEmpresa={()=>setScreen('selector')}/>;
  }

  // ¿mostrar barra inferior? Sólo dentro de 'app'
  const showNav = screen==='app';

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:22, padding:'30px 16px', background:'#ECEDF3', fontFamily:"'Poppins',sans-serif" }}>
      {/* Control de rol (fuera del teléfono) */}
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:10 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:26 }}/>
          <span style={{ fontSize:12, color:L.t3, borderLeft:`1px solid ${L.line2}`, paddingLeft:10 }}>Leodeguita · prototipo móvil</span>
        </div>
        <div style={{ display:'inline-flex', background:'#fff', border:`1px solid ${L.line}`, borderRadius:11, padding:3, gap:2, boxShadow:'0 1px 3px rgba(0,0,0,.05)' }}>
          {[{k:'cliente',l:'Cliente'},{k:'gestor',l:'Gestor de bodega'}].map(r=>(
            <button key={r.k} onClick={()=>switchRole(r.k)} style={{ border:'none', cursor:'pointer', borderRadius:8, padding:'7px 16px', fontSize:12.5, fontWeight:600, fontFamily:"'Poppins',sans-serif", background: role===r.k?L.primary:'transparent', color: role===r.k?'#fff':L.t3 }}>{r.l}</button>
          ))}
        </div>
      </div>

      {/* Teléfono */}
      <IOSDevice>
        <div style={{ height:'100%', display:'flex', flexDirection:'column' }}>
          <div style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column' }}>{content}</div>
          {showNav && <LBottomNav items={nav} active={tab} onChange={setTab}/>}
        </div>
      </IOSDevice>
    </div>
  );
};

// Perfil con cambio de contexto / cerrar sesión
const LgPerfilScreen = ({ role, empresa, onSwitchEmpresa }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:L.bg }}>
    <div style={{ background:'#fff', borderBottom:`1px solid ${L.line}`, flexShrink:0 }}><LHeader title="Perfil"/></div>
    <div style={{ flex:1, overflowY:'auto', padding:'18px 20px' }}>
      <div style={{ display:'flex', alignItems:'center', gap:14, padding:'4px 4px 18px' }}>
        <img src={LG_USER.avatar} alt="" style={{ width:56, height:56, borderRadius:'50%', objectFit:'cover' }}/>
        <div><div style={{ fontSize:16, fontWeight:600, color:L.ink }}>{LG_USER.name}</div><div style={{ fontSize:12.5, color:L.t3 }}>{LG_USER.email}</div>
          <div style={{ marginTop:5 }}><LBadge tone="purple">{role==='gestor'?'Gestor de bodega':'Cliente'}</LBadge></div></div>
      </div>
      <div style={{ background:'#fff', border:`1px solid ${L.line}`, borderRadius:15, overflow:'hidden' }}>
        {role==='cliente' && (
          <button onClick={onSwitchEmpresa} style={{ display:'flex', alignItems:'center', gap:12, width:'100%', padding:'14px 16px', border:'none', borderBottom:`1px solid ${L.hair}`, background:'#fff', cursor:'pointer', textAlign:'left', fontFamily:"'Poppins',sans-serif" }}>
            <IconBuilding size={18} color={L.t3}/><div style={{ flex:1 }}><div style={{ fontSize:14, color:L.ink, fontWeight:500 }}>Cambiar de organización</div><div style={{ fontSize:11.5, color:L.t4 }}>Operando como {empresa.name}</div></div><IconChevronRight size={16} color={L.t4}/>
          </button>
        )}
        {[{i:IconSettings,l:'Configuración'},{i:IconMessageCircle,l:'Ayuda y soporte'}].map((x,i)=>(
          <button key={i} style={{ display:'flex', alignItems:'center', gap:12, width:'100%', padding:'14px 16px', border:'none', borderBottom:`1px solid ${L.hair}`, background:'#fff', cursor:'pointer', textAlign:'left', fontFamily:"'Poppins',sans-serif" }}>
            <x.i size={18} color={L.t3}/><span style={{ flex:1, fontSize:14, color:L.ink, fontWeight:500 }}>{x.l}</span><IconChevronRight size={16} color={L.t4}/>
          </button>
        ))}
        <button style={{ display:'flex', alignItems:'center', gap:12, width:'100%', padding:'14px 16px', border:'none', background:'#fff', cursor:'pointer', textAlign:'left', fontFamily:"'Poppins',sans-serif", color:L.err }}>
          <IconLogOut size={18} color={L.err}/><span style={{ flex:1, fontSize:14, fontWeight:500 }}>Cerrar sesión</span>
        </button>
      </div>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<Leodeguita/>);
