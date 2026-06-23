// Leodega — Módulo 7 · 7.4 Bandeja del invitado (cliente invitado)

const INVITEE = { name:'Lucía Ramos', email:'lucia.ramos@gmail.com' };

// Barra superior simple para el invitado (en 'accepted' aparece el selector de contexto)
const InviteeTopbar = ({ joined=false, switcherOpen=false }) => (
  <div style={{ background:'#fff', borderBottom:`1px solid ${T.line}`, padding:'12px 28px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
    <div style={{ display:'flex', alignItems:'center', gap:30 }}>
      <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:34 }}/>
      <ul style={{ display:'flex', gap:24, listStyle:'none', margin:0, padding:0 }} className="m7-hide-sm">
        {['Catálogo','Mensajes','Mis reservas'].map((l,i)=>(
          <li key={l}><span style={{ fontSize:13, color: i===0?T.primary:T.t2, fontWeight: i===0?600:400 }}>{l}</span></li>
        ))}
      </ul>
    </div>
    <div style={{ display:'flex', alignItems:'center', gap:14 }}>
      <button style={{ position:'relative', padding:7, border:'none', background:'none', cursor:'pointer' }}>
        <IconBell size={19} color={T.t3}/>
        <span style={{ position:'absolute', top:5, right:5, width:7, height:7, background:'#EF4444', borderRadius:'50%' }}></span>
      </button>
      {joined ? (
        <InviteeContextSwitcher forceOpen={switcherOpen}/>
      ) : (
        <div style={{ display:'flex', alignItems:'center', gap:9 }}>
          <Avatar name={INVITEE.name} size={30}/>
          <div className="m7-hide-sm" style={{ lineHeight:1.2 }}>
            <div style={{ fontSize:12.5, fontWeight:600, color:T.ink }}>{INVITEE.name}</div>
            <div style={{ fontSize:11, color:T.t3 }}>Cliente</div>
          </div>
        </div>
      )}
    </div>
  </div>
);

// Selector de contexto del invitado, ahora con la nueva organización disponible
const InviteeContextSwitcher = ({ forceOpen=false }) => {
  const [open, setOpen] = React.useState(forceOpen);
  React.useEffect(()=>setOpen(forceOpen),[forceOpen]);
  return (
    <div style={{ position:'relative' }}>
      <button onClick={()=>setOpen(o=>!o)} style={{ display:'flex', alignItems:'center', gap:9, padding:'5px 9px 5px 6px', border:`1px solid ${T.line}`, background:'#fff', borderRadius:11, cursor:'pointer' }}>
        <Avatar name={INVITEE.name} size={28}/>
        <div style={{ textAlign:'left', lineHeight:1.15 }} className="m7-hide-sm">
          <div style={{ fontSize:9.5, color:T.t4, fontWeight:600, textTransform:'uppercase', letterSpacing:'.05em' }}>Personal</div>
          <div style={{ fontSize:12.5, color:T.ink, fontWeight:600 }}>Modo personal</div>
        </div>
        <IconChevronDown size={14} color={T.t4}/>
      </button>
      {open && (
        <>
          <div onClick={()=>setOpen(false)} style={{ position:'fixed', inset:0, zIndex:90 }}/>
          <div className="m7-pop" style={{ position:'absolute', right:0, top:'calc(100% + 8px)', width:268, background:'#fff', border:`1px solid ${T.line}`, borderRadius:14, boxShadow:'0 16px 40px rgba(17,24,39,.16)', zIndex:100, overflow:'hidden' }}>
            <div style={{ padding:'11px 15px 9px', fontSize:10.5, fontWeight:700, color:T.t4, textTransform:'uppercase', letterSpacing:'.07em' }}>Cambiar contexto</div>
            <button style={{ display:'flex', alignItems:'center', gap:11, width:'100%', padding:'11px 15px', border:'none', cursor:'pointer', background:T.primarySoft, textAlign:'left' }}>
              <Avatar name={INVITEE.name} size={34}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:600, color:T.ink }}>Modo personal</div>
                <div style={{ fontSize:11.5, color:T.t3 }}>{INVITEE.email}</div>
              </div>
              <IconCheck size={16} color={T.primary}/>
            </button>
            <button style={{ display:'flex', alignItems:'center', gap:11, width:'100%', padding:'11px 15px', border:'none', cursor:'pointer', background:'#fff', textAlign:'left', borderTop:`1px solid ${T.hair}` }}>
              <OrgMark size={34} radius={9}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontSize:13, fontWeight:600, color:T.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{ORG.name}</div>
                <div style={{ fontSize:11.5, color:T.ok, fontWeight:500 }}>Recién te uniste</div>
              </div>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const BandejaInvitado = ({ state='pending' }) => {
  // state: 'pending' | 'accepted' | 'rejected' | 'expired'
  const joined = state === 'accepted';
  return (
    <div style={{ minHeight:660, background:T.bg, display:'flex', flexDirection:'column' }}>
      <InviteeTopbar joined={joined} switcherOpen={joined}/>
      <div style={{ flex:1, padding:'34px 24px 48px', overflowY:'auto' }}>
        <div style={{ maxWidth:540, margin:'0 auto' }}>
          <h1 style={{ fontSize:21, fontWeight:700, color:T.ink, margin:'0 0 4px' }}>Invitaciones</h1>
          <p style={{ fontSize:13.5, color:T.t3, margin:'0 0 22px' }}>Organizaciones que te invitaron a operar en su nombre.</p>

          {state==='accepted' && <AcceptedCard/>}
          {state==='rejected' && <EmptyInbox/>}
          {(state==='pending' || state==='expired') && <InviteCard expired={state==='expired'}/>}
        </div>
      </div>
    </div>
  );
};

// Tarjeta de invitación (pendiente o expirada)
const InviteCard = ({ expired }) => (
  <div style={{ background:'#fff', border:`1px solid ${expired?T.line:T.primary100}`, borderRadius:18, boxShadow:'0 1px 6px rgba(0,0,0,.05)', overflow:'hidden', opacity: expired?0.96:1 }}>
    <div style={{ padding:'24px 26px 18px', display:'flex', gap:16, alignItems:'flex-start' }}>
      <div style={{ filter: expired?'grayscale(1)':'none', opacity: expired?0.7:1 }}><OrgMark size={52} radius={14}/></div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:12, color:T.t4, fontWeight:600, textTransform:'uppercase', letterSpacing:'.04em', marginBottom:3 }}>Te invitaron a unirte</div>
        <h2 style={{ fontSize:18, fontWeight:700, color:T.ink, margin:'0 0 7px' }}>{ORG.name}</h2>
        <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:T.t3 }}>
          <Avatar name="María López" src={USER.avatar} size={22}/> Invitada por <b style={{ color:T.t2, fontWeight:600 }}>María López</b>
        </div>
      </div>
      {expired ? <Badge tone="neutral" dot>Expirada</Badge> : <Badge tone="warn" dot>Pendiente</Badge>}
    </div>

    {expired ? (
      <div style={{ padding:'0 26px 24px' }}>
        <Notice tone="warn" icon={IconAlert} title="Esta invitación ya no está disponible">
          La invitación expiró. Pide al administrador de {ORG.short} que te envíe una nueva.
        </Notice>
        <div style={{ marginTop:16, display:'flex', justifyContent:'flex-end' }}>
          <Btn variant="sec" icon={IconMail}>Solicitar nueva invitación</Btn>
        </div>
      </div>
    ) : (
      <>
        <div style={{ padding:'0 26px' }}>
          <div style={{ background:T.bg, borderRadius:12, padding:'13px 15px', display:'flex', gap:22, flexWrap:'wrap' }}>
            <div><div style={{ fontSize:11, color:T.t4, marginBottom:2 }}>Rol</div><div style={{ fontSize:13, fontWeight:600, color:T.ink }}>Miembro</div></div>
            <div><div style={{ fontSize:11, color:T.t4, marginBottom:2 }}>Al aceptar podrás</div><div style={{ fontSize:13, fontWeight:600, color:T.ink }}>Reservar a nombre de la empresa</div></div>
            <div><div style={{ fontSize:11, color:T.t4, marginBottom:2 }}>Vence</div><div style={{ fontSize:13, fontWeight:600, color:T.warn }}>en 5 días</div></div>
          </div>
        </div>
        <div style={{ padding:'20px 26px 24px', display:'flex', gap:11, justifyContent:'flex-end' }}>
          <Btn variant="danger" icon={IconX}>Rechazar</Btn>
          <Btn variant="pri" icon={IconCheck}>Aceptar invitación</Btn>
        </div>
      </>
    )}
  </div>
);

// Confirmación al aceptar
const AcceptedCard = () => (
  <>
    <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:18, boxShadow:'0 1px 6px rgba(0,0,0,.05)', padding:'34px 30px 28px', textAlign:'center' }}>
      <div style={{ width:66, height:66, borderRadius:'50%', background:T.okBg, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
        <IconCheck size={32} color={T.ok}/>
      </div>
      <h2 style={{ fontSize:22, fontWeight:700, color:T.ink, margin:'0 0 8px' }}>Te uniste a {ORG.short}</h2>
      <p style={{ fontSize:14, color:T.t3, margin:'0 auto', maxWidth:380, lineHeight:1.55 }}>
        Ya eres miembro de <b style={{ color:T.t2 }}>{ORG.name}</b>. El selector de contexto, arriba a la derecha, ahora te deja operar en su nombre.
      </p>
      <div style={{ margin:'22px auto 0', maxWidth:360, padding:'14px 16px', background:T.bg, border:`1px solid ${T.line}`, borderRadius:13, display:'flex', alignItems:'center', gap:13, textAlign:'left' }}>
        <OrgMark size={42} radius={11}/>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontSize:13.5, fontWeight:600, color:T.ink }}>{ORG.name}</div>
          <div style={{ fontSize:12, color:T.t3 }}>Rol: Miembro</div>
        </div>
        <Badge tone="ok" dot>Unido</Badge>
      </div>
      <div style={{ marginTop:22, display:'flex', gap:11, justifyContent:'center', flexWrap:'wrap' }}>
        <Btn variant="sec">Seguir en personal</Btn>
        <Btn variant="pri" iconRight={IconArrowRight}>Operar como {ORG.short}</Btn>
      </div>
    </div>
  </>
);

// Bandeja vacía tras rechazar
const EmptyInbox = () => (
  <div style={{ background:'#fff', border:`1px dashed ${T.line2}`, borderRadius:18, padding:'56px 30px', textAlign:'center' }}>
    <div style={{ width:60, height:60, borderRadius:'50%', background:T.hair, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px' }}>
      <IconMail size={26} color={T.t4}/>
    </div>
    <h3 style={{ fontSize:17, fontWeight:600, color:T.ink, margin:'0 0 7px' }}>No tienes invitaciones pendientes</h3>
    <p style={{ fontSize:13.5, color:T.t3, margin:'0 auto', maxWidth:340, lineHeight:1.5 }}>
      Rechazaste la invitación. No hubo ningún cambio en tu cuenta y seguirás operando en modo personal.
    </p>
  </div>
);

Object.assign(window, { BandejaInvitado });
