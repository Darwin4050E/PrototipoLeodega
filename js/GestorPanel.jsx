// Leodega — Módulo 5: Panel del Gestor de Bodega
// 3 vistas: Mis bodegas · Publicar bodega · Reservas de mis bodegas
// Flujo instant-book: pagar = reservado (sin aprobación del gestor).
// La APROBACIÓN aquí es del administrador, por bodega y una sola vez (estado "pendiente de verificación").

const PURPLE = '#7551E9';

// ══════════════════════ DATA (Guayaquil · USD) ══════════════════════

const GP_BODEGAS_INIT = [
  { id:1, title:'Bodega Industrial Vía Daule', direction:'Km 11.5 Vía a Daule', city:'Guayaquil', sector:'Pascuales',
    size:220, price:480, type:'Bodega independiente', image:'img/Bodega1.jpg', status:'approved',
    activeReservas:1, permiso:'permiso_bomberos_220.pdf', desc:'Galpón con acceso para tráiler, piso industrial y guardianía 24/7.' },
  { id:2, title:'Mini Storage Urdesa', direction:'Av. Las Monjas 304', city:'Guayaquil', sector:'Urdesa',
    size:18, price:165, type:'Mini storage', image:'img/storage.jpg', status:'occupied',
    activeReservas:2, permiso:'permiso_bomberos_urdesa.pdf', desc:'Módulos climatizados, ideal para archivo y mercadería ligera.' },
  { id:3, title:'Contenedor Puerto Marítimo', direction:'Av. 25 de Julio s/n', city:'Guayaquil', sector:'Puerto',
    size:30, price:210, type:'Contenedor', image:'img/bodega2.jpg', status:'verifying',
    activeReservas:0, permiso:'permiso_bomberos_pto.pdf', desc:'Contenedor de 40 pies cerca del terminal portuario.' },
  { id:4, title:'Galpón Logístico Vía Samborondón', direction:'Km 3 Vía Samborondón', city:'Guayaquil', sector:'Samborondón',
    size:360, price:920, type:'Bodega independiente', image:'img/bodegaa.webp', status:'rejected',
    activeReservas:0, permiso:null, rejectReason:'El permiso del cuerpo de bomberos está vencido. Sube un permiso vigente y reenvía.',
    desc:'Galpón de gran altura con muelle de carga y oficinas anexas.' },
  { id:5, title:'Depósito Ceibos Norte', direction:'Av. del Bombero 1820', city:'Guayaquil', sector:'Los Ceibos',
    size:45, price:240, type:'Bodega independiente', image:'img/bod1.png', status:'inactive',
    activeReservas:0, permiso:'permiso_bomberos_ceibos.pdf', desc:'Local cerrado en planta baja, apto para e-commerce.' },
];

const GP_RESERVAS = [
  { id:1041, cliente:'Ana García',      email:'ana.garcia@gmail.com',  bodega:'Bodega Industrial Vía Daule', start:'2026-06-01', end:'2026-09-01', monto:1440, pago:'PAGADO',      vigencia:'activa' },
  { id:1042, cliente:'Juan Martínez',   email:'j.martinez@gmail.com',  bodega:'Mini Storage Urdesa',         start:'2026-05-15', end:'2026-08-15', monto:495,  pago:'PAGADO',      vigencia:'activa' },
  { id:1043, cliente:'Luisa Rodríguez', email:'luisa.r@gmail.com',     bodega:'Mini Storage Urdesa',         start:'2026-07-01', end:'2026-10-01', monto:495,  pago:'PAGADO',      vigencia:'futura' },
  { id:1044, cliente:'Carlos Mora',     email:'c.mora@gmail.com',      bodega:'Bodega Industrial Vía Daule', start:'2026-03-01', end:'2026-05-31', monto:1440, pago:'PAGADO',      vigencia:'finalizada' },
  { id:1045, cliente:'María León',      email:'maria.leon@gmail.com',  bodega:'Depósito Ceibos Norte',       start:'2026-08-01', end:'2026-11-01', monto:720,  pago:'PENDIENTE',   vigencia:'futura' },
  { id:1046, cliente:'Pedro Sánchez',   email:'p.sanchez@gmail.com',   bodega:'Mini Storage Urdesa',         start:'2026-01-10', end:'2026-04-10', monto:495,  pago:'REEMBOLSADO', vigencia:'finalizada' },
];

// ══════════════════════ BADGES ══════════════════════

const GP_BS = {
  verifying: { bg:'#FEF3C7', fg:'#B45309', dot:'#F59E0B', label:'Pendiente de verificación' },
  approved:  { bg:'#DCFCE7', fg:'#15803D', dot:'#22C55E', label:'Aprobada' },
  occupied:  { bg:'#EDE9FE', fg:'#6D28D9', dot:'#7551E9', label:'Ocupada' },
  inactive:  { bg:'#F3F4F6', fg:'#6B7280', dot:'#9CA3AF', label:'Inactiva' },
  rejected:  { bg:'#FEE2E2', fg:'#B91C1C', dot:'#EF4444', label:'Rechazada' },
};
const GP_PAGO = {
  PAGADO:      { bg:'#DCFCE7', fg:'#15803D', label:'Pagado' },
  PENDIENTE:   { bg:'#FEF3C7', fg:'#B45309', label:'Pago pendiente' },
  REEMBOLSADO: { bg:'#EEF2FF', fg:'#4338CA', label:'Reembolsado' },
};

const GBadge = ({ status, solid=false }) => {
  const s = GP_BS[status] || GP_BS.inactive;
  if (solid) return (
    <span style={{display:'inline-flex',alignItems:'center',gap:7,background:s.bg,color:s.fg,padding:'5px 12px',borderRadius:20,fontSize:12,fontWeight:600,whiteSpace:'nowrap'}}>
      <span style={{width:7,height:7,borderRadius:'50%',background:s.dot}}></span>{s.label}
    </span>
  );
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:6,background:'rgba(255,255,255,0.94)',color:'#374151',padding:'5px 11px',borderRadius:20,fontSize:11.5,fontWeight:600,whiteSpace:'nowrap',boxShadow:'0 1px 4px rgba(0,0,0,0.14)'}}>
      <span style={{width:7,height:7,borderRadius:'50%',background:s.dot}}></span>{s.label}
    </span>
  );
};

const GPagoBadge = ({ pago }) => {
  const p = GP_PAGO[pago] || GP_PAGO.PENDIENTE;
  return (
    <span style={{display:'inline-flex',alignItems:'center',gap:7,color:p.fg,fontSize:12.5,fontWeight:500,whiteSpace:'nowrap'}}>
      <span style={{width:7,height:7,borderRadius:'50%',background:p.fg}}></span>{p.label}
    </span>
  );
};

// ══════════════════════ SHARED BITS ══════════════════════

const GSearch = ({ value, onChange, placeholder='Buscar', width=220 }) => (
  <div style={{position:'relative'}}>
    <span style={{position:'absolute',left:11,top:'50%',transform:'translateY(-50%)',display:'flex',pointerEvents:'none'}}><IconSearch size={16} color="#9CA3AF"/></span>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{paddingLeft:34,paddingRight:12,paddingTop:9,paddingBottom:9,border:'1px solid #D1D5DB',borderRadius:9,fontSize:13,outline:'none',width,fontFamily:'inherit',background:'white'}}/>
  </div>
);

const GViewToggle = ({ value, onChange, options }) => (
  <div style={{display:'inline-flex',border:'1px solid #D1D5DB',borderRadius:9,overflow:'hidden',background:'white'}}>
    {options.map(o=>(
      <button key={o.key} onClick={()=>onChange(o.key)} title={o.label}
        style={{display:'flex',alignItems:'center',gap:6,padding:'8px 12px',border:'none',cursor:'pointer',fontFamily:'inherit',fontSize:12.5,fontWeight:500,
          background:value===o.key?'#F5F3FF':'white',color:value===o.key?PURPLE:'#6B7280'}}>
        {o.icon}{o.label}
      </button>
    ))}
  </div>
);

const GFieldLabel = ({ children }) => (
  <label style={{display:'block',fontSize:12.5,fontWeight:500,color:'#374151',marginBottom:6}}>{children}</label>
);
const gInput = { width:'100%',padding:'10px 13px',border:'1px solid #D1D5DB',borderRadius:9,fontSize:13.5,outline:'none',fontFamily:'inherit',boxSizing:'border-box',background:'white' };

// ══════════════════════ 1 · MIS BODEGAS ══════════════════════

const GestorMisBodegas = ({ goPublicar }) => {
  const t = useBookingTweaks();
  const vista = t.gestorBodegasVista || 'tarjetas';
  const [search, setSearch] = React.useState('');
  const [estado, setEstado] = React.useState('todos');
  const [rows, setRows]     = React.useState(GP_BODEGAS_INIT);
  const [detail, setDetail] = React.useState(null);
  const [del, setDel]       = React.useState(null);

  const counts = rows.reduce((a,b)=>{a[b.status]=(a[b.status]||0)+1;return a;},{});
  const chips = [
    {key:'todos', label:'Todas', n:rows.length},
    {key:'approved', label:'Aprobadas', n:counts.approved||0},
    {key:'verifying', label:'Pendientes', n:counts.verifying||0},
    {key:'occupied', label:'Ocupadas', n:counts.occupied||0},
    {key:'rejected', label:'Rechazadas', n:counts.rejected||0},
    {key:'inactive', label:'Inactivas', n:counts.inactive||0},
  ];
  const filtered = rows.filter(b =>
    (estado==='todos' || b.status===estado) &&
    (b.title.toLowerCase().includes(search.toLowerCase()) || b.sector.toLowerCase().includes(search.toLowerCase())));

  const doDelete = () => { setRows(rs=>rs.filter(r=>r.id!==del.id)); setDel(null); };

  // ── Detail ──
  if (detail) {
    const b = rows.find(r=>r.id===detail) || detail;
    return <GestorBodegaDetalle b={b} onBack={()=>setDetail(null)} goPublicar={goPublicar}/>;
  }

  const Acciones = ({ b, compact }) => {
    const blocked = b.activeReservas > 0;
    return (
      <div style={{display:'flex',gap:8}}>
        <button onClick={()=>goPublicar(b)} style={{flex:compact?1:'none',display:'flex',alignItems:'center',justifyContent:'center',gap:6,padding:compact?'8px 0':'8px 14px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:8,cursor:'pointer',fontSize:12.5,fontWeight:500,fontFamily:'inherit'}}>
          <IconEdit size={13}/> Editar
        </button>
        <div title={blocked?`No se puede eliminar: tiene ${b.activeReservas} reserva(s) activa(s) o futura(s).`:''} style={{flex:compact?1:'none',position:'relative'}}>
          <button disabled={blocked} onClick={()=>!blocked&&setDel(b)}
            style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'center',gap:6,padding:compact?'8px 0':'8px 14px',
              background:blocked?'#F9FAFB':'#FEF2F2',color:blocked?'#C7CBD1':'#DC2626',border:'none',borderRadius:8,
              cursor:blocked?'not-allowed':'pointer',fontSize:12.5,fontWeight:500,fontFamily:'inherit'}}>
            {blocked ? <IconLock size={12}/> : <IconTrash size={13}/>} Eliminar
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:18,flexWrap:'wrap',gap:12}}>
        <div>
          <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:0}}>Mis bodegas</h1>
          <p style={{fontSize:13,color:'#6B7280',margin:'4px 0 0'}}>Gestiona tus espacios publicados y su estado de verificación.</p>
        </div>
        <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
          <GSearch value={search} onChange={setSearch} placeholder="Buscar por nombre o sector" width={230}/>
          <GViewToggle value={vista} onChange={()=>{}} options={[
            {key:'tarjetas',label:'Tarjetas',icon:<IconGrid size={15}/>},
            {key:'tabla',label:'Tabla',icon:<IconList size={15}/>},
          ]}/>
          <button onClick={()=>goPublicar(null)} style={{display:'flex',alignItems:'center',gap:7,padding:'10px 18px',background:PURPLE,color:'white',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:600,fontFamily:'inherit',boxShadow:'0 2px 8px rgba(117,81,233,0.35)'}}>
            <IconPlus size={16} color="white"/> Publicar bodega
          </button>
        </div>
      </div>

      {/* Chips por estado */}
      <div style={{display:'flex',gap:8,marginBottom:20,flexWrap:'wrap'}}>
        {chips.map(c=>(
          <button key={c.key} onClick={()=>setEstado(c.key)}
            style={{display:'flex',alignItems:'center',gap:7,padding:'7px 14px',borderRadius:20,cursor:'pointer',fontFamily:'inherit',fontSize:12.5,fontWeight:500,
              border:estado===c.key?`1.5px solid ${PURPLE}`:'1px solid #E5E7EB',background:estado===c.key?'#F5F3FF':'white',color:estado===c.key?PURPLE:'#6B7280'}}>
            {c.label}<span style={{background:estado===c.key?PURPLE:'#E5E7EB',color:estado===c.key?'white':'#6B7280',borderRadius:10,fontSize:11,fontWeight:600,padding:'1px 7px'}}>{c.n}</span>
          </button>
        ))}
      </div>

      {filtered.length===0 && (
        <div style={{background:'white',borderRadius:14,padding:'56px 24px',textAlign:'center',border:'1px dashed #D1D5DB'}}>
          <div style={{width:56,height:56,borderRadius:14,background:'#F5F3FF',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}><IconBuilding size={26} color={PURPLE}/></div>
          <p style={{fontSize:15,fontWeight:600,color:'#111827',margin:'0 0 4px'}}>No hay bodegas con este filtro</p>
          <p style={{fontSize:13,color:'#6B7280',margin:0}}>Cambia el filtro o publica una nueva bodega.</p>
        </div>
      )}

      {/* TARJETAS */}
      {vista==='tarjetas' && filtered.length>0 && (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))',gap:20}}>
          {filtered.map(b=>(
            <div key={b.id} style={{background:'white',borderRadius:16,overflow:'hidden',boxShadow:'0 1px 6px rgba(0,0,0,0.07)',border:'1px solid #EDEEF2',display:'flex',flexDirection:'column'}}>
              <div style={{position:'relative',height:168,cursor:'pointer'}} onClick={()=>setDetail(b.id)}>
                <img src={b.image} alt={b.title} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                <div style={{position:'absolute',top:11,right:11}}><GBadge status={b.status}/></div>
                {b.activeReservas>0 && <div style={{position:'absolute',bottom:11,left:11,background:'rgba(17,24,39,0.82)',color:'white',fontSize:11,fontWeight:600,padding:'4px 10px',borderRadius:7}}>{b.activeReservas} reserva{b.activeReservas>1?'s':''} vigente{b.activeReservas>1?'s':''}</div>}
              </div>
              <div style={{padding:'15px 17px',display:'flex',flexDirection:'column',flex:1}}>
                <h3 style={{fontWeight:600,color:'#111827',fontSize:14.5,margin:'0 0 3px'}}>{b.title}</h3>
                <p style={{color:'#6B7280',fontSize:12.5,margin:'0 0 2px'}}>{b.direction}</p>
                <p style={{color:'#9CA3AF',fontSize:11.5,margin:0}}>{b.type} · {b.size} m²</p>
                {b.status==='rejected' && b.rejectReason && (
                  <div style={{marginTop:10,display:'flex',gap:6,alignItems:'flex-start'}}>
                    <span style={{flexShrink:0,marginTop:1}}><IconAlert size={12} color="#DC2626"/></span>
                    <p style={{fontSize:11.5,color:'#9CA3AF',margin:0,lineHeight:1.45}}><span style={{color:'#DC2626',fontWeight:600}}>Rechazada · </span>{b.rejectReason}</p>
                  </div>
                )}
                <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',margin:'12px 0 12px'}}>
                  <span style={{color:PURPLE,fontWeight:700,fontSize:17}}>${b.price}<span style={{fontSize:12,fontWeight:500,color:'#9CA3AF'}}> /mes</span></span>
                  <button onClick={()=>setDetail(b.id)} style={{display:'flex',alignItems:'center',gap:5,border:'none',background:'none',color:PURPLE,fontWeight:600,fontSize:12.5,cursor:'pointer',fontFamily:'inherit'}}>Ver detalle <IconChevronRight size={13} color={PURPLE}/></button>
                </div>
                <div style={{marginTop:'auto'}}><Acciones b={b} compact/></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TABLA */}
      {vista==='tabla' && filtered.length>0 && (
        <div style={{background:'white',borderRadius:12,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',overflow:'hidden',overflowX:'auto'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,minWidth:760}}>
            <thead>
              <tr style={{background:'#F9FAFB',borderBottom:'1px solid #E5E7EB'}}>
                {['BODEGA','SECTOR','TIPO · TAMAÑO','PRECIO','ESTADO','ACCIONES'].map(h=>(
                  <th key={h} style={{padding:'13px 18px',textAlign:'left',fontWeight:600,color:'#6B7280',fontSize:11,letterSpacing:'0.05em',whiteSpace:'nowrap'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b,i)=>(
                <tr key={b.id} style={{borderBottom:'1px solid #F3F4F6',background:i%2===0?'white':'#FAFAFB'}}>
                  <td style={{padding:'12px 18px'}}>
                    <div style={{display:'flex',alignItems:'center',gap:11,cursor:'pointer'}} onClick={()=>setDetail(b.id)}>
                      <img src={b.image} alt={b.title} style={{width:48,height:48,borderRadius:8,objectFit:'cover',flexShrink:0}}/>
                      <div><p style={{fontWeight:600,color:'#111827',margin:0}}>{b.title}</p><p style={{color:'#9CA3AF',fontSize:11.5,margin:'2px 0 0'}}>{b.direction}</p></div>
                    </div>
                  </td>
                  <td style={{padding:'12px 18px',color:'#6B7280'}}>{b.sector}</td>
                  <td style={{padding:'12px 18px',color:'#374151'}}>{b.type}<br/><span style={{color:'#9CA3AF',fontSize:12}}>{b.size} m²</span></td>
                  <td style={{padding:'12px 18px',color:PURPLE,fontWeight:600}}>${b.price}/mes</td>
                  <td style={{padding:'12px 18px'}}><GBadge status={b.status} solid/></td>
                  <td style={{padding:'12px 18px'}}><Acciones b={b}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal eliminar */}
      {del && (
        <div onClick={()=>setDel(null)} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.5)',zIndex:80,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:16,maxWidth:420,width:'100%',padding:'26px 26px 22px',boxShadow:'0 20px 60px rgba(0,0,0,0.3)'}}>
            <div style={{width:46,height:46,borderRadius:12,background:'#FEF2F2',display:'flex',alignItems:'center',justifyContent:'center',marginBottom:14}}><IconTrash size={20} color="#DC2626"/></div>
            <h3 style={{fontSize:17,fontWeight:600,color:'#111827',margin:'0 0 6px'}}>Eliminar bodega</h3>
            <p style={{fontSize:13.5,color:'#6B7280',margin:'0 0 20px',lineHeight:1.5}}>¿Seguro que deseas eliminar <strong style={{color:'#374151'}}>{del.title}</strong>? Esta acción no se puede deshacer.</p>
            <div style={{display:'flex',gap:10,justifyContent:'flex-end'}}>
              <button onClick={()=>setDel(null)} style={{padding:'9px 18px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Cancelar</button>
              <button onClick={doDelete} style={{padding:'9px 18px',background:'#DC2626',color:'white',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:600,fontFamily:'inherit'}}>Eliminar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ── Detalle de bodega ──
const GestorBodegaDetalle = ({ b, onBack, goPublicar }) => (
  <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
    <button onClick={onBack} style={{display:'flex',alignItems:'center',gap:7,padding:'6px 0',border:'none',background:'none',cursor:'pointer',color:PURPLE,fontSize:14,fontWeight:500,fontFamily:'inherit',marginBottom:16}}>← Volver a Mis bodegas</button>
    <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr',gap:20}} className="bk-detail-grid">
      <div style={{background:'white',borderRadius:16,overflow:'hidden',boxShadow:'0 1px 6px rgba(0,0,0,0.07)',border:'1px solid #EDEEF2'}}>
        <div style={{position:'relative',height:280}}>
          <img src={b.image} alt={b.title} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
          <div style={{position:'absolute',top:14,right:14}}><GBadge status={b.status}/></div>
        </div>
        <div style={{padding:'22px 24px'}}>
          <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:'0 0 4px'}}>{b.title}</h1>
          <p style={{fontSize:13.5,color:'#6B7280',margin:'0 0 16px',display:'flex',alignItems:'center',gap:6}}><IconMapPin size={15} color="#9CA3AF"/>{b.direction}, {b.city}</p>
          <p style={{fontSize:13.5,color:'#374151',lineHeight:1.6,margin:'0 0 20px'}}>{b.desc}</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:14}}>
            {[['Tamaño',`${b.size} m²`],['Tipo',b.type],['Tarifa',`$${b.price}/mes`]].map(([l,v])=>(
              <div key={l} style={{background:'#F9FAFB',borderRadius:10,padding:'12px 14px'}}>
                <p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 3px'}}>{l}</p>
                <p style={{fontSize:14,fontWeight:600,color:'#111827',margin:0}}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:16}}>
        {b.status==='rejected' && b.rejectReason && (
          <div style={{display:'flex',gap:9,alignItems:'flex-start',paddingBottom:16,borderBottom:'1px solid #F3F4F6'}}>
            <span style={{flexShrink:0,marginTop:2}}><IconAlert size={15} color="#DC2626"/></span>
            <div><p style={{fontSize:13,fontWeight:600,color:'#111827',margin:'0 0 3px'}}>Rechazada por el administrador</p><p style={{fontSize:12.5,color:'#6B7280',margin:0,lineHeight:1.5}}>{b.rejectReason}</p></div>
          </div>
        )}
        {b.status==='verifying' && (
          <div style={{display:'flex',gap:9,alignItems:'flex-start',paddingBottom:16,borderBottom:'1px solid #F3F4F6'}}>
            <span style={{flexShrink:0,marginTop:2}}><IconClock size={15} color="#B45309"/></span>
            <div><p style={{fontSize:13,fontWeight:600,color:'#111827',margin:'0 0 3px'}}>En revisión del administrador</p><p style={{fontSize:12.5,color:'#6B7280',margin:0,lineHeight:1.5}}>Tu bodega estará visible en el catálogo una vez aprobada. La verificación se hace una sola vez por bodega.</p></div>
          </div>
        )}
        <div style={{background:'white',borderRadius:14,padding:'18px 20px',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',border:'1px solid #EDEEF2'}}>
          <p style={{fontSize:12,fontWeight:600,color:'#9CA3AF',textTransform:'uppercase',letterSpacing:'0.05em',margin:'0 0 12px'}}>Documentación</p>
          <div style={{display:'flex',alignItems:'center',gap:12,padding:'12px 14px',background:'#F9FAFB',borderRadius:10}}>
            <div style={{width:38,height:38,borderRadius:9,background:b.permiso?'#FEE2E2':'#F3F4F6',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><IconFileText size={18} color={b.permiso?'#DC2626':'#9CA3AF'}/></div>
            <div style={{flex:1,minWidth:0}}>
              <p style={{fontSize:13,fontWeight:600,color:'#111827',margin:0}}>Permiso de bomberos</p>
              <p style={{fontSize:11.5,color:'#9CA3AF',margin:'2px 0 0',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{b.permiso || 'No adjuntado'}</p>
            </div>
            {b.permiso && <IconEye size={16} color="#9CA3AF"/>}
          </div>
        </div>
        <div style={{display:'flex',gap:10}}>
          <button onClick={()=>goPublicar(b)} style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:7,padding:'11px 0',background:PURPLE,color:'white',border:'none',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}><IconEdit size={15} color="white"/> Editar bodega</button>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, {
  GP_BODEGAS_INIT, GP_RESERVAS, GP_BS, GP_PAGO, GBadge, GPagoBadge, GSearch, GViewToggle,
  GFieldLabel, gInput, PURPLE, GestorMisBodegas, GestorBodegaDetalle,
});
