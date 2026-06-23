// Leodega — Módulo 7: Panel de la empresa (7.5) e Invitar miembros (7.3)

const OrgSection = ({ title, subtitle, action, children }) => (
  <section style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:14, overflow:'hidden' }}>
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, padding:'16px 20px', borderBottom:`1px solid ${O.hair}` }}>
      <div><h2 style={{ fontSize:14, fontWeight:600, color:O.ink, margin:0, letterSpacing:'-.01em' }}>{title}</h2>{subtitle && <p style={{ fontSize:12, color:O.t4, margin:'3px 0 0' }}>{subtitle}</p>}</div>
      {action}
    </div>
    {children}
  </section>
);
const resBadge = (s) => s==='active' ? <OrgBadge tone="purple" dot>Activa</OrgBadge> : <OrgBadge tone="neutral" dot>{s==='paid'?'Pagada':'Finalizada'}</OrgBadge>;

const SummaryCard = ({ icon:Icon, value, label, sub }) => (
  <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:14, padding:'20px 22px' }}>
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:10 }}>
      <span style={{ fontSize:11, fontWeight:600, color:O.t4, textTransform:'uppercase', letterSpacing:'.06em' }}>{label}</span>
      <Icon size={15} color={O.t4}/>
    </div>
    <div style={{ fontSize:32, fontWeight:600, color:O.ink, lineHeight:1, marginTop:16, letterSpacing:'-.02em' }}>{value}</div>
    {sub && <div style={{ fontSize:11.5, color:O.t4, marginTop:7 }}>{sub}</div>}
  </div>
);

const PanelEmpresaView = ({ goInvitar }) => {
  const org = useOrg();
  const o = org.activeOrg;
  const isAdmin = o.role === 'admin';
  const [removeT, setRemoveT] = React.useState(null);
  const pending = o.invites.filter(i=>i.status==='pending').length;

  return (
    <div style={{ padding:'34px 30px 56px', background:'#fff', minHeight:'calc(100vh - 68px)' }}>
      <div style={{ maxWidth:1080, margin:'0 auto' }}>
        {/* Encabezado */}
        <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:14, flexWrap:'wrap' }}>
          <OrgMark org={o} size={52} radius={14}/>
          <div style={{ flex:1, minWidth:0 }}>
            <h1 style={{ fontSize:22, fontWeight:600, color:O.ink, margin:'0 0 4px', letterSpacing:'-.01em' }}>{o.name}</h1>
            <div style={{ fontSize:12.5, color:O.t4, display:'flex', gap:12, flexWrap:'wrap' }}><span className="mono">RUC {o.ruc}</span><span>·</span><span>{o.email}</span></div>
          </div>
          {isAdmin ? <OrgBadge tone="purple">Administrador</OrgBadge> : <OrgBadge tone="neutral">Miembro</OrgBadge>}
        </div>
        <div style={{ height:1, background:O.hair, margin:'0 0 28px' }}/>

        {!isAdmin && <OrgNotice tone="purple" icon={IconUser} title="Vista de miembro" style={{ marginBottom:24 }}>Eres miembro de esta organización. Puedes ver miembros, reservas e historial; solo el administrador puede invitar o quitar miembros.</OrgNotice>}

        {/* Resumen */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:14, marginBottom:28 }}>
          <SummaryCard icon={IconUser}     value={o.members.length}      label="Miembros activos" sub="Incluido el administrador"/>
          <SummaryCard icon={IconCalendar} value={o.reservations.length} label="Reservas vigentes" sub="A nombre de la organización"/>
          <SummaryCard icon={IconMail}     value={pending}               label="Invitaciones pendientes" sub="Esperando respuesta"/>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1.35fr 1fr', gap:22, alignItems:'start' }} className="ad-dash-grid">
          {/* Miembros */}
          <OrgSection title="Miembros" action={isAdmin && <OrgBtn variant="soft" size="sm" icon={IconPlus} onClick={goInvitar}>Invitar</OrgBtn>}>
            <div>
              {o.members.map((m,i)=>(
                <div key={m.id} style={{ display:'flex', alignItems:'center', gap:13, padding:'13px 18px', borderTop:i?`1px solid ${O.hair}`:'none' }}>
                  <OrgAvatar name={m.name} src={m.avatar} size={38}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13.5, fontWeight:600, color:O.ink, display:'flex', alignItems:'center', gap:8 }}>{m.name}{m.role==='admin' && <OrgBadge tone="purple">Administrador</OrgBadge>}{m.email===ME.email && <span style={{ fontSize:11, color:O.t4 }}>· tú</span>}</div>
                    <div style={{ fontSize:12, color:O.t3 }}>{m.email} · desde {m.since}</div>
                  </div>
                  {isAdmin && m.role!=='admin' ? (
                    <button title="Quitar miembro" onClick={()=>setRemoveT(m)} style={{ width:34, height:34, borderRadius:8, border:`1px solid ${O.line}`, background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}
                      onMouseEnter={e=>{ e.currentTarget.style.background=O.errBg; e.currentTarget.style.borderColor='#FBD2D2'; }}
                      onMouseLeave={e=>{ e.currentTarget.style.background='#fff'; e.currentTarget.style.borderColor=O.line; }}>
                      <IconTrash size={15} color={O.err}/>
                    </button>
                  ) : <span style={{ width:34 }}></span>}
                </div>
              ))}
            </div>
          </OrgSection>

          {/* Historial */}
          <OrgSection title="Historial de acciones" subtitle="Reservas y miembros — con fecha y autor">
            <div style={{ padding:'6px 18px 14px' }}>
              {o.history.map((h,i)=>{ const m=histMeta(h.kind); return (
                <div key={h.id} style={{ display:'flex', gap:12, padding:'11px 0', borderTop:i?`1px solid ${O.hair}`:'none' }}>
                  <div style={{ width:30, height:30, borderRadius:'50%', background:O.bg, border:`1px solid ${O.line}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><m.icon size={14} color={O.t4}/></div>
                  <div style={{ minWidth:0 }}>
                    <div style={{ fontSize:13, color:O.t2, lineHeight:1.45 }}><b style={{ color:O.ink, fontWeight:600 }}>{h.author}</b> {h.text}{h.target && <> <b style={{ color:O.ink, fontWeight:600 }}>{h.target}</b></>}</div>
                    <div style={{ fontSize:11.5, color:O.t4, marginTop:1 }}>{h.date}</div>
                  </div>
                </div>
              ); })}
            </div>
          </OrgSection>
        </div>

        {/* Reservas de la empresa */}
        <div style={{ marginTop:22 }}>
          <OrgSection title="Reservas a nombre de la empresa" subtitle="Visibles para todos los miembros · cada una indica quién la realizó">
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13, minWidth:680 }}>
                <thead><tr style={{ background:O.bg }}>{['BODEGA','MIEMBRO','PERÍODO','MONTO','ESTADO'].map(h=><th key={h} style={{ textAlign:'left', padding:'11px 18px', fontSize:10.5, fontWeight:700, color:O.t4, letterSpacing:'.05em' }}>{h}</th>)}</tr></thead>
                <tbody>
                  {o.reservations.map(r=>(
                    <tr key={r.id} style={{ borderTop:`1px solid ${O.hair}` }}>
                      <td style={{ padding:'13px 18px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:11 }}>
                          <img src={r.image} alt={r.bodega} style={{ width:40, height:40, borderRadius:8, objectFit:'cover', flexShrink:0 }}/>
                          <div style={{ minWidth:0 }}><div style={{ fontSize:13, fontWeight:600, color:O.ink }}>{r.bodega}</div><div style={{ fontSize:11.5, color:O.t3 }}>{r.city}</div></div>
                        </div>
                      </td>
                      <td style={{ padding:'13px 18px' }}><div style={{ display:'flex', alignItems:'center', gap:8 }}><OrgAvatar name={r.member} src={r.member===ME.name?ME.avatar:null} size={26}/><span style={{ color:O.t2, fontWeight:500 }}>{r.member}</span></div></td>
                      <td style={{ padding:'13px 18px', color:O.t3, whiteSpace:'nowrap' }}>{r.start} — {r.end}</td>
                      <td style={{ padding:'13px 18px' }}><b style={{ color:O.ink }}>${r.price}</b><span style={{ color:O.t3 }}>/mes</span></td>
                      <td style={{ padding:'13px 18px' }}>{resBadge(r.status)}</td>
                    </tr>
                  ))}
                  {o.reservations.length===0 && <tr><td colSpan={5} style={{ padding:'26px 18px', textAlign:'center', color:O.t4, fontSize:13 }}>Aún no hay reservas a nombre de la empresa. Reserva en contexto de empresa desde el catálogo.</td></tr>}
                </tbody>
              </table>
            </div>
          </OrgSection>
        </div>
      </div>

      {removeT && (
        <div onClick={()=>setRemoveT(null)} style={{ position:'fixed', inset:0, background:'rgba(17,24,39,.5)', zIndex:2200, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:'#fff', borderRadius:16, width:400, maxWidth:'100%', boxShadow:'0 24px 60px rgba(0,0,0,.28)', overflow:'hidden' }}>
            <div style={{ padding:'24px 26px 0' }}>
              <div style={{ width:46, height:46, borderRadius:12, background:O.errBg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}><IconTrash size={22} color={O.err}/></div>
              <h3 style={{ fontSize:18, fontWeight:700, color:O.ink, margin:'0 0 7px' }}>Quitar a {removeT.name}</h3>
              <p style={{ fontSize:13.5, color:O.t3, margin:0, lineHeight:1.55 }}>Dejará de operar en nombre de {o.short}. Sus reservas vigentes seguirán a nombre de la empresa. Esta acción no se puede deshacer.</p>
            </div>
            <div style={{ padding:'20px 26px 24px', display:'flex', gap:10, justifyContent:'flex-end' }}>
              <OrgBtn variant="sec" onClick={()=>setRemoveT(null)}>Cancelar</OrgBtn>
              <OrgBtn variant="danger" icon={IconTrash} onClick={()=>{ org.removeMember(o.id, removeT.id); setRemoveT(null); }}>Sí, quitar</OrgBtn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── 7.3 Invitar miembros ──────────────────────────────────────────────────────
const statusBadge = (s) => s==='pending' ? <OrgBadge tone="warn" dot>Pendiente</OrgBadge> : s==='accepted' ? <OrgBadge tone="ok" dot>Aceptada</OrgBadge> : <OrgBadge tone="err" dot>Rechazada</OrgBadge>;

const InvitarView = ({ goPanel }) => {
  const org = useOrg();
  const o = org.activeOrg;
  const [email, setEmail]   = React.useState('');
  const [result, setResult] = React.useState(null);
  const blocked = result && result.blocked;

  const send = () => {
    const res = org.sendInvite(o.id, email);
    setResult(res);
    if (res.ok) { org.showToast(res.noAccount ? `Correo de registro enviado a ${email}` : `Invitación enviada a ${email}`, res.noAccount?'info':'ok'); setEmail(''); }
    else if (res.blocked) org.showToast('No se puede invitar a un gestor de bodega', 'err');
  };
  const pending = o.invites.filter(i=>i.status==='pending').length;

  return (
    <div style={{ padding:'26px 30px 50px', background:O.bg, minHeight:'calc(100vh - 68px)' }}>
      <div style={{ maxWidth:920, margin:'0 auto' }}>
        <div style={{ display:'flex', alignItems:'center', gap:7, fontSize:12.5, color:O.t4, marginBottom:14 }}>
          <button onClick={goPanel} style={{ border:'none', background:'none', cursor:'pointer', color:O.t4, fontFamily:'inherit', fontSize:12.5, padding:0 }}>Panel de la empresa</button>
          <IconChevronRight size={13} color={O.t4}/><span style={{ color:O.t2, fontWeight:500 }}>Invitar miembros</span>
        </div>
        <div style={{ marginBottom:20 }}>
          <h1 style={{ fontSize:22, fontWeight:700, color:O.ink, margin:'0 0 4px' }}>Invitar miembros</h1>
          <p style={{ fontSize:13.5, color:O.t3, margin:0 }}>Suma clientes a {o.short} buscándolos por correo. Tú decides quién puede reservar en nombre de la empresa.</p>
        </div>

        <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:15, padding:'18px 20px', boxShadow:'0 1px 5px rgba(0,0,0,.05)' }}>
          <label style={{ display:'block', fontSize:12.5, color:O.t2, fontWeight:500, marginBottom:8 }}>Buscar usuario por correo</label>
          <div style={{ display:'flex', gap:11, alignItems:'flex-start', flexWrap:'wrap' }}>
            <div style={{ position:'relative', flex:1, minWidth:240 }}>
              <span style={{ position:'absolute', left:13, top:'50%', transform:'translateY(-50%)', display:'flex' }}><IconMail size={16} color={O.t4}/></span>
              <input value={email} onChange={e=>{ setEmail(e.target.value); setResult(null); }} onKeyDown={e=>{ if(e.key==='Enter') send(); }} placeholder="nombre@correo.com"
                style={{ width:'100%', padding:'11px 13px 11px 40px', border:`1px solid ${blocked?O.err:O.line2}`, borderRadius:9, fontSize:14, color:O.ink, outline:'none', boxSizing:'border-box', boxShadow:blocked?`0 0 0 3px ${O.errBg}`:'none' }}/>
            </div>
            <OrgBtn variant="pri" icon={IconSend} onClick={send}>Enviar invitación</OrgBtn>
          </div>
          {result && <div style={{ marginTop:14 }}><OrgNotice tone={result.tone} icon={result.blocked?IconLock:result.noAccount?IconMail:result.ok?IconCheck:IconAlert} title={result.title}>{result.body}</OrgNotice></div>}
          <p style={{ fontSize:12, color:O.t4, margin:'12px 0 0', display:'flex', alignItems:'center', gap:6 }}><IconAlert size={13} color={O.t4}/> Solo clientes pueden unirse; los gestores de bodega no.</p>
        </div>

        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', margin:'28px 0 12px' }}>
          <h2 style={{ fontSize:15, fontWeight:600, color:O.ink, margin:0 }}>Invitaciones</h2>
          <span style={{ fontSize:12.5, color:O.t3 }}>{pending} pendientes · {o.invites.length} en total</span>
        </div>
        <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:15, overflow:'hidden', boxShadow:'0 1px 5px rgba(0,0,0,.05)' }}>
          {o.invites.length===0 && <div style={{ padding:'26px 18px', textAlign:'center', color:O.t4, fontSize:13 }}>Aún no has enviado invitaciones.</div>}
          {o.invites.map((inv,i)=>(
            <div key={inv.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', borderTop:i?`1px solid ${O.hair}`:'none' }}>
              {inv.name ? <OrgAvatar name={inv.name} size={38}/> : <div style={{ width:38, height:38, borderRadius:'50%', background:O.infoBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><IconMail size={17} color={O.info}/></div>}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13.5, fontWeight:600, color:O.ink, display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>{inv.name || inv.email}{inv.noAccount && <OrgBadge tone="info">Sin cuenta aún</OrgBadge>}</div>
                <div style={{ fontSize:12, color:O.t3, marginTop:1 }}>{inv.name ? inv.email : 'Se registrará al aceptar'} · enviada {inv.date}</div>
              </div>
              {statusBadge(inv.status)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { PanelEmpresaView, InvitarView });
