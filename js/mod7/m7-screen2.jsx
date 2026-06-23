// Leodega — Módulo 7 · 7.2 Selector de contexto (mismo catálogo, dos contextos)

const MiniCatCard = ({ b, company }) => (
  <div style={{ background:'#fff', borderRadius:15, border:`1px solid ${T.line}`, boxShadow:'0 1px 5px rgba(0,0,0,.05)', overflow:'hidden', display:'flex', flexDirection:'column' }}>
    <div style={{ position:'relative', height:138 }}>
      <img src={b.image} alt={b.title} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
      <span style={{ position:'absolute', top:10, left:10, background:'rgba(17,24,39,.78)', color:'#fff', fontSize:10.5, fontWeight:600, padding:'3px 9px', borderRadius:20, backdropFilter:'blur(4px)' }}>{b.type}</span>
      <button style={{ position:'absolute', top:9, right:9, background:'#fff', border:'none', borderRadius:'50%', width:30, height:30, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', boxShadow:'0 1px 4px rgba(0,0,0,.15)' }}>
        <IconHeart size={15} color={T.t4}/>
      </button>
    </div>
    <div style={{ padding:'13px 15px', display:'flex', flexDirection:'column', flex:1 }}>
      <h3 style={{ fontWeight:600, color:T.ink, fontSize:14, margin:'0 0 3px', lineHeight:1.3 }}>{b.title}</h3>
      <div style={{ display:'flex', alignItems:'center', gap:5, color:T.t3, fontSize:12, marginBottom:9 }}>
        <IconMapPin size={12} color={T.t4}/> {b.sector}, {b.city} · {b.size} m²
      </div>
      <div style={{ marginTop:'auto', display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:8 }}>
        <div><span style={{ fontSize:17, fontWeight:700, color:T.ink }}>${b.price}</span><span style={{ fontSize:12, color:T.t3 }}> /mes</span></div>
        <Btn variant="pri" size="sm">Reservar</Btn>
      </div>
      {company && (
        <div style={{ marginTop:10, paddingTop:10, borderTop:`1px solid ${T.hair}`, display:'flex', alignItems:'center', gap:6, fontSize:11, color:T.primary, fontWeight:500 }}>
          <IconBuilding size={13} color={T.primary}/> A nombre de {ORG.short}
        </div>
      )}
    </div>
  </div>
);

const SelectorContexto = ({ state='personal' }) => {
  // state: 'personal' | 'company' | 'switcher'
  const company = state === 'company';
  const switcherOpen = state === 'switcher';
  const context = company ? 'company' : 'personal';

  return (
    <div style={{ minHeight:660, background:T.bg, display:'flex', flexDirection:'column' }}>
      <TenantTopbar context={context} active="catalogo" switcherOpen={switcherOpen}/>
      <div style={{ flex:1, padding:'24px 30px 40px', overflowY:'auto' }}>
        {/* Encabezado del catálogo — idéntico en ambos contextos */}
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', gap:16, marginBottom:18, flexWrap:'wrap' }}>
          <div>
            <h1 style={{ fontSize:23, fontWeight:700, color:T.ink, margin:'0 0 4px' }}>Catálogo de bodegas</h1>
            <p style={{ fontSize:13.5, color:T.t3, margin:0, display:'flex', alignItems:'center', gap:6 }}>
              <IconMapPin size={14} color={T.t4}/> Guayaquil, Ecuador · precios en USD
            </p>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8, background:'#fff', border:`1px solid ${T.line}`, borderRadius:10, padding:'8px 12px' }}>
            <IconSliders size={16} color={T.primary}/>
            <span style={{ fontSize:13, color:T.t2, fontWeight:500 }}>Filtros</span>
            <span style={{ width:1, height:16, background:T.line, margin:'0 2px' }}></span>
            <span style={{ fontSize:13, color:T.t3 }}>6 bodegas</span>
          </div>
        </div>

        {/* Cinta contextual cuando se reserva como empresa */}
        {company && (
          <Notice tone="purple" icon={IconBuilding} title="Reservando como empresa" style={{ marginBottom:18 }}>
            La funcionalidad del catálogo es idéntica. La única diferencia: lo que reserves aquí quedará registrado a nombre de <b>{ORG.name}</b> y aparecerá en el <b>Panel de la empresa</b>, visible para todos los miembros.
          </Notice>
        )}

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(248px, 1fr))', gap:18 }}>
          {CAT_BODEGAS.map(b=><MiniCatCard key={b.id} b={b} company={company}/>)}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { SelectorContexto });
