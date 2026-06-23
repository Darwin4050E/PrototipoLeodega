// Leodega — Módulo 7 · 7.5 Panel de la empresa (dashboard del administrador)

const SummaryCard = ({ icon:Icon, tone, value, label, sub }) => {
  const c = TONES[tone];
  return (
    <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:15, padding:'18px 20px', boxShadow:'0 1px 5px rgba(0,0,0,.05)' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
        <div style={{ width:40, height:40, borderRadius:11, background:c.bg, display:'flex', alignItems:'center', justifyContent:'center' }}><Icon size={20} color={c.c}/></div>
      </div>
      <div style={{ fontSize:30, fontWeight:700, color:T.ink, lineHeight:1 }}>{value}</div>
      <div style={{ fontSize:13, color:T.t2, fontWeight:500, marginTop:7 }}>{label}</div>
      {sub && <div style={{ fontSize:11.5, color:T.t4, marginTop:2 }}>{sub}</div>}
    </div>
  );
};

const resStatusBadge = (s) => s==='active' ? <Badge tone="purple" dot>Activa</Badge> : s==='paid' ? <Badge tone="ok" dot>Pagada</Badge> : <Badge tone="neutral" dot>Finalizada</Badge>;

const histMeta = (kind) => ({
  'res-add':{ icon:IconCalendar, tone:'purple' },
  'res-del':{ icon:IconX,        tone:'err' },
  'mem-add':{ icon:IconUser,     tone:'ok' },
  'mem-del':{ icon:IconTrash,    tone:'neutral' },
}[kind] || { icon:IconClock, tone:'neutral' });

const PanelEmpresa = ({ state='overview' }) => {
  // state: 'overview' | 'remove'
  const showRemove = state === 'remove';
  const activeRes = COMPANY_RES.length;
  const pendingInv = INVITES.filter(i=>i.status==='pending').length;

  return (
    <CompanyShell active="panel">
      <div style={{ padding:'26px 30px 44px', maxWidth:1080, margin:'0 auto', position:'relative' }}>
        {/* Encabezado */}
        <div style={{ display:'flex', alignItems:'center', gap:15, marginBottom:22, flexWrap:'wrap' }}>
          <OrgMark size={50} radius={13}/>
          <div style={{ flex:1, minWidth:0 }}>
            <h1 style={{ fontSize:22, fontWeight:700, color:T.ink, margin:'0 0 3px' }}>{ORG.name}</h1>
            <div style={{ fontSize:12.5, color:T.t3, display:'flex', gap:14, flexWrap:'wrap' }}>
              <span className="mono">RUC {ORG.ruc}</span><span>·</span><span>{ORG.email}</span>
            </div>
          </div>
          <Badge tone="ok" dot>Activa</Badge>
        </div>

        {/* Tarjetas resumen */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(220px, 1fr))', gap:16, marginBottom:28 }}>
          <SummaryCard icon={IconUser}     tone="purple" value={MEMBERS.length} label="Miembros activos" sub="Incluido el administrador"/>
          <SummaryCard icon={IconCalendar} tone="info"   value={activeRes}      label="Reservas vigentes de la empresa" sub="A nombre de la organización"/>
          <SummaryCard icon={IconMail}     tone="warn"   value={pendingInv}     label="Invitaciones pendientes" sub="Esperando respuesta"/>
        </div>

        {/* Grid: miembros + historial */}
        <div style={{ display:'grid', gridTemplateColumns:'1.35fr 1fr', gap:22, alignItems:'start' }} className="m7-panel-grid">
          {/* Miembros */}
          <Section title="Miembros" actionLabel="Invitar" actionIcon={IconPlus}>
            <div>
              {MEMBERS.map((m,i)=>(
                <div key={m.id} style={{ display:'flex', alignItems:'center', gap:13, padding:'13px 18px', borderTop: i?`1px solid ${T.hair}`:'none' }}>
                  <Avatar name={m.name} src={m.avatar} size={38}/>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:13.5, fontWeight:600, color:T.ink, display:'flex', alignItems:'center', gap:8 }}>
                      {m.name}
                      {m.role==='admin' && <Badge tone="purple">Administrador</Badge>}
                    </div>
                    <div style={{ fontSize:12, color:T.t3 }}>{m.email} · desde {m.since}</div>
                  </div>
                  <div style={{ fontSize:12, color:T.t3, textAlign:'right', marginRight:4 }} className="m7-hide-sm">{m.reservas} reserva{m.reservas!==1?'s':''}</div>
                  {m.role==='admin' ? (
                    <span style={{ width:34 }}></span>
                  ) : (
                    <button title="Quitar miembro" style={{ width:34, height:34, borderRadius:8, border:`1px solid ${T.line}`, background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}
                      onMouseEnter={e=>{ e.currentTarget.style.background=T.errBg; e.currentTarget.style.borderColor='#FBD2D2'; }}
                      onMouseLeave={e=>{ e.currentTarget.style.background='#fff'; e.currentTarget.style.borderColor=T.line; }}>
                      <IconTrash size={15} color={T.err}/>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </Section>

          {/* Historial de acciones */}
          <Section title="Historial de acciones" subtitle="Reservas y miembros — con fecha y autor">
            <div style={{ padding:'6px 18px 14px' }}>
              {HISTORY.map((h,i)=>{
                const m = histMeta(h.kind); const c = TONES[m.tone];
                return (
                  <div key={h.id} style={{ display:'flex', gap:12, padding:'11px 0', borderTop: i?`1px solid ${T.hair}`:'none' }}>
                    <div style={{ width:30, height:30, borderRadius:'50%', background:c.bg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><m.icon size={15} color={c.c}/></div>
                    <div style={{ minWidth:0 }}>
                      <div style={{ fontSize:13, color:T.t2, lineHeight:1.45 }}>
                        <b style={{ color:T.ink, fontWeight:600 }}>{h.author}</b> {h.text}{h.target && <> <b style={{ color:T.ink, fontWeight:600 }}>{h.target}</b></>}
                      </div>
                      <div style={{ fontSize:11.5, color:T.t4, marginTop:1 }}>{h.date}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>
        </div>

        {/* Reservas de la empresa */}
        <div style={{ marginTop:22 }}>
          <Section title="Reservas a nombre de la empresa" subtitle="Visibles para todos los miembros · cada una indica quién la realizó">
            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13, minWidth:680 }}>
                <thead>
                  <tr style={{ background:T.bg }}>
                    {['BODEGA','MIEMBRO','PERÍODO','MONTO','ESTADO'].map(h=>(
                      <th key={h} style={{ textAlign:'left', padding:'11px 18px', fontSize:10.5, fontWeight:700, color:T.t4, letterSpacing:'.05em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPANY_RES.map(r=>(
                    <tr key={r.id} style={{ borderTop:`1px solid ${T.hair}` }}>
                      <td style={{ padding:'13px 18px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:11 }}>
                          <img src={r.image} alt={r.bodega} style={{ width:40, height:40, borderRadius:8, objectFit:'cover', flexShrink:0 }}/>
                          <div style={{ minWidth:0 }}>
                            <div style={{ fontSize:13, fontWeight:600, color:T.ink }}>{r.bodega}</div>
                            <div style={{ fontSize:11.5, color:T.t3 }}>{r.city}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding:'13px 18px' }}>
                        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                          <Avatar name={r.member} src={r.member===USER.name?USER.avatar:null} size={26}/>
                          <span style={{ color:T.t2, fontWeight:500 }}>{r.member}</span>
                        </div>
                      </td>
                      <td style={{ padding:'13px 18px', color:T.t3, whiteSpace:'nowrap' }}>{r.start} — {r.end}</td>
                      <td style={{ padding:'13px 18px' }}><b style={{ color:T.ink }}>${r.price}</b><span style={{ color:T.t3 }}>/mes</span></td>
                      <td style={{ padding:'13px 18px' }}>{resStatusBadge(r.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>
        </div>

        {showRemove && <RemoveModal/>}
      </div>
    </CompanyShell>
  );
};

const Section = ({ title, subtitle, actionLabel, actionIcon:AIcon, children }) => (
  <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:15, boxShadow:'0 1px 5px rgba(0,0,0,.05)', overflow:'hidden' }}>
    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, padding:'15px 18px', borderBottom:`1px solid ${T.hair}` }}>
      <div>
        <h2 style={{ fontSize:14.5, fontWeight:600, color:T.ink, margin:0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize:12, color:T.t3, margin:'2px 0 0' }}>{subtitle}</p>}
      </div>
      {actionLabel && <Btn variant="soft" size="sm" icon={AIcon}>{actionLabel}</Btn>}
    </div>
    {children}
  </div>
);

const RemoveModal = () => (
  <div style={{ position:'absolute', inset:0, background:'rgba(17,24,39,.5)', zIndex:300, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }} className="m7-fade">
    <div className="m7-pop" style={{ background:'#fff', borderRadius:16, width:400, maxWidth:'100%', boxShadow:'0 24px 60px rgba(0,0,0,.28)', overflow:'hidden' }}>
      <div style={{ padding:'24px 26px 0' }}>
        <div style={{ width:46, height:46, borderRadius:12, background:T.errBg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}><IconTrash size={22} color={T.err}/></div>
        <h3 style={{ fontSize:18, fontWeight:700, color:T.ink, margin:'0 0 7px' }}>Quitar a Diego Salas</h3>
        <p style={{ fontSize:13.5, color:T.t3, margin:0, lineHeight:1.55 }}>Dejará de operar en nombre de {ORG.short}. Sus reservas vigentes seguirán a nombre de la empresa. Esta acción no se puede deshacer.</p>
      </div>
      <div style={{ padding:'20px 26px 24px', display:'flex', gap:10, justifyContent:'flex-end' }}>
        <Btn variant="sec">Cancelar</Btn>
        <Btn variant="danger" icon={IconTrash}>Sí, quitar</Btn>
      </div>
    </div>
  </div>
);

Object.assign(window, { PanelEmpresa });
