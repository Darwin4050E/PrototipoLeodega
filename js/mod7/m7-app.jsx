// Leodega — Módulo 7 · shell del showcase (rail de pantallas + control de estados)

const M7_SCREENS = [
  { key:'7.1', title:'Crear organización',   sub:'Cliente logueado · auto-servicio', url:'leodega.ec/mi-cuenta/crear-organizacion', Comp:CrearOrganizacion,
    states:[{v:'default',l:'Formulario'},{v:'success',l:'Éxito'},{v:'ruc',l:'RUC inválido'},{v:'missing',l:'Campos faltantes'}] },
  { key:'7.2', title:'Selector de contexto', sub:'Personal ↔ empresa',                url:'leodega.ec/catalogo', Comp:SelectorContexto,
    states:[{v:'personal',l:'Modo personal'},{v:'company',l:'Contexto empresa'},{v:'switcher',l:'Selector abierto'}] },
  { key:'7.3', title:'Invitar miembros',     sub:'Admin · contexto de empresa',       url:'leodega.ec/empresa/invitar', Comp:InvitarMiembros,
    states:[{v:'cliente',l:'Ya es cliente'},{v:'sin-cuenta',l:'Sin cuenta'},{v:'gestor',l:'Gestor (bloqueado)'}] },
  { key:'7.4', title:'Bandeja del invitado', sub:'Aceptar · rechazar · expirar',      url:'leodega.ec/invitaciones', Comp:BandejaInvitado,
    states:[{v:'pending',l:'Pendiente'},{v:'accepted',l:'Aceptada'},{v:'rejected',l:'Rechazada'},{v:'expired',l:'Expirada'}] },
  { key:'7.5', title:'Panel de la empresa',  sub:'Dashboard del administrador',       url:'leodega.ec/empresa/panel', Comp:PanelEmpresa,
    states:[{v:'overview',l:'Resumen'},{v:'remove',l:'Quitar miembro'}] },
];

const LS_KEY = 'leodega_m7';

const M7App = () => {
  const init = (() => { try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch(e){ return {}; } })();
  const [screen, setScreen] = React.useState(init.screen || '7.1');
  const [states, setStates] = React.useState(init.states || {});
  const cur = M7_SCREENS.find(s=>s.key===screen) || M7_SCREENS[0];
  const curState = states[screen] || cur.states[0].v;

  React.useEffect(() => {
    try { localStorage.setItem(LS_KEY, JSON.stringify({ screen, states })); } catch(e){}
  }, [screen, states]);

  const setState = (v) => setStates(p=>({ ...p, [screen]: v }));

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', background:'#ECEDF3' }}>
      {/* App header */}
      <header style={{ background:'#fff', borderBottom:`1px solid ${T.line}`, padding:'0 26px', height:62, display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0, position:'sticky', top:0, zIndex:60 }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:32 }}/>
          <span style={{ fontSize:11.5, color:T.t3, borderLeft:`1px solid ${T.line}`, paddingLeft:14, letterSpacing:'.04em', textTransform:'uppercase' }}>Módulo 7 · Organizaciones</span>
        </div>
        <span style={{ fontSize:12, color:T.t4 }} className="m7-hide-sm">Prototipo · datos de ejemplo</span>
      </header>

      <div style={{ flex:1, display:'flex', minHeight:0 }}>
        {/* Rail de pantallas */}
        <aside className="m7-rail" style={{ width:264, minWidth:264, background:'#fff', borderRight:`1px solid ${T.line}`, padding:'18px 14px', position:'sticky', top:62, alignSelf:'flex-start', height:'calc(100vh - 62px)', overflowY:'auto' }}>
          <div style={{ padding:'0 8px 12px', fontSize:10.5, fontWeight:700, color:T.t4, textTransform:'uppercase', letterSpacing:'.07em' }}>Pantallas</div>
          {M7_SCREENS.map(s=>{
            const on = s.key===screen;
            return (
              <button key={s.key} onClick={()=>setScreen(s.key)} style={{ display:'flex', alignItems:'center', gap:12, width:'100%', padding:'11px 11px', marginBottom:3,
                border:'none', borderRadius:11, cursor:'pointer', textAlign:'left', fontFamily:'inherit',
                background: on?T.primarySoft:'transparent' }}
                onMouseEnter={e=>{ if(!on) e.currentTarget.style.background=T.bg; }}
                onMouseLeave={e=>{ if(!on) e.currentTarget.style.background='transparent'; }}>
                <span style={{ width:34, height:34, borderRadius:9, flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12.5, fontWeight:700,
                  background: on?T.primary:T.hair, color: on?'#fff':T.t3, fontFamily:'JetBrains Mono, monospace' }}>{s.key}</span>
                <span style={{ minWidth:0 }}>
                  <span style={{ display:'block', fontSize:13.5, fontWeight:600, color: on?T.primary:T.ink }}>{s.title}</span>
                  <span style={{ display:'block', fontSize:11.5, color:T.t3, marginTop:1 }}>{s.sub}</span>
                </span>
              </button>
            );
          })}
        </aside>

        {/* Área principal */}
        <main className="m7-main" style={{ flex:1, minWidth:0, display:'flex', flexDirection:'column' }}>
          {/* Sub-header: tabs (compacto) + título + estados */}
          <div style={{ padding:'16px 26px', borderBottom:`1px solid ${T.line}`, background:'#ECEDF3', position:'sticky', top:62, zIndex:40 }}>
            {/* Tabs horizontales para pantallas estrechas */}
            <div style={{ display:'flex', gap:7, marginBottom:14, overflowX:'auto' }} className="m7-rail-hidden">
              {M7_SCREENS.map(s=>(
                <button key={s.key} onClick={()=>setScreen(s.key)} style={{ border:'none', cursor:'pointer', borderRadius:8, padding:'7px 12px', fontSize:12.5, fontWeight:600, whiteSpace:'nowrap',
                  fontFamily:'inherit', background: s.key===screen?T.primary:'#fff', color: s.key===screen?'#fff':T.t3, boxShadow:'0 1px 2px rgba(0,0,0,.05)' }}>{s.key}</button>
              ))}
            </div>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, flexWrap:'wrap' }}>
              <div>
                <h1 style={{ fontSize:18, fontWeight:700, color:T.ink, margin:0, display:'flex', alignItems:'baseline', gap:9 }}>
                  <span className="mono" style={{ fontSize:13, color:T.primary, fontWeight:600 }}>{cur.key}</span>{cur.title}
                </h1>
                <p style={{ fontSize:12.5, color:T.t3, margin:'3px 0 0' }}>{cur.sub}</p>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
                <span style={{ fontSize:11.5, color:T.t4, fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em' }} className="m7-hide-sm">Estado</span>
                <Segmented options={cur.states} value={curState} onChange={setState}/>
              </div>
            </div>
          </div>

          {/* Frame tipo navegador */}
          <div style={{ flex:1, padding:'24px 26px 34px', overflow:'auto' }}>
            <div style={{ maxWidth:1200, margin:'0 auto', background:'#fff', borderRadius:16, border:`1px solid ${T.line}`, boxShadow:'0 12px 40px rgba(17,24,39,.10)', overflow:'hidden' }}>
              <div style={{ height:42, background:'#FaFaFc', borderBottom:`1px solid ${T.line}`, display:'flex', alignItems:'center', gap:8, padding:'0 15px' }}>
                <span style={{ display:'flex', gap:7 }}>
                  {['#FF5F57','#FEBC2E','#28C840'].map(c=><span key={c} style={{ width:11, height:11, borderRadius:'50%', background:c }}></span>)}
                </span>
                <div style={{ flex:1, maxWidth:420, margin:'0 auto', background:'#fff', border:`1px solid ${T.line}`, borderRadius:7, height:25, display:'flex', alignItems:'center', gap:7, padding:'0 11px' }}>
                  <IconLock size={11} color={T.t4}/>
                  <span style={{ fontSize:11.5, color:T.t3, fontFamily:'JetBrains Mono, monospace', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{cur.url}</span>
                </div>
                <span style={{ width:54 }} className="m7-hide-sm"></span>
              </div>
              <div key={screen+curState}>
                <cur.Comp state={curState}/>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<M7App/>);
