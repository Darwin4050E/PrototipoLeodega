// Leodega — Módulo 7 · 7.1 Crear organización (cliente ya logueado)

const CrearOrganizacion = ({ state='default' }) => {
  // state: 'default' | 'success' | 'ruc' | 'missing'
  const preset = {
    default: { razon:'Importadora Andina S.A.', ruc:'1792146739001', email:'operaciones@importadoraandina.com' },
    success: { razon:'Importadora Andina S.A.', ruc:'1792146739001', email:'operaciones@importadoraandina.com' },
    ruc:     { razon:'Importadora Andina S.A.', ruc:'17921467',       email:'operaciones@importadoraandina.com' },
    missing: { razon:'',                        ruc:'',               email:'operaciones@' },
  }[state];

  const isMissing = state === 'missing';
  const errs = {
    razon: isMissing && !preset.razon ? 'La razón social es obligatoria' : null,
    ruc:   state === 'ruc' ? 'El RUC debe tener 13 dígitos' : (isMissing && !preset.ruc ? 'El RUC es obligatorio' : null),
    email: isMissing ? 'Ingresa un correo válido para la organización' : null,
  };
  // segunda variante del error de RUC (duplicado) — mostramos ambas reglas posibles
  const rucDuplicate = false;

  const success = state === 'success';

  return (
    <div style={{ minHeight:660, background:T.bg, display:'flex', flexDirection:'column' }}>
      <TenantTopbar context="personal" active="account"/>
      <div style={{ flex:1, padding:'30px 24px 48px', overflowY:'auto' }}>
        <div style={{ maxWidth:560, margin:'0 auto' }}>
          {/* Migaja de pan — opción dentro de "Mi cuenta" */}
          <div style={{ display:'flex', alignItems:'center', gap:7, fontSize:12.5, color:T.t4, marginBottom:18 }}>
            <span>Mi cuenta</span><IconChevronRight size={13} color={T.t4}/>
            <span style={{ color:T.t2, fontWeight:500 }}>Crear organización</span>
          </div>

          {success ? (
            <SuccessPanel/>
          ) : (
            <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:18, boxShadow:'0 1px 6px rgba(0,0,0,.05)', overflow:'hidden' }}>
              <div style={{ padding:'26px 30px 20px', borderBottom:`1px solid ${T.hair}`, display:'flex', gap:15, alignItems:'flex-start' }}>
                <div style={{ width:46, height:46, borderRadius:12, background:T.primarySoft, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <IconBuilding size={23} color={T.primary}/>
                </div>
                <div>
                  <h1 style={{ fontSize:21, fontWeight:700, color:T.ink, margin:'0 0 5px' }}>Crear organización</h1>
                  <p style={{ fontSize:13.5, color:T.t3, margin:0, lineHeight:1.5 }}>Registra tu empresa para reservar bodegas a su nombre. La organización queda <b style={{ color:T.t2 }}>activa de inmediato</b>, sin aprobación manual.</p>
                </div>
              </div>

              <div style={{ padding:'24px 30px 8px', display:'flex', flexDirection:'column', gap:18 }}>
                {isMissing && (
                  <Notice tone="err" icon={IconAlert} title="Faltan campos obligatorios">
                    Completa los campos resaltados en rojo. No se creó ninguna organización.
                  </Notice>
                )}
                <Field label="Razón social" value={preset.razon} onChange={()=>{}} placeholder="Ej. Importadora Andina S.A." error={errs.razon}/>
                <Field label="RUC" value={preset.ruc} onChange={()=>{}} placeholder="13 dígitos — Ej. 1792146739001"
                  error={state==='ruc' ? (rucDuplicate ? 'Ya existe una organización registrada con este RUC' : 'El RUC debe tener 13 dígitos') : errs.ruc}
                  hint={state!=='ruc' && !errs.ruc ? 'Debe tener 13 dígitos y terminar en 001.' : null}/>
                <Field label="Correo de la organización" value={preset.email} onChange={()=>{}} placeholder="operaciones@empresa.com" error={errs.email}/>
              </div>

              {/* Aviso: el creador queda como administrador */}
              <div style={{ margin:'8px 30px 0', padding:'12px 14px', background:T.primarySoft, borderRadius:11, display:'flex', gap:10, alignItems:'flex-start' }}>
                <IconUser size={16} color={T.primary}/>
                <p style={{ fontSize:12.5, color:T.primaryStrong, margin:0, lineHeight:1.5 }}>
                  Quien crea la organización queda como <b style={{ fontWeight:600 }}>administrador</b>: podrá invitar miembros y gestionar las reservas de la empresa.
                </p>
              </div>

              <div style={{ padding:'20px 30px 26px', display:'flex', gap:11, justifyContent:'flex-end', alignItems:'center', marginTop:14 }}>
                <Btn variant="sec">Cancelar</Btn>
                <Btn variant="pri" icon={IconBuilding}>Crear organización</Btn>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Estado de éxito ───────────────────────────────────────────────────────────
const SuccessPanel = () => (
  <div style={{ background:'#fff', border:`1px solid ${T.line}`, borderRadius:18, boxShadow:'0 1px 6px rgba(0,0,0,.05)', overflow:'hidden', textAlign:'center' }}>
    <div style={{ padding:'40px 36px 8px' }}>
      <div style={{ width:70, height:70, borderRadius:'50%', background:T.okBg, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 22px' }}>
        <IconCheck size={34} color={T.ok}/>
      </div>
      <h1 style={{ fontSize:23, fontWeight:700, color:T.ink, margin:'0 0 9px' }}>Tu organización fue creada</h1>
      <p style={{ fontSize:14, color:T.t3, margin:'0 auto', maxWidth:380, lineHeight:1.55 }}>
        Ya puedes operar en nombre de <b style={{ color:T.t2 }}>{ORG.name}</b>. Quedó <b style={{ color:T.ok }}>activa</b> al instante y tú eres su administrador.
      </p>
    </div>

    {/* Tarjeta de la nueva organización + acceso directo al contexto */}
    <div style={{ margin:'24px 36px 0', padding:'16px 18px', background:T.bg, border:`1px solid ${T.line}`, borderRadius:14, display:'flex', alignItems:'center', gap:14, textAlign:'left' }}>
      <OrgMark size={46} radius={12}/>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:14.5, fontWeight:600, color:T.ink }}>{ORG.name}</div>
        <div style={{ fontSize:12, color:T.t3, display:'flex', gap:10, flexWrap:'wrap', marginTop:2 }}>
          <span className="mono">RUC {ORG.ruc}</span>
        </div>
      </div>
      <Badge tone="ok" dot>Activa</Badge>
    </div>

    <div style={{ padding:'22px 36px 34px', display:'flex', gap:11, justifyContent:'center', flexWrap:'wrap' }}>
      <Btn variant="sec">Seguir en modo personal</Btn>
      <Btn variant="pri" iconRight={IconArrowRight}>Operar como {ORG.short}</Btn>
    </div>
  </div>
);

Object.assign(window, { CrearOrganizacion });
