// Leodega — Módulo 2: Flujo de reserva "instant-book" (Detalle → Pago → Comprobante)
// El pago confirma y alquila de inmediato. Sin aprobación del gestor.

const BK_PURPLE = '#7551E9';
const BK_MESES  = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const BK_MESES_LG = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const BK_POOL = ['img/Bodega1.jpg','img/bodega2.jpg','img/storage.jpg','img/bod1.png','img/bod2.png','img/bod3.png','img/bodegaa.webp'];
const BK_GESTORES = [
  { name:'Andrea Vélez',  since:'2021', rate:'~1 h' },
  { name:'Diego Salazar', since:'2020', rate:'~30 min' },
  { name:'Carlos Mora',   since:'2022', rate:'~2 h' },
  { name:'Paola Ríos',    since:'2023', rate:'~45 min' },
];
const BK_AMENITIES = ['Acceso 24/7','Vigilancia CCTV','Carga y descarga','Energía eléctrica','Piso de hormigón','Portón vehicular'];
const BK_OCUPADAS  = [8]; // bodegas no disponibles (demo) → muestra estado "No disponible"

// ── helpers de fecha ─────────────────────────────────────────────────────────
const bkFmt   = (d) => `${d.getDate()} ${BK_MESES[d.getMonth()]} ${d.getFullYear()}`;
const bkAddM  = (d, m) => { const x = new Date(d); x.setMonth(x.getMonth() + m); return x; };
const bkParse = (s) => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };

const enrichBodega = (b) => {
  const gallery = [b.image, ...BK_POOL.filter(p => p !== b.image)].slice(0, 5);
  const g = BK_GESTORES[b.id % BK_GESTORES.length];
  const ams = BK_AMENITIES.filter((_, i) => (b.id + i) % 5 !== 0).slice(0, 5);
  const available = !BK_OCUPADAS.includes(b.id);
  const desc = `Bodega tipo ${b.type.toLowerCase()} de ${b.size} m² ubicada en ${b.sector}, ${b.city}. ` +
    `Espacio limpio y seguro, ideal para almacenaje comercial o personal. Acceso pavimentado para vehículos de carga y contrato mensual flexible. Precio transparente, sin comisiones ocultas.`;
  return { ...b, gallery, gestor: g, amenities: ams, available, desc };
};

// ── toast ────────────────────────────────────────────────────────────────────
const BkToast = ({ msg, onDone }) => {
  React.useEffect(() => { const id = setTimeout(onDone, 2600); return () => clearTimeout(id); }, []);
  return (
    <div style={{position:'fixed',bottom:26,left:'50%',transform:'translateX(-50%)',zIndex:3000,background:'#111827',color:'white',padding:'12px 20px',borderRadius:10,fontSize:13.5,fontWeight:500,boxShadow:'0 10px 30px rgba(0,0,0,0.3)',display:'flex',alignItems:'center',gap:10}}>
      <span style={{width:18,height:18,borderRadius:'50%',background:'#16A34A',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </span>
      {msg}
    </div>
  );
};

// ── estrellas ─────────────────────────────────────────────────────────────────
const BkStars = ({ rating, reviews }) => (
  <div style={{display:'flex',alignItems:'center',gap:5}}>
    <IconStar size={15} color="#FFA500" fill="#FFA500"/>
    <span style={{fontSize:13,fontWeight:700,color:'#111827'}}>{rating.toFixed(1)}</span>
    <span style={{fontSize:13,color:'#9CA3AF'}}>· {reviews} reseñas</span>
  </div>
);

// ── galería (mosaico / carrusel) ────────────────────────────────────────────────
const BkGallery = ({ b, variant }) => {
  const [idx, setIdx] = React.useState(0);
  if (variant === 'carrusel') {
    return (
      <div>
        <div style={{position:'relative',height:380,borderRadius:16,overflow:'hidden',background:'#F3F4F6'}}>
          <img src={b.gallery[idx]} alt={b.title} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
          <span style={{position:'absolute',top:14,left:14,background:'rgba(17,24,39,0.78)',color:'white',fontSize:12,fontWeight:600,padding:'5px 12px',borderRadius:20}}>{b.type}</span>
          <div style={{position:'absolute',bottom:14,right:14,background:'rgba(17,24,39,0.7)',color:'white',fontSize:12,fontWeight:600,padding:'5px 12px',borderRadius:20}}>{idx+1} / {b.gallery.length}</div>
          {['‹','›'].map((a,i)=>(
            <button key={a} onClick={()=>setIdx(p=>(p + (i?1:-1) + b.gallery.length) % b.gallery.length)}
              style={{position:'absolute',top:'50%',[i?'right':'left']:14,transform:'translateY(-50%)',width:40,height:40,borderRadius:'50%',border:'none',background:'rgba(255,255,255,0.92)',cursor:'pointer',fontSize:20,color:'#111827',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 8px rgba(0,0,0,0.2)'}}>{a}</button>
          ))}
        </div>
        <div style={{display:'flex',gap:8,marginTop:10}}>
          {b.gallery.map((g,i)=>(
            <button key={i} onClick={()=>setIdx(i)} style={{flex:1,height:64,borderRadius:9,overflow:'hidden',border:i===idx?`2px solid ${BK_PURPLE}`:'2px solid transparent',padding:0,cursor:'pointer',background:'none'}}>
              <img src={g} alt="" style={{width:'100%',height:'100%',objectFit:'cover',opacity:i===idx?1:0.7}}/>
            </button>
          ))}
        </div>
      </div>
    );
  }
  // mosaico
  return (
    <div style={{position:'relative',display:'grid',gridTemplateColumns:'1.7fr 1fr 1fr',gridTemplateRows:'1fr 1fr',gap:8,height:380,borderRadius:16,overflow:'hidden'}} className="bk-mosaic">
      <img src={b.gallery[0]} alt={b.title} style={{gridRow:'1 / span 2',width:'100%',height:'100%',objectFit:'cover'}}/>
      {b.gallery.slice(1,5).map((g,i)=><img key={i} src={g} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>)}
      <span style={{position:'absolute',top:14,left:14,background:'rgba(17,24,39,0.78)',color:'white',fontSize:12,fontWeight:600,padding:'5px 12px',borderRadius:20}}>{b.type}</span>
      <button style={{position:'absolute',bottom:14,right:14,background:'white',border:'1px solid #E5E7EB',fontSize:12.5,fontWeight:600,color:'#111827',padding:'8px 14px',borderRadius:9,cursor:'pointer',display:'flex',alignItems:'center',gap:7,boxShadow:'0 2px 8px rgba(0,0,0,0.12)'}}>
        <IconGrid size={14} color="#111827"/> Ver todas las fotos
      </button>
    </div>
  );
};

// ── mini mapa Leaflet ──────────────────────────────────────────────────────────
const BkMiniMap = ({ b }) => {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !ref.current) return;
    const map = window.L.map(ref.current, { scrollWheelZoom:false, zoomControl:true, attributionControl:false }).setView([b.lat, b.lng], 14);
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { subdomains:'abcd', maxZoom:19 }).addTo(map);
    const icon = window.L.divIcon({ className:'', iconSize:null, iconAnchor:[0,0], html:`<div style="transform:translate(-50%,-100%);background:${BK_PURPLE};color:white;font:600 12px/1 Poppins,sans-serif;padding:7px 11px;border-radius:18px;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.28);border:2px solid white;">$${b.price}/mes</div>` });
    window.L.marker([b.lat, b.lng], { icon }).addTo(map);
    setTimeout(() => map.invalidateSize(), 200);
    return () => map.remove();
  }, [b.id]);
  return <div ref={ref} style={{height:260,borderRadius:14,overflow:'hidden',border:'1px solid #E5E7EB',zIndex:1}}></div>;
};

// ── calendario de disponibilidad ────────────────────────────────────────────────
const BkAvailability = ({ start, onPick }) => {
  const year = 2026, month = 5; // junio 2026
  const occupied = [4,5,6,18,19,25];
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // lunes primero
  const cells = Array.from({ length: 42 }, (_, i) => i - firstDow + 1);
  const startD = bkParse(start);
  const selDay = (startD.getFullYear()===year && startD.getMonth()===month) ? startD.getDate() : null;
  return (
    <div>
      <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:12}}>
        <span style={{display:'flex',alignItems:'center',gap:6,fontSize:12.5,color:'#6B7280'}}><span style={{width:11,height:11,borderRadius:3,background:'#F3F4F6',border:'1px solid #E5E7EB'}}></span>Ocupada</span>
        <span style={{display:'flex',alignItems:'center',gap:6,fontSize:12.5,color:'#6B7280'}}><span style={{width:11,height:11,borderRadius:3,background:BK_PURPLE}}></span>Tu inicio</span>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:5}}>
        {['L','M','M','J','V','S','D'].map((d,i)=><div key={i} style={{textAlign:'center',fontSize:11,fontWeight:600,color:'#9CA3AF',padding:'2px 0'}}>{d}</div>)}
        {cells.map((d,i)=>{
          const valid = d>=1 && d<=30;
          const occ = occupied.includes(d);
          const sel = d===selDay;
          return (
            <button key={i} disabled={!valid||occ} onClick={()=>onPick(`${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`)}
              style={{aspectRatio:'1',borderRadius:8,border:'none',fontSize:12.5,fontWeight:sel?700:500,fontFamily:'inherit',
                cursor:(valid&&!occ)?'pointer':'default',
                background: sel?BK_PURPLE : occ?'#F3F4F6' : valid?'white':'transparent',
                color: sel?'white' : occ?'#C4C9D2' : valid?'#374151':'transparent',
                border: valid&&!occ&&!sel?'1px solid #E5E7EB':'1px solid transparent',
                textDecoration: occ?'line-through':'none'}}>
              {valid?d:''}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ── desglose de precio ──────────────────────────────────────────────────────────
const bkQuote = (b, months) => {
  const subtotal = b.price * months;
  const servicio = Math.round(subtotal * 0.06);
  const deposito = b.price;
  return { subtotal, servicio, deposito, total: subtotal + servicio + deposito };
};

const BkPriceRows = ({ b, months, compact }) => {
  const q = bkQuote(b, months);
  const Row = ({ l, v, sub }) => (
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',fontSize:compact?12.5:13.5,color:'#374151',marginBottom:sub?2:9}}>
      <span style={{textDecoration:'underline',textDecorationColor:'#E5E7EB',textUnderlineOffset:3}}>{l}</span><span>${v}</span>
    </div>
  );
  return (
    <div>
      <Row l={`$${b.price} × ${months} mes${months>1?'es':''}`} v={q.subtotal}/>
      <Row l="Tarifa de servicio Leodega" v={q.servicio}/>
      <Row l="Depósito de garantía" v={q.deposito}/>
      <div style={{fontSize:11,color:'#9CA3AF',margin:'-2px 0 12px'}}>Depósito reembolsable al finalizar el contrato.</div>
      <div style={{borderTop:'1px solid #E5E7EB',paddingTop:12,display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
        <span style={{fontSize:15,fontWeight:700,color:'#111827'}}>Total</span>
        <span style={{fontSize:18,fontWeight:700,color:'#111827'}}>${q.total} <span style={{fontSize:12,fontWeight:500,color:'#6B7280'}}>USD</span></span>
      </div>
    </div>
  );
};

// ── controles de reserva (fechas + meses) ──────────────────────────────────────
const BkDateControls = ({ start, setStart, months, setMonths, row }) => {
  const inEl = {width:'100%',padding:'10px 12px',border:'1px solid #D1D5DB',borderRadius:9,fontSize:13.5,fontFamily:'inherit',outline:'none',background:'white',color:'#111827'};
  return (
    <div style={{display:row?'flex':'grid',gridTemplateColumns:row?undefined:'1fr 1fr',gap:10,alignItems:row?'flex-end':'stretch'}}>
      <div style={{flex:row?1:undefined}}>
        <label style={{display:'block',fontSize:11,fontWeight:600,color:'#9CA3AF',textTransform:'uppercase',letterSpacing:'.05em',marginBottom:5}}>Inicio</label>
        <input type="date" value={start} min="2026-06-18" onChange={e=>setStart(e.target.value)} style={inEl}/>
      </div>
      <div style={{flex:row?1:undefined}}>
        <label style={{display:'block',fontSize:11,fontWeight:600,color:'#9CA3AF',textTransform:'uppercase',letterSpacing:'.05em',marginBottom:5}}>Duración</label>
        <select value={months} onChange={e=>setMonths(Number(e.target.value))} style={{...inEl,cursor:'pointer'}}>
          {[1,2,3,6,12].map(m=><option key={m} value={m}>{m} mes{m>1?'es':''}</option>)}
        </select>
      </div>
    </div>
  );
};

// ── panel de reserva (sidebar) ──────────────────────────────────────────────────
const BkReservationPanel = ({ b, start, setStart, months, setMonths, onReservar, onAsk }) => (
  <div style={{background:'white',border:'1px solid #E5E7EB',borderRadius:18,padding:'22px 22px 20px',boxShadow:'0 8px 30px rgba(17,24,39,0.08)',position:'sticky',top:24}}>
    <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:4}}>
      <div><span style={{fontSize:24,fontWeight:700,color:'#111827'}}>${b.price}</span><span style={{fontSize:14,color:'#6B7280'}}> /mes</span></div>
      <BkStars rating={b.rating} reviews={b.reviews}/>
    </div>
    {!b.available && (
      <div style={{margin:'14px 0 4px',background:'#FEE2E2',color:'#DC2626',borderRadius:10,padding:'10px 14px',fontSize:13,fontWeight:600,textAlign:'center'}}>No disponible actualmente</div>
    )}
    {b.available && (
      <div style={{margin:'16px 0',border:'1px solid #E5E7EB',borderRadius:12,padding:14}}>
        <BkDateControls start={start} setStart={setStart} months={months} setMonths={setMonths}/>
      </div>
    )}
    {b.available && <div style={{marginBottom:18}}><BkPriceRows b={b} months={months}/></div>}
    <button onClick={onReservar} disabled={!b.available}
      style={{width:'100%',padding:'14px 0',background:b.available?BK_PURPLE:'#E5E7EB',color:b.available?'white':'#9CA3AF',border:'none',borderRadius:11,cursor:b.available?'pointer':'not-allowed',fontSize:15,fontWeight:600,fontFamily:'inherit'}}>
      {b.available?'Reservar al instante':'No disponible'}
    </button>
    <button onClick={onAsk} style={{width:'100%',marginTop:10,padding:'12px 0',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:11,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
      <IconMessageCircle size={16} color="#374151"/> Preguntar al gestor
    </button>
    {b.available && <p style={{fontSize:11.5,color:'#9CA3AF',textAlign:'center',margin:'12px 0 0',lineHeight:1.5}}>Reserva instantánea — el pago confirma el alquiler sin aprobación del gestor.</p>}
  </div>
);

// ── barra inferior de reserva ────────────────────────────────────────────────────
const BkBottomBar = ({ b, start, setStart, months, setMonths, onReservar, onAsk }) => {
  const q = bkQuote(b, months);
  return (
    <div style={{position:'fixed',left:0,right:0,bottom:0,zIndex:1200,background:'white',borderTop:'1px solid #E5E7EB',boxShadow:'0 -6px 24px rgba(17,24,39,0.08)',padding:'12px 28px'}}>
      <div style={{maxWidth:1180,margin:'0 auto',display:'flex',alignItems:'flex-end',gap:18,flexWrap:'wrap'}}>
        <div style={{flexShrink:0}}>
          <div style={{fontSize:12,color:'#6B7280'}}>{b.available?`Total · ${months} mes${months>1?'es':''}`:'Estado'}</div>
          {b.available
            ? <div><span style={{fontSize:22,fontWeight:700,color:'#111827'}}>${q.total}</span><span style={{fontSize:12,color:'#6B7280'}}> USD</span></div>
            : <div style={{fontSize:15,fontWeight:700,color:'#DC2626'}}>No disponible</div>}
        </div>
        {b.available && <div style={{flex:1,minWidth:260,maxWidth:420}}><BkDateControls start={start} setStart={setStart} months={months} setMonths={setMonths} row/></div>}
        <div style={{display:'flex',gap:10,marginLeft:'auto'}}>
          <button onClick={onAsk} style={{padding:'13px 18px',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:11,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit',display:'flex',alignItems:'center',gap:8}}>
            <IconMessageCircle size={16} color="#374151"/> <span className="hidden sm:inline">Preguntar al gestor</span>
          </button>
          <button onClick={onReservar} disabled={!b.available} style={{padding:'13px 28px',background:b.available?BK_PURPLE:'#E5E7EB',color:b.available?'white':'#9CA3AF',border:'none',borderRadius:11,cursor:b.available?'pointer':'not-allowed',fontSize:15,fontWeight:600,fontFamily:'inherit'}}>
            {b.available?'Reservar al instante':'No disponible'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── modal "preguntar al gestor" ─────────────────────────────────────────────────
const BkAskModal = ({ b, onClose, onSent }) => {
  const [msg, setMsg] = React.useState(`Hola, me interesa "${b.title}". ¿Sigue disponible para los próximos meses?`);
  return (
    <div onClick={onClose} style={{position:'fixed',inset:0,background:'rgba(17,24,39,0.55)',zIndex:2200,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
      <div onClick={e=>e.stopPropagation()} style={{background:'white',borderRadius:18,width:'100%',maxWidth:440,overflow:'hidden',boxShadow:'0 24px 60px rgba(0,0,0,0.3)'}}>
        <div style={{padding:'22px 24px 0'}}>
          <div style={{display:'flex',alignItems:'center',gap:11,marginBottom:6}}>
            <img src="img/perfil.jpg" alt={b.gestor.name} style={{width:42,height:42,borderRadius:'50%',objectFit:'cover'}}/>
            <div>
              <h4 style={{fontSize:16,fontWeight:700,color:'#111827',margin:0}}>Preguntar a {b.gestor.name}</h4>
              <p style={{fontSize:12.5,color:'#6B7280',margin:'2px 0 0'}}>Consulta previa · sin compromiso</p>
            </div>
          </div>
        </div>
        <div style={{padding:'14px 24px 0'}}>
          <textarea value={msg} onChange={e=>setMsg(e.target.value)} rows={4} style={{width:'100%',padding:'12px 14px',border:'1px solid #D1D5DB',borderRadius:11,fontSize:13.5,fontFamily:'inherit',outline:'none',resize:'vertical',color:'#111827',boxSizing:'border-box'}}/>
        </div>
        <div style={{padding:'14px 24px 22px',display:'flex',gap:10,justifyContent:'flex-end'}}>
          <button onClick={onClose} style={{padding:'10px 18px',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>Cancelar</button>
          <button onClick={onSent} style={{padding:'10px 20px',background:BK_PURPLE,color:'white',border:'none',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit',display:'flex',alignItems:'center',gap:7}}>
            <IconSend size={15} color="white"/> Enviar consulta
          </button>
        </div>
      </div>
    </div>
  );
};

// ── formulario de pago (compartido por página y drawer) ──────────────────────────
const BkPaymentForm = ({ b, start, months, onPay, onBack, embedded }) => {
  const [card, setCard] = React.useState('');
  const [name, setName] = React.useState('María López');
  const [exp,  setExp]  = React.useState('');
  const [cvv,  setCvv]  = React.useState('');
  const q = bkQuote(b, months);
  const endD = bkAddM(bkParse(start), months);
  const fmtCard = v => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
  const fmtExp  = v => { const n=v.replace(/\D/g,'').slice(0,4); return n.length>2?n.slice(0,2)+'/'+n.slice(2):n; };
  const inEl = {width:'100%',padding:'11px 13px',border:'1px solid #D1D5DB',borderRadius:10,fontSize:14,fontFamily:'inherit',outline:'none',color:'#111827',boxSizing:'border-box'};
  const lbl  = {display:'block',fontSize:12,fontWeight:600,color:'#374151',marginBottom:6};
  const ready = card.replace(/\s/g,'').length>=15 && exp.length===5 && cvv.length>=3;

  return (
    <div style={{display:'grid',gridTemplateColumns:embedded?'1fr':'1.3fr 1fr',gap:embedded?20:34,alignItems:'start'}} className="bk-pay-grid">
      {/* resumen */}
      <div style={{order:embedded?0:2}}>
        <div style={{background:'white',border:'1px solid #E5E7EB',borderRadius:16,overflow:'hidden',boxShadow:embedded?'none':'0 4px 18px rgba(17,24,39,0.06)'}}>
          <div style={{display:'flex',gap:13,padding:16,borderBottom:'1px solid #F3F4F6'}}>
            <img src={b.image} alt={b.title} style={{width:80,height:80,borderRadius:11,objectFit:'cover',flexShrink:0}}/>
            <div style={{minWidth:0}}>
              <p style={{fontSize:14.5,fontWeight:600,color:'#111827',margin:'0 0 4px'}}>{b.title}</p>
              <p style={{fontSize:12.5,color:'#6B7280',margin:'0 0 4px',display:'flex',alignItems:'center',gap:5}}><IconMapPin size={13} color="#9CA3AF"/>{b.sector}, {b.city}</p>
              <BkStars rating={b.rating} reviews={b.reviews}/>
            </div>
          </div>
          <div style={{padding:16,borderBottom:'1px solid #F3F4F6'}}>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:13,color:'#374151',marginBottom:7}}><span>Período</span><span style={{fontWeight:600,color:'#111827'}}>{bkFmt(bkParse(start))} → {bkFmt(endD)}</span></div>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:13,color:'#374151'}}><span>Duración</span><span style={{fontWeight:600,color:'#111827'}}>{months} mes{months>1?'es':''}</span></div>
          </div>
          <div style={{padding:16}}><BkPriceRows b={b} months={months} compact/></div>
        </div>
        <div style={{display:'flex',alignItems:'center',gap:8,marginTop:14,background:'#F5F3FF',borderRadius:11,padding:'11px 14px'}}>
          <IconClock size={16} color={BK_PURPLE}/>
          <span style={{fontSize:12.5,color:'#5B3FC4',fontWeight:500,lineHeight:1.4}}>El pago confirma la reserva de inmediato. Sin aprobación del gestor.</span>
        </div>
      </div>

      {/* formulario */}
      <div style={{order:embedded?1:1}}>
        {!embedded && <h2 style={{fontSize:20,fontWeight:700,color:'#111827',margin:'0 0 4px'}}>Pago</h2>}
        {!embedded && <p style={{fontSize:13.5,color:'#6B7280',margin:'0 0 20px'}}>Pago simulado — no se realiza ningún cargo real.</p>}
        <div style={{display:'flex',flexDirection:'column',gap:15}}>
          <div>
            <label style={lbl}>Número de tarjeta</label>
            <div style={{position:'relative'}}>
              <input value={card} onChange={e=>setCard(fmtCard(e.target.value))} placeholder="4242 4242 4242 4242" style={inEl} inputMode="numeric"/>
              <div style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',display:'flex',gap:3}}>
                <span style={{width:26,height:16,borderRadius:3,background:'#EB001B',opacity:.85}}></span>
                <span style={{width:26,height:16,borderRadius:3,background:'#1A1F71',opacity:.85}}></span>
              </div>
            </div>
          </div>
          <div><label style={lbl}>Titular de la tarjeta</label><input value={name} onChange={e=>setName(e.target.value)} style={inEl}/></div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:13}}>
            <div><label style={lbl}>Vencimiento</label><input value={exp} onChange={e=>setExp(fmtExp(e.target.value))} placeholder="MM/AA" style={inEl} inputMode="numeric"/></div>
            <div><label style={lbl}>CVV</label><input value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,4))} placeholder="123" style={inEl} inputMode="numeric"/></div>
          </div>
          <button onClick={onPay} disabled={!ready}
            style={{marginTop:4,width:'100%',padding:'15px 0',background:ready?BK_PURPLE:'#E5E7EB',color:ready?'white':'#9CA3AF',border:'none',borderRadius:12,cursor:ready?'pointer':'not-allowed',fontSize:15.5,fontWeight:700,fontFamily:'inherit'}}>
            Confirmar y pagar ${q.total}
          </button>
          <button onClick={onBack} style={{width:'100%',padding:'11px 0',background:'none',color:'#6B7280',border:'none',cursor:'pointer',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>← Volver al detalle</button>
          <p style={{display:'flex',alignItems:'center',justifyContent:'center',gap:7,fontSize:11.5,color:'#9CA3AF',margin:0}}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            Pago cifrado y seguro · datos de ejemplo
          </p>
        </div>
      </div>
    </div>
  );
};

// ── comprobante ──────────────────────────────────────────────────────────────────
const BkReceipt = ({ b, start, months, code, onCatalogo, onReservas, onDownload }) => {
  const q = bkQuote(b, months);
  const endD = bkAddM(bkParse(start), months);
  return (
    <div style={{maxWidth:560,margin:'0 auto',padding:'40px 20px 60px'}}>
      <div style={{textAlign:'center',marginBottom:24}}>
        <div style={{width:72,height:72,borderRadius:'50%',background:'#DCFCE7',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 18px'}}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h1 style={{fontSize:24,fontWeight:700,color:'#111827',margin:'0 0 8px'}}>¡Reserva confirmada!</h1>
        <p style={{fontSize:14,color:'#6B7280',margin:0,lineHeight:1.5}}>Tu bodega quedó reservada al instante. Enviamos el comprobante a tu correo.</p>
      </div>

      <div style={{background:'white',border:'1px solid #E5E7EB',borderRadius:16,overflow:'hidden',boxShadow:'0 4px 18px rgba(17,24,39,0.06)'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 20px',background:'#F9FAFB',borderBottom:'1px solid #F3F4F6'}}>
          <div>
            <p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 3px',textTransform:'uppercase',letterSpacing:'.05em',fontWeight:600}}>N.º de reserva</p>
            <p style={{fontSize:16,fontWeight:700,color:'#111827',margin:0,fontFamily:"'JetBrains Mono',monospace",letterSpacing:'.02em'}}>{code}</p>
          </div>
          <span style={{background:'#DCFCE7',color:'#16A34A',padding:'6px 14px',borderRadius:20,fontSize:13,fontWeight:700,letterSpacing:'.03em'}}>● PAGADO</span>
        </div>
        <div style={{display:'flex',gap:13,padding:'18px 20px',borderBottom:'1px solid #F3F4F6'}}>
          <img src={b.image} alt={b.title} style={{width:64,height:64,borderRadius:11,objectFit:'cover'}}/>
          <div>
            <p style={{fontSize:15,fontWeight:600,color:'#111827',margin:'0 0 4px'}}>{b.title}</p>
            <p style={{fontSize:12.5,color:'#6B7280',margin:0,display:'flex',alignItems:'center',gap:5}}><IconMapPin size={13} color="#9CA3AF"/>{b.sector}, {b.city} · {b.size} m²</p>
          </div>
        </div>
        <div style={{padding:'18px 20px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:16}}>
          {[['Inicio',bkFmt(bkParse(start))],['Fin',bkFmt(endD)],['Duración',`${months} mes${months>1?'es':''}`],['Gestor',b.gestor.name]].map(([l,v])=>(
            <div key={l}><p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 3px'}}>{l}</p><p style={{fontSize:14,fontWeight:600,color:'#111827',margin:0}}>{v}</p></div>
          ))}
        </div>
        <div style={{padding:'0 20px 18px',display:'flex',justifyContent:'space-between',alignItems:'baseline',borderTop:'1px solid #F3F4F6',paddingTop:16}}>
          <span style={{fontSize:14,fontWeight:600,color:'#374151'}}>Monto pagado</span>
          <span style={{fontSize:20,fontWeight:700,color:'#111827'}}>${q.total} <span style={{fontSize:12,fontWeight:500,color:'#6B7280'}}>USD</span></span>
        </div>
      </div>

      <button onClick={onDownload} style={{width:'100%',marginTop:18,padding:'14px 0',background:BK_PURPLE,color:'white',border:'none',borderRadius:12,cursor:'pointer',fontSize:14.5,fontWeight:600,fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:9}}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Descargar PDF
      </button>
      <div style={{display:'flex',gap:12,marginTop:11}}>
        <button onClick={onReservas} style={{flex:1,padding:'12px 0',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:12,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>Ver mis reservas</button>
        <button onClick={onCatalogo} style={{flex:1,padding:'12px 0',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:12,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>Volver al catálogo</button>
      </div>
    </div>
  );
};

// ── encabezado del flujo (top bar + pasos) ───────────────────────────────────────
const BkStepHeader = ({ step, onClose }) => {
  const steps = [['detail','Detalle'],['pago','Pago'],['comprobante','Comprobante']];
  const curIdx = steps.findIndex(s => s[0] === step);
  return (
    <header style={{position:'sticky',top:0,zIndex:1400,background:'white',borderBottom:'1px solid #E5E7EB',height:64,display:'flex',alignItems:'center',padding:'0 24px',gap:18}}>
      <button onClick={onClose} style={{display:'flex',alignItems:'center',gap:7,background:'none',border:'none',cursor:'pointer',color:'#374151',fontSize:14,fontWeight:600,fontFamily:'inherit',padding:0}}>
        <IconX size={18} color="#374151"/> <span className="hidden sm:inline">Salir</span>
      </button>
      <img src="img/LOGO_H_1.png" alt="Leodega" style={{height:30}}/>
      <div style={{display:'flex',alignItems:'center',gap:6,marginLeft:'auto'}} className="hidden md:flex">
        {steps.map(([k,l],i)=>(
          <React.Fragment key={k}>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <span style={{width:24,height:24,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:700,
                background:i<curIdx?'#DCFCE7':i===curIdx?BK_PURPLE:'#F3F4F6',color:i<curIdx?'#16A34A':i===curIdx?'white':'#9CA3AF'}}>
                {i<curIdx?'✓':i+1}
              </span>
              <span style={{fontSize:13,fontWeight:i===curIdx?700:500,color:i===curIdx?'#111827':'#9CA3AF'}}>{l}</span>
            </div>
            {i<2 && <span style={{width:26,height:1,background:'#E5E7EB'}}></span>}
          </React.Fragment>
        ))}
      </div>
    </header>
  );
};

// ── orquestador del flujo ─────────────────────────────────────────────────────────
const BookingFlow = ({ b: raw, onClose, onReservas, orgContext, onConfirmed }) => {
  const t = useBookingTweaks();
  const b = React.useMemo(() => enrichBodega(raw), [raw.id]);
  const [step, setStep]       = React.useState('detail');
  const [drawer, setDrawer]   = React.useState(false);
  const [ask, setAsk]         = React.useState(false);
  const [toast, setToast]     = React.useState(null);
  const [start, setStart]     = React.useState('2026-06-18');
  const [months, setMonths]   = React.useState(3);
  const [code]                = React.useState(() => 'LEO-' + Math.floor(100000 + Math.random()*900000));

  const bottombar = t.reservaLayout === 'bottombar' && step === 'detail';
  const onReservar = () => { if (t.checkoutFlow === 'drawer') setDrawer(true); else { setStep('pago'); window.scrollTo(0,0); } };
  const onPay = () => { setDrawer(false); setStep('comprobante'); window.scrollTo(0,0); if (orgContext && onConfirmed) onConfirmed({ b, start, months, code }); };

  return (
    <div style={{position:'fixed',inset:0,zIndex:1000,background:'#F5F6FA',overflowY:'auto',fontFamily:"'Poppins',sans-serif"}}>
      <BkStepHeader step={step} onClose={onClose}/>
      {orgContext && (
        <div style={{background:'#F5F3FF',borderBottom:'1px solid #EDE9FE',padding:'9px 24px',display:'flex',alignItems:'center',justifyContent:'center',gap:9,fontSize:12.5,color:'#6342D6',fontWeight:500}}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#7551E9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01"/></svg>
          Reservando a nombre de <b style={{fontWeight:600}}>{orgContext.name}</b>
        </div>
      )}

      {/* ░░ DETALLE ░░ */}
      {step === 'detail' && (
        <div style={{maxWidth:1180,margin:'0 auto',padding: bottombar ? '24px 28px 120px' : '24px 28px 48px'}}>
          <div style={{marginBottom:16}}>
            <div style={{display:'flex',alignItems:'center',gap:10,flexWrap:'wrap',marginBottom:6}}>
              <h1 style={{fontSize:26,fontWeight:700,color:'#111827',margin:0}}>{b.title}</h1>
              {b.available
                ? <span style={{background:'#DCFCE7',color:'#16A34A',padding:'4px 12px',borderRadius:20,fontSize:12,fontWeight:600}}>Disponible</span>
                : <span style={{background:'#EDE9FE',color:BK_PURPLE,padding:'4px 12px',borderRadius:20,fontSize:12,fontWeight:600}}>Ocupada</span>}
            </div>
            <div style={{display:'flex',alignItems:'center',gap:16,flexWrap:'wrap'}}>
              <BkStars rating={b.rating} reviews={b.reviews}/>
              <span style={{fontSize:13.5,color:'#6B7280',display:'flex',alignItems:'center',gap:5}}><IconMapPin size={14} color="#9CA3AF"/>{b.sector}, {b.city} — Ecuador</span>
            </div>
          </div>

          <BkGallery b={b} variant={t.galeria}/>

          <div style={{display:'grid',gridTemplateColumns: t.reservaLayout==='sidebar' ? 'minmax(0,1fr) 360px' : 'minmax(0,1fr)',gap:36,marginTop:28,alignItems:'start'}} className="bk-detail-grid">
            {/* columna principal */}
            <div style={{minWidth:0}}>
              <div style={{display:'flex',gap:10,flexWrap:'wrap',paddingBottom:22,borderBottom:'1px solid #E5E7EB',marginBottom:22}}>
                {[[`${b.size} m²`,'Superficie'],[b.type,'Tipo'],['Mensual','Contrato'],['USD','Moneda']].map(([v,l])=>(
                  <div key={l} style={{flex:'1 1 130px',background:'white',border:'1px solid #E5E7EB',borderRadius:12,padding:'12px 14px'}}>
                    <p style={{fontSize:16,fontWeight:700,color:'#111827',margin:'0 0 2px'}}>{v}</p>
                    <p style={{fontSize:12,color:'#9CA3AF',margin:0}}>{l}</p>
                  </div>
                ))}
              </div>

              <h3 style={{fontSize:17,fontWeight:700,color:'#111827',margin:'0 0 10px'}}>Sobre esta bodega</h3>
              <p style={{fontSize:14.5,color:'#374151',lineHeight:1.65,margin:'0 0 24px',textWrap:'pretty'}}>{b.desc}</p>

              <h3 style={{fontSize:17,fontWeight:700,color:'#111827',margin:'0 0 14px'}}>Características</h3>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(180px,1fr))',gap:12,marginBottom:28}}>
                {b.amenities.map(a=>(
                  <div key={a} style={{display:'flex',alignItems:'center',gap:10,fontSize:13.5,color:'#374151'}}>
                    <span style={{width:26,height:26,borderRadius:8,background:'#F5F3FF',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={BK_PURPLE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    </span>{a}
                  </div>
                ))}
              </div>

              {/* gestor */}
              <h3 style={{fontSize:17,fontWeight:700,color:'#111827',margin:'0 0 14px'}}>Tu gestor</h3>
              <div style={{display:'flex',alignItems:'center',gap:14,background:'white',border:'1px solid #E5E7EB',borderRadius:14,padding:'16px 18px',marginBottom:28}}>
                <img src="img/perfil.jpg" alt={b.gestor.name} style={{width:54,height:54,borderRadius:'50%',objectFit:'cover'}}/>
                <div style={{flex:1}}>
                  <div style={{display:'flex',alignItems:'center',gap:7}}>
                    <p style={{fontSize:15,fontWeight:600,color:'#111827',margin:0}}>{b.gestor.name}</p>
                    <span style={{display:'flex',alignItems:'center',gap:3,background:'#EDE9FE',color:BK_PURPLE,fontSize:11,fontWeight:600,padding:'2px 8px',borderRadius:20}}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={BK_PURPLE} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>Verificado
                    </span>
                  </div>
                  <p style={{fontSize:12.5,color:'#6B7280',margin:'3px 0 0'}}>Miembro desde {b.gestor.since} · Responde en {b.gestor.rate}</p>
                </div>
                <button onClick={()=>setAsk(true)} style={{padding:'9px 16px',background:'white',color:BK_PURPLE,border:`1px solid ${BK_PURPLE}`,borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:600,fontFamily:'inherit'}}>Contactar</button>
              </div>

              {/* disponibilidad */}
              <h3 style={{fontSize:17,fontWeight:700,color:'#111827',margin:'0 0 6px'}}>Disponibilidad</h3>
              <p style={{fontSize:13.5,color:'#6B7280',margin:'0 0 16px'}}>Junio 2026 · elige tu fecha de inicio</p>
              <div style={{background:'white',border:'1px solid #E5E7EB',borderRadius:14,padding:18,marginBottom:28,maxWidth:440}}>
                <BkAvailability start={start} onPick={setStart}/>
              </div>

              {/* mapa */}
              {t.mostrarMapa && <>
                <h3 style={{fontSize:17,fontWeight:700,color:'#111827',margin:'0 0 14px'}}>Ubicación</h3>
                <BkMiniMap b={b}/>
              </>}
            </div>

            {/* panel lateral */}
            {t.reservaLayout === 'sidebar' && (
              <div style={{minWidth:0}}>
                <BkReservationPanel b={b} start={start} setStart={setStart} months={months} setMonths={setMonths} onReservar={onReservar} onAsk={()=>setAsk(true)}/>
              </div>
            )}
          </div>
        </div>
      )}

      {/* barra inferior */}
      {bottombar && <BkBottomBar b={b} start={start} setStart={setStart} months={months} setMonths={setMonths} onReservar={onReservar} onAsk={()=>setAsk(true)}/>}

      {/* ░░ PAGO (página) ░░ */}
      {step === 'pago' && (
        <div style={{maxWidth:980,margin:'0 auto',padding:'34px 28px 60px'}}>
          <BkPaymentForm b={b} start={start} months={months} onPay={onPay} onBack={()=>{setStep('detail');window.scrollTo(0,0);}}/>
        </div>
      )}

      {/* ░░ PAGO (drawer) ░░ */}
      {drawer && (
        <div onClick={()=>setDrawer(false)} style={{position:'fixed',inset:0,zIndex:1600,background:'rgba(17,24,39,0.5)',display:'flex',justifyContent:'flex-end'}}>
          <div onClick={e=>e.stopPropagation()} style={{width:'100%',maxWidth:460,background:'#F5F6FA',height:'100%',overflowY:'auto',boxShadow:'-12px 0 40px rgba(0,0,0,0.2)'}} className="bk-drawer">
            <div style={{position:'sticky',top:0,background:'white',borderBottom:'1px solid #E5E7EB',padding:'16px 22px',display:'flex',alignItems:'center',justifyContent:'space-between',zIndex:2}}>
              <h2 style={{fontSize:18,fontWeight:700,color:'#111827',margin:0}}>Confirmar y pagar</h2>
              <button onClick={()=>setDrawer(false)} style={{background:'none',border:'none',cursor:'pointer',padding:4}}><IconX size={20} color="#6B7280"/></button>
            </div>
            <div style={{padding:'20px 22px 40px'}}>
              <BkPaymentForm b={b} start={start} months={months} onPay={onPay} onBack={()=>setDrawer(false)} embedded/>
            </div>
          </div>
        </div>
      )}

      {/* ░░ COMPROBANTE ░░ */}
      {step === 'comprobante' && (
        <BkReceipt b={b} start={start} months={months} code={code}
          onCatalogo={onClose} onReservas={()=>{ onReservas ? onReservas() : onClose(); }}
          onDownload={()=>setToast('Comprobante PDF descargado (demo)')}/>
      )}

      {ask && <BkAskModal b={b} onClose={()=>setAsk(false)} onSent={()=>{ setAsk(false); setToast('Consulta enviada al gestor'); }}/>}
      {toast && <BkToast msg={toast} onDone={()=>setToast(null)}/>}
    </div>
  );
};

Object.assign(window, { BookingFlow, enrichBodega });
