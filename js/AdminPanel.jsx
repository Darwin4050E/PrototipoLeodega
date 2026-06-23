// Leodega — Módulo 6: Panel del Administrador (moderación)
// 1) Dashboard resumen · 2) Bodegas por aprobar (moderación) · 3) Gestión de cuentas
// Regla clave: la aprobación es POR BODEGA y se hace UNA SOLA VEZ (no por cada reserva — instant-book).
// Variaciones UX vía Tweaks: layout de moderación (cola apilada / split master-detail) y flujo de rechazo (modal / en línea).

// ══════════════════════ DATA (Guayaquil · USD) ══════════════════════

const AD_PENDING_INIT = [
  { id:2051, title:'Galpón Logístico Vía a Daule', gestor:'Carlos Mora', gestorEmail:'c.mora@gmail.com',
    direction:'Km 11.5 Vía a Daule', sector:'Pascuales', city:'Guayaquil', size:320, price:780, type:'Bodega independiente',
    submitted:'2026-06-18', desc:'Galpón de gran altura con muelle de carga, piso industrial reforzado y guardianía 24/7. Acceso para tráiler.',
    photos:['img/Bodega1.jpg','img/bodega2.jpg','img/bod1.png','img/bodegaa.webp'],
    permiso:'permiso_bomberos_daule.pdf', permisoOk:true },
  { id:2052, title:'Mini Storage Urdesa Central', gestor:'Lucía Andrade', gestorEmail:'lucia.a@gmail.com',
    direction:'Av. Las Monjas 304', sector:'Urdesa', city:'Guayaquil', size:16, price:155, type:'Mini storage',
    submitted:'2026-06-18', desc:'Módulos climatizados ideales para archivo y mercadería ligera. Acceso con tarjeta 24/7.',
    photos:['img/storage.jpg','img/bod2.png','img/bod3.png'],
    permiso:'permiso_bomberos_urdesa.pdf', permisoOk:true },
  { id:2053, title:'Contenedor Puerto Marítimo', gestor:'Diego Ponce', gestorEmail:'d.ponce@gmail.com',
    direction:'Av. 25 de Julio s/n', sector:'Puerto', city:'Guayaquil', size:30, price:210, type:'Contenedor',
    submitted:'2026-06-17', desc:'Contenedor de 40 pies cerca del terminal portuario. Ideal para tránsito de mercadería.',
    photos:['img/bodega2.jpg','img/bod3.png'],
    permiso:null, permisoOk:false },
  { id:2054, title:'Depósito Ceibos Norte', gestor:'María León', gestorEmail:'maria.leon@gmail.com',
    direction:'Av. del Bombero 1820', sector:'Los Ceibos', city:'Guayaquil', size:48, price:250, type:'Bodega independiente',
    submitted:'2026-06-16', desc:'Local cerrado en planta baja, apto para e-commerce y última milla. Cámaras y alarma.',
    photos:['img/bod1.png','img/Bodega1.jpg','img/storage.jpg'],
    permiso:'permiso_bomberos_ceibos.pdf', permisoOk:true },
  { id:2055, title:'Bodega Samborondón Industrial', gestor:'Andrés Vera', gestorEmail:'a.vera@gmail.com',
    direction:'Km 3 Vía Samborondón', sector:'Samborondón', city:'Guayaquil', size:280, price:690, type:'Bodega independiente',
    submitted:'2026-06-15', desc:'Galpón con oficinas anexas, patio de maniobras y conexión trifásica.',
    photos:['img/bodegaa.webp','img/bod2.png','img/bodega2.jpg','img/bod1.png'],
    permiso:'permiso_bomberos_sambo.pdf', permisoOk:true },
];

const AD_ACCOUNTS_INIT = [
  { id:1, name:'Carlos Mora',      email:'c.mora@gmail.com',     role:'Gestor',  joined:'2025-11-02', bodegas:5, status:'active' },
  { id:2, name:'Ana García',       email:'ana.garcia@gmail.com', role:'Cliente', joined:'2026-01-14', bodegas:0, status:'active' },
  { id:3, name:'Lucía Andrade',    email:'lucia.a@gmail.com',    role:'Gestor',  joined:'2026-02-08', bodegas:2, status:'active' },
  { id:4, name:'Juan Martínez',    email:'j.martinez@gmail.com', role:'Cliente', joined:'2026-02-21', bodegas:0, status:'blocked', blockReason:'Reportes reiterados de incumplimiento de pago.' },
  { id:5, name:'Diego Ponce',      email:'d.ponce@gmail.com',    role:'Gestor',  joined:'2026-03-03', bodegas:1, status:'active' },
  { id:6, name:'María León',       email:'maria.leon@gmail.com', role:'Gestor',  joined:'2026-03-19', bodegas:3, status:'active' },
  { id:7, name:'Pedro Sánchez',    email:'p.sanchez@gmail.com',  role:'Cliente', joined:'2026-04-01', bodegas:0, status:'blocked', blockReason:'Cuenta marcada como sospechosa por seguridad.' },
];

const AD_ACTIVITY = [
  { id:1, who:'Admin Leodega', action:'aprobó', target:'Bodega Industrial Vía Daule', time:'Hace 2 h',  tone:'ok' },
  { id:2, who:'Admin Leodega', action:'rechazó', target:'Galpón Vía Samborondón', time:'Hace 5 h',     tone:'err', note:'Permiso de bomberos vencido' },
  { id:3, who:'Admin Leodega', action:'bloqueó la cuenta', target:'Juan Martínez', time:'Ayer',         tone:'err' },
  { id:4, who:'Admin Leodega', action:'aprobó', target:'Mini Storage Urdesa', time:'Ayer',              tone:'ok' },
];

const AD_REJECT_REASONS = [
  { key:'fotos',   label:'Fotos incorrectas',        hint:'Imágenes borrosas, no corresponden o insuficientes.' },
  { key:'info',    label:'Información incoherente',   hint:'Dimensiones, dirección o tarifa no coinciden.' },
  { key:'permiso', label:'Permiso inválido',         hint:'Permiso de bomberos ausente, ilegible o vencido.' },
  { key:'otro',    label:'Otro motivo',              hint:'Especifica el motivo en el comentario.' },
];

// ══════════════════════ SHARED BITS ══════════════════════

const ADAccountBadge = ({ status }) => {
  const s = status === 'active'
    ? { bg:'#DCFCE7', fg:'#15803D', dot:'#22C55E', label:'Activa' }
    : { bg:'#FEE2E2', fg:'#B91C1C', dot:'#EF4444', label:'Bloqueada' };
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:7,background:s.bg,color:s.fg,padding:'5px 12px',borderRadius:20,fontSize:12,fontWeight:600,whiteSpace:'nowrap'}}>
      <span style={{width:7,height:7,borderRadius:'50%',background:s.dot}}></span>{s.label}
    </span>
  );
};

const ADRoleBadge = ({ role }) => {
  const isGestor = role === 'Gestor';
  return (
    <span style={{display:'inline-flex',alignItems:'center',background:isGestor?'#EDE9FE':'#F1F5F9',color:isGestor?'#6D28D9':'#475569',padding:'3px 10px',borderRadius:7,fontSize:11.5,fontWeight:600}}>{role}</span>
  );
};

// Aviso fijo: la aprobación es por bodega, una sola vez.
const ADOnceBanner = () => (
  <div style={{borderLeft:`2px solid ${PURPLE}`,padding:'2px 0 2px 14px',marginBottom:20}}>
    <p style={{margin:0,fontSize:12.5,color:'#6B7280',lineHeight:1.55}}>
      <strong style={{color:'#3B2A6B',fontWeight:600}}>La verificación es por bodega y se hace una sola vez.</strong> Al aprobar, la bodega queda publicada y reservable al instante — el pago confirma la reserva sin nueva aprobación en cada alquiler.
    </p>
  </div>
);

// Permiso de bomberos: visor / placeholder
const ADPermisoModal = ({ b, onClose }) => (
  <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.6)',zIndex:90,display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
    <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,maxWidth:560,width:'100%',overflow:'hidden',boxShadow:'0 24px 70px rgba(0,0,0,0.35)'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 20px',borderBottom:'1px solid #F3F4F6'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <span style={{width:34,height:34,borderRadius:8,background:'#FEE2E2',display:'flex',alignItems:'center',justifyContent:'center'}}><IconFileText size={17} color="#DC2626"/></span>
          <div>
            <p style={{margin:0,fontSize:14,fontWeight:600,color:'#111827'}}>Permiso de bomberos</p>
            <p style={{margin:'1px 0 0',fontSize:11.5,color:'#9CA3AF'}} className="mono">{b.permiso}</p>
          </div>
        </div>
        <button onClick={onClose} style={{border:'none',background:'#F3F4F6',borderRadius:8,width:32,height:32,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}><IconX size={16} color="#6B7280"/></button>
      </div>
      <div style={{padding:20,background:'#F9FAFB'}}>
        <div style={{aspectRatio:'1 / 1.3',borderRadius:10,border:'1px solid #E5E7EB',background:'repeating-linear-gradient(45deg,#fff,#fff 12px,#F3F4F6 12px,#F3F4F6 24px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:10,maxHeight:'52vh'}}>
          <span style={{width:48,height:48,borderRadius:12,background:'white',border:'1px solid #E5E7EB',display:'flex',alignItems:'center',justifyContent:'center'}}><IconFileText size={22} color="#9CA3AF"/></span>
          <p style={{margin:0,fontSize:12,color:'#6B7280'}} className="mono">vista previa del documento PDF</p>
          <span style={{fontSize:11.5,color:'#16A34A',fontWeight:600,display:'flex',alignItems:'center',gap:5}}><IconCheck size={13} color="#16A34A"/> Documento legible · vigente 2026</span>
        </div>
      </div>
    </div>
  </div>
);

// Lightbox de fotos
const ADLightbox = ({ photos, index, onClose, setIndex }) => (
  <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',zIndex:90,display:'flex',alignItems:'center',justifyContent:'center',padding:24,flexDirection:'column',gap:16}}>
    <img src={photos[index]} alt="foto" onClick={e=>e.stopPropagation()} style={{maxWidth:'min(92vw,900px)',maxHeight:'76vh',borderRadius:12,objectFit:'contain',boxShadow:'0 20px 60px rgba(0,0,0,0.5)'}}/>
    <div onClick={e=>e.stopPropagation()} style={{display:'flex',gap:8}}>
      {photos.map((p,i)=>(
        <button key={i} onClick={()=>setIndex(i)} style={{width:54,height:40,borderRadius:7,overflow:'hidden',border:i===index?`2px solid white`:'2px solid transparent',padding:0,cursor:'pointer',background:'none'}}>
          <img src={p} alt="" style={{width:'100%',height:'100%',objectFit:'cover',opacity:i===index?1:0.55}}/>
        </button>
      ))}
    </div>
  </div>
);

// Toast simple
const ADToast = ({ toast }) => {
  if (!toast) return null;
  const ok = toast.tone !== 'err';
  return (
    <div style={{position:'fixed',bottom:24,left:'50%',transform:'translateX(-50%)',zIndex:100,display:'flex',alignItems:'center',gap:10,background:'#111827',color:'white',padding:'12px 18px',borderRadius:12,boxShadow:'0 12px 40px rgba(0,0,0,0.35)',fontSize:13,fontWeight:500}}>
      <span style={{width:20,height:20,borderRadius:'50%',background:ok?'#22C55E':'#EF4444',display:'flex',alignItems:'center',justifyContent:'center'}}>{ok?<IconCheck size={13} color="white"/>:<IconX size={12} color="white"/>}</span>
      {toast.msg}
    </div>
  );
};

// ══════════════════════ REJECT — modal ══════════════════════

const ADRejectModal = ({ b, onClose, onConfirm }) => {
  const [reason, setReason] = React.useState(null);
  const [comment, setComment] = React.useState('');
  const valid = reason && (reason !== 'otro' || comment.trim().length > 0);
  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.55)',zIndex:90,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,maxWidth:480,width:'100%',padding:'24px 26px 22px',boxShadow:'0 24px 70px rgba(0,0,0,0.3)',maxHeight:'90vh',overflowY:'auto'}}>
        <div style={{width:44,height:44,borderRadius:11,background:'#FEF2F2',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:13}}><IconX size={19} color="#DC2626"/></div>
        <h3 style={{fontSize:17,fontWeight:600,color:'#111827',margin:'0 0 5px'}}>Rechazar bodega</h3>
        <p style={{fontSize:13,color:'#6B7280',margin:'0 0 18px',lineHeight:1.5}}>Indica el motivo. Se enviará a <strong style={{color:'#374151'}}>{b.gestor}</strong> para que corrija y reenvíe <strong style={{color:'#374151'}}>{b.title}</strong>.</p>
        <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:14}}>
          {AD_REJECT_REASONS.map(r=>(
            <button key={r.key} onClick={()=>setReason(r.key)} style={{textAlign:'left',display:'flex',gap:11,alignItems:'flex-start',padding:'11px 13px',borderRadius:10,cursor:'pointer',fontFamily:'inherit',
              border:reason===r.key?`1.5px solid ${PURPLE}`:'1px solid #E5E7EB',background:reason===r.key?'#F5F3FF':'white'}}>
              <span style={{flexShrink:0,marginTop:1,width:18,height:18,borderRadius:'50%',border:reason===r.key?`5px solid ${PURPLE}`:'2px solid #CBD5E1',transition:'all .15s'}}></span>
              <span>
                <span style={{display:'block',fontSize:13.5,fontWeight:600,color:'#111827'}}>{r.label}</span>
                <span style={{display:'block',fontSize:12,color:'#9CA3AF',marginTop:2}}>{r.hint}</span>
              </span>
            </button>
          ))}
        </div>
        <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder={reason==='otro'?'Describe el motivo (obligatorio)…':'Comentario para el gestor (opcional)…'}
          style={{width:'100%',minHeight:74,padding:'10px 12px',border:'1px solid #D1D5DB',borderRadius:10,fontSize:13,fontFamily:'inherit',outline:'none',resize:'vertical',boxSizing:'border-box',marginBottom:18}}/>
        <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
          <button onClick={onClose} style={{padding:'9px 18px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Cancelar</button>
          <button disabled={!valid} onClick={()=>onConfirm(reason,comment)} style={{padding:'9px 18px',background:valid?'#DC2626':'#FCA5A5',color:'white',border:'none',borderRadius:9,cursor:valid?'pointer':'not-allowed',fontSize:13,fontWeight:600,fontFamily:'inherit'}}>Rechazar y enviar</button>
        </div>
      </div>
    </div>
  );
};

// REJECT — inline panel (flujo alternativo)
const ADRejectInline = ({ b, onClose, onConfirm }) => {
  const [reason, setReason] = React.useState(null);
  const [comment, setComment] = React.useState('');
  const valid = reason && (reason !== 'otro' || comment.trim().length > 0);
  return (
    <div style={{background:'#FFF8F8',border:'1px solid #FBD5D5',borderRadius:12,padding:'16px 18px',marginTop:4}}>
      <p style={{margin:'0 0 12px',fontSize:13,fontWeight:600,color:'#B91C1C',display:'flex',alignItems:'center',gap:7}}><IconAlert size={15} color="#DC2626"/> Motivo del rechazo</p>
      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}>
        {AD_REJECT_REASONS.map(r=>(
          <button key={r.key} onClick={()=>setReason(r.key)} title={r.hint} style={{padding:'7px 13px',borderRadius:20,cursor:'pointer',fontFamily:'inherit',fontSize:12.5,fontWeight:500,
            border:reason===r.key?'1.5px solid #DC2626':'1px solid #E5E7EB',background:reason===r.key?'#FEE2E2':'white',color:reason===r.key?'#B91C1C':'#6B7280'}}>{r.label}</button>
        ))}
      </div>
      <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder={reason==='otro'?'Describe el motivo (obligatorio)…':'Comentario para el gestor (opcional)…'}
        style={{width:'100%',minHeight:60,padding:'9px 12px',border:'1px solid #E5C5C5',borderRadius:9,fontSize:12.5,fontFamily:'inherit',outline:'none',resize:'vertical',boxSizing:'border-box',marginBottom:12,background:'white'}}/>
      <div style={{display:'flex',gap:9,justifyContent:'flex-end'}}>
        <button onClick={onClose} style={{padding:'8px 16px',background:'white',color:'#6B7280',border:'1px solid #E5E7EB',borderRadius:8,cursor:'pointer',fontSize:12.5,fontWeight:500,fontFamily:'inherit'}}>Cancelar</button>
        <button disabled={!valid} onClick={()=>onConfirm(reason,comment)} style={{padding:'8px 16px',background:valid?'#DC2626':'#FCA5A5',color:'white',border:'none',borderRadius:8,cursor:valid?'pointer':'not-allowed',fontSize:12.5,fontWeight:600,fontFamily:'inherit'}}>Rechazar y enviar</button>
      </div>
    </div>
  );
};

// ══════════════════════ REVIEW BODY (fotos · info · permiso · acciones) ══════════════════════

const ADReviewBody = ({ b, onPhoto, onPermiso, onApprove, onReject, rejectMode, rejecting, onCancelReject, onConfirmReject, compact }) => (
  <div>
    {/* Fotos */}
    <div style={{display:'grid',gridTemplateColumns:compact?'2fr 1fr 1fr':'1.6fr 1fr 1fr',gridAutoRows:compact?80:104,gap:8,marginBottom:16}}>
      {b.photos.slice(0,5).map((p,i)=>(
        <button key={i} onClick={()=>onPhoto(i)} style={{position:'relative',border:'none',padding:0,borderRadius:10,overflow:'hidden',cursor:'pointer',gridColumn:i===0?'1':'auto',gridRow:i===0?'1 / span 2':'auto',background:'#F3F4F6'}}>
          <img src={p} alt={`Foto ${i+1}`} style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/>
          {i===4 && b.photos.length>5 && <span style={{position:'absolute',inset:0,background:'rgba(17,24,39,0.55)',color:'white',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,fontWeight:600}}>+{b.photos.length-5}</span>}
        </button>
      ))}
    </div>

    {/* Info grid */}
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(120px,1fr))',gap:12,marginBottom:16}}>
      {[['Gestor',b.gestor],['Sector',`${b.sector}, ${b.city}`],['Tamaño',`${b.size} m²`],['Tipo',b.type],['Tarifa',`$${b.price}/mes`],['Enviada',b.submitted]].map(([l,v])=>(
        <div key={l}>
          <p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 3px'}}>{l}</p>
          <p style={{fontSize:13,fontWeight:600,color:'#111827',margin:0}}>{v}</p>
        </div>
      ))}
    </div>
    <p style={{fontSize:13,color:'#6B7280',lineHeight:1.55,margin:'0 0 16px'}}>{b.desc}</p>

    {/* Permiso de bomberos */}
    <div onClick={()=>b.permisoOk&&onPermiso()} style={{display:'flex',alignItems:'center',gap:12,padding:'12px 14px',background:b.permisoOk?'#F9FAFB':'#FFF8F8',borderRadius:10,border:b.permisoOk?'1px solid #EDEEF2':'1px solid #FBD5D5',cursor:b.permisoOk?'pointer':'default',marginBottom:18}}>
      <div style={{width:38,height:38,borderRadius:9,background:b.permisoOk?'#FEE2E2':'#F3F4F6',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><IconFileText size={18} color={b.permisoOk?'#DC2626':'#9CA3AF'}/></div>
      <div style={{flex:1,minWidth:0}}>
        <p style={{fontSize:13,fontWeight:600,color:'#111827',margin:0}}>Permiso del cuerpo de bomberos</p>
        <p style={{fontSize:11.5,color:b.permisoOk?'#9CA3AF':'#DC2626',margin:'2px 0 0',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}} className={b.permisoOk?'mono':''}>{b.permiso || 'No adjuntado — requiere corrección'}</p>
      </div>
      {b.permisoOk
        ? <span style={{display:'flex',alignItems:'center',gap:5,color:PURPLE,fontSize:12.5,fontWeight:600,flexShrink:0}}><IconEye size={15} color={PURPLE}/> Ver</span>
        : <span style={{display:'flex',alignItems:'center',gap:5,color:'#DC2626',fontSize:12,fontWeight:600,flexShrink:0}}><IconAlert size={14} color="#DC2626"/> Falta</span>}
    </div>

    {/* Acciones */}
    {rejecting ? (
      <ADRejectInline b={b} onClose={onCancelReject} onConfirm={onConfirmReject}/>
    ) : (
      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        <button onClick={onApprove} style={{flex:1,minWidth:140,display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'11px 0',background:'#16A34A',color:'white',border:'none',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit',boxShadow:'0 2px 8px rgba(22,163,74,0.28)'}}><IconCheck size={16} color="white"/> Aprobar</button>
        <button onClick={onReject} style={{flex:1,minWidth:140,display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'11px 0',background:'#FEF2F2',color:'#DC2626',border:'1px solid #FBD5D5',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}><IconX size={16} color="#DC2626"/> Rechazar</button>
      </div>
    )}
  </div>
);

// ══════════════════════ MODERACIÓN — root (con variaciones de Tweaks) ══════════════════════

const AdminModeracion = ({ queue, decide, toast }) => {
  const t = useBookingTweaks();
  const layout = t.adminModeracion || 'cola';     // 'cola' | 'split'
  const flujo  = t.adminRechazo  || 'modal';      // 'modal' | 'inline'

  const [selected, setSelected] = React.useState(queue[0]?.id ?? null);
  const [lightbox, setLightbox] = React.useState(null);   // {photos, index}
  const [permiso, setPermiso]   = React.useState(null);   // bodega
  const [rejectModal, setRejectModal] = React.useState(null); // bodega (modal flow)
  const [rejectInline, setRejectInline] = React.useState(null); // id (inline flow)

  React.useEffect(() => {
    if (!queue.find(b=>b.id===selected)) setSelected(queue[0]?.id ?? null);
  }, [queue, selected]);

  const approve = (b) => { decide(b.id,'approved'); };
  const askReject = (b) => { flujo==='modal' ? setRejectModal(b) : setRejectInline(b.id); };
  const confirmReject = (b, reason, comment) => { decide(b.id,'rejected',reason,comment); setRejectModal(null); setRejectInline(null); };

  const openPhoto = (photos,i) => setLightbox({photos,index:i});

  const Empty = () => (
    <div style={{background:'white',borderRadius:16,padding:'64px 24px',textAlign:'center',border:'1px dashed #D1D5DB'}}>
      <div style={{width:60,height:60,borderRadius:16,background:'#DCFCE7',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}><IconCheck size={28} color="#16A34A"/></div>
      <p style={{fontSize:16,fontWeight:600,color:'#111827',margin:'0 0 5px'}}>Cola al día</p>
      <p style={{fontSize:13.5,color:'#6B7280',margin:0}}>No hay bodegas pendientes de verificación. Vuelve más tarde.</p>
    </div>
  );

  return (
    <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{marginBottom:16}}>
        <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:0}}>Bodegas por aprobar</h1>
        <p style={{fontSize:13,color:'#6B7280',margin:'4px 0 0'}}>Revisa fotos, información y permiso de bomberos antes de publicar. {queue.length} en cola.</p>
      </div>
      <ADOnceBanner/>

      {queue.length === 0 ? <Empty/> : layout === 'split' ? (
        // ───────── SPLIT master-detail ─────────
        <div style={{display:'grid',gridTemplateColumns:'320px 1fr',gap:18,alignItems:'start'}} className="ad-split">
          <div style={{background:'white',borderRadius:14,border:'1px solid #EDEEF2',overflow:'hidden',boxShadow:'0 1px 4px rgba(0,0,0,0.05)'}}>
            <div style={{padding:'12px 16px',borderBottom:'1px solid #F3F4F6',fontSize:11,fontWeight:600,color:'#9CA3AF',letterSpacing:'0.05em',textTransform:'uppercase'}}>En cola · {queue.length}</div>
            <div style={{maxHeight:'calc(100vh - 280px)',overflowY:'auto'}}>
              {queue.map(b=>(
                <button key={b.id} onClick={()=>setSelected(b.id)} style={{display:'flex',gap:11,alignItems:'center',width:'100%',padding:'12px 14px',border:'none',borderBottom:'1px solid #F3F4F6',cursor:'pointer',textAlign:'left',background:selected===b.id?'#F5F3FF':'white',fontFamily:'inherit'}}>
                  <img src={b.photos[0]} alt={b.title} style={{width:48,height:48,borderRadius:9,objectFit:'cover',flexShrink:0}}/>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{margin:0,fontSize:13,fontWeight:600,color:selected===b.id?PURPLE:'#111827',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{b.title}</p>
                    <p style={{margin:'2px 0 0',fontSize:11.5,color:'#9CA3AF',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{b.gestor} · {b.sector}</p>
                  </div>
                  {!b.permisoOk && <span title="Permiso faltante" style={{flexShrink:0}}><IconAlert size={15} color="#DC2626"/></span>}
                </button>
              ))}
            </div>
          </div>
          <div style={{background:'white',borderRadius:16,border:'1px solid #EDEEF2',boxShadow:'0 1px 6px rgba(0,0,0,0.06)',overflow:'hidden'}}>
            {(() => {
              const b = queue.find(x=>x.id===selected) || queue[0];
              if (!b) return null;
              return (
                <div style={{padding:'20px 22px'}}>
                  <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12,marginBottom:14}}>
                    <div>
                      <div style={{display:'flex',alignItems:'center',gap:9,marginBottom:3}}>
                        <h2 style={{fontSize:18,fontWeight:600,color:'#111827',margin:0}}>{b.title}</h2>
                        <GBadge status="verifying" solid/>
                      </div>
                      <p style={{fontSize:12.5,color:'#6B7280',margin:0,display:'flex',alignItems:'center',gap:5}}><IconMapPin size={13} color="#9CA3AF"/> {b.direction}</p>
                    </div>
                    <span style={{marginLeft:'auto',fontSize:11.5,color:'#9CA3AF',whiteSpace:'nowrap'}} className="mono">#{b.id}</span>
                  </div>
                  <ADReviewBody b={b} compact
                    onPhoto={(i)=>openPhoto(b.photos,i)} onPermiso={()=>setPermiso(b)}
                    onApprove={()=>approve(b)} onReject={()=>askReject(b)}
                    rejecting={flujo==='inline'&&rejectInline===b.id}
                    onCancelReject={()=>setRejectInline(null)}
                    onConfirmReject={(reason,comment)=>confirmReject(b,reason,comment)}/>
                </div>
              );
            })()}
          </div>
        </div>
      ) : (
        // ───────── COLA apilada ─────────
        <div style={{display:'flex',flexDirection:'column',gap:18}}>
          {queue.map(b=>(
            <div key={b.id} style={{background:'white',borderRadius:16,border:'1px solid #EDEEF2',boxShadow:'0 1px 6px rgba(0,0,0,0.06)',overflow:'hidden'}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:'16px 20px',borderBottom:'1px solid #F5F6FA',flexWrap:'wrap'}}>
                <div>
                  <div style={{display:'flex',alignItems:'center',gap:9,marginBottom:3,flexWrap:'wrap'}}>
                    <h2 style={{fontSize:17,fontWeight:600,color:'#111827',margin:0}}>{b.title}</h2>
                    <GBadge status="verifying" solid/>
                  </div>
                  <p style={{fontSize:12.5,color:'#6B7280',margin:0,display:'flex',alignItems:'center',gap:5}}><IconUser size={13} color="#9CA3AF"/> {b.gestor} · {b.gestorEmail}</p>
                </div>
                <span style={{fontSize:11.5,color:'#9CA3AF',whiteSpace:'nowrap'}} className="mono">#{b.id} · {b.submitted}</span>
              </div>
              <div style={{padding:'18px 20px'}}>
                <ADReviewBody b={b}
                  onPhoto={(i)=>openPhoto(b.photos,i)} onPermiso={()=>setPermiso(b)}
                  onApprove={()=>approve(b)} onReject={()=>askReject(b)}
                  rejecting={flujo==='inline'&&rejectInline===b.id}
                  onCancelReject={()=>setRejectInline(null)}
                  onConfirmReject={(reason,comment)=>confirmReject(b,reason,comment)}/>
              </div>
            </div>
          ))}
        </div>
      )}

      {lightbox && <ADLightbox photos={lightbox.photos} index={lightbox.index} setIndex={i=>setLightbox(l=>({...l,index:i}))} onClose={()=>setLightbox(null)}/>}
      {permiso && <ADPermisoModal b={permiso} onClose={()=>setPermiso(null)}/>}
      {rejectModal && <ADRejectModal b={rejectModal} onClose={()=>setRejectModal(null)} onConfirm={(reason,comment)=>confirmReject(rejectModal,reason,comment)}/>}
      <ADToast toast={toast}/>
    </div>
  );
};

// ══════════════════════ DASHBOARD ══════════════════════

const ADMetric = ({ value, label, accent=false, sub }) => (
  <div style={{background:'white',borderRadius:14,border:'1px solid #EDEEF2',padding:'20px 22px'}}>
    <p style={{fontSize:11,fontWeight:600,color:'#9CA3AF',letterSpacing:'0.06em',textTransform:'uppercase',margin:0}}>{label}</p>
    <p style={{fontSize:32,fontWeight:700,letterSpacing:'-0.02em',margin:'12px 0 0',color:accent?PURPLE:'#111827'}}>{value}</p>
    {sub && <p style={{fontSize:12,color:accent?PURPLE:'#9CA3AF',margin:'6px 0 0',fontWeight:500}}>{sub}</p>}
  </div>
);

const AdminDashboard = ({ queue, accounts, goModeracion, goCuentas, decide }) => {
  const pendientes = queue.length;
  const activas = 14;
  const reservasMes = 32;
  const reportesAbiertos = 3;
  const blocked = accounts.filter(a=>a.status==='blocked').length;

  return (
    <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{marginBottom:18}}>
        <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:0}}>Resumen</h1>
        <p style={{fontSize:13,color:'#6B7280',margin:'4px 0 0'}}>Estado general de la plataforma — Guayaquil, USD.</p>
      </div>

      {/* Métricas */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:16,marginBottom:20}}>
        <ADMetric label="Bodegas activas" value={activas}/>
        <ADMetric label="Pendientes por aprobar" value={pendientes} accent sub={pendientes>0?'Requieren tu revisión':'Cola al día'}/>
        <ADMetric label="Reservas del mes" value={reservasMes}/>
        <ADMetric label="Reportes abiertos" value={reportesAbiertos}/>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'1.4fr 1fr',gap:18,alignItems:'start'}} className="ad-dash-grid">
        {/* Cola de aprobación */}
        <div style={{background:'white',borderRadius:16,border:'1px solid #EDEEF2',overflow:'hidden'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 20px',borderBottom:'1px solid #F3F4F6'}}>
            <div>
              <h2 style={{fontSize:15,fontWeight:600,color:'#111827',margin:0}}>Bodegas pendientes por aprobar</h2>
              <p style={{fontSize:12,color:'#9CA3AF',margin:'2px 0 0'}}>Aprobación por bodega, una sola vez.</p>
            </div>
            {pendientes>0 && <button onClick={goModeracion} style={{border:'none',background:'none',color:PURPLE,fontWeight:600,fontSize:12.5,padding:0,cursor:'pointer',fontFamily:'inherit'}}>Revisar cola →</button>}
          </div>
          {pendientes===0 ? (
            <div style={{padding:'40px 24px',textAlign:'center'}}>
              <p style={{fontSize:14,fontWeight:600,color:'#111827',margin:'0 0 3px'}}>Cola al día</p>
              <p style={{fontSize:12.5,color:'#9CA3AF',margin:0}}>No hay bodegas pendientes.</p>
            </div>
          ) : queue.slice(0,4).map(b=>(
            <div key={b.id} style={{display:'flex',alignItems:'center',gap:12,padding:'13px 20px',borderBottom:'1px solid #F5F6FA'}}>
              <img src={b.photos[0]} alt={b.title} style={{width:46,height:46,borderRadius:9,objectFit:'cover',flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <p style={{margin:0,fontSize:13,fontWeight:600,color:'#111827',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{b.title}</p>
                <p style={{margin:'2px 0 0',fontSize:11.5,color:'#9CA3AF'}}>{b.gestor} · {b.size} m² · ${b.price}/mes{!b.permisoOk?'  ·  permiso faltante':''}</p>
              </div>
              <button onClick={()=>decide(b.id,'approved')} style={{flexShrink:0,padding:'7px 13px',borderRadius:8,border:'none',background:'#F5F3FF',color:PURPLE,cursor:'pointer',fontSize:12.5,fontWeight:600,fontFamily:'inherit'}}>Aprobar</button>
              <button onClick={goModeracion} style={{flexShrink:0,padding:'7px 13px',borderRadius:8,border:'1px solid #E5E7EB',background:'white',color:'#6B7280',cursor:'pointer',fontSize:12.5,fontWeight:500,fontFamily:'inherit'}}>Revisar</button>
            </div>
          ))}
        </div>

        {/* Actividad reciente + cuentas */}
        <div style={{display:'flex',flexDirection:'column',gap:18}}>
          <div style={{background:'white',borderRadius:16,border:'1px solid #EDEEF2',padding:'16px 20px'}}>
            <h2 style={{fontSize:15,fontWeight:600,color:'#111827',margin:'0 0 14px'}}>Actividad reciente</h2>
            <div style={{display:'flex',flexDirection:'column',gap:14}}>
              {AD_ACTIVITY.map(a=>(
                <div key={a.id} style={{display:'flex',gap:11,alignItems:'flex-start'}}>
                  <span style={{flexShrink:0,marginTop:6,width:6,height:6,borderRadius:'50%',background:a.tone==='ok'?PURPLE:'#DC2626'}}></span>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{margin:0,fontSize:12.5,color:'#374151',lineHeight:1.45}}><strong style={{color:'#111827',fontWeight:600}}>{a.action}</strong> {a.target}</p>
                    {a.note && <p style={{margin:'2px 0 0',fontSize:11.5,color:'#9CA3AF'}}>{a.note}</p>}
                  </div>
                  <span style={{flexShrink:0,fontSize:11,color:'#9CA3AF',whiteSpace:'nowrap'}}>{a.time}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{background:'white',borderRadius:16,border:'1px solid #EDEEF2',padding:'16px 20px'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:10}}>
              <h2 style={{fontSize:15,fontWeight:600,color:'#111827',margin:0}}>Cuentas</h2>
              <button onClick={goCuentas} style={{border:'none',background:'none',color:PURPLE,fontWeight:600,fontSize:12.5,cursor:'pointer',fontFamily:'inherit'}}>Gestionar →</button>
            </div>
            <div style={{display:'flex',gap:24}}>
              <div><p style={{fontSize:24,fontWeight:700,color:'#111827',margin:0}}>{accounts.length}</p><p style={{fontSize:12,color:'#9CA3AF',margin:'2px 0 0'}}>Usuarios</p></div>
              <div><p style={{fontSize:24,fontWeight:700,color:'#111827',margin:0}}>{blocked}</p><p style={{fontSize:12,color:'#9CA3AF',margin:'2px 0 0'}}>Bloqueadas</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════ GESTIÓN DE CUENTAS ══════════════════════

const ADAccountModal = ({ acc, onClose, onConfirm }) => {
  const blocking = acc.status === 'active';
  const [reason, setReason] = React.useState('');
  const valid = !blocking || reason.trim().length > 0;
  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.55)',zIndex:90,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,maxWidth:440,width:'100%',padding:'24px 26px 22px',boxShadow:'0 24px 70px rgba(0,0,0,0.3)'}}>
        <div style={{width:44,height:44,borderRadius:11,background:blocking?'#FEF2F2':'#DCFCE7',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:13}}>{blocking?<IconLock size={19} color="#DC2626"/>:<IconCheck size={19} color="#16A34A"/>}</div>
        <h3 style={{fontSize:17,fontWeight:600,color:'#111827',margin:'0 0 5px'}}>{blocking?'Bloquear cuenta':'Reactivar cuenta'}</h3>
        <p style={{fontSize:13,color:'#6B7280',margin:'0 0 16px',lineHeight:1.5}}>{blocking
          ? <>Se bloqueará a <strong style={{color:'#374151'}}>{acc.name}</strong> ({acc.email}). No podrá iniciar sesión hasta reactivarse.</>
          : <>Se reactivará a <strong style={{color:'#374151'}}>{acc.name}</strong>. Recuperará el acceso a la plataforma.</>}</p>
        {blocking && (
          <div style={{marginBottom:18}}>
            <label style={{display:'block',fontSize:12.5,fontWeight:500,color:'#374151',marginBottom:6}}>Motivo (obligatorio)</label>
            <textarea value={reason} onChange={e=>setReason(e.target.value)} placeholder="Describe el motivo del bloqueo…"
              style={{width:'100%',minHeight:70,padding:'10px 12px',border:'1px solid #D1D5DB',borderRadius:10,fontSize:13,fontFamily:'inherit',outline:'none',resize:'vertical',boxSizing:'border-box'}}/>
          </div>
        )}
        <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
          <button onClick={onClose} style={{padding:'9px 18px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Cancelar</button>
          <button disabled={!valid} onClick={()=>onConfirm(reason)} style={{padding:'9px 18px',background:blocking?(valid?'#DC2626':'#FCA5A5'):'#16A34A',color:'white',border:'none',borderRadius:9,cursor:valid?'pointer':'not-allowed',fontSize:13,fontWeight:600,fontFamily:'inherit'}}>{blocking?'Bloquear':'Reactivar'}</button>
        </div>
      </div>
    </div>
  );
};

const AdminCuentas = ({ accounts, setAccounts, toast, setToast }) => {
  const [search, setSearch] = React.useState('');
  const [rol, setRol]       = React.useState('todos');
  const [estado, setEstado] = React.useState('todos');
  const [modal, setModal]   = React.useState(null);

  const filtered = accounts.filter(a =>
    (a.name.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase())) &&
    (rol==='todos' || a.role===rol) &&
    (estado==='todos' || a.status===estado));

  const confirm = (reason) => {
    const blocking = modal.status === 'active';
    setAccounts(rows => rows.map(r => r.id===modal.id ? {...r, status: blocking?'blocked':'active', blockReason: blocking?reason:undefined} : r));
    setToast({msg: blocking?`Cuenta de ${modal.name} bloqueada`:`Cuenta de ${modal.name} reactivada`, tone: blocking?'err':'ok'});
    setModal(null);
  };

  return (
    <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{marginBottom:16}}>
        <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:0}}>Gestión de cuentas</h1>
        <p style={{fontSize:13,color:'#6B7280',margin:'4px 0 0'}}>Bloquea o reactiva el acceso de usuarios a la plataforma.</p>
      </div>

      {/* Filtros */}
      <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap',marginBottom:16}}>
        <GSearch value={search} onChange={setSearch} placeholder="Buscar por nombre o email" width={260}/>
        <select value={rol} onChange={e=>setRol(e.target.value)} style={{padding:'9px 12px',border:'1px solid #D1D5DB',borderRadius:9,fontSize:13,color:'#374151',background:'white',fontFamily:'inherit',cursor:'pointer',outline:'none'}}>
          <option value="todos">Todos los roles</option><option value="Gestor">Gestor</option><option value="Cliente">Cliente</option>
        </select>
        <select value={estado} onChange={e=>setEstado(e.target.value)} style={{padding:'9px 12px',border:'1px solid #D1D5DB',borderRadius:9,fontSize:13,color:'#374151',background:'white',fontFamily:'inherit',cursor:'pointer',outline:'none'}}>
          <option value="todos">Todos los estados</option><option value="active">Activa</option><option value="blocked">Bloqueada</option>
        </select>
      </div>

      <div style={{background:'white',borderRadius:14,border:'1px solid #EDEEF2',overflow:'hidden',overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,minWidth:760}}>
          <thead>
            <tr style={{borderBottom:'1px solid #EDEEF2'}}>
              {['USUARIO','ROL','REGISTRO','BODEGAS','ESTADO','ACCIÓN'].map(h=><th key={h} style={{padding:'14px 18px',textAlign:'left',fontWeight:600,color:'#9CA3AF',fontSize:11,letterSpacing:'0.06em',textTransform:'uppercase',whiteSpace:'nowrap'}}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((a)=>(
              <tr key={a.id} style={{borderBottom:'1px solid #F4F4F7',transition:'background .12s'}}
                onMouseEnter={e=>e.currentTarget.style.background='#FAFAFC'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <td style={{padding:'14px 18px'}}>
                  <div style={{display:'flex',alignItems:'center',gap:11}}>
                    <div style={{width:38,height:38,borderRadius:'50%',background:'#EDE9FE',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontSize:13,fontWeight:600,color:PURPLE}}>{a.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>
                    <div style={{minWidth:0}}>
                      <p style={{fontWeight:600,color:'#111827',margin:0}}>{a.name}</p>
                      <p style={{color:'#9CA3AF',fontSize:11.5,margin:'2px 0 0'}}>{a.email}</p>
                      {a.status==='blocked' && a.blockReason && <p style={{color:'#DC2626',fontSize:11,margin:'3px 0 0',display:'flex',alignItems:'center',gap:4}}><IconAlert size={11} color="#DC2626"/>{a.blockReason}</p>}
                    </div>
                  </div>
                </td>
                <td style={{padding:'14px 18px'}}><ADRoleBadge role={a.role}/></td>
                <td style={{padding:'14px 18px',color:'#6B7280',whiteSpace:'nowrap'}}>{a.joined}</td>
                <td style={{padding:'14px 18px',color:'#374151'}}>{a.role==='Gestor'?a.bodegas:'—'}</td>
                <td style={{padding:'14px 18px'}}><ADAccountBadge status={a.status}/></td>
                <td style={{padding:'14px 18px'}}>
                  {a.status==='active' ? (
                    <button onClick={()=>setModal(a)} style={{display:'flex',alignItems:'center',gap:6,padding:'7px 13px',background:'white',color:'#B91C1C',border:'1px solid #EDEEF2',borderRadius:8,cursor:'pointer',fontSize:12.5,fontWeight:600,fontFamily:'inherit'}}><IconLock size={13} color="#B91C1C"/> Bloquear</button>
                  ) : (
                    <button onClick={()=>setModal(a)} style={{display:'flex',alignItems:'center',gap:6,padding:'7px 13px',background:'white',color:'#15803D',border:'1px solid #EDEEF2',borderRadius:8,cursor:'pointer',fontSize:12.5,fontWeight:600,fontFamily:'inherit'}}><IconCheck size={13} color="#15803D"/> Reactivar</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{padding:'13px 18px',borderTop:'1px solid #EDEEF2',fontSize:12,color:'#9CA3AF'}}>Mostrando {filtered.length} de {accounts.length} cuentas</div>
      </div>

      {modal && <ADAccountModal acc={modal} onClose={()=>setModal(null)} onConfirm={confirm}/>}
      <ADToast toast={toast}/>
    </div>
  );
};

Object.assign(window, {
  AD_PENDING_INIT, AD_ACCOUNTS_INIT, AdminDashboard, AdminModeracion, AdminCuentas,
  ADToast, ADOnceBanner,
});
