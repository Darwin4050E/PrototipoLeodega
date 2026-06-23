// Leodega — Módulo 3: Panel del cliente "Mis reservas" (reseñas + reportes)
// Reutiliza tokens del sistema y los helpers de fecha de BookingFlow (bkFmt, bkParse).

const RES_PURPLE = '#7551E9';
const RES_TODAY   = bkParse('2026-06-18');

const RES_RESERVAS = [
  { id:1, code:'LEO-204815', title:'Galpón Logístico Centro',        sector:'Centro',            city:'Guayaquil', image:'img/bodega2.jpg', size:260, start:'2026-07-01', end:'2026-10-01', months:3, monto:1850, estado:'activa',     gestor:'Carlos Mora'  },
  { id:2, code:'LEO-198320', title:'Mini Storage Urdesa',            sector:'Urdesa',            city:'Guayaquil', image:'img/storage.jpg', size:18,  start:'2026-06-05', end:'2026-08-05', months:2, monto:520,  estado:'activa',     gestor:'Paola Ríos'   },
  { id:3, code:'LEO-176044', title:'Bodega Industrial Vía a Daule',  sector:'Vía a Daule',       city:'Guayaquil', image:'img/bod2.png',    size:420, start:'2026-01-10', end:'2026-04-10', months:3, monto:2480, estado:'finalizada', gestor:'Andrea Vélez' },
  { id:4, code:'LEO-152910', title:'Bodega Parque Industrial',       sector:'Parque Industrial', city:'Cuenca',    image:'img/bod1.png',    size:300, start:'2025-10-01', end:'2026-01-01', months:3, monto:1560, estado:'finalizada', gestor:'Diego Salazar', review:{ rating:5, text:'Excelente bodega, muy segura y siempre limpia. El gestor respondió rapidísimo.' } },
  { id:5, code:'LEO-141277', title:'Contenedor Puerto Marítimo',     sector:'Puerto Sur',        city:'Guayaquil', image:'img/bodegaa.webp',size:38,  start:'2026-05-20', end:'2026-08-20', months:3, monto:680,  estado:'cancelada',  gestor:'Carlos Mora'  },
];

const RES_TABS = [
  { key:'activa',     label:'Activas' },
  { key:'finalizada', label:'Finalizadas' },
  { key:'cancelada',  label:'Canceladas' },
];
const RES_BADGE = {
  activa:     { bg:'#EDE9FE', color:'#7551E9', label:'Activa' },
  finalizada: { bg:'#F3F4F6', color:'#6B7280', label:'Finalizada' },
  cancelada:  { bg:'#FEE2E2', color:'#DC2626', label:'Cancelada' },
};
const RES_PROBLEMAS = ['Acceso','Seguridad','Infraestructura','Limpieza','Cobro indebido','Otro'];

const resRange = (r) => `${bkFmt(bkParse(r.start))} → ${bkFmt(bkParse(r.end))}`;
const resCancelable = (r) => r.estado === 'activa' && bkParse(r.start) > RES_TODAY;

// ── estrellas (lectura / entrada) ────────────────────────────────────────────
const ResStars = ({ value, onChange, size = 22, readOnly }) => (
  <div style={{display:'flex',gap:3}}>
    {[1,2,3,4,5].map(s => (
      <button key={s} disabled={readOnly} onClick={()=>onChange && onChange(s)}
        style={{border:'none',background:'none',padding:1,cursor:readOnly?'default':'pointer',lineHeight:0}}>
        <IconStar size={size} color="#FFA500" fill={value>=s?'#FFA500':'none'}/>
      </button>
    ))}
  </div>
);

const ResBadge = ({ estado }) => {
  const s = RES_BADGE[estado];
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:6,fontSize:12.5,fontWeight:600,color:'#374151',whiteSpace:'nowrap'}}>
      <span style={{width:7,height:7,borderRadius:'50%',background:s.color}}></span>{s.label}
    </span>
  );
};

// ── formulario de reseña (inline) ────────────────────────────────────────────
const ResReviewForm = ({ onSubmit, onCancel, compact }) => {
  const [rating, setRating] = React.useState(0);
  const [text, setText]     = React.useState('');
  const ready = rating > 0 && text.trim().length > 0;
  return (
    <div style={{background:'#FAFAFB',border:'1px solid #E5E7EB',borderRadius:12,padding:16,marginTop:14}}>
      <p style={{fontSize:13.5,fontWeight:600,color:'#111827',margin:'0 0 10px'}}>¿Cómo fue tu experiencia?</p>
      <ResStars value={rating} onChange={setRating}/>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={3} placeholder="Cuéntanos sobre la bodega, el acceso, el gestor…"
        style={{width:'100%',marginTop:12,padding:'11px 13px',border:'1px solid #D1D5DB',borderRadius:10,fontSize:13.5,fontFamily:'inherit',outline:'none',resize:'vertical',color:'#111827',boxSizing:'border-box'}}/>
      <div style={{display:'flex',gap:10,marginTop:12}}>
        <button onClick={()=>ready&&onSubmit({rating,text})} disabled={!ready}
          style={{padding:'9px 18px',background:ready?RES_PURPLE:'#E5E7EB',color:ready?'white':'#9CA3AF',border:'none',borderRadius:9,cursor:ready?'pointer':'not-allowed',fontSize:13,fontWeight:600,fontFamily:'inherit'}}>
          Publicar reseña
        </button>
        {onCancel && <button onClick={onCancel} style={{padding:'9px 18px',background:'white',color:'#6B7280',border:'1px solid #D1D5DB',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:600,fontFamily:'inherit'}}>Cancelar</button>}
      </div>
    </div>
  );
};

// ── reseña publicada ──────────────────────────────────────────────────────────
const ResReviewDone = ({ review }) => (
  <div style={{background:'#F5F3FF',border:'1px solid #EDE9FE',borderRadius:12,padding:14,marginTop:14}}>
    <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:6}}>
      <ResStars value={review.rating} size={16} readOnly/>
      <span style={{fontSize:12,fontWeight:600,color:RES_PURPLE}}>Tu reseña</span>
    </div>
    <p style={{fontSize:13.5,color:'#374151',margin:0,lineHeight:1.55}}>{review.text}</p>
  </div>
);

// ── modal de cancelación ────────────────────────────────────────────────────────
const ResCancelModal = ({ r, onClose, onConfirm }) => (
  <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.55)',zIndex:2200,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
    <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,width:'100%',maxWidth:400,boxShadow:'0 24px 60px rgba(0,0,0,0.3)',overflow:'hidden'}}>
      <div style={{padding:'24px 24px 0'}}>
        <h4 style={{fontSize:18,fontWeight:700,color:'#111827',margin:'0 0 8px'}}>Cancelar reserva</h4>
        <p style={{fontSize:13.5,color:'#6B7280',margin:0,lineHeight:1.55}}>¿Seguro que deseas cancelar tu reserva de <b style={{color:'#111827'}}>{r.title}</b> ({r.code})? Esta acción no se puede deshacer.</p>
      </div>
      <div style={{padding:'20px 24px 22px',display:'flex',gap:10,justifyContent:'flex-end'}}>
        <button onClick={onClose} style={{padding:'10px 18px',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>Volver</button>
        <button onClick={onConfirm} style={{padding:'10px 18px',background:'#FEE2E2',color:'#DC2626',border:'none',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>Sí, cancelar</button>
      </div>
    </div>
  </div>
);

// ── modal de reporte ──────────────────────────────────────────────────────────
const ResReportModal = ({ r, onClose, onSend }) => {
  const [tipo, setTipo] = React.useState('');
  const [desc, setDesc] = React.useState('');
  const ready = tipo !== '' && desc.trim().length > 0;
  const inEl = {width:'100%',padding:'11px 13px',border:'1px solid #D1D5DB',borderRadius:10,fontSize:13.5,fontFamily:'inherit',outline:'none',color:'#111827',boxSizing:'border-box',background:'white'};
  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.55)',zIndex:2200,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,width:'100%',maxWidth:440,boxShadow:'0 24px 60px rgba(0,0,0,0.3)',overflow:'hidden'}}>
        <div style={{padding:'22px 24px 0'}}>
          <h4 style={{fontSize:18,fontWeight:700,color:'#111827',margin:'0 0 4px'}}>Reportar un problema</h4>
          <p style={{fontSize:12.5,color:'#6B7280',margin:0}}>{r.title} · {r.code}</p>
        </div>
        <div style={{padding:'18px 24px 0',display:'flex',flexDirection:'column',gap:14}}>
          <div>
            <label style={{display:'block',fontSize:12,fontWeight:600,color:'#374151',marginBottom:6}}>Tipo de problema</label>
            <select value={tipo} onChange={e=>setTipo(e.target.value)} style={{...inEl,cursor:'pointer'}}>
              <option value="">Selecciona un tipo…</option>
              {RES_PROBLEMAS.map(p=><option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label style={{display:'block',fontSize:12,fontWeight:600,color:'#374151',marginBottom:6}}>Descripción <span style={{color:'#DC2626'}}>*</span></label>
            <textarea value={desc} onChange={e=>setDesc(e.target.value)} rows={4} placeholder="Describe lo que ocurrió con el mayor detalle posible…" style={{...inEl,resize:'vertical'}}/>
            {desc.trim().length===0 && <p style={{fontSize:11.5,color:'#9CA3AF',margin:'6px 0 0'}}>La descripción es obligatoria.</p>}
          </div>
        </div>
        <div style={{padding:'18px 24px 22px',display:'flex',gap:10,justifyContent:'flex-end'}}>
          <button onClick={onClose} style={{padding:'10px 18px',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>Cancelar</button>
          <button onClick={()=>ready&&onSend()} disabled={!ready} style={{padding:'10px 20px',background:ready?RES_PURPLE:'#E5E7EB',color:ready?'white':'#9CA3AF',border:'none',borderRadius:10,cursor:ready?'pointer':'not-allowed',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>Enviar reporte</button>
        </div>
      </div>
    </div>
  );
};

// ── acciones por reserva ──────────────────────────────────────────────────────
const ResActions = ({ r, onCancel, onReport, onReview, reviewOpen, reseñaUX }) => {
  const btnSec = {padding:'9px 16px',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:600,fontFamily:'inherit',display:'flex',alignItems:'center',gap:7};
  return (
    <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
      {resCancelable(r) && (
        <button onClick={()=>onCancel(r)} style={{...btnSec,color:'#DC2626',borderColor:'#FCA5A5'}}>
          <IconX size={14} color="#DC2626"/> Cancelar reserva
        </button>
      )}
      {r.estado==='finalizada' && !r.review && reseñaUX==='modal' && (
        <button onClick={()=>onReview(r)} style={{...btnSec,color:RES_PURPLE,borderColor:RES_PURPLE}}>
          <IconStar size={14} color={RES_PURPLE}/> Dejar reseña
        </button>
      )}
      {r.estado==='finalizada' && !r.review && reseñaUX==='inline' && !reviewOpen && (
        <button onClick={()=>onReview(r)} style={{...btnSec,color:RES_PURPLE,borderColor:RES_PURPLE}}>
          <IconStar size={14} color={RES_PURPLE}/> Dejar reseña
        </button>
      )}
      {r.estado!=='cancelada' && (
        <button onClick={()=>onReport(r)} style={btnSec}>
          <IconMessageCircle size={14} color="#374151"/> Reportar un problema
        </button>
      )}
    </div>
  );
};

// ── tarjeta de reserva ──────────────────────────────────────────────────────────
const ResCard = ({ r, ...h }) => (
  <div style={{background:'white',border:'1px solid #E5E7EB',borderRadius:16,boxShadow:'0 1px 6px rgba(17,24,39,0.05)',overflow:'hidden'}}>
    <div style={{display:'flex',gap:16,padding:16,flexWrap:'wrap'}}>
      <img src={r.image} alt={r.title} style={{width:128,height:104,borderRadius:12,objectFit:'cover',flexShrink:0}} className="res-thumb"/>
      <div style={{flex:1,minWidth:200}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:10,marginBottom:4}}>
          <h3 style={{fontSize:16,fontWeight:600,color:'#111827',margin:0}}>{r.title}</h3>
          <ResBadge estado={r.estado}/>
        </div>
        <p style={{fontSize:12.5,color:'#6B7280',margin:'0 0 10px',display:'flex',alignItems:'center',gap:5}}>
          <IconMapPin size={13} color="#9CA3AF"/>{r.sector}, {r.city} · {r.size} m²
        </p>
        <div style={{display:'flex',gap:24,flexWrap:'wrap'}}>
          <div><p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 2px'}}>Período</p><p style={{fontSize:13.5,fontWeight:600,color:'#111827',margin:0}}>{resRange(r)}</p></div>
          <div><p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 2px'}}>Monto</p><p style={{fontSize:13.5,fontWeight:600,color:'#111827',margin:0}}>${r.monto} <span style={{fontWeight:500,color:'#6B7280',fontSize:12}}>USD</span></p></div>
          <div><p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 2px'}}>Reserva</p><p style={{fontSize:13.5,fontWeight:600,color:'#111827',margin:0,fontFamily:"'JetBrains Mono',monospace"}}>{r.code}</p></div>
        </div>
      </div>
    </div>
    <div style={{padding:'0 16px 16px'}}>
      <div style={{borderTop:'1px solid #F3F4F6',paddingTop:14}}>
        <ResActions r={r} {...h}/>
        {r.review && <ResReviewDone review={r.review}/>}
        {h.reseñaUX==='inline' && h.reviewOpen && r.estado==='finalizada' && !r.review && (
          <ResReviewForm onSubmit={(rev)=>h.onSubmitReview(r,rev)} onCancel={()=>h.onReview(null)}/>
        )}
      </div>
    </div>
  </div>
);

// ── fila de tabla (vista compacta) ───────────────────────────────────────────────
const ResRow = ({ r, ...h }) => (
  <>
    <tr style={{borderBottom:(r.review||(h.reseñaUX==='inline'&&h.reviewOpen))?'none':'1px solid #F3F4F6'}}>
      <td style={{padding:'14px 16px'}}>
        <div style={{display:'flex',alignItems:'center',gap:11}}>
          <img src={r.image} alt={r.title} style={{width:52,height:44,borderRadius:8,objectFit:'cover',flexShrink:0}}/>
          <div><p style={{fontSize:13.5,fontWeight:600,color:'#111827',margin:'0 0 2px'}}>{r.title}</p><p style={{fontSize:11.5,color:'#9CA3AF',margin:0}}>{r.sector}, {r.city}</p></div>
        </div>
      </td>
      <td style={{padding:'14px 16px',fontSize:12.5,color:'#6B7280',whiteSpace:'nowrap'}}>{resRange(r)}</td>
      <td style={{padding:'14px 16px',fontSize:13.5,fontWeight:600,color:'#111827',whiteSpace:'nowrap'}}>${r.monto}</td>
      <td style={{padding:'14px 16px'}}><ResBadge estado={r.estado}/></td>
      <td style={{padding:'14px 16px'}}><ResActions r={r} {...h}/></td>
    </tr>
    {(r.review || (h.reseñaUX==='inline'&&h.reviewOpen&&r.estado==='finalizada'&&!r.review)) && (
      <tr style={{borderBottom:'1px solid #F3F4F6'}}>
        <td colSpan={5} style={{padding:'0 16px 16px'}}>
          {r.review ? <ResReviewDone review={r.review}/> : <ResReviewForm onSubmit={(rev)=>h.onSubmitReview(r,rev)} onCancel={()=>h.onReview(null)}/>}
        </td>
      </tr>
    )}
  </>
);

// ── página Mis reservas ──────────────────────────────────────────────────────────
const TenantReservasPage = ({ goCatalogo }) => {
  const t = useBookingTweaks();
  const [reservas, setReservas] = React.useState(RES_RESERVAS);
  const [tab, setTab]           = React.useState('activa');
  const [cancelT, setCancelT]   = React.useState(null);
  const [reportT, setReportT]   = React.useState(null);
  const [reviewId, setReviewId] = React.useState(null); // inline form abierto
  const [toast, setToast]       = React.useState(null);

  const vista = t.reservasVista || 'tarjetas';
  const reseñaUX = t.reseñaUX || 'inline';
  const counts = RES_TABS.reduce((a,tb)=>{ a[tb.key]=reservas.filter(r=>r.estado===tb.key).length; return a; }, {});
  const list = reservas.filter(r=>r.estado===tab);

  const doCancel = () => { setReservas(rs=>rs.map(r=>r.id===cancelT.id?{...r,estado:'cancelada'}:r)); setCancelT(null); setTab('cancelada'); setToast('Reserva cancelada'); };
  const submitReview = (r, rev) => { setReservas(rs=>rs.map(x=>x.id===r.id?{...x,review:rev}:x)); setReviewId(null); setToast('¡Gracias por tu reseña!'); };
  const openReview = (r) => setReviewId(r ? r.id : null); // modal o inline
  const sendReport = () => { setReportT(null); setToast('Reporte enviado. Lo revisaremos pronto.'); };

  const handlers = {
    onCancel: setCancelT,
    onReport: setReportT,
    onReview: (r) => { if (reseñaUX==='modal' && r) setReviewId(r.id); else openReview(r); },
    onSubmitReview: submitReview,
    reseñaUX,
  };
  const reviewModalRes = reseñaUX==='modal' ? reservas.find(r=>r.id===reviewId && !r.review) : null;

  return (
    <div style={{padding:'28px 32px 56px',background:'#F5F6FA',minHeight:'calc(100vh - 68px)'}}>
      <div style={{marginBottom:20}}>
        <h1 style={{fontSize:24,fontWeight:700,color:'#111827',margin:'0 0 4px'}}>Mis reservas</h1>
        <p style={{fontSize:14,color:'#6B7280',margin:0}}>Gestiona tus alquileres, deja reseñas y reporta problemas.</p>
      </div>

      {/* tabs */}
      <div style={{display:'flex',gap:6,marginBottom:22,borderBottom:'1px solid #E5E7EB'}}>
        {RES_TABS.map(tb=>(
          <button key={tb.key} onClick={()=>{setTab(tb.key);setReviewId(null);}}
            style={{position:'relative',padding:'11px 4px',marginRight:18,border:'none',background:'none',cursor:'pointer',fontFamily:'inherit',fontSize:14,fontWeight:tab===tb.key?700:500,color:tab===tb.key?RES_PURPLE:'#6B7280',display:'flex',alignItems:'center',gap:8}}>
            {tb.label}
            <span style={{background:tab===tb.key?'#EDE9FE':'#F3F4F6',color:tab===tb.key?RES_PURPLE:'#9CA3AF',fontSize:11.5,fontWeight:700,minWidth:20,height:20,borderRadius:10,display:'inline-flex',alignItems:'center',justifyContent:'center',padding:'0 6px'}}>{counts[tb.key]}</span>
            {tab===tb.key && <span style={{position:'absolute',left:0,right:18,bottom:-1,height:2.5,background:RES_PURPLE,borderRadius:2}}></span>}
          </button>
        ))}
      </div>

      {/* lista */}
      {list.length === 0 ? (
        <div style={{background:'white',borderRadius:16,border:'1px dashed #D1D5DB',padding:'60px 24px',textAlign:'center',maxWidth:520,margin:'24px auto'}}>
          <div style={{width:64,height:64,borderRadius:'50%',background:'#F5F3FF',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 18px'}}>
            <IconCalendar size={28} color={RES_PURPLE}/>
          </div>
          <h3 style={{fontSize:18,fontWeight:600,color:'#111827',margin:'0 0 8px'}}>Aún no tienes reservas {tab!=='activa'?RES_TABS.find(x=>x.key===tab).label.toLowerCase():''}</h3>
          <p style={{fontSize:14,color:'#6B7280',margin:'0 0 22px',lineHeight:1.5}}>Explora el catálogo y reserva tu bodega al instante.</p>
          <button onClick={goCatalogo} style={{padding:'11px 24px',background:RES_PURPLE,color:'white',border:'none',borderRadius:10,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>Explorar catálogo</button>
        </div>
      ) : vista === 'tabla' ? (
        <div style={{background:'white',borderRadius:14,border:'1px solid #E5E7EB',boxShadow:'0 1px 4px rgba(0,0,0,0.05)',overflow:'hidden',overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse',minWidth:760}}>
            <thead><tr style={{background:'#F9FAFB',borderBottom:'1px solid #E5E7EB'}}>
              {['BODEGA','PERÍODO','MONTO','ESTADO','ACCIONES'].map(h=><th key={h} style={{textAlign:'left',padding:'12px 16px',fontSize:11,fontWeight:600,color:'#6B7280',letterSpacing:'.05em'}}>{h}</th>)}
            </tr></thead>
            <tbody>
              {list.map(r=><ResRow key={r.id} r={r} reviewOpen={reviewId===r.id} {...handlers}/>)}
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{display:'flex',flexDirection:'column',gap:16,maxWidth:820}}>
          {list.map(r=><ResCard key={r.id} r={r} reviewOpen={reviewId===r.id} {...handlers}/>)}
        </div>
      )}

      {cancelT && <ResCancelModal r={cancelT} onClose={()=>setCancelT(null)} onConfirm={doCancel}/>}
      {reportT && <ResReportModal r={reportT} onClose={()=>setReportT(null)} onSend={sendReport}/>}
      {reviewModalRes && (
        <div onClick={()=>setReviewId(null)} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.55)',zIndex:2200,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,width:'100%',maxWidth:440,boxShadow:'0 24px 60px rgba(0,0,0,0.3)',padding:'22px 24px 24px'}}>
            <h4 style={{fontSize:18,fontWeight:700,color:'#111827',margin:'0 0 2px'}}>Dejar reseña</h4>
            <p style={{fontSize:12.5,color:'#6B7280',margin:'0 0 4px'}}>{reviewModalRes.title} · {reviewModalRes.code}</p>
            <ResReviewForm onSubmit={(rev)=>submitReview(reviewModalRes,rev)} onCancel={()=>setReviewId(null)}/>
          </div>
        </div>
      )}
      {toast && <BkToast msg={toast} onDone={()=>setToast(null)}/>}
    </div>
  );
};

Object.assign(window, { TenantReservasPage });
