// Leodega — Módulo 4: Mensajería (bandeja simétrica cliente ⇄ gestor)
// Estados: consulta previa (sin compromiso) · reserva activa · reserva finalizada (solo lectura).

const MI_PURPLE = '#7551E9';

// Cada conversación es simétrica: 'cliente' y 'gestor' son los dos extremos.
// La perspectiva activa decide quién es "yo" (mine) y a quién ves en la lista (peer).
const MI_CONVOS = [
  {
    id:1, cliente:'Ana García', gestor:'Andrea Vélez', bodega:'Mini Storage Urdesa', code:null,
    type:'consulta', online:true, time:'10:30',
    msgs:[
      { from:'cliente', text:'¡Hola! Vi tu Mini Storage en Urdesa. ¿Sigue disponible para agosto?', time:'10:24' },
      { from:'gestor',  text:'¡Hola Ana! Sí, está disponible. ¿Cuántos m² necesitas aproximadamente?', time:'10:26' },
      { from:'cliente', text:'Unos 15 m². ¿El acceso es 24/7?', time:'10:29' },
      { from:'gestor',  text:'Correcto, acceso 24/7 con vigilancia. Si te animas puedes reservar al instante desde el catálogo.', time:'10:30' },
    ],
  },
  {
    id:2, cliente:'Juan Martínez', gestor:'Carlos Mora', bodega:'Galpón Logístico Centro', code:'LEO-204815',
    type:'activa', online:true, time:'Ayer',
    msgs:[
      { from:'gestor',  text:'Hola Juan, tu reserva quedó confirmada. ¡Bienvenido!', time:'Lun 09:10' },
      { from:'cliente', text:'Gracias Carlos. ¿A qué hora puedo pasar a dejar la mercadería mañana?', time:'Lun 09:14' },
      { from:'gestor',  text:'Cuando gustes, el portón está operativo de 6am a 10pm.', time:'Ayer 18:02' },
    ],
  },
  {
    id:3, cliente:'María López', gestor:'Paola Ríos', bodega:'Bodega Industrial Vía a Daule', code:'LEO-176044',
    type:'activa', online:false, time:'Mar',
    msgs:[
      { from:'cliente', text:'Hola Paola, ¿la bodega tiene toma de corriente trifásica?', time:'Mar 11:20' },
      { from:'gestor',  text:'Sí María, tiene tablero trifásico en la pared norte.', time:'Mar 11:45' },
    ],
  },
  {
    id:4, cliente:'Luisa Rodríguez', gestor:'Diego Salazar', bodega:'Bodega Parque Industrial', code:'LEO-152910',
    type:'finalizada', online:false, time:'01 ene',
    msgs:[
      { from:'cliente', text:'Diego, muchas gracias por todo durante estos meses.', time:'30 dic 16:00' },
      { from:'gestor',  text:'A ti Luisa, fue un placer. ¡Aquí estaré para tu próxima bodega!', time:'30 dic 16:20' },
      { from:'cliente', text:'Seguro que sí. Ya dejé mi reseña ⭐', time:'31 dic 09:10' },
    ],
  },
];

const MI_TYPE = {
  consulta:   { label:'Consulta previa', bg:'#DBEAFE', color:'#2563EB' },
  activa:     { label:'Reserva activa',  bg:'#EDE9FE', color:'#7551E9' },
  finalizada: { label:'Finalizada',      bg:'#F3F4F6', color:'#6B7280' },
};

const MI_LOCK = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const MensajesInbox = ({ role = 'cliente' }) => {
  const persp = role;                                        // perspectiva fija según el rol
  const [activeId, setActiveId] = React.useState(MI_CONVOS[0].id);
  const [store, setStore]   = React.useState(() => MI_CONVOS.map(c => ({ ...c, msgs:[...c.msgs] })));
  const [draft, setDraft]   = React.useState('');
  const [read, setRead]     = React.useState({});
  const scrollRef = React.useRef(null);

  const peerOf = (c) => persp === 'cliente' ? c.gestor : c.cliente;
  const conv   = store.find(c => c.id === activeId);
  const locked = conv.type === 'finalizada';

  React.useEffect(() => { setRead(r => ({ ...r, [activeId]: true })); }, [activeId]);
  React.useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [activeId, store, persp]);

  const send = () => {
    if (!draft.trim() || locked) return;
    setStore(s => s.map(c => c.id === activeId ? { ...c, msgs:[...c.msgs, { from:persp, text:draft, time:'Ahora' }] } : c));
    setDraft('');
  };

  return (
    <div style={{padding:'24px 28px 0',background:'#F5F6FA',height:'calc(100vh - 68px)',display:'flex',flexDirection:'column'}}>
      <div style={{marginBottom:16}}>
        <h1 style={{fontSize:24,fontWeight:700,color:'#111827',margin:'0 0 3px'}}>Mensajes</h1>
        <p style={{fontSize:13,color:'#6B7280',margin:0}}>Consultas previas y chats de tus reservas.</p>
      </div>

      <div style={{flex:1,display:'flex',background:'white',borderRadius:16,border:'1px solid #E5E7EB',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',overflow:'hidden',minHeight:0,marginBottom:0}}>
        {/* lista de conversaciones */}
        <div style={{width:312,borderRight:'1px solid #E5E7EB',display:'flex',flexDirection:'column',flexShrink:0}} className="hidden md:flex">
          <div style={{padding:'14px 16px',borderBottom:'1px solid #F3F4F6'}}>
            <div style={{position:'relative'}}>
              <span style={{position:'absolute',left:11,top:'50%',transform:'translateY(-50%)',display:'flex'}}><IconSearch size={15} color="#9CA3AF"/></span>
              <input placeholder="Buscar conversación…" style={{width:'100%',padding:'9px 12px 9px 34px',border:'1px solid #E5E7EB',borderRadius:9,fontSize:13,outline:'none',fontFamily:'inherit',background:'#F9FAFB',boxSizing:'border-box'}}/>
            </div>
          </div>
          <div style={{flex:1,overflowY:'auto'}}>
            {store.map(c => {
              const ty = MI_TYPE[c.type];
              const last = c.msgs[c.msgs.length-1];
              const unread = c.type!=='finalizada' && !read[c.id] && c.id!==activeId;
              return (
                <button key={c.id} onClick={()=>setActiveId(c.id)} style={{display:'flex',gap:11,width:'100%',padding:'13px 16px',border:'none',borderBottom:'1px solid #F3F4F6',cursor:'pointer',textAlign:'left',background:c.id===activeId?'#F5F3FF':'white',fontFamily:'inherit'}}>
                  <div style={{position:'relative',flexShrink:0}}>
                    <img src="img/perfil.jpg" alt={peerOf(c)} style={{width:44,height:44,borderRadius:'50%',objectFit:'cover'}}/>
                    {c.online && <span style={{position:'absolute',bottom:1,right:1,width:11,height:11,background:'#16A34A',borderRadius:'50%',border:'2px solid white'}}></span>}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:6}}>
                      <p style={{fontWeight:600,color:'#111827',fontSize:13.5,margin:0,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{peerOf(c)}</p>
                      <span style={{fontSize:11,color:'#9CA3AF',flexShrink:0}}>{c.time}</span>
                    </div>
                    <p style={{fontSize:11.5,color:'#9CA3AF',margin:'1px 0 5px',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{c.bodega}</p>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:6}}>
                      <span style={{fontSize:11,fontWeight:500,color:'#9CA3AF'}}>{ty.label}</span>
                      {unread && <span style={{background:MI_PURPLE,color:'white',fontSize:10,fontWeight:700,minWidth:17,height:17,borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',position:'relative',top:-3}}>1</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* hilo */}
        <div style={{flex:1,display:'flex',flexDirection:'column',minWidth:0}}>
          {/* cabecera del hilo */}
          <div style={{padding:'13px 20px',borderBottom:'1px solid #E5E7EB',display:'flex',alignItems:'center',gap:12}}>
            <img src="img/perfil.jpg" alt={peerOf(conv)} style={{width:40,height:40,borderRadius:'50%',objectFit:'cover'}}/>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                <p style={{fontWeight:600,color:'#111827',fontSize:15,margin:0}}>{peerOf(conv)}</p>
                <span style={{fontSize:11,color:'#9CA3AF'}}>· {persp==='cliente'?'Gestor':'Cliente'}</span>
              </div>
              <p style={{fontSize:12,color:'#6B7280',margin:'1px 0 0',display:'flex',alignItems:'center',gap:6}}>
                {conv.bodega}{conv.code && <span style={{fontFamily:"'JetBrains Mono',monospace",color:'#9CA3AF'}}>· {conv.code}</span>}
              </p>
            </div>
            <span style={{fontSize:11.5,fontWeight:600,color:'#9CA3AF',textTransform:'uppercase',letterSpacing:'.04em',whiteSpace:'nowrap'}}>{MI_TYPE[conv.type].label}</span>
          </div>

          {/* banner por estado */}
          {conv.type==='consulta' && (
            <div style={{padding:'9px 20px',background:'#FAFBFC',borderBottom:'1px solid #F3F4F6',display:'flex',alignItems:'center',gap:8}}>
              <IconMessageCircle size={14} color="#9CA3AF"/>
              <span style={{fontSize:12.5,color:'#6B7280',fontWeight:500}}>Consulta previa — conversación sin compromiso, aún no hay reserva.</span>
            </div>
          )}

          {/* mensajes */}
          <div ref={scrollRef} style={{flex:1,overflowY:'auto',padding:'20px',display:'flex',flexDirection:'column',gap:12,background:'#FAFBFC'}}>
            {conv.msgs.map((m,i)=>{
              const mine = m.from === persp;
              return (
                <div key={i} style={{display:'flex',justifyContent:mine?'flex-end':'flex-start'}}>
                  <div style={{maxWidth:'66%'}}>
                    <div style={{padding:'10px 14px',borderRadius:16,borderBottomRightRadius:mine?4:16,borderBottomLeftRadius:mine?16:4,background:mine?MI_PURPLE:'white',color:mine?'white':'#111827',fontSize:13.5,lineHeight:1.5,boxShadow:'0 1px 2px rgba(0,0,0,0.06)',border:mine?'none':'1px solid #F0F1F3'}}>
                      {m.text}
                    </div>
                    <div style={{fontSize:10.5,color:'#9CA3AF',margin:'4px 6px 0',textAlign:mine?'right':'left'}}>{mine?'Tú':m.from==='gestor'?conv.gestor:conv.cliente} · {m.time}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* composer / aviso */}
          {locked ? (
            <div style={{padding:'16px 20px',borderTop:'1px solid #E5E7EB',background:'#F9FAFB',display:'flex',alignItems:'center',gap:10,justifyContent:'center'}}>
              {MI_LOCK}
              <span style={{fontSize:12.5,color:'#6B7280',textAlign:'center',lineHeight:1.45}}>Este chat no está disponible porque el período de arrendamiento ha finalizado. El historial queda en modo solo lectura.</span>
            </div>
          ) : (
            <div style={{padding:'12px 20px',borderTop:'1px solid #E5E7EB',display:'flex',gap:10,alignItems:'center'}}>
              <input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')send();}}
                placeholder={`Escribe a ${peerOf(conv).split(' ')[0]}…`}
                style={{flex:1,padding:'11px 16px',border:'1px solid #D1D5DB',borderRadius:24,fontSize:13.5,outline:'none',fontFamily:'inherit'}}/>
              <button onClick={send} disabled={!draft.trim()} style={{width:42,height:42,borderRadius:'50%',background:draft.trim()?MI_PURPLE:'#E5E7EB',border:'none',cursor:draft.trim()?'pointer':'not-allowed',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <IconSend size={16} color="white"/>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { MensajesInbox });
