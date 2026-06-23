// Leodega — Módulo 7 · 7.3 Invitar miembros (admin, contexto de empresa)

const statusBadge = (s) => s==='pending' ? <Badge tone="warn" dot>Pendiente</Badge>
  : s==='accepted' ? <Badge tone="ok" dot>Aceptada</Badge>
  : <Badge tone="err" dot>Rechazada</Badge>;

const InvitarMiembros = ({ state='cliente' }) => {
  // state: 'cliente' | 'sin-cuenta' | 'gestor'
  const presetEmail = { cliente:'lucia.ramos@gmail.com', 'sin-cuenta':'compras@distrisur.com', gestor:'gestor.bodega@leodega.com' }[state];
  const blocked = state === 'gestor';

  const result = {
    cliente:      { tone:'ok',   icon:IconCheck, title:'Invitación enviada', body:<>Le avisamos a <b>{presetEmail}</b> en su cuenta de cliente. Aparecerá en su bandeja de invitaciones.</> },
    'sin-cuenta': { tone:'info',  icon:IconMail,  title:'Invitación enviada', body:<>Ese correo no tiene cuenta en Leodega. Le enviamos un correo para que <b>se registre y se una automáticamente al aceptar</b>.</> },
    gestor:       { tone:'err',   icon:IconLock,  title:'No puedes invitar a este correo', body:<>Solo puedes invitar a clientes; los <b>gestores de bodega</b> no pueden unirse a organizaciones.</> },
  }[state];

  const invites = INVITES;
  const pendingCount = invites.filter(i=>i.status==='pending').length;

  return (
    <CompanyShell active="invitar">
      <div style={{ padding:'26px 30px 40px', maxWidth:920, margin:'0 auto', position:'relative' }}>
        <div style={{ marginBottom:20 }}>
          <h1 style={{ fontSize:21, fontWeight:700, color:T.ink, margin:'0 0 4px' }}>Invitar miembros</h1>
          <p style={{ fontSize:13.5, color:T.t3, margin:0 }}>Suma clientes a {ORG.short} buscándolos por correo. Tú decides quién puede reservar en nombre de la empresa.</p>
        </div>

        {/* Buscador por correo */}
        <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:15, padding:'18px 20px', boxShadow:'0 1px 5px rgba(0,0,0,.05)' }}>
          <label style={{ display:'block', fontSize:12.5, color:T.t2, fontWeight:500, marginBottom:8 }}>Buscar usuario por correo</label>
          <div style={{ display:'flex', gap:11, alignItems:'flex-start', flexWrap:'wrap' }}>
            <div style={{ position:'relative', flex:1, minWidth:240 }}>
              <span style={{ position:'absolute', left:13, top:'50%', transform:'translateY(-50%)', display:'flex' }}><IconMail size={16} color={T.t4}/></span>
              <input value={presetEmail} onChange={()=>{}} placeholder="nombre@correo.com"
                style={{ width:'100%', padding:'11px 13px 11px 40px', border:`1px solid ${blocked?T.err:T.line2}`, borderRadius:9, fontSize:14, color:T.ink, outline:'none',
                  boxShadow: blocked?`0 0 0 3px ${T.errBg}`:'none' }}/>
            </div>
            <Btn variant={blocked?'sec':'pri'} icon={blocked?IconLock:IconSend} disabled={blocked}>
              {blocked ? 'Bloqueado' : 'Enviar invitación'}
            </Btn>
          </div>
          <div style={{ marginTop:14 }}>
            <Notice tone={result.tone} icon={result.icon} title={result.title}>{result.body}</Notice>
          </div>
        </div>

        {/* Lista de invitaciones */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', margin:'28px 0 12px' }}>
          <h2 style={{ fontSize:15, fontWeight:600, color:T.ink, margin:0 }}>Invitaciones</h2>
          <span style={{ fontSize:12.5, color:T.t3 }}>{pendingCount} pendientes · {invites.length} en total</span>
        </div>
        <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:15, overflow:'hidden', boxShadow:'0 1px 5px rgba(0,0,0,.05)' }}>
          {invites.map((inv,i)=>(
            <div key={inv.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 18px', borderTop: i?`1px solid ${T.hair}`:'none' }}>
              {inv.name ? <Avatar name={inv.name} size={38}/> : (
                <div style={{ width:38, height:38, borderRadius:'50%', background:T.infoBg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><IconMail size={17} color={T.info}/></div>
              )}
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13.5, fontWeight:600, color:T.ink, display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                  {inv.name || inv.email}
                  {inv.noAccount && <Badge tone="info">Sin cuenta aún</Badge>}
                </div>
                <div style={{ fontSize:12, color:T.t3, marginTop:1 }}>{inv.name ? inv.email : 'Se registrará al aceptar'} · enviada {inv.date}</div>
              </div>
              {statusBadge(inv.status)}
              {inv.status==='pending'
                ? <button style={{ border:'none', background:'transparent', cursor:'pointer', color:T.t3, fontSize:12.5, fontWeight:500, padding:'6px 8px', borderRadius:7 }}>Reenviar</button>
                : <span style={{ width:60 }}></span>}
            </div>
          ))}
        </div>

        {state==='cliente' && <Toast tone="ok" icon={IconCheck}>Invitación enviada a {presetEmail}</Toast>}
        {state==='sin-cuenta' && <Toast tone="info" icon={IconMail}>Correo de registro enviado a {presetEmail}</Toast>}
        {state==='gestor' && <Toast tone="err" icon={IconLock}>No se puede invitar a un gestor de bodega</Toast>}
      </div>
    </CompanyShell>
  );
};

Object.assign(window, { InvitarMiembros });
