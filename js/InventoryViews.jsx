// Leodega — Módulo 8: Inventario de mi bodega (tabla + estados) + Importar Excel + orquestador

// ── 8.3 Inventario de mi bodega ───────────────────────────────────────────────
const InventarioTabla = ({ inv, onReconfig, onImport }) => {
  const products = inv.products;
  const empty = products.length === 0;

  return (
    <div style={{ maxWidth:980, margin:'0 auto' }}>
      {/* Barra superior */}
      <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:14, marginBottom:18, flexWrap:'wrap' }}>
        <div style={{ minWidth:0 }}>
          <InvBodegaSelect inv={inv}/>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:5, fontSize:12, color:O.t4, flexWrap:'wrap' }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:6, color: inv.syncError?O.warn:O.t3 }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background: inv.syncError?O.warn:O.ok }}/>
              {inv.syncError ? 'Error de sincronización' : 'Conectado'}
            </span>
            <span style={{ color:O.line2 }}>·</span>
            <span className="mono">{shortEndpoint(inv.endpoint)}</span>
            <span style={{ color:O.line2 }}>·</span>
            <span>Última consulta {inv.lastSync || '—'}</span>
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:2, flexWrap:'wrap' }}>
          <InvAction icon={IconUpload} onClick={onImport}>Importar Excel</InvAction>
          <InvAction icon={IconRefresh} onClick={inv.refresh}>Actualizar</InvAction>
          <InvAction icon={IconSettings} onClick={onReconfig}>Conexión</InvAction>
        </div>
      </div>

      {/* Banner de error de sincronización (datos en caché) */}
      {inv.syncError && (
        <OrgNotice tone="warn" icon={IconAlert} title="No pudimos obtener tu inventario" style={{ marginBottom:16 }}>
          Mostramos la última información disponible. Revisa tu conexión y vuelve a intentar con <b>Actualizar</b>.
        </OrgNotice>
      )}

      {/* Tabla */}
      {empty ? (
        <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:16, padding:'64px 24px', textAlign:'center' }}>
          <div style={{ width:56, height:56, borderRadius:14, background:O.bg, border:`1px solid ${O.line}`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 18px' }}><IconDatabase size={24} color={O.t4}/></div>
          <h3 style={{ fontSize:16, fontWeight:600, color:O.ink, margin:'0 0 7px' }}>Aún no has conectado tu sistema de inventario</h3>
          <p style={{ fontSize:13, color:O.t4, margin:'0 auto 18px', maxWidth:340, lineHeight:1.5 }}>Conecta tu endpoint para que Leodega consulte y muestre tu inventario aquí.</p>
          <OrgBtn variant="pri" icon={IconLink} onClick={onReconfig}>Conectar inventario</OrgBtn>
        </div>
      ) : (
        <div style={{ background:'#fff', border:`1px solid ${O.line}`, borderRadius:16, overflow:'hidden' }}>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13, minWidth:640 }}>
              <thead><tr style={{ background:O.bg }}>
                {['PRODUCTO','CANTIDAD','UNIDAD','VENCIMIENTO','ÚLTIMA CONSULTA'].map(h=>
                  <th key={h} style={{ textAlign:'left', padding:'11px 20px', fontSize:10.5, fontWeight:700, color:O.t4, letterSpacing:'.05em' }}>{h}</th>)}
              </tr></thead>
              <tbody>
                {products.map((p,i)=>(
                  <tr key={i} style={{ borderTop:`1px solid ${O.hair}` }}>
                    <td style={{ padding:'13px 20px', fontWeight:600, color:O.ink }}>{p.nombre}</td>
                    <td style={{ padding:'13px 20px', color:O.t2 }} className="mono">{p.cantidad.toLocaleString('es')}</td>
                    <td style={{ padding:'13px 20px', color:O.t3 }}>{p.unidad}</td>
                    <td style={{ padding:'13px 20px' }}>{p.vencimiento ? <span style={{ color:O.t2 }}>{p.vencimiento}</span> : <span style={{ color:O.t4 }}>—</span>}</td>
                    <td style={{ padding:'13px 20px', color:O.t4 }}>{inv.lastSync || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Demo: forzar estado de error de sincronización */}
      {!empty && !inv.syncError && (
        <p style={{ textAlign:'center', fontSize:11.5, color:O.t4, marginTop:14 }}>
          <button onClick={inv.failSync} style={{ border:'none', background:'none', cursor:'pointer', fontFamily:'inherit', fontSize:11.5, color:O.t4, textDecoration:'underline', padding:0 }}>Simular fallo de sincronización</button>
        </p>
      )}
    </div>
  );
};

const shortEndpoint = (ep) => { if(!ep) return '—'; try { const u=new URL(ep); return u.host + (u.pathname!=='/'?u.pathname:''); } catch(e){ return ep.replace(/^https?:\/\//,''); } };

const InvAction = ({ icon:Icon, children, onClick }) => (
  <button onClick={onClick} style={{ display:'inline-flex', alignItems:'center', gap:7, border:'none', background:'none', cursor:'pointer', fontFamily:'inherit', fontSize:13, fontWeight:500, color:O.t2, padding:'7px 11px', borderRadius:8 }}
    onMouseEnter={e=>e.currentTarget.style.background=O.bg} onMouseLeave={e=>e.currentTarget.style.background='none'}>
    <Icon size={15} color={O.t3}/>{children}
  </button>
);

const InvBodegaSelect = ({ inv }) => (
  <div style={{ position:'relative', display:'inline-block' }}>
    <select value={inv.bodegaId} onChange={e=>inv.setBodegaId(e.target.value)}
      style={{ appearance:'none', border:'none', background:'none', fontFamily:'inherit', fontSize:16, fontWeight:600, color:O.ink, cursor:'pointer', padding:'0 22px 0 0', outline:'none', letterSpacing:'-.01em' }}>
      {INV_BODEGAS.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}
    </select>
    <span style={{ position:'absolute', right:2, top:'52%', transform:'translateY(-50%)', pointerEvents:'none' }}><IconChevronDown size={15} color={O.t4}/></span>
  </div>
);

// ── 8.4 Importar Excel (modal) ────────────────────────────────────────────────
const ImportarExcelModal = ({ onClose, onImported }) => {
  const [file, setFile] = React.useState(null);
  const fileRef = React.useRef(null);

  const downloadTemplate = () => {
    const csv = 'nombre,cantidad,unidad,vencimiento\nAceite vegetal 1L,320,caja,2026-11-30\nArroz flor 25kg,80,saco,2027-05-05\n';
    const blob = new Blob([csv], { type:'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'plantilla-inventario-leodega.csv';
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  };

  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(17,24,39,.5)', zIndex:2400, display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div onClick={e=>e.stopPropagation()} style={{ background:'#fff', borderRadius:18, width:480, maxWidth:'100%', overflow:'hidden', boxShadow:'0 24px 60px rgba(0,0,0,.28)' }}>
        <div style={{ padding:'22px 26px 0', display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
          <div style={{ display:'flex', gap:13, alignItems:'flex-start' }}>
            <div style={{ width:42, height:42, borderRadius:11, background:O.soft, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><IconUpload size={20} color={O.primary}/></div>
            <div>
              <h3 style={{ fontSize:17, fontWeight:600, color:O.ink, margin:'0 0 4px', letterSpacing:'-.01em' }}>Importar desde Excel</h3>
              <p style={{ fontSize:12.5, color:O.t3, margin:0, lineHeight:1.5 }}>Carga un archivo si no tienes endpoint. Usa la plantilla para evitar errores de formato.</p>
            </div>
          </div>
          <button onClick={onClose} style={{ border:'none', background:'none', cursor:'pointer', padding:4 }}><IconX size={18} color={O.t4}/></button>
        </div>

        <div style={{ padding:'18px 26px 0' }}>
          {/* Descargar plantilla */}
          <button onClick={downloadTemplate} style={{ width:'100%', display:'flex', alignItems:'center', gap:12, padding:'13px 15px', border:`1px solid ${O.line}`, borderRadius:11, background:'#fff', cursor:'pointer', textAlign:'left', marginBottom:14 }}
            onMouseEnter={e=>e.currentTarget.style.background=O.bg} onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
            <IconDownload size={18} color={O.primary}/>
            <div style={{ flex:1 }}><div style={{ fontSize:13.5, fontWeight:600, color:O.ink }}>Descargar plantilla de ejemplo</div><div style={{ fontSize:12, color:O.t4 }}>CSV con columnas: nombre, cantidad, unidad, vencimiento</div></div>
            <IconChevronRight size={16} color={O.t4}/>
          </button>

          {/* Zona de carga */}
          <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" style={{ display:'none' }} onChange={e=>setFile(e.target.files && e.target.files[0])}/>
          <div onClick={()=>fileRef.current && fileRef.current.click()} style={{ border:`1.5px dashed ${file?O.primary:O.line2}`, borderRadius:12, padding:'26px 18px', textAlign:'center', cursor:'pointer', background:file?O.soft:'#fff' }}>
            {file ? (
              <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:9 }}>
                <IconFileText size={18} color={O.primary}/>
                <span style={{ fontSize:13.5, fontWeight:600, color:O.ink }}>{file.name}</span>
              </div>
            ) : (
              <>
                <IconUpload size={22} color={O.t4}/>
                <div style={{ fontSize:13, color:O.t2, fontWeight:500, marginTop:8 }}>Arrastra tu archivo o haz clic para seleccionar</div>
                <div style={{ fontSize:11.5, color:O.t4, marginTop:3 }}>.xlsx, .xls o .csv</div>
              </>
            )}
          </div>
        </div>

        <div style={{ padding:'20px 26px 24px', display:'flex', gap:10, justifyContent:'flex-end' }}>
          <OrgBtn variant="sec" onClick={onClose}>Cancelar</OrgBtn>
          <OrgBtn variant="pri" icon={IconCheck} disabled={!file} onClick={onImported}>Importar</OrgBtn>
        </div>
      </div>
    </div>
  );
};

// ── Orquestador: enlaza Conectar → Mapeo → Tabla ──────────────────────────────
const InventarioView = () => {
  const inv = useInventory();
  // step para el flujo de (re)conexión; si ya está conectado, mostramos la tabla
  const [step, setStep] = React.useState(inv.status === 'connected' ? 'table' : 'connect');
  const [draft, setDraft] = React.useState({ endpoint:inv.endpoint, token:inv.token });
  const [showImport, setShowImport] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  React.useEffect(()=>{ if(!toast) return; const id=setTimeout(()=>setToast(null),2600); return ()=>clearTimeout(id); },[toast]);

  const showSteps = step !== 'table';

  return (
    <div style={{ padding:'30px 24px 60px', background:'#fff', minHeight:'calc(100vh - 68px)' }}>
      <div style={{ maxWidth:980, margin:'0 auto' }}>
        {/* Encabezado del módulo */}
        <div style={{ marginBottom:24 }}>
          <h1 style={{ fontSize:22, fontWeight:600, color:O.ink, margin:'0 0 4px', letterSpacing:'-.01em' }}>Inventario</h1>
          <p style={{ fontSize:13.5, color:O.t3, margin:0 }}>Conecta tu sistema externo y consulta el inventario de tus bodegas dentro de Leodega.</p>
        </div>

        {showSteps && (
          <div style={{ display:'flex', justifyContent:'center', marginBottom:26 }}><InvHeader step={step}/></div>
        )}

        {step==='connect' && (
          <ConectarInventario inv={inv}
            onConnected={(ep,tk)=>{ setDraft({ endpoint:ep, token:tk }); setStep('mapping'); }}
            onImport={()=>setShowImport(true)}/>
        )}
        {step==='mapping' && (
          <MapeoCampos inv={inv} endpoint={draft.endpoint} token={draft.token}
            onBack={()=>setStep('connect')}
            onSaved={(map)=>{ inv.connect(draft.endpoint, draft.token, map); setStep('table'); setToast('Inventario conectado y sincronizado'); }}/>
        )}
        {step==='table' && (
          <InventarioTabla inv={inv} onReconfig={()=>setStep('connect')} onImport={()=>setShowImport(true)}/>
        )}
      </div>

      {showImport && <ImportarExcelModal onClose={()=>setShowImport(false)} onImported={()=>{ setShowImport(false); setToast('Archivo importado · 7 productos cargados'); }}/>}
      {toast && (
        <div style={{ position:'fixed', left:'50%', bottom:26, transform:'translateX(-50%)', zIndex:3000, display:'flex', alignItems:'center', gap:10, background:O.ink, color:'#fff', padding:'12px 18px', borderRadius:11, boxShadow:'0 14px 34px rgba(0,0,0,.30)', fontSize:13.5, fontWeight:500 }}>
          <span style={{ display:'flex', background:O.ok, borderRadius:'50%', width:22, height:22, alignItems:'center', justifyContent:'center' }}><IconCheck size={13} color="#fff"/></span>{toast}
        </div>
      )}
    </div>
  );
};

Object.assign(window, { InventarioView, InventarioTabla, ImportarExcelModal });
