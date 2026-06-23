// Leodega — Módulo 7 · chrome compartido: barra de cliente, selector de contexto y shell de empresa

// ── Selector de contexto (el "menú nuevo" — junto al avatar) ──────────────────
const OrgContextSwitcher = ({ context, onChange, forceOpen=false }) => {
  const [open, setOpen] = React.useState(forceOpen);
  React.useEffect(()=>setOpen(forceOpen), [forceOpen]);
  const isCompany = context === 'company';
  return (
    <div style={{ position:'relative' }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ display:'flex', alignItems:'center', gap:9, padding:'5px 9px 5px 6px',
        border:`1px solid ${isCompany?T.primary100:T.line}`, background: isCompany?T.primarySoft:'#fff', borderRadius:11, cursor:'pointer' }}>
        {isCompany ? <OrgMark size={28} radius={8}/> : <Avatar name={USER.name} src={USER.avatar} size={28}/>}
        <div style={{ textAlign:'left', lineHeight:1.15 }} className="m7-hide-sm">
          <div style={{ fontSize:9.5, color:T.t4, fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em' }}>{isCompany?'Empresa':'Personal'}</div>
          <div style={{ fontSize:12.5, color:T.ink, fontWeight:600, maxWidth:150, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{isCompany?ORG.short:'Modo personal'}</div>
        </div>
        <IconChevronDown size={14} color={T.t4}/>
      </button>
      {open && (
        <>
          <div onClick={()=>setOpen(false)} style={{ position:'fixed', inset:0, zIndex:90 }}/>
          <div className="m7-pop" style={{ position:'absolute', right:0, top:'calc(100% + 8px)', width:268, background:'#fff', border:`1px solid ${T.line}`,
            borderRadius:14, boxShadow:'0 16px 40px rgba(17,24,39,.16)', zIndex:100, overflow:'hidden' }}>
            <div style={{ padding:'11px 15px 9px', fontSize:10.5, fontWeight:700, color:T.t4, textTransform:'uppercase', letterSpacing:'.07em' }}>Cambiar contexto</div>
            {[
              { key:'personal', label:'Modo personal', sub:USER.email, node:<Avatar name={USER.name} src={USER.avatar} size={34}/> },
              { key:'company',  label:ORG.name,        sub:'Eres administrador', node:<OrgMark size={34} radius={9}/> },
            ].map(row=>{
              const activeRow = (row.key==='company')===isCompany;
              return (
                <button key={row.key} onClick={()=>{ onChange(row.key==='company'?'company':'personal'); setOpen(false); }}
                  style={{ display:'flex', alignItems:'center', gap:11, width:'100%', padding:'11px 15px', border:'none', cursor:'pointer',
                    background: activeRow?T.primarySoft:'#fff', textAlign:'left', borderTop:`1px solid ${T.hair}` }}
                  onMouseEnter={e=>{ if(!activeRow) e.currentTarget.style.background=T.bg; }}
                  onMouseLeave={e=>{ if(!activeRow) e.currentTarget.style.background='#fff'; }}>
                  {row.node}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13, fontWeight:600, color:T.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{row.label}</div>
                    <div style={{ fontSize:11.5, color:T.t3, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{row.sub}</div>
                  </div>
                  {activeRow && <IconCheck size={16} color={T.primary}/>}
                </button>
              );
            })}
            <div style={{ borderTop:`1px solid ${T.hair}`, padding:6 }}>
              <button style={{ display:'flex', alignItems:'center', gap:9, width:'100%', padding:'9px 9px', border:'none', background:'transparent', cursor:'pointer', borderRadius:8, color:T.t2, fontSize:12.5, fontWeight:500 }}
                onMouseEnter={e=>e.currentTarget.style.background=T.bg} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <IconPlus size={15} color={T.t3}/> Crear otra organización
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

// ── Barra superior de cliente (Módulo 1/2) con selector de contexto ───────────
const TenantTopbar = ({ context='personal', onContextChange=()=>{}, active='catalogo', switcherOpen=false, showCompanyNav=false }) => {
  const isCompany = context === 'company';
  const nav = [
    { key:'catalogo', label:'Catálogo' },
    { key:'mensajes', label:'Mensajes' },
    { key:'reservas', label:'Mis reservas' },
  ];
  if (isCompany || showCompanyNav) nav.push({ key:'panel', label:'Panel de la empresa', company:true });
  return (
    <div style={{ background:'#fff', borderBottom:`1px solid ${T.line}` }}>
      <div style={{ padding:'12px 28px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:18 }}>
        <div style={{ display:'flex', alignItems:'center', gap:30, minWidth:0 }}>
          <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:34 }}/>
          <ul style={{ display:'flex', gap:24, listStyle:'none', margin:0, padding:0 }} className="m7-hide-sm">
            {nav.map(n=>(
              <li key={n.key}>
                <button style={{ border:'none', background:'none', cursor:'pointer', fontSize:13, fontFamily:'inherit', padding:'4px 0',
                  display:'flex', alignItems:'center', gap:6,
                  color: active===n.key?T.primary:(n.company?T.primary:T.t2), fontWeight: active===n.key||n.company?600:400 }}>
                  {n.company && <IconBuilding size={15} color={T.primary}/>}
                  {n.label}
                  {n.company && active!==n.key && <span style={{ fontSize:9, fontWeight:700, color:T.primary, background:T.primary100, padding:'1px 6px', borderRadius:10 }}>NUEVO</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <button style={{ position:'relative', padding:7, border:'none', background:'none', cursor:'pointer', borderRadius:8 }}>
            <IconBell size={19} color={T.t3}/>
            <span style={{ position:'absolute', top:5, right:5, width:7, height:7, background:'#EF4444', borderRadius:'50%' }}></span>
          </button>
          <OrgContextSwitcher context={context} onChange={onContextChange} forceOpen={switcherOpen}/>
        </div>
      </div>
      {isCompany && (
        <div style={{ background:T.primarySoft, borderTop:`1px solid ${T.primary100}`, padding:'9px 28px', display:'flex', alignItems:'center', gap:10, fontSize:12.5, color:T.primaryStrong }}>
          <IconBuilding size={15} color={T.primary}/>
          <span><b style={{ fontWeight:600 }}>Estás operando como {ORG.name}.</b> Lo que reserves quedará a nombre de la organización y será visible en el panel de la empresa.</span>
        </div>
      )}
    </div>
  );
};

// ── Shell de empresa (sidebar) para Panel e Invitaciones ──────────────────────
const CompanyShell = ({ active='panel', children, onToast }) => {
  const nav = [
    { group:'Cliente', items:[
      { key:'catalogo', label:'Catálogo', icon:IconGrid },
      { key:'reservas', label:'Mis reservas', icon:IconCalendar },
      { key:'mensajes', label:'Mensajes', icon:IconMessageCircle },
    ]},
    { group:'Empresa', items:[
      { key:'panel',   label:'Panel de la empresa', icon:IconBuilding },
      { key:'invitar', label:'Invitar miembros',    icon:IconUser },
    ]},
  ];
  return (
    <div style={{ display:'flex', minHeight:660, background:T.bg }}>
      <aside style={{ width:248, minWidth:248, background:'#fff', borderRight:`1px solid ${T.line}`, display:'flex', flexDirection:'column' }} className="m7-hide-sm">
        <div style={{ padding:'18px 20px', borderBottom:`1px solid ${T.hair}` }}>
          <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:34 }}/>
        </div>
        <div style={{ padding:'14px 14px 8px' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 11px', background:T.primarySoft, border:`1px solid ${T.primary100}`, borderRadius:11 }}>
            <OrgMark size={34} radius={9}/>
            <div style={{ minWidth:0 }}>
              <div style={{ fontSize:9.5, color:T.primary, fontWeight:700, textTransform:'uppercase', letterSpacing:'.05em' }}>Operando como</div>
              <div style={{ fontSize:12.5, color:T.ink, fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{ORG.short}</div>
            </div>
          </div>
        </div>
        <nav style={{ flex:1, padding:'6px 0' }}>
          {nav.map(g=>(
            <div key={g.group} style={{ marginBottom:6 }}>
              <div style={{ padding:'10px 22px 6px', fontSize:10.5, fontWeight:700, color:T.t4, textTransform:'uppercase', letterSpacing:'.07em' }}>{g.group}</div>
              {g.items.map(it=>{
                const on = active===it.key;
                return (
                  <button key={it.key} style={{ display:'flex', alignItems:'center', gap:12, width:'100%', padding:'10px 22px', border:'none',
                    background: on?T.primarySoft:'transparent', color: on?T.primary:T.t3, fontWeight: on?600:400, fontSize:13.5,
                    borderRight: on?`3px solid ${T.primary}`:'3px solid transparent', cursor:'pointer', textAlign:'left', fontFamily:'inherit' }}>
                    <it.icon size={18} color={on?T.primary:T.t4}/>
                    <span style={{ flex:1 }}>{it.label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <div style={{ padding:'12px 14px', borderTop:`1px solid ${T.hair}` }}>
          <button style={{ display:'flex', alignItems:'center', gap:10, width:'100%', padding:'8px 8px', border:'none', background:'transparent', cursor:'pointer', color:T.t3, fontSize:12.5, fontFamily:'inherit' }}>
            <IconLogOut size={16} color={T.t4}/> Volver a modo personal
          </button>
        </div>
      </aside>
      <div style={{ flex:1, display:'flex', flexDirection:'column', minWidth:0 }}>
        <header style={{ background:'#fff', borderBottom:`1px solid ${T.line}`, padding:'0 26px', height:60, display:'flex', alignItems:'center', justifyContent:'space-between', flexShrink:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, fontSize:12.5, color:T.primaryStrong, background:T.primarySoft, padding:'6px 12px', borderRadius:20, fontWeight:600 }}>
            <span style={{ width:7, height:7, borderRadius:'50%', background:T.primary }}></span> Estás operando como {ORG.name}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <button style={{ position:'relative', padding:7, border:'none', background:'none', cursor:'pointer' }}><IconBell size={19} color={T.t3}/></button>
            <div style={{ display:'flex', alignItems:'center', gap:9 }}>
              <Avatar name={USER.name} src={USER.avatar} size={32}/>
              <div className="m7-hide-sm" style={{ lineHeight:1.2 }}>
                <div style={{ fontSize:12.5, fontWeight:600, color:T.ink }}>{USER.name}</div>
                <div style={{ fontSize:11, color:T.t3 }}>Administrador</div>
              </div>
            </div>
          </div>
        </header>
        <main style={{ flex:1, overflowY:'auto' }}>{children}</main>
      </div>
    </div>
  );
};

Object.assign(window, { OrgContextSwitcher, TenantTopbar, CompanyShell });
