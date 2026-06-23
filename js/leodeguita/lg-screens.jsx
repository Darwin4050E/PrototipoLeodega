// Leodeguita — Módulo 9 · pantallas del cliente

// ── Login ─────────────────────────────────────────────────────────────────────
const LgLogin = ({ role, onLogin }) => {
  const [email, setEmail] = React.useState('maria.lopez@gmail.com');
  const [pass, setPass] = React.useState('••••••••');
  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff' }}>
      <div style={{ flex:1, overflowY:'auto', padding:'54px 26px 24px', display:'flex', flexDirection:'column' }}>
        <div style={{ marginTop:24, marginBottom:34 }}>
          <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:36 }}/>
          <div style={{ fontSize:11.5, color:L.t4, letterSpacing:'.16em', textTransform:'uppercase', fontWeight:600, marginTop:13 }}>App móvil · Leodeguita</div>
          <h1 style={{ fontSize:28, fontWeight:700, color:L.ink, margin:'24px 0 6px', letterSpacing:'-.02em' }}>Inicia sesión</h1>
          <p style={{ fontSize:13.5, color:L.t3, margin:0, lineHeight:1.5 }}>Usa las <b style={{ color:L.t2 }}>mismas credenciales</b> que en la web de Leodega.</p>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <LField label="Correo" value={email} onChange={e=>setEmail(e.target.value)} placeholder="tucorreo@email.com" icon={IconMail}/>
          <LField label="Contraseña" type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" icon={IconLock}/>
          <div style={{ textAlign:'right' }}><button style={{ border:'none', background:'none', color:L.primary, fontSize:12.5, fontWeight:500, cursor:'pointer', fontFamily:"'Poppins',sans-serif" }}>¿Olvidaste tu contraseña?</button></div>
        </div>

        <div style={{ marginTop:'auto', paddingTop:24, display:'flex', flexDirection:'column', gap:14 }}>
          <LBtn variant="pri" iconRight={IconArrowRight} onClick={onLogin}>Ingresar como {role==='gestor'?'gestor':'cliente'}</LBtn>
          <p style={{ textAlign:'center', fontSize:12.5, color:L.t4, margin:0 }}>¿No tienes cuenta? <span style={{ color:L.primary, fontWeight:600 }}>Regístrate en la web</span></p>
        </div>
      </div>
    </div>
  );
};

// ── Selector de empresa (solo si pertenece a más de una) ──────────────────────
const LgSelectorEmpresa = ({ onPick }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff' }}>
    <div style={{ padding:'54px 26px 10px', flexShrink:0 }}>
      <img src="img/LOGO_H_1.png" alt="Leodega" style={{ height:32 }}/>
      <h1 style={{ fontSize:24, fontWeight:700, color:L.ink, margin:'22px 0 6px', letterSpacing:'-.02em' }}>¿Cómo quieres operar?</h1>
      <p style={{ fontSize:13.5, color:L.t3, margin:0, lineHeight:1.5 }}>Perteneces a varias organizaciones. Elige con cuál entrar; podrás cambiar luego.</p>
    </div>
    <div style={{ flex:1, overflowY:'auto', padding:'18px 20px 28px', display:'flex', flexDirection:'column', gap:11 }}>
      {LG_EMPRESAS.map(e=>(
        <button key={e.id} onClick={()=>onPick(e)} style={{ display:'flex', alignItems:'center', gap:13, padding:'14px 15px', border:`1px solid ${L.line}`, borderRadius:15, background:'#fff', cursor:'pointer', textAlign:'left', fontFamily:"'Poppins',sans-serif" }}>
          {e.personal ? <img src={LG_USER.avatar} alt="" style={{ width:42, height:42, borderRadius:'50%', objectFit:'cover' }}/> : <LMark initials={e.initials}/>}
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontSize:14.5, fontWeight:600, color:L.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{e.name}</div>
            <div style={{ fontSize:12, color:L.t3 }}>{e.sub}</div>
          </div>
          <IconChevronRight size={18} color={L.t4}/>
        </button>
      ))}
    </div>
  </div>
);

// ── Explorar espacios ─────────────────────────────────────────────────────────
const LgExplorar = ({ empresa, onOpen }) => {
  const [filter, setFilter] = React.useState('todos');
  const chips = [{k:'todos',l:'Todos'},{k:'guayaquil',l:'Guayaquil'},{k:'grande',l:'+300 m²'},{k:'mini',l:'Mini storage'}];
  const list = LG_SPACES.filter(s=>{
    if(filter==='guayaquil') return s.city==='Guayaquil';
    if(filter==='grande') return s.cap>=300;
    if(filter==='mini') return s.type==='Mini Storage';
    return true;
  });
  return (
    <div style={{ height:'100%', display:'flex', flexDirection:'column', background:L.bg }}>
      <div style={{ background:'#fff', borderBottom:`1px solid ${L.line}`, flexShrink:0 }}>
        <LHeader title="Explorar" sub={empresa && !empresa.personal ? `Reservando como ${empresa.initials}` : 'Espacios disponibles'}
          right={<img src={LG_USER.avatar} alt="" style={{ width:38, height:38, borderRadius:'50%', objectFit:'cover' }}/>}/>
        <div style={{ padding:'0 20px 12px' }}>
          <LField value={''} onChange={()=>{}} placeholder="Buscar por ciudad o sector…" icon={IconSearch}/>
        </div>
        <div style={{ display:'flex', gap:8, overflowX:'auto', padding:'0 20px 14px' }}>
          {chips.map(c=>(
            <button key={c.k} onClick={()=>setFilter(c.k)} style={{ flexShrink:0, border:`1px solid ${filter===c.k?L.primary:L.line2}`, background: filter===c.k?L.soft:'#fff', color: filter===c.k?L.primary:L.t2, borderRadius:20, padding:'7px 14px', fontSize:12.5, fontWeight:600, cursor:'pointer', fontFamily:"'Poppins',sans-serif" }}>{c.l}</button>
          ))}
        </div>
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'16px 20px 20px', display:'flex', flexDirection:'column', gap:15 }}>
        {empresa && !empresa.personal && (
          <div style={{ display:'flex', alignItems:'center', gap:9, background:L.soft, border:`1px solid ${L.p100}`, borderRadius:12, padding:'10px 13px' }}>
            <IconBuilding size={15} color={L.primary}/>
            <span style={{ fontSize:12, color:L.primaryStrong, lineHeight:1.4 }}>Lo que reserves quedará a nombre de <b>{empresa.name}</b>.</span>
          </div>
        )}
        {list.map(s=>(
          <button key={s.id} onClick={()=>onOpen(s)} style={{ border:`1px solid ${L.line}`, borderRadius:18, overflow:'hidden', background:'#fff', cursor:'pointer', padding:0, textAlign:'left', fontFamily:"'Poppins',sans-serif", boxShadow:'0 1px 4px rgba(0,0,0,.04)' }}>
            <div style={{ position:'relative', height:168 }}>
              <LImg src={s.image} alt={s.title} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
              <span style={{ position:'absolute', top:12, left:12, background:'rgba(17,24,39,.78)', color:'#fff', fontSize:11, fontWeight:600, padding:'4px 10px', borderRadius:20, backdropFilter:'blur(4px)' }}>{s.type}</span>
              <span style={{ position:'absolute', top:10, right:10, width:34, height:34, borderRadius:'50%', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 1px 4px rgba(0,0,0,.18)' }}><IconHeart size={16} color={L.t4}/></span>
            </div>
            <div style={{ padding:'13px 15px 15px' }}>
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:10 }}>
                <h3 style={{ fontSize:15.5, fontWeight:600, color:L.ink, margin:0, lineHeight:1.25 }}>{s.title}</h3>
                <LStars rating={s.rating}/>
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:6, color:L.t3, fontSize:12.5, margin:'5px 0 12px' }}>
                <IconMapPin size={13} color={L.t4}/> {s.sector}, {s.city} · {s.cap} m²
              </div>
              <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between' }}>
                <div><span style={{ fontSize:19, fontWeight:700, color:L.ink }}>${s.price}</span><span style={{ fontSize:12.5, color:L.t3 }}> /mes</span></div>
                <span style={{ display:'inline-flex', alignItems:'center', gap:5, color:L.primary, fontSize:13, fontWeight:600 }}>Ver detalle <IconChevronRight size={15} color={L.primary}/></span>
              </div>
            </div>
          </button>
        ))}
        {list.length===0 && <div style={{ textAlign:'center', color:L.t4, fontSize:13, padding:'40px 0' }}>No hay espacios con ese filtro.</div>}
      </div>
    </div>
  );
};

// ── Detalle de un espacio ─────────────────────────────────────────────────────
const LgDetalle = ({ space, empresa, onBack, onReserve }) => (
  <div style={{ height:'100%', display:'flex', flexDirection:'column', background:'#fff' }}>
    <div style={{ flex:1, overflowY:'auto' }}>
      <div style={{ position:'relative', height:280 }}>
        <LImg src={space.image} alt={space.title} style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
        <button onClick={onBack} style={{ position:'absolute', top:54, left:16, width:40, height:40, borderRadius:'50%', border:'none', background:'rgba(255,255,255,0.92)', backdropFilter:'blur(6px)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 8px rgba(0,0,0,.18)' }}><IconArrowLeft size={19} color={L.ink}/></button>
        <button style={{ position:'absolute', top:54, right:16, width:40, height:40, borderRadius:'50%', border:'none', background:'rgba(255,255,255,0.92)', backdropFilter:'blur(6px)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 8px rgba(0,0,0,.18)' }}><IconHeart size={18} color={L.t3}/></button>
        <span style={{ position:'absolute', bottom:14, left:16, background:'rgba(17,24,39,.78)', color:'#fff', fontSize:11.5, fontWeight:600, padding:'5px 11px', borderRadius:20, backdropFilter:'blur(4px)' }}>{space.type}</span>
      </div>

      <div style={{ padding:'18px 22px 16px' }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:12 }}>
          <h1 style={{ fontSize:21, fontWeight:700, color:L.ink, margin:0, lineHeight:1.2, letterSpacing:'-.01em' }}>{space.title}</h1>
          <LStars rating={space.rating} size={14}/>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:6, color:L.t3, fontSize:13, marginTop:6 }}>
          <IconMapPin size={14} color={L.t4}/> {space.sector}, {space.city}
        </div>

        <div style={{ display:'flex', gap:10, margin:'16px 0' }}>
          {[{i:IconMaximize,l:'Capacidad',v:space.cap+' m²'},{i:IconStar,l:'Reseñas',v:space.reviews},{i:IconCheck,l:'Disponible',v:'Ahora'}].map((x,i)=>(
            <div key={i} style={{ flex:1, border:`1px solid ${L.line}`, borderRadius:13, padding:'12px 10px', textAlign:'center' }}>
              <x.i size={17} color={L.primary}/>
              <div style={{ fontSize:13.5, fontWeight:600, color:L.ink, marginTop:6 }}>{x.v}</div>
              <div style={{ fontSize:10.5, color:L.t4, marginTop:1 }}>{x.l}</div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize:14, fontWeight:600, color:L.ink, margin:'4px 0 6px' }}>Descripción</h3>
        <p style={{ fontSize:13.5, color:L.t2, lineHeight:1.6, margin:'0 0 18px' }}>{space.desc}</p>

        <h3 style={{ fontSize:14, fontWeight:600, color:L.ink, margin:'0 0 8px' }}>Ubicación</h3>
        <div style={{ height:130, borderRadius:14, border:`1px solid ${L.line}`, overflow:'hidden', position:'relative', background:'#EAEFF5' }}>
          <div style={{ position:'absolute', inset:0, backgroundImage:`repeating-linear-gradient(0deg, ${L.line} 0 1px, transparent 1px 26px), repeating-linear-gradient(90deg, ${L.line} 0 1px, transparent 1px 26px)` }}/>
          <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-100%)' }}><IconMapPin size={30} color={L.primary}/></div>
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:12, margin:'18px 0 4px', padding:'13px 14px', border:`1px solid ${L.line}`, borderRadius:14 }}>
          <div style={{ width:42, height:42, borderRadius:'50%', background:L.hair, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:600, color:L.t2, fontSize:15 }}>RA</div>
          <div style={{ flex:1 }}><div style={{ fontSize:13.5, fontWeight:600, color:L.ink }}>Roberto Andrade</div><div style={{ fontSize:12, color:L.t3 }}>Gestor · responde en ~2 h</div></div>
          <button style={{ width:40, height:40, borderRadius:11, border:`1px solid ${L.line}`, background:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}><IconMessageCircle size={18} color={L.primary}/></button>
        </div>
      </div>
    </div>

    {/* Barra fija de reserva */}
    <div style={{ flexShrink:0, borderTop:`1px solid ${L.line}`, background:'#fff', padding:'12px 20px 30px', display:'flex', alignItems:'center', gap:14 }}>
      <div><div style={{ fontSize:20, fontWeight:700, color:L.ink, lineHeight:1 }}>${space.price}<span style={{ fontSize:12.5, fontWeight:400, color:L.t3 }}> /mes</span></div>
        {empresa && !empresa.personal && <div style={{ fontSize:10.5, color:L.primary, marginTop:3 }}>A nombre de {empresa.initials}</div>}</div>
      <div style={{ flex:1 }}><LBtn variant="pri" onClick={onReserve}>Reservar al instante</LBtn></div>
    </div>
  </div>
);

Object.assign(window, { LgLogin, LgSelectorEmpresa, LgExplorar, LgDetalle });
