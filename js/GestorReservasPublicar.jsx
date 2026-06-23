// Leodega — Módulo 5 (parte 2): Publicar bodega (flujo guiado tipo Airbnb) + Reservas

// ══════════════════════ MAPA DE UBICACIÓN (Leaflet) ══════════════════════

const GPLocationMap = () => {
  const mapRef = React.useRef(null);
  const obj    = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !mapRef.current || obj.current) return;
    const center = [-2.1709, -79.9224]; // Guayaquil
    const map = window.L.map(mapRef.current, { scrollWheelZoom:false, zoomControl:true }).setView(center, 13);
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution:'© OpenStreetMap © CARTO', subdomains:'abcd', maxZoom:19,
    }).addTo(map);
    const icon = window.L.divIcon({ className:'', iconSize:null, iconAnchor:[0,0],
      html:`<div style="transform:translate(-50%,-100%);"><svg width="34" height="34" viewBox="0 0 24 24" fill="${PURPLE}" stroke="white" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3" fill="white" stroke="none"/></svg></div>` });
    const marker = window.L.marker(center, { icon, draggable:true }).addTo(map);
    obj.current = map;
    return () => { map.remove(); obj.current=null; };
  }, []);
  return <div ref={mapRef} style={{position:'absolute',inset:0,zIndex:1}}></div>;
};

// ══════════════════════ PUBLICAR BODEGA (guiado, 7 pasos) ══════════════════════

const GP_ESPACIOS = [
  { id:'habitacion', name:'Habitación',        img:'img/habitacionLogo.png' },
  { id:'garaje',     name:'Garaje / Parqueo',  img:'img/garajeLogo.png' },
  { id:'contenedor', name:'Contenedor',        img:'img/contenedorLogo.png' },
  { id:'sotano',     name:'Sótano',            img:'img/sotanoLogo.png' },
  { id:'atico',      name:'Ático',             img:'img/aticoLogo.png' },
  { id:'bodega',     name:'Bodega indep.',     img:'img/bodegaLogo.png' },
];
const GP_ALMACEN = [
  { id:'completa',   title:'Una bodega completa', desc:'El arrendatario dispondrá de la bodega entera para su uso exclusivo.', icon:IconBuilding },
  { id:'privado',    title:'Un espacio privado',  desc:'Espacio delimitado dentro de una propiedad, con acceso controlado.',  icon:IconLock },
  { id:'compartido', title:'Un espacio compartido',desc:'Área compartida con otros, dentro de un espacio supervisado.',        icon:IconUser },
];
const GP_SEG = [
  ['camara','Cámara de seguridad exterior'],
  ['ruido','Monitor de ruido / decibeles'],
  ['control','Control de plagas y humedad'],
  ['acceso','Acceso restringido 24/7'],
];

const GestorPublicar = ({ initial, onDone, onCancel }) => {
  const t = useBookingTweaks();
  const modo = t.gestorPublicar || 'guiado';   // 'guiado' | 'unico'
  const editing = !!initial;
  const fileRef = React.useRef(null);

  const [step, setStep]   = React.useState(0);
  const [done, setDone]   = React.useState(false);
  const [tipo, setTipo]   = React.useState(initial ? 'bodega' : '');
  const [almacen, setAlmacen] = React.useState(initial ? 'completa' : '');
  const [fotos, setFotos] = React.useState(initial ? [initial.image] : []);
  const [direccion, setDir] = React.useState(initial?.direction || '');
  const [sector, setSector] = React.useState(initial?.sector || '');
  const [titulo, setTitulo] = React.useState(initial?.title || '');
  const [desc, setDesc]     = React.useState(initial?.desc || '');
  const [precio, setPrecio] = React.useState(initial?.price ? String(initial.price) : '');
  const [tamano, setTamano] = React.useState(initial?.size ? String(initial.size) : '');
  const [seg, setSeg]       = React.useState({});
  const [politica, setPolitica] = React.useState('');
  const [permiso, setPermiso]   = React.useState(initial?.permiso || null);

  const addFotos = (e) => {
    const fs = Array.from(e.target.files || []);
    const urls = fs.map(f => URL.createObjectURL(f));
    setFotos(prev => [...prev, ...urls]);
    e.target.value = '';
  };
  const rmFoto = (i) => setFotos(prev => prev.filter((_,j)=>j!==i));

  const base = precio ? parseFloat(precio) : 0;
  const tarifa = base * 0.10;
  const ganas = base - tarifa;

  // ── Pantalla de éxito ──
  if (done) return (
    <div style={{minHeight:'100%',background:'white',display:'flex',alignItems:'center',justifyContent:'center',padding:'40px 24px'}}>
      <div style={{maxWidth:520,width:'100%',textAlign:'center'}}>
        <div style={{width:68,height:68,borderRadius:18,background:'#FFFBEB',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 20px'}}><IconSend size={30} color="#B45309"/></div>
        <h1 style={{fontSize:24,fontWeight:600,color:'#111827',margin:'0 0 12px'}}>{editing?'Cambios enviados':'¡Solicitud enviada!'}</h1>
        <div style={{display:'inline-flex',marginBottom:16}}><GBadge status="verifying" solid/></div>
        <p style={{fontSize:14.5,color:'#6B7280',lineHeight:1.65,margin:'0 auto 28px',maxWidth:420}}>Tu bodega quedó <strong style={{color:'#92400E'}}>pendiente de verificación del administrador</strong>. Revisará tus fotos, la información y el permiso del cuerpo de bomberos antes de publicarla en el catálogo. Te notificaremos cuando haya respuesta.</p>
        <button onClick={onDone} style={{padding:'12px 28px',background:PURPLE,color:'white',border:'none',borderRadius:11,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>Ir a Mis bodegas</button>
      </div>
    </div>
  );

  const fileInput = <input ref={fileRef} type="file" accept="image/*" multiple onChange={addFotos} style={{display:'none'}}/>;

  // ── Galería de fotos (compartida) ──
  const FotosUI = (
    <div>
      {fotos.length===0 ? (
        <button onClick={()=>fileRef.current?.click()} style={{width:'100%',height:280,borderRadius:16,border:'2px dashed #D1D5DB',background:'#FAFBFC',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:14,fontFamily:'inherit'}}>
          <div style={{width:64,height:64,borderRadius:16,background:'#F5F3FF',display:'flex',alignItems:'center',justifyContent:'center'}}><IconImage size={30} color={PURPLE}/></div>
          <span style={{fontSize:15,fontWeight:600,color:'#374151'}}>Arrastra tus fotos o haz clic para subir</span>
          <span style={{fontSize:13,color:'#9CA3AF'}}>Recomendado: 5 fotos · JPG o PNG</span>
        </button>
      ) : (
        <div>
          <div style={{position:'relative',height:300,borderRadius:16,overflow:'hidden',marginBottom:12}}>
            <img src={fotos[0]} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
            <button onClick={()=>rmFoto(0)} style={{position:'absolute',top:12,left:12,width:32,height:32,borderRadius:'50%',background:'rgba(255,255,255,0.92)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 8px rgba(0,0,0,0.15)'}}><IconX size={16} color="#374151"/></button>
            <span style={{position:'absolute',bottom:12,left:12,background:'rgba(17,24,39,0.78)',color:'white',fontSize:12,fontWeight:600,padding:'4px 11px',borderRadius:7}}>Portada</span>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(110px,1fr))',gap:10}}>
            {fotos.slice(1).map((f,i)=>(
              <div key={i} style={{position:'relative',height:90,borderRadius:10,overflow:'hidden',border:'1px solid #E5E7EB'}}>
                <img src={f} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
                <button onClick={()=>rmFoto(i+1)} style={{position:'absolute',top:5,right:5,width:22,height:22,borderRadius:'50%',background:'rgba(17,24,39,0.7)',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'}}><IconX size={12} color="white"/></button>
              </div>
            ))}
            <button onClick={()=>fileRef.current?.click()} style={{height:90,borderRadius:10,border:'2px dashed #D1D5DB',background:'#FAFBFC',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#9CA3AF'}}><IconPlus size={22} color="#9CA3AF"/></button>
          </div>
          <p style={{fontSize:12.5,color:'#9CA3AF',marginTop:10,textAlign:'center'}}>{fotos.length} foto{fotos.length>1?'s':''} · recomendado 5</p>
        </div>
      )}
    </div>
  );

  // ── Contenido de cada paso ──
  const stepHead = (title, sub) => (
    <div style={{textAlign:'center',marginBottom:26}}>
      <h1 style={{fontSize:26,fontWeight:600,color:'#111827',margin:'0 0 8px',lineHeight:1.25}}>{title}</h1>
      {sub && <p style={{fontSize:14.5,color:'#6B7280',margin:0,lineHeight:1.5}}>{sub}</p>}
    </div>
  );

  const steps = [
    { valid: !!tipo, head:['¿Cuál de estas opciones describe mejor tu espacio?','Selecciona el tipo de propiedad que vas a publicar.'],
      body:(
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16}} className="gp-types">
          {GP_ESPACIOS.map(o=>(
            <button key={o.id} onClick={()=>setTipo(o.id)} style={{position:'relative',background:'white',borderRadius:16,overflow:'hidden',cursor:'pointer',padding:0,height:120,
              border:tipo===o.id?`2px solid ${PURPLE}`:'2px solid #E5E7EB',boxShadow:tipo===o.id?'0 6px 20px rgba(117,81,233,0.18)':'none',transition:'all .2s',fontFamily:'inherit'}}>
              <img src={o.img} alt={o.name} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              <div style={{position:'absolute',bottom:0,left:0,right:0,padding:'7px 0',fontSize:13,fontWeight:600,textAlign:'center',background:tipo===o.id?PURPLE:'rgba(249,250,251,0.96)',color:tipo===o.id?'white':'#374151'}}>{o.name}</div>
            </button>
          ))}
        </div>
      )},
    { valid: !!almacen, head:['¿Qué tipo de almacenamiento ofreces?','Define cómo usará el arrendatario tu espacio.'],
      body:(
        <div style={{display:'flex',flexDirection:'column',gap:14}}>
          {GP_ALMACEN.map(o=>{
            const Ic=o.icon, on=almacen===o.id;
            return (
              <button key={o.id} onClick={()=>setAlmacen(o.id)} style={{display:'flex',alignItems:'center',gap:18,textAlign:'left',padding:'20px 22px',borderRadius:16,cursor:'pointer',background:'white',
                border:on?`2px solid ${PURPLE}`:'2px solid #E5E7EB',boxShadow:on?'0 6px 20px rgba(117,81,233,0.16)':'none',transition:'all .2s',fontFamily:'inherit'}}>
                <div style={{flex:1}}>
                  <h3 style={{fontSize:16.5,fontWeight:600,color:'#111827',margin:'0 0 5px'}}>{o.title}</h3>
                  <p style={{fontSize:13.5,color:'#6B7280',margin:0,lineHeight:1.5}}>{o.desc}</p>
                </div>
                <div style={{width:50,height:50,borderRadius:12,flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',background:on?'#F5F3FF':'#F9FAFB'}}><Ic size={24} color={on?PURPLE:'#6B7280'}/></div>
              </button>
            );
          })}
        </div>
      )},
    { valid: fotos.length>=1, head:['Agrega algunas fotos de tu bodega','Para empezar necesitarás al menos una foto. Recomendamos cinco.'], body:FotosUI },
    { valid: !!direccion, head:['¿Dónde se encuentra tu espacio?','Solo compartiremos la dirección con clientes con reserva confirmada.'],
      body:(
        <div>
          <div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:14,marginBottom:14}}>
            <div><GFieldLabel>Dirección</GFieldLabel><input value={direccion} onChange={e=>setDir(e.target.value)} placeholder="Km 11.5 Vía a Daule" style={gInput}/></div>
            <div><GFieldLabel>Sector</GFieldLabel><input value={sector} onChange={e=>setSector(e.target.value)} placeholder="Pascuales" style={gInput}/></div>
          </div>
          <div style={{position:'relative',height:300,borderRadius:14,overflow:'hidden',border:'1px solid #E5E7EB'}}>
            <GPLocationMap/>
            <div style={{position:'absolute',top:12,left:12,zIndex:500,background:'white',borderRadius:8,padding:'7px 12px',fontSize:12,color:'#6B7280',boxShadow:'0 2px 8px rgba(0,0,0,0.12)',display:'flex',alignItems:'center',gap:6}}><IconMapPin size={13} color={PURPLE}/> Arrastra el marcador para ajustar</div>
          </div>
        </div>
      )},
    { valid: titulo && desc, head:['Da un título y descripción a tu bodega','Comparte lo que hace especial a tu espacio.'],
      body:(
        <div style={{textAlign:'left'}}>
          <GFieldLabel>Título</GFieldLabel>
          <input value={titulo} onChange={e=>setTitulo(e.target.value)} placeholder="Bodega industrial con acceso para tráiler" style={{...gInput,marginBottom:18}}/>
          <GFieldLabel>Descripción</GFieldLabel>
          <textarea value={desc} onChange={e=>setDesc(e.target.value.slice(0,500))} rows={5} placeholder="Ideal para almacenar mercadería, archivo o equipos. Guardianía 24/7, piso industrial…" style={{...gInput,resize:'vertical'}}/>
          <p style={{fontSize:12,color:'#9CA3AF',textAlign:'right',margin:'6px 0 0'}}>{desc.length}/500</p>
        </div>
      )},
    { valid: precio && tamano, head:['Configura un precio y tamaño','Define la tarifa mensual y los metros cuadrados disponibles.'],
      body:(
        <div>
          <div style={{display:'flex',justifyContent:'center',alignItems:'center',gap:40,marginBottom:30,flexWrap:'wrap'}}>
            <div style={{textAlign:'center'}}>
              <div style={{display:'flex',alignItems:'center',fontSize:46,fontWeight:700,color:'#111827'}}>
                <span style={{marginRight:6}}>$</span>
                <input type="number" min="0" value={precio} onChange={e=>setPrecio(e.target.value)} placeholder="0" style={{width:130,textAlign:'center',border:'none',borderBottom:'2px solid #D1D5DB',outline:'none',fontSize:46,fontWeight:700,fontFamily:'inherit',color:'#111827'}}/>
              </div>
              <p style={{fontSize:12.5,color:'#9CA3AF',margin:'8px 0 0'}}>USD / mes</p>
            </div>
            <div style={{textAlign:'center'}}>
              <div style={{display:'flex',alignItems:'center',fontSize:46,fontWeight:700,color:'#111827'}}>
                <input type="number" min="0" value={tamano} onChange={e=>setTamano(e.target.value)} placeholder="0" style={{width:110,textAlign:'center',border:'none',borderBottom:'2px solid #D1D5DB',outline:'none',fontSize:46,fontWeight:700,fontFamily:'inherit',color:'#111827'}}/>
                <span style={{marginLeft:6,fontSize:26}}>m²</span>
              </div>
              <p style={{fontSize:12.5,color:'#9CA3AF',margin:'8px 0 0'}}>tamaño</p>
            </div>
          </div>
          <div style={{maxWidth:420,margin:'0 auto',border:'1px solid #E5E7EB',borderRadius:14,padding:'18px 22px',background:'#FAFBFC'}}>
            {[['Precio base',base],['Tarifa por servicio (10%)',tarifa]].map(([l,v],i)=>(
              <div key={l} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',borderTop:i?'1px solid #EDEEF2':'none',fontSize:14.5,color:'#374151'}}><span>{l}</span><span>${v.toFixed(2)}</span></div>
            ))}
            <div style={{display:'flex',justifyContent:'space-between',padding:'10px 0 0',borderTop:'1px solid #EDEEF2',marginTop:2,fontSize:15.5,fontWeight:700,color:'#111827'}}><span>Recibes</span><span style={{color:PURPLE}}>${ganas.toFixed(2)}</span></div>
          </div>
        </div>
      )},
    { valid: permiso && politica, head:['Seguridad y documentación','Comparte la seguridad del espacio y adjunta el permiso de bomberos.'],
      body:(
        <div style={{textAlign:'left'}}>
          <p style={{fontSize:14,fontWeight:600,color:'#374151',margin:'0 0 12px'}}>¿Tu espacio cuenta con alguno de estos?</p>
          <div style={{marginBottom:24}}>
            {GP_SEG.map(([k,l])=>(
              <label key={k} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 0',borderBottom:'1px solid #F3F4F6',cursor:'pointer',fontSize:14,color:'#374151'}}>
                {l}
                <input type="checkbox" checked={!!seg[k]} onChange={()=>setSeg(s=>({...s,[k]:!s[k]}))} style={{width:18,height:18,accentColor:PURPLE,cursor:'pointer'}}/>
              </label>
            ))}
          </div>
          <GFieldLabel>Política de cancelación</GFieldLabel>
          <select value={politica} onChange={e=>setPolitica(e.target.value)} style={{...gInput,cursor:'pointer',marginBottom:22}}>
            <option value="">Selecciona una política</option><option value="flexible">Flexible</option><option value="moderada">Moderada</option><option value="estricta">Estricta</option>
          </select>
          <GFieldLabel>Permiso del cuerpo de bomberos <span style={{color:'#DC2626'}}>*</span></GFieldLabel>
          {permiso ? (
            <div style={{display:'flex',alignItems:'center',gap:12,padding:'13px 15px',background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:11}}>
              <div style={{width:38,height:38,borderRadius:9,background:'#DCFCE7',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><IconCheck size={18} color="#16A34A"/></div>
              <div style={{flex:1,minWidth:0}}><p style={{fontSize:13,fontWeight:600,color:'#111827',margin:0}}>{permiso}</p><p style={{fontSize:11.5,color:'#16A34A',margin:'2px 0 0'}}>Adjuntado correctamente</p></div>
              <button onClick={()=>setPermiso(null)} style={{border:'none',background:'none',cursor:'pointer',padding:4}}><IconX size={15} color="#9CA3AF"/></button>
            </div>
          ) : (
            <button onClick={()=>setPermiso('permiso_bomberos_2026.pdf')} style={{width:'100%',padding:'22px',borderRadius:12,border:'2px dashed #D1D5DB',background:'#FAFBFC',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:8,fontFamily:'inherit'}}>
              <div style={{width:42,height:42,borderRadius:10,background:'#F5F3FF',display:'flex',alignItems:'center',justifyContent:'center'}}><IconUpload size={19} color={PURPLE}/></div>
              <span style={{fontSize:13.5,fontWeight:600,color:'#374151'}}>Sube el PDF del permiso</span>
              <span style={{fontSize:12,color:'#9CA3AF'}}>Obligatorio para la verificación del administrador</span>
            </button>
          )}
        </div>
      )},
  ];

  const last = steps.length - 1;
  const cur = steps[step];

  // ── Modo formulario único ──
  if (modo === 'unico') {
    const allValid = steps.every(s=>s.valid);
    return (
      <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
        {fileInput}
        <button onClick={onCancel} style={{display:'flex',alignItems:'center',gap:7,padding:'6px 0',border:'none',background:'none',cursor:'pointer',color:PURPLE,fontSize:14,fontWeight:500,fontFamily:'inherit',marginBottom:14}}>← {editing?'Cancelar edición':'Volver a Mis bodegas'}</button>
        <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:'0 0 4px'}}>{editing?'Editar bodega':'Publicar bodega'}</h1>
        <p style={{fontSize:13,color:'#6B7280',margin:'0 0 22px'}}>Al enviar, tu bodega quedará pendiente de verificación del administrador.</p>
        <div style={{maxWidth:780,display:'flex',flexDirection:'column',gap:16}}>
          {steps.map((s,i)=>(
            <div key={i} style={{background:'white',borderRadius:16,padding:'24px 28px',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',border:'1px solid #EDEEF2'}}>
              <h3 style={{fontSize:15.5,fontWeight:600,color:'#111827',margin:'0 0 18px',display:'flex',alignItems:'center',gap:9}}>
                <span style={{width:24,height:24,borderRadius:'50%',background:'#F5F3FF',color:PURPLE,fontSize:12,fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center'}}>{i+1}</span>{s.head[0]}
              </h3>
              {s.body}
            </div>
          ))}
          <div style={{display:'flex',justifyContent:'flex-end',gap:10,paddingBottom:10}}>
            <button onClick={onCancel} style={{padding:'11px 22px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:10,cursor:'pointer',fontSize:13.5,fontWeight:500,fontFamily:'inherit'}}>Cancelar</button>
            <button onClick={()=>setDone(true)} disabled={!allValid} style={{padding:'11px 26px',background:allValid?PURPLE:'#E5E7EB',color:allValid?'white':'#9CA3AF',border:'none',borderRadius:10,cursor:allValid?'pointer':'not-allowed',fontSize:13.5,fontWeight:600,fontFamily:'inherit'}}>{editing?'Guardar y reenviar':'Enviar a verificación'}</button>
          </div>
        </div>
      </div>
    );
  }

  // ── Modo guiado (Airbnb) ──
  return (
    <div style={{height:'calc(100vh - 68px)',background:'white',display:'flex',flexDirection:'column'}}>
      {fileInput}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 28px',borderBottom:'1px solid #F3F4F6',flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <span style={{fontSize:13,fontWeight:600,color:'#111827'}}>{editing?'Editar bodega':'Publicar bodega'}</span>
          <span style={{fontSize:12.5,color:'#9CA3AF'}}>Paso {step+1} de {steps.length}</span>
        </div>
        <button onClick={onCancel} style={{display:'flex',alignItems:'center',gap:6,padding:'7px 14px',border:'1px solid #E5E7EB',borderRadius:9,background:'white',cursor:'pointer',fontSize:13,color:'#6B7280',fontFamily:'inherit'}}>Guardar y salir</button>
      </div>

      <div style={{flex:1,overflowY:'auto',display:'flex',justifyContent:'center',padding:'40px 24px'}}>
        <div style={{width:'100%',maxWidth:680,margin:'auto 0'}}>
          {stepHead(cur.head[0], cur.head[1])}
          {cur.body}
        </div>
      </div>

      <div style={{flexShrink:0,borderTop:'1px solid #F3F4F6',padding:'14px 28px'}}>
        <div style={{display:'flex',gap:5,justifyContent:'center',marginBottom:14}}>
          {steps.map((_,i)=>(
            <div key={i} style={{height:5,width:i===step?44:28,borderRadius:3,transition:'all .3s',background:i<=step?PURPLE:'#E5E7EB'}}></div>
          ))}
        </div>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',maxWidth:680,margin:'0 auto'}}>
          <button onClick={()=>step===0?onCancel():setStep(s=>s-1)} style={{padding:'11px 24px',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:10,cursor:'pointer',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>{step===0?'Cancelar':'Atrás'}</button>
          {step<last
            ? <button onClick={()=>cur.valid&&setStep(s=>s+1)} disabled={!cur.valid} style={{display:'flex',alignItems:'center',gap:7,padding:'11px 26px',background:cur.valid?PURPLE:'#E5E7EB',color:cur.valid?'white':'#9CA3AF',border:'none',borderRadius:10,cursor:cur.valid?'pointer':'not-allowed',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>Siguiente <IconArrowRight size={16} color={cur.valid?'white':'#9CA3AF'}/></button>
            : <button onClick={()=>cur.valid&&setDone(true)} disabled={!cur.valid} style={{padding:'11px 28px',background:cur.valid?PURPLE:'#E5E7EB',color:cur.valid?'white':'#9CA3AF',border:'none',borderRadius:10,cursor:cur.valid?'pointer':'not-allowed',fontSize:14,fontWeight:600,fontFamily:'inherit'}}>{editing?'Guardar y reenviar':'Enviar solicitud'}</button>}
        </div>
      </div>
    </div>
  );
};

// ══════════════════════ RESERVAS DE MIS BODEGAS ══════════════════════

const GP_VIG = { activa:{label:'Activa',c:'#16A34A'}, futura:{label:'Futura',c:'#7551E9'}, finalizada:{label:'Finalizada',c:'#9CA3AF'} };

const GestorReservas = () => {
  const t = useBookingTweaks();
  const vista = t.gestorReservasVista || 'tabla';
  const [cliente, setCliente]   = React.useState('');
  const [pago, setPago]         = React.useState('');
  const [desde, setDesde]       = React.useState('');
  const [hasta, setHasta]       = React.useState('');
  const [selected, setSelected] = React.useState(null);

  const reset = () => { setCliente(''); setPago(''); setDesde(''); setHasta(''); };
  const filtered = GP_RESERVAS.filter(r =>
    r.cliente.toLowerCase().includes(cliente.toLowerCase()) &&
    (pago==='' || r.pago===pago) &&
    (desde==='' || r.start>=desde) &&
    (hasta==='' || r.end<=hasta));

  const totalCobrado = filtered.filter(r=>r.pago==='PAGADO').reduce((a,b)=>a+b.monto,0);

  // ── Detalle ──
  if (selected) {
    const r = GP_RESERVAS.find(x=>x.id===selected);
    return (
      <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
        <button onClick={()=>setSelected(null)} style={{display:'flex',alignItems:'center',gap:7,padding:'6px 0',border:'none',background:'none',cursor:'pointer',color:PURPLE,fontSize:14,fontWeight:500,fontFamily:'inherit',marginBottom:16}}>← Volver a Reservas</button>
        <div style={{background:'white',borderRadius:16,padding:'28px',maxWidth:660,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',border:'1px solid #EDEEF2'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:22,paddingBottom:20,borderBottom:'1px solid #F3F4F6'}}>
            <div>
              <h2 style={{fontSize:18,fontWeight:600,color:'#111827',margin:0}}>Reserva #{r.id}</h2>
              <p style={{color:'#6B7280',fontSize:13,margin:'4px 0 0'}}>{r.bodega}</p>
            </div>
            <GPagoBadge pago={r.pago}/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:18,marginBottom:24}}>
            {[['Cliente',r.cliente],['Email',r.email],['Inicio',r.start],['Fin',r.end],['Vigencia',GP_VIG[r.vigencia].label],['Monto total',`$${r.monto} USD`]].map(([l,v])=>(
              <div key={l}><p style={{fontSize:11,color:'#9CA3AF',margin:'0 0 3px'}}>{l}</p><p style={{fontSize:14,fontWeight:600,color:'#111827',margin:0}}>{v}</p></div>
            ))}
          </div>
          <div style={{background:'#F0FDF4',border:'1px solid #BBF7D0',borderRadius:10,padding:'12px 14px',display:'flex',gap:9,alignItems:'center'}}>
            <IconCheck size={16} color="#16A34A"/>
            <p style={{fontSize:12.5,color:'#15803D',margin:0}}>Reserva confirmada automáticamente al pagar (instant-book). No requiere tu aprobación.</p>
          </div>
          <div style={{display:'flex',gap:10,marginTop:20}}>
            <button style={{display:'flex',alignItems:'center',gap:7,padding:'10px 18px',background:PURPLE,color:'white',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:600,fontFamily:'inherit'}}><IconMessageCircle size={15} color="white"/> Mensaje al cliente</button>
            <button style={{padding:'10px 18px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:9,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Descargar comprobante</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding:'22px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:16,flexWrap:'wrap',gap:10}}>
        <div>
          <h1 style={{fontSize:21,fontWeight:600,color:'#111827',margin:0}}>Reservas de mis bodegas</h1>
          <p style={{fontSize:13,color:'#6B7280',margin:'4px 0 0'}}>Reservas confirmadas al instante. El pago confirma la renta — sin aprobación manual.</p>
        </div>
        <GViewToggle value={vista} onChange={()=>{}} options={[
          {key:'tabla',label:'Tabla',icon:<IconList size={15}/>},
          {key:'tarjetas',label:'Tarjetas',icon:<IconGrid size={15}/>},
        ]}/>
      </div>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:14,marginBottom:18}}>
        {[
          ['Reservas',filtered.length,'#7551E9'],
          ['Activas',filtered.filter(r=>r.vigencia==='activa').length,'#16A34A'],
          ['Futuras',filtered.filter(r=>r.vigencia==='futura').length,'#2563EB'],
          ['Cobrado (USD)',`$${totalCobrado.toLocaleString()}`,'#B45309'],
        ].map(([l,v,c])=>(
          <div key={l} style={{background:'white',borderRadius:12,padding:'15px 18px',border:'1px solid #EDEEF2',boxShadow:'0 1px 3px rgba(0,0,0,0.04)'}}>
            <p style={{fontSize:12,color:'#9CA3AF',margin:'0 0 6px'}}>{l}</p>
            <p style={{fontSize:22,fontWeight:700,color:c,margin:0}}>{v}</p>
          </div>
        ))}
      </div>

      <div style={{display:'flex',alignItems:'flex-end',gap:12,background:'white',border:'1px solid #E5E7EB',borderRadius:12,padding:'14px 16px',marginBottom:18,flexWrap:'wrap',boxShadow:'0 1px 3px rgba(0,0,0,0.04)'}}>
        <div><label style={{display:'block',fontSize:11,color:'#9CA3AF',marginBottom:5}}>Cliente</label><GSearch value={cliente} onChange={setCliente} placeholder="Buscar cliente" width={190}/></div>
        <div><label style={{display:'block',fontSize:11,color:'#9CA3AF',marginBottom:5}}>Estado de pago</label>
          <select value={pago} onChange={e=>setPago(e.target.value)} style={{...gInput,width:170,cursor:'pointer'}}>
            <option value="">Todos</option><option value="PAGADO">Pagado</option><option value="PENDIENTE">Pago pendiente</option><option value="REEMBOLSADO">Reembolsado</option>
          </select>
        </div>
        <div><label style={{display:'block',fontSize:11,color:'#9CA3AF',marginBottom:5}}>Desde</label><input type="date" value={desde} onChange={e=>setDesde(e.target.value)} style={{...gInput,width:150,cursor:'pointer'}}/></div>
        <div><label style={{display:'block',fontSize:11,color:'#9CA3AF',marginBottom:5}}>Hasta</label><input type="date" value={hasta} onChange={e=>setHasta(e.target.value)} style={{...gInput,width:150,cursor:'pointer'}}/></div>
        <button onClick={reset} style={{padding:'10px 14px',border:'none',background:'transparent',color:'#EF4444',cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>↺ Reiniciar</button>
      </div>

      {filtered.length===0 ? (
        <div style={{background:'white',borderRadius:14,padding:'52px 24px',textAlign:'center',border:'1px dashed #D1D5DB'}}>
          <p style={{fontSize:15,fontWeight:600,color:'#111827',margin:'0 0 4px'}}>Sin reservas con estos filtros</p>
          <p style={{fontSize:13,color:'#6B7280',margin:0}}>Ajusta el rango de fechas, el estado o el cliente.</p>
        </div>
      ) : vista==='tabla' ? (
        <div style={{background:'white',borderRadius:12,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',overflow:'hidden',overflowX:'auto',border:'1px solid #EDEEF2'}}>
          <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,minWidth:780}}>
            <thead>
              <tr style={{background:'#F9FAFB',borderBottom:'1px solid #E5E7EB'}}>
                {['#','CLIENTE','BODEGA','PERÍODO','VIGENCIA','PAGO','MONTO'].map(h=>(
                  <th key={h} style={{padding:'13px 18px',textAlign:'left',fontWeight:600,color:'#6B7280',fontSize:11,letterSpacing:'0.05em',whiteSpace:'nowrap'}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r,i)=>(
                <tr key={r.id} onClick={()=>setSelected(r.id)} style={{borderBottom:'1px solid #F3F4F6',cursor:'pointer',background:i%2===0?'white':'#FAFAFB'}}
                  onMouseEnter={e=>e.currentTarget.style.background='#F5F3FF'} onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#FAFAFB'}>
                  <td style={{padding:'13px 18px',color:'#9CA3AF',fontWeight:500}}>{r.id}</td>
                  <td style={{padding:'13px 18px'}}><p style={{fontWeight:600,color:'#111827',margin:0}}>{r.cliente}</p><p style={{fontSize:11.5,color:'#9CA3AF',margin:'2px 0 0'}}>{r.email}</p></td>
                  <td style={{padding:'13px 18px',color:'#374151'}}>{r.bodega}</td>
                  <td style={{padding:'13px 18px',color:'#6B7280',whiteSpace:'nowrap'}}>{r.start} → {r.end}</td>
                  <td style={{padding:'13px 18px'}}><span style={{display:'inline-flex',alignItems:'center',gap:6,fontSize:12.5,color:GP_VIG[r.vigencia].c,fontWeight:500}}><span style={{width:7,height:7,borderRadius:'50%',background:GP_VIG[r.vigencia].c}}></span>{GP_VIG[r.vigencia].label}</span></td>
                  <td style={{padding:'13px 18px'}}><GPagoBadge pago={r.pago}/></td>
                  <td style={{padding:'13px 18px',fontWeight:700,color:'#111827',whiteSpace:'nowrap'}}>${r.monto}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{padding:'12px 18px',borderTop:'1px solid #E5E7EB',fontSize:12,color:'#9CA3AF'}}>Mostrando {filtered.length} de {GP_RESERVAS.length} reservas</div>
        </div>
      ) : (
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:16}}>
          {filtered.map(r=>(
            <div key={r.id} onClick={()=>setSelected(r.id)} style={{background:'white',borderRadius:14,padding:'18px 20px',border:'1px solid #EDEEF2',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',cursor:'pointer'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}>
                <div><p style={{fontWeight:600,color:'#111827',fontSize:14.5,margin:0}}>{r.cliente}</p><p style={{fontSize:11.5,color:'#9CA3AF',margin:'2px 0 0'}}>Reserva #{r.id}</p></div>
                <GPagoBadge pago={r.pago}/>
              </div>
              <p style={{fontSize:13,color:'#374151',margin:'0 0 10px',display:'flex',alignItems:'center',gap:6}}><IconBuilding size={14} color="#9CA3AF"/>{r.bodega}</p>
              <p style={{fontSize:12.5,color:'#6B7280',margin:'0 0 14px',display:'flex',alignItems:'center',gap:6}}><IconCalendar size={14} color="#9CA3AF"/>{r.start} → {r.end}</p>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',paddingTop:12,borderTop:'1px solid #F3F4F6'}}>
                <span style={{fontSize:12.5,color:GP_VIG[r.vigencia].c,fontWeight:500,display:'flex',alignItems:'center',gap:6}}><span style={{width:7,height:7,borderRadius:'50%',background:GP_VIG[r.vigencia].c}}></span>{GP_VIG[r.vigencia].label}</span>
                <span style={{fontSize:17,fontWeight:700,color:'#111827'}}>${r.monto}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

Object.assign(window, { GPLocationMap, GestorPublicar, GestorReservas, GP_ESPACIOS, GP_ALMACEN, GP_VIG });
