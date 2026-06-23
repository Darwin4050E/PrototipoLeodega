// Leodega — Módulo 8: Integración de inventario (modelo pull)
// Leodega CONSULTA un endpoint del sistema externo del cliente. Estado + pantallas Conectar y Mapeo.
// Reutiliza tokens O y componentes OrgBtn/OrgField/OrgNotice/OrgBadge (globales).

const INV_LS = 'leodega_inv_v1';

// Campos que "detecta" Leodega al consultar el endpoint del cliente
const INV_DETECTED = [
  { key:'item_name', sample:'Aceite vegetal 1L' },
  { key:'sku',       sample:'SKU-00412' },
  { key:'qty',       sample:'320' },
  { key:'uom',       sample:'caja' },
  { key:'expires',   sample:'2026-11-30' },
  { key:'location',  sample:'Pasillo A-3' },
];

// Campos de Leodega a emparejar
const INV_LEO_FIELDS = [
  { key:'nombre',     label:'Nombre del producto', required:true,  guess:'item_name' },
  { key:'cantidad',   label:'Cantidad',            required:true,  guess:'qty' },
  { key:'unidad',     label:'Unidad',              required:true,  guess:'uom' },
  { key:'vencimiento',label:'Vencimiento',         required:false, guess:'expires' },
];

const INV_SAMPLE = [
  { nombre:'Aceite vegetal 1L',        cantidad:320, unidad:'caja',  vencimiento:'30 nov 2026' },
  { nombre:'Atún en lata 170g',        cantidad:1450,unidad:'caja',  vencimiento:'12 ago 2027' },
  { nombre:'Arroz flor 25kg',          cantidad:80,  unidad:'saco',  vencimiento:'05 may 2027' },
  { nombre:'Detergente en polvo 5kg',  cantidad:210, unidad:'unidad',vencimiento:null },
  { nombre:'Agua embotellada 500ml',   cantidad:5400,unidad:'pallet',vencimiento:'01 mar 2027' },
  { nombre:'Galletas surtidas',        cantidad:640, unidad:'caja',  vencimiento:'20 dic 2026' },
  { nombre:'Papel higiénico x12',      cantidad:175, unidad:'paquete',vencimiento:null },
];

const INV_BODEGAS = [
  { id:'b1', name:'Bodega Industrial Vía a Daule', city:'Guayaquil' },
  { id:'b2', name:'Mini Storage Urdesa',           city:'Guayaquil' },
];

const useInventory = () => {
  const load = () => { try { return JSON.parse(localStorage.getItem(INV_LS)) || {}; } catch(e){ return {}; } };
  const saved = load();
  const [status, setStatus]   = React.useState(saved.status || 'disconnected'); // disconnected | connected
  const [endpoint, setEndpoint] = React.useState(saved.endpoint || '');
  const [token, setToken]     = React.useState(saved.token || '');
  const [mapping, setMapping] = React.useState(saved.mapping || null);
  const [bodegaId, setBodegaId] = React.useState(saved.bodegaId || INV_BODEGAS[0].id);
  const [lastSync, setLastSync] = React.useState(saved.lastSync || null);
  const [syncError, setSyncError] = React.useState(saved.syncError || false);

  React.useEffect(() => {
    try { localStorage.setItem(INV_LS, JSON.stringify({ status, endpoint, token, mapping, bodegaId, lastSync, syncError })); } catch(e){}
  }, [status, endpoint, token, mapping, bodegaId, lastSync, syncError]);

  const nowLabel = () => 'hoy · ahora';
  const connect = (ep, tk, map) => { setEndpoint(ep); setToken(tk); setMapping(map); setStatus('connected'); setLastSync(nowLabel()); setSyncError(false); };
  const refresh = () => { setLastSync(nowLabel()); setSyncError(false); };
  const failSync = () => { setSyncError(true); };
  const disconnect = () => { setStatus('disconnected'); setMapping(null); setSyncError(false); };

  const products = status==='connected' ? INV_SAMPLE : [];
  const bodega = INV_BODEGAS.find(b=>b.id===bodegaId) || INV_BODEGAS[0];

  return { status, endpoint, setEndpoint, token, setToken, mapping, setMapping, bodegaId, setBodegaId,
    lastSync, syncError, connect, refresh, failSync, disconnect, products, bodega };
};

// Valida el endpoint como lo haría una prueba real de conexión
const invValidate = (ep, tk) => {
  if (!ep.trim()) return { okField:false, field:'endpoint', msg:'Ingresa la URL del endpoint.' };
  if (!/^https:\/\/.+/i.test(ep.trim())) return { okField:false, field:'endpoint', msg:'La URL debe empezar con https://' };
  if (!tk.trim()) return { okField:false, field:'token', msg:'Ingresa la credencial o token.' };
  if (tk.trim().length < 8) return { okField:false, field:'token', msg:'El token parece muy corto (mín. 8 caracteres).' };
  // endpoints que "fallan" la conexión a propósito para mostrar el estado de error
  const reachable = !/(test|localhost|ejemplo|invalido)/i.test(ep);
  return { okField:true, reachable };
};

// ── Encabezado de sección reutilizable ────────────────────────────────────────
const InvHeader = ({ step }) => {
  const steps = [
    { k:'connect', n:'1', label:'Conectar' },
    { k:'mapping', n:'2', label:'Mapear campos' },
    { k:'table',   n:'3', label:'Inventario' },
  ];
  const idx = steps.findIndex(s=>s.k===step);
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10, flexWrap:'wrap' }}>
      {steps.map((s,i)=>{
        const done = i < idx, on = i === idx;
        return (
          <React.Fragment key={s.k}>
            <div style={{ display:'flex', alignItems:'center', gap:8, opacity: i>idx?0.5:1 }}>
              <span style={{ width:24, height:24, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:12, fontWeight:600, background: on?O.primary:done?O.soft:O.hair, color: on?'#fff':done?O.primary:O.t4,
                border: done?`1px solid ${O.p100}`:'none' }}>{done ? '✓' : s.n}</span>
              <span style={{ fontSize:12.5, fontWeight: on?600:500, color: on?O.ink:O.t3 }}>{s.label}</span>
            </div>
            {i<steps.length-1 && <span style={{ width:26, height:1, background:O.line }}/>}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ── 8.1 Conectar inventario ───────────────────────────────────────────────────
const ConectarInventario = ({ inv, onConnected, onImport }) => {
  const [endpoint, setEndpoint] = React.useState(inv.endpoint || '');
  const [token, setToken] = React.useState(inv.token || '');
  const [phase, setPhase] = React.useState('idle'); // idle | testing | ok | error
  const [errField, setErrField] = React.useState(null);
  const [errMsg, setErrMsg] = React.useState('');

  const test = () => {
    const v = invValidate(endpoint, token);
    if (!v.okField) { setErrField(v.field); setErrMsg(v.msg); setPhase('error'); return; }
    setErrField(null); setPhase('testing');
    setTimeout(() => {
      if (v.reachable) { setPhase('ok'); }
      else { setErrField(null); setErrMsg('No pudimos conectarnos al endpoint. Verifica la URL y la credencial.'); setPhase('error'); }
    }, 1100);
  };

  return (
    <div style={{ maxWidth:620, margin:'0 auto' }}>
      <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:16, overflow:'hidden' }}>
        <div style={{ padding:'26px 28px 22px', borderBottom:`1px solid ${O.hair}` }}>
          <h2 style={{ fontSize:18, fontWeight:600, color:O.ink, margin:'0 0 5px', letterSpacing:'-.01em' }}>Conectar inventario</h2>
          <p style={{ fontSize:13, color:O.t3, margin:'0 0 18px', lineHeight:1.5, maxWidth:470 }}>Leodega <b style={{ color:O.t2 }}>consulta</b> el endpoint de tu sistema (modelo pull). No subimos ni modificamos tus datos: solo leemos tu inventario para mostrarlo aquí.</p>
          <div style={{ display:'flex', alignItems:'stretch', gap:0 }}>
            <PullNode icon={IconDatabase} label="Tu sistema" sub="ERP · WMS · Excel"/>
            <div style={{ flexShrink:0, alignSelf:'center', padding:'0 14px', textAlign:'center' }}>
              <div style={{ fontSize:9.5, fontWeight:700, color:O.primary, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:4 }}>consulta</div>
              <svg width="54" height="12" viewBox="0 0 54 12" fill="none" style={{ display:'block' }}>
                <line x1="0" y1="6" x2="46" y2="6" stroke={O.primary} strokeWidth="1.5" strokeDasharray="3 3"/>
                <polyline points="46,1.5 52,6 46,10.5" fill="none" stroke={O.primary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div style={{ fontSize:9.5, color:O.t4, marginTop:4 }}>solo lectura</div>
            </div>
            <PullNode logo label="Leodega" sub="Muestra tu inventario" highlight/>
          </div>
        </div>

        <div style={{ padding:'22px 28px', display:'flex', flexDirection:'column', gap:18 }}>
          <OrgField label="URL del endpoint" value={endpoint} onChange={e=>{ setEndpoint(e.target.value); if(phase!=='idle'){setPhase('idle');setErrField(null);} }}
            placeholder="https://api.tuempresa.com/v1/inventario" error={errField==='endpoint'?errMsg:null} hint={errField==='endpoint'?null:'Debe ser una URL https accesible públicamente.'}/>
          <OrgField label="Credencial / token de acceso" type="password" value={token} onChange={e=>{ setToken(e.target.value); if(phase!=='idle'){setPhase('idle');setErrField(null);} }}
            placeholder="••••••••••••" error={errField==='token'?errMsg:null} hint={errField==='token'?null:'Token de solo lectura. Se guarda cifrado.'}/>

          {phase==='ok' && <OrgNotice tone="ok" icon={IconCheck} title="Conexión verificada y guardada">Detectamos {INV_DETECTED.length} campos en tu endpoint. Continúa para emparejarlos con los campos de Leodega.</OrgNotice>}
          {phase==='error' && !errField && <OrgNotice tone="err" icon={IconAlert} title="No pudimos conectarnos">{errMsg}</OrgNotice>}
        </div>

        <div style={{ padding:'4px 28px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
          <button onClick={onImport} style={{ border:'none', background:'none', cursor:'pointer', fontFamily:'inherit', fontSize:13, fontWeight:500, color:O.primary, display:'flex', alignItems:'center', gap:7, padding:0 }}>
            <IconUpload size={15} color={O.primary}/> ¿Sin endpoint? Importar desde Excel
          </button>
          <div style={{ display:'flex', gap:11 }}>
            {phase==='ok'
              ? <OrgBtn variant="pri" iconRight={IconArrowRight} onClick={()=>onConnected(endpoint, token)}>Continuar al mapeo</OrgBtn>
              : <OrgBtn variant="pri" icon={phase==='testing'?null:IconLink} disabled={phase==='testing'} onClick={test}>
                  {phase==='testing' ? <span style={{ display:'inline-flex', alignItems:'center', gap:9 }}><InvSpinner/> Probando conexión…</span> : 'Probar y guardar conexión'}
                </OrgBtn>}
          </div>
        </div>
      </div>
    </div>
  );
};

const InvSpinner = ({ size=15, color='#fff' }) => (
  <span style={{ width:size, height:size, border:`2px solid ${color}55`, borderTopColor:color, borderRadius:'50%', display:'inline-block', animation:'invspin .7s linear infinite' }}/>
);

// Nodo del diagrama de flujo "pull" (tu sistema → Leodega)
const PullNode = ({ icon:Icon, logo, label, sub, highlight }) => (
  <div style={{ flex:1, minWidth:0, border:`1px solid ${highlight?O.p100:O.line}`, background: highlight?O.soft:'#fff', borderRadius:12, padding:'13px 15px', display:'flex', alignItems:'center', gap:11 }}>
    {logo
      ? <img src="img/LOGO_LEODEGAISO.png" alt="Leodega" style={{ width:26, height:26, objectFit:'contain', flexShrink:0 }}/>
      : <div style={{ width:30, height:30, borderRadius:8, background:O.bg, border:`1px solid ${O.line}`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><Icon size={16} color={O.t3}/></div>}
    <div style={{ minWidth:0 }}>
      <div style={{ fontSize:13, fontWeight:600, color:O.ink, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{label}</div>
      <div style={{ fontSize:11, color:O.t4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{sub}</div>
    </div>
  </div>
);

// ── 8.2 Mapeo de campos ───────────────────────────────────────────────────────
const MapeoCampos = ({ inv, endpoint, token, onSaved, onBack }) => {
  const initial = {};
  INV_LEO_FIELDS.forEach(f=>{ initial[f.key] = (inv.mapping && inv.mapping[f.key]) || f.guess || ''; });
  const [map, setMap] = React.useState(initial);
  const requiredMissing = INV_LEO_FIELDS.some(f=>f.required && !map[f.key]);

  return (
    <div style={{ maxWidth:760, margin:'0 auto' }}>
      <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:16, overflow:'hidden' }}>
        <div style={{ padding:'22px 28px 16px', borderBottom:`1px solid ${O.hair}` }}>
          <h2 style={{ fontSize:18, fontWeight:600, color:O.ink, margin:'0 0 4px', letterSpacing:'-.01em' }}>Mapeo de campos</h2>
          <p style={{ fontSize:13, color:O.t3, margin:0, lineHeight:1.5 }}>Empareja los campos detectados en tu endpoint con los de Leodega. Los obligatorios están marcados.</p>
        </div>

        {/* Encabezados de columnas */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 32px 1fr', gap:14, padding:'14px 28px 6px', alignItems:'center' }}>
          <span style={{ fontSize:10.5, fontWeight:700, color:O.t4, textTransform:'uppercase', letterSpacing:'.06em' }}>Campo de Leodega</span>
          <span/>
          <span style={{ fontSize:10.5, fontWeight:700, color:O.t4, textTransform:'uppercase', letterSpacing:'.06em' }}>Campo detectado en tu endpoint</span>
        </div>

        <div style={{ padding:'4px 28px 20px' }}>
          {INV_LEO_FIELDS.map((f,i)=>(
            <div key={f.key} style={{ display:'grid', gridTemplateColumns:'1fr 32px 1fr', gap:14, alignItems:'center', padding:'12px 0', borderTop:i?`1px solid ${O.hair}`:'none' }}>
              <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                <span style={{ fontSize:13.5, fontWeight:600, color:O.ink }}>{f.label}</span>
                {f.required ? <span style={{ fontSize:10, fontWeight:600, color:O.primary, background:O.soft, padding:'2px 7px', borderRadius:20 }}>obligatorio</span>
                  : <span style={{ fontSize:10, color:O.t4 }}>opcional</span>}
              </div>
              <div style={{ display:'flex', justifyContent:'center', color:O.t4 }}><IconArrowRight size={16} color={O.t4}/></div>
              <div style={{ position:'relative' }}>
                <select value={map[f.key]} onChange={e=>setMap(m=>({ ...m, [f.key]:e.target.value }))}
                  style={{ width:'100%', appearance:'none', padding:'10px 34px 10px 13px', border:`1px solid ${f.required && !map[f.key] ? O.err : O.line2}`, borderRadius:9, fontSize:13.5, color: map[f.key]?O.ink:O.t4, background:'#fff', outline:'none', fontFamily:'inherit', cursor:'pointer' }}>
                  <option value="">— Sin asignar —</option>
                  {INV_DETECTED.map(d=><option key={d.key} value={d.key}>{d.key}  ·  ej: {d.sample}</option>)}
                </select>
                <span style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', pointerEvents:'none' }}><IconChevronDown size={15} color={O.t4}/></span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding:'16px 28px', borderTop:`1px solid ${O.hair}`, display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, flexWrap:'wrap' }}>
          <button onClick={onBack} style={{ border:'none', background:'none', cursor:'pointer', fontFamily:'inherit', fontSize:13, fontWeight:500, color:O.t3, display:'flex', alignItems:'center', gap:7, padding:0 }}>
            <IconArrowLeft size={15} color={O.t3}/> Volver a conexión
          </button>
          <OrgBtn variant="pri" icon={IconCheck} disabled={requiredMissing} onClick={()=>onSaved(map)}>Guardar mapeo y ver inventario</OrgBtn>
        </div>
      </div>
      {requiredMissing && <p style={{ textAlign:'center', fontSize:12, color:O.t4, marginTop:12 }}>Asigna todos los campos obligatorios para continuar.</p>}
    </div>
  );
};

Object.assign(window, { useInventory, invValidate, ConectarInventario, MapeoCampos, InvHeader, InvSpinner,
  INV_DETECTED, INV_LEO_FIELDS, INV_SAMPLE, INV_BODEGAS });
