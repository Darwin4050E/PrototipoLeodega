// Leodeguita — Módulo 9 · pantallas del gestor + secundarias + confirmación

// Indicador de estado refinado (punto con halo + texto), en lugar de pill genérico
const LG_STAT_C = { ok:L.ok, warn:L.warn, info:L.info, neutral:L.t4 };
const LG_STAT_BG = { ok:L.okBg, warn:L.warnBg, info:L.infoBg, neutral:L.hair };
const LgStat = ({ tone='neutral', children, style={} }) => {
  const c = LG_STAT_C[tone]||L.t4, bg = LG_STAT_BG[tone]||L.hair;
  return <span style={{ display:'inline-flex', alignItems:'center', gap:8, fontSize:11.5, fontWeight:600, color:c, letterSpacing:'.01em', ...style }}>
    <span style={{ width:7, height:7, borderRadius:'50%', background:c, boxShadow:`0 0 0 3px ${bg}`, flexShrink:0 }}/>{children}
  </span>;
};

// ── Gestor: Mis bodegas ───────────────────────────────────────────────────────
const LgMisBodegas = ({ bodegas, onPublicar }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:L.bg }}>
    <div style={{ background:'#fff', borderBottom:`1px solid ${L.line}`, flexShrink:0 }}>
      <LHeader title="Mis bodegas" sub={`${bodegas.length} espacios publicados`}
        right={<img src={LG_USER.avatar} alt="" style={{ width:38, height:38, borderRadius:'50%', objectFit:'cover' }}/>}/>
    </div>
    <div style={{ flex:1, overflowY:'auto', padding:'8px 20px 20px' }}>
      <div style={{ display:'flex', flexDirection:'column' }}>
        {bodegas.map(b=>{
          const st = LG_STATUS[b.status];
          const locked = b.reservas>0;
          const ghost = { width:36, height:36, borderRadius:9, border:'none', background:'none', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 };
          return (
            <div key={b.id} style={{ display:'flex', alignItems:'center', gap:14, padding:'14px 2px', borderBottom:`1px solid ${L.hair}` }}>
              <LImg src={b.image} alt={b.title} style={{ width:56, height:56, borderRadius:13, objectFit:'cover', flexShrink:0 }}/>
              <div style={{ flex:1, minWidth:0 }}>
                <h3 style={{ fontSize:14.5, fontWeight:600, color:L.ink, margin:0, lineHeight:1.25, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{b.title}</h3>
                <div style={{ fontSize:12, color:L.t3, margin:'3px 0 7px' }}>{b.city} · {b.cap} m² · ${b.price}/mes</div>
                <LgStat tone={st.tone}>{st.label}</LgStat>
              </div>
              <div style={{ display:'flex', gap:2, flexShrink:0 }}>
                <button title="Editar" style={{ ...ghost, cursor:'pointer' }}><IconEdit size={16} color={L.t3}/></button>
                <button title={locked?'Tiene reservas activas':'Eliminar'} disabled={locked} style={{ ...ghost, cursor: locked?'not-allowed':'pointer' }}>
                  {locked ? <IconLock size={15} color={L.t4}/> : <IconTrash size={15} color={L.err}/>}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    <div style={{ position:'absolute', right:18, bottom:96, zIndex:5 }}>
      <button onClick={onPublicar} style={{ height:54, borderRadius:27, border:'none', background:L.primary, color:'#fff', cursor:'pointer', display:'flex', alignItems:'center', gap:9, padding:'0 22px', fontSize:14.5, fontWeight:600, fontFamily:"'Poppins',sans-serif", boxShadow:'0 8px 22px rgba(117,81,233,.42)' }}>
        <IconPlus size={20} color="#fff"/> Publicar
      </button>
    </div>
  </div>
);

// ── Gestor: Publicar espacio (pocos pasos) ────────────────────────────────────
const LgPublicar = ({ onCancel, onDone }) => {
  const [step, setStep] = React.useState(0);
  const [data, setData] = React.useState({ nombre:'', ciudad:'Guayaquil', cap:'', price:'', permiso:false });
  const total = 3;
  const set = (k,v)=>setData(d=>({...d,[k]:v}));
  const canNext = step===0 ? (data.nombre && data.cap) : step===1 ? true : !!data.permiso;

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff' }}>
      <div style={{ flexShrink:0, padding:'50px 20px 12px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <button onClick={step===0?onCancel:()=>setStep(step-1)} style={{ width:38, height:38, borderRadius:11, border:`1px solid ${L.line}`, background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><IconArrowLeft size={18} color={L.t2}/></button>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:11.5, color:L.t4, fontWeight:600 }}>Paso {step+1} de {total}</div>
            <h1 style={{ fontSize:18, fontWeight:700, color:L.ink, margin:'1px 0 0', letterSpacing:'-.01em' }}>
              {['Datos del espacio','Fotos','Tarifa y permiso'][step]}
            </h1>
          </div>
        </div>
        <div style={{ display:'flex', gap:6, marginTop:14 }}>
          {[0,1,2].map(i=><div key={i} style={{ flex:1, height:4, borderRadius:3, background: i<=step?L.primary:L.line }}/>)}
        </div>
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'16px 22px 20px' }}>
        {step===0 && (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <LField label="Nombre del espacio" value={data.nombre} onChange={e=>set('nombre',e.target.value)} placeholder="Ej. Bodega Sur Km 16"/>
            <LField label="Ciudad / sector" value={data.ciudad} onChange={e=>set('ciudad',e.target.value)} placeholder="Guayaquil" icon={IconMapPin}/>
            <LField label="Capacidad (m²)" type="number" value={data.cap} onChange={e=>set('cap',e.target.value)} placeholder="340"/>
          </div>
        )}
        {step===1 && (
          <div>
            <p style={{ fontSize:13, color:L.t3, margin:'0 0 14px', lineHeight:1.5 }}>Sube fotos reales del espacio. La primera será la portada.</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:11 }}>
              {[0,1,2,3].map(i=>(
                <div key={i} style={{ aspectRatio:'1', borderRadius:14, border:`1.5px dashed ${L.line2}`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:7, color:L.t4, cursor:'pointer', background:L.bg }}>
                  <IconImage size={22} color={L.t4}/>
                  <span style={{ fontSize:11.5, fontWeight:500 }}>{i===0?'Portada':'Añadir foto'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {step===2 && (
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <LField label="Tarifa mensual (USD)" type="number" value={data.price} onChange={e=>set('price',e.target.value)} placeholder="610" icon={IconDollarSign}/>
            <div>
              <label style={{ display:'block', fontSize:13, color:L.t2, fontWeight:500, marginBottom:7 }}>Permiso del cuerpo de bomberos</label>
              <button onClick={()=>set('permiso',!data.permiso)} style={{ width:'100%', display:'flex', alignItems:'center', gap:12, padding:'14px 15px', border:`1.5px ${data.permiso?'solid':'dashed'} ${data.permiso?L.primary:L.line2}`, borderRadius:13, background: data.permiso?L.soft:'#fff', cursor:'pointer', fontFamily:"'Poppins',sans-serif", textAlign:'left' }}>
                {data.permiso ? <IconCheck size={20} color={L.primary}/> : <IconUpload size={20} color={L.t4}/>}
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13.5, fontWeight:600, color: data.permiso?L.primary:L.t2 }}>{data.permiso?'permiso-bomberos.pdf':'Subir documento'}</div>
                  <div style={{ fontSize:11.5, color:L.t4 }}>{data.permiso?'Listo para enviar':'PDF o imagen · obligatorio'}</div>
                </div>
              </button>
            </div>
            <div style={{ display:'flex', gap:10, background:L.warnBg, border:`1px solid #F4E3A0`, borderRadius:12, padding:'12px 14px' }}>
              <IconAlert size={16} color={L.warn}/>
              <p style={{ fontSize:12, color:L.t2, margin:0, lineHeight:1.5 }}>Al publicar, tu espacio queda <b>pendiente de verificación</b> del administrador antes de aparecer en el catálogo.</p>
            </div>
          </div>
        )}
      </div>

      <div style={{ flexShrink:0, borderTop:`1px solid ${L.line}`, padding:'12px 20px 30px' }}>
        {step<total-1
          ? <LBtn variant="pri" iconRight={IconArrowRight} disabled={!canNext} style={{ opacity:canNext?1:0.5 }} onClick={()=>canNext&&setStep(step+1)}>Continuar</LBtn>
          : <LBtn variant="pri" icon={IconCheck} disabled={!canNext} style={{ opacity:canNext?1:0.5 }} onClick={()=>canNext&&onDone(data)}>Publicar espacio</LBtn>}
      </div>
    </div>
  );
};

// ── Confirmación: pendiente de verificación ───────────────────────────────────
const LgPublicadoOk = ({ data, onDone }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff', padding:'0 26px 30px' }}>
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center' }}>
      <div style={{ width:78, height:78, borderRadius:'50%', background:L.warnBg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:22 }}><IconClock size={36} color={L.warn}/></div>
      <h1 style={{ fontSize:22, fontWeight:700, color:L.ink, margin:'0 0 10px', letterSpacing:'-.01em' }}>Tu espacio quedó pendiente de verificación</h1>
      <p style={{ fontSize:14, color:L.t3, margin:'0 auto', maxWidth:300, lineHeight:1.55 }}>El administrador revisará las fotos, la información y el permiso de bomberos. Te avisaremos cuando <b style={{ color:L.t2 }}>{data.nombre||'tu espacio'}</b> sea aprobado.</p>
      <div style={{ marginTop:20 }}><LgStat tone="warn">Pendiente de verificación</LgStat></div>
    </div>
    <LBtn variant="pri" onClick={onDone}>Ir a mis bodegas</LBtn>
  </div>
);

// ── Confirmación de reserva (cliente) ─────────────────────────────────────────
const LgReservaOk = ({ space, empresa, onDone }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff', padding:'0 26px 30px' }}>
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center' }}>
      <div style={{ width:78, height:78, borderRadius:'50%', background:L.okBg, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:22 }}><IconCheck size={38} color={L.ok}/></div>
      <h1 style={{ fontSize:22, fontWeight:700, color:L.ink, margin:'0 0 10px', letterSpacing:'-.01em' }}>¡Reserva confirmada!</h1>
      <p style={{ fontSize:14, color:L.t3, margin:'0 auto', maxWidth:300, lineHeight:1.55 }}>Reservaste <b style={{ color:L.t2 }}>{space.title}</b> al instante.{empresa && !empresa.personal && <> Quedó a nombre de <b style={{ color:L.t2 }}>{empresa.name}</b>.</>}</p>
      <div style={{ marginTop:22, width:'100%', border:`1px solid ${L.line}`, borderRadius:14, padding:'14px 16px', textAlign:'left', display:'flex', gap:12, alignItems:'center' }}>
        <LImg src={space.image} alt="" style={{ width:46, height:46, borderRadius:10, objectFit:'cover' }}/>
        <div style={{ flex:1 }}><div style={{ fontSize:13.5, fontWeight:600, color:L.ink }}>${space.price}/mes</div><div style={{ fontSize:12, color:L.t3 }}>Reserva #LE-2026-0481 · PAGADO</div></div>
        <LgStat tone="ok">Activa</LgStat>
      </div>
    </div>
    <LBtn variant="pri" onClick={onDone}>Ver mis reservas</LBtn>
  </div>
);

// ── Secundarias (bottom nav) ──────────────────────────────────────────────────
const LgPlaceholder = ({ title, sub, icon:Icon }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:L.bg }}>
    <div style={{ background:'#fff', borderBottom:`1px solid ${L.line}`, flexShrink:0 }}><LHeader title={title}/></div>
    <div style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:'0 36px' }}>
      <div style={{ width:62, height:62, borderRadius:16, background:'#fff', border:`1px solid ${L.line}`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}><Icon size={26} color={L.t4}/></div>
      <p style={{ fontSize:13.5, color:L.t3, margin:0, lineHeight:1.5 }}>{sub}</p>
    </div>
  </div>
);

const LgReservas = ({ role, live }) => {
  const fmt = (s) => s; // ya vienen formateadas
  let active, finished;
  if (role==='gestor') {
    active = LG_RES_GESTOR.filter(r=>r.status==='active');
    finished = LG_RES_GESTOR.filter(r=>r.status==='finished');
  } else {
    const base = [...LG_RES_CLIENTE];
    if (live) base.unshift({ id:'live', title:live.title, image:live.image, start:'hoy', end:'+3 meses', price:live.price, status:'active' });
    active = base.filter(r=>r.status==='active');
    finished = base.filter(r=>r.status==='finished');
  }
  const Row = ({ r }) => (
    <div style={{ display:'flex', gap:12, alignItems:'center', padding:'12px 0', borderBottom:`1px solid ${L.hair}` }}>
      <LImg src={r.image} alt="" style={{ width:60, height:60, borderRadius:12, objectFit:'cover', flexShrink:0 }}/>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:14, fontWeight:600, color:L.ink, lineHeight:1.25 }}>{role==='gestor'?r.bodega:r.title}</div>
        <div style={{ fontSize:11.5, color:L.t3, margin:'3px 0 6px' }}>{role==='gestor' && <span style={{ color:L.t2 }}>{r.cliente} · </span>}{r.start} — {r.end}</div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:8 }}>
          <span style={{ fontSize:13, fontWeight:600, color:L.ink }}>${r.price}<span style={{ fontWeight:400, color:L.t3, fontSize:11.5 }}>/mes</span></span>
          <LgStat tone={r.status==='active'?'ok':'neutral'}>{r.status==='active'?'Activa':'Finalizada'}</LgStat>
        </div>
      </div>
    </div>
  );
  const empty = active.length===0 && finished.length===0;
  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:L.bg }}>
      <div style={{ background:'#fff', borderBottom:`1px solid ${L.line}`, flexShrink:0 }}>
        <LHeader title="Reservas" sub={role==='gestor'?'Reservas de tus bodegas':'Tus arriendos'}/>
      </div>
      <div style={{ flex:1, overflowY:'auto', padding:'4px 20px 20px' }}>
        {empty ? (
          <div style={{ textAlign:'center', color:L.t4, fontSize:13.5, padding:'60px 30px', lineHeight:1.5 }}>Aún no tienes reservas. Explora espacios y reserva al instante.</div>
        ) : (
          <>
            {active.length>0 && <>
              <div style={{ fontSize:11, fontWeight:700, color:L.t4, textTransform:'uppercase', letterSpacing:'.06em', padding:'16px 0 2px' }}>Activas · {active.length}</div>
              <div style={{ background:'#fff', border:`1px solid ${L.line}`, borderRadius:16, padding:'2px 16px', marginTop:8 }}>{active.map(r=><Row key={r.id} r={r}/>)}</div>
            </>}
            {finished.length>0 && <>
              <div style={{ fontSize:11, fontWeight:700, color:L.t4, textTransform:'uppercase', letterSpacing:'.06em', padding:'20px 0 2px' }}>Finalizadas · {finished.length}</div>
              <div style={{ background:'#fff', border:`1px solid ${L.line}`, borderRadius:16, padding:'2px 16px', marginTop:8 }}>{finished.map(r=><Row key={r.id} r={r}/>)}</div>
            </>}
          </>
        )}
      </div>
    </div>
  );
};

// ── Mensajería: bandeja + hilo ────────────────────────────────────────────────
const LgAvatarC = ({ name, size=46 }) => {
  const pal=['#7551E9','#0F766E','#CA8A04','#3B82F6','#DB2777','#475569'];
  let h=0; for(let i=0;i<name.length;i++) h=(h*31+name.charCodeAt(i))>>>0; const c=pal[h%pal.length];
  return <div style={{ width:size, height:size, borderRadius:'50%', background:c+'24', color:c, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, fontSize:Math.round(size*0.36), flexShrink:0 }}>{name.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase()}</div>;
};

const LgMensajes = ({ role }) => {
  const chats = LG_CHATS[role] || [];
  const [open, setOpen] = React.useState(null);
  const chat = chats.find(c=>c.id===open);

  if (chat) {
    return (
      <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff' }}>
        <div style={{ flexShrink:0, padding:'50px 16px 12px', borderBottom:`1px solid ${L.line}`, display:'flex', alignItems:'center', gap:11, background:'#fff' }}>
          <button onClick={()=>setOpen(null)} style={{ width:36, height:36, borderRadius:11, border:`1px solid ${L.line}`, background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><IconArrowLeft size={17} color={L.t2}/></button>
          <LgAvatarC name={chat.name} size={38}/>
          <div style={{ minWidth:0 }}>
            <div style={{ fontSize:14.5, fontWeight:600, color:L.ink, lineHeight:1.15 }}>{chat.name}</div>
            <div style={{ fontSize:11.5, color:L.t3 }}>{chat.role}</div>
          </div>
        </div>
        <div style={{ flex:1, overflowY:'auto', padding:'18px 18px', display:'flex', flexDirection:'column', gap:10, background:L.bg }}>
          {chat.msgs.map((m,i)=>(
            <div key={i} style={{ alignSelf: m.f==='me'?'flex-end':'flex-start', maxWidth:'78%' }}>
              <div style={{ padding:'10px 13px', borderRadius:16, fontSize:13.5, lineHeight:1.45,
                background: m.f==='me'?L.primary:'#fff', color: m.f==='me'?'#fff':L.ink,
                borderBottomRightRadius: m.f==='me'?5:16, borderBottomLeftRadius: m.f==='me'?16:5,
                border: m.f==='me'?'none':`1px solid ${L.line}` }}>{m.t}</div>
              <div style={{ fontSize:10, color:L.t4, marginTop:3, textAlign: m.f==='me'?'right':'left' }}>{m.time}</div>
            </div>
          ))}
        </div>
        {chat.finished ? (
          <div style={{ flexShrink:0, padding:'14px 18px 30px', borderTop:`1px solid ${L.line}`, background:'#fff' }}>
            <div style={{ display:'flex', gap:9, alignItems:'center', justifyContent:'center', color:L.t4, fontSize:12, textAlign:'center', lineHeight:1.4 }}>
              <IconLock size={14} color={L.t4}/> Este chat no está disponible porque el arrendamiento finalizó.
            </div>
          </div>
        ) : (
          <div style={{ flexShrink:0, padding:'10px 14px 28px', borderTop:`1px solid ${L.line}`, background:'#fff', display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ flex:1, background:L.bg, border:`1px solid ${L.line}`, borderRadius:22, padding:'10px 16px', fontSize:13.5, color:L.t4 }}>Escribe un mensaje…</div>
            <button style={{ width:42, height:42, borderRadius:'50%', border:'none', background:L.primary, cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><IconSend size={18} color="#fff"/></button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff' }}>
      <div style={{ borderBottom:`1px solid ${L.line}`, flexShrink:0 }}><LHeader title="Mensajes" sub={`${chats.reduce((n,c)=>n+(c.unread?1:0),0)} sin leer`}/></div>
      <div style={{ flex:1, overflowY:'auto' }}>
        {chats.map(c=>(
          <button key={c.id} onClick={()=>setOpen(c.id)} style={{ display:'flex', alignItems:'center', gap:13, width:'100%', padding:'14px 20px', border:'none', borderBottom:`1px solid ${L.hair}`, background:'#fff', cursor:'pointer', textAlign:'left', fontFamily:"'Poppins',sans-serif" }}>
            <LgAvatarC name={c.name}/>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', gap:8, alignItems:'baseline' }}>
                <span style={{ fontSize:14.5, fontWeight:600, color:L.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.name}</span>
                <span style={{ fontSize:11, color: c.unread?L.primary:L.t4, fontWeight: c.unread?600:400, flexShrink:0 }}>{c.time}</span>
              </div>
              <div style={{ fontSize:11, color:L.t4, margin:'1px 0 3px' }}>{c.role}</div>
              <div style={{ display:'flex', justifyContent:'space-between', gap:8, alignItems:'center' }}>
                <span style={{ fontSize:12.5, color: c.unread?L.t2:L.t3, fontWeight: c.unread?500:400, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.last}</span>
                {c.unread>0 && <span style={{ flexShrink:0, minWidth:18, height:18, borderRadius:9, background:L.primary, color:'#fff', fontSize:11, fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 5px' }}>{c.unread}</span>}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { LgMisBodegas, LgPublicar, LgPublicadoOk, LgReservaOk, LgPlaceholder, LgReservas, LgMensajes });
