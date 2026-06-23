// Leodega Dashboard — 3 roles completos: Admin, Arrendador, Arrendatario

// ══════════════════════ MOCK DATA ══════════════════════

const DB_BODEGAS_CARDS = [
  { id:1, title:'Bodega Industrial Norte', direction:'Av. Norte 1234', city:'Quito',    size:'200m²', publication_status:'approved', storage_type:'Bodega Indep.', image:'img/Bodega1.jpg', storePrices:[{price:350}] },
  { id:2, title:'Contenedor Portuario',    direction:'Calle Puerto 45', city:'Guayaquil',size:'40m²', publication_status:'pending',  storage_type:'Contenedor',   image:'img/bodega2.jpg', storePrices:[{price:200}] },
  { id:3, title:'Mini Storage Premium',    direction:'Carrera 12 #34',  city:'Medellín', size:'15m²', publication_status:'approved', storage_type:'Mini Storage', image:'img/storage.jpg',  storePrices:[{price:150}] },
  { id:4, title:'Bodega Logística Sur',    direction:'Km 4 Vía Sur',    city:'Bogotá',  size:'350m²', publication_status:'rejected', storage_type:'Bodega Indep.', image:'img/Bodega1.jpg', storePrices:[{price:800}] },
];

const DB_BODEGAS_ADMIN = [
  { id:1, nameBodega:'Bodega Industrial Norte', bodega:1001, phoneNumber:'0991234567', email:'arrendador1@gmail.com', country:'Ecuador', status:'Active'   },
  { id:2, nameBodega:'Contenedor Portuario',    bodega:1002, phoneNumber:'0987654321', email:'arrendador2@gmail.com', country:'Ecuador', status:'Inactive' },
  { id:3, nameBodega:'Mini Storage Premium',    bodega:1003, phoneNumber:'0976543210', email:'arrendador3@gmail.com', country:'Colombia',status:'Active'   },
  { id:4, nameBodega:'Bodega Logística Sur',    bodega:1004, phoneNumber:'0965432109', email:'arrendador4@gmail.com', country:'Colombia',status:'Active'   },
  { id:5, nameBodega:'Garage Zona Norte',       bodega:1005, phoneNumber:'0954321098', email:'arrendador5@gmail.com', country:'Perú',    status:'Inactive' },
  { id:6, nameBodega:'Ático Premium Centro',    bodega:1006, phoneNumber:'0943210987', email:'arrendador6@gmail.com', country:'Ecuador', status:'Active'   },
];

const DB_REPORTES = [
  { id:1,  nombre:'Ana García',      email:'ana@gmail.com',  direccion:'Av. Norte 1234',  fecha:'2026-01-10', tipo:'Acceso',         estado:'En proceso' },
  { id:2,  nombre:'Juan Martínez',   email:'juan@gmail.com', direccion:'Calle Puerto 45', fecha:'2026-01-15', tipo:'Seguridad',      estado:'Completada' },
  { id:3,  nombre:'Luisa Rodríguez', email:'luisa@gmail.com',direccion:'Carrera 12 #34',  fecha:'2026-02-01', tipo:'Infraestructura',estado:'Rechazada'  },
  { id:4,  nombre:'Carlos Mora',     email:'carlos@gmail.com',direccion:'Km 4 Vía Sur',   fecha:'2026-02-10', tipo:'Acceso',         estado:'En proceso' },
  { id:5,  nombre:'María López',     email:'maria@gmail.com', direccion:'Av. Sur 456',    fecha:'2026-03-05', tipo:'Seguridad',      estado:'Completada' },
];

const DB_SOLICITUDES_L = [
  { id:1, cliente:'Ana García',      bodega:'Bodega Industrial Norte', direccion:'Av. Norte 1234', start:'2026-02-01', end:'2026-03-01', status:'pending'   },
  { id:2, cliente:'Juan Martínez',   bodega:'Contenedor Portuario',    direccion:'Calle Puerto 45',start:'2026-01-15', end:'2026-04-15', status:'confirmed' },
  { id:3, cliente:'Luisa Rodríguez', bodega:'Mini Storage Premium',    direccion:'Carrera 12 #34', start:'2026-02-10', end:'2026-05-10', status:'rejected'  },
  { id:4, cliente:'Carlos Mora',     bodega:'Bodega Industrial Norte', direccion:'Av. Norte 1234', start:'2026-03-01', end:'2026-06-01', status:'pending'   },
];

const DB_WAREHOUSES = [
  { id:1, title:'Bodega Industrial Norte', city:'Quito',    size:200, image:'img/Bodega1.jpg', store_prices:[{price:350}], rating_avg:4.5, rating_count:24 },
  { id:2, title:'Contenedor Portuario',    city:'Guayaquil',size:40,  image:'img/bodega2.jpg', store_prices:[{price:200}], rating_avg:4.0, rating_count:17 },
  { id:3, title:'Mini Storage Premium',    city:'Medellín', size:15,  image:'img/storage.jpg',  store_prices:[{price:150}], rating_avg:5.0, rating_count:31 },
  { id:4, title:'Bodega Logística Sur',    city:'Bogotá',   size:350, image:'img/Bodega1.jpg', store_prices:[{price:800}], rating_avg:3.5, rating_count:8  },
  { id:5, title:'Garage Zona Norte',       city:'Quito',    size:25,  image:'img/bodega2.jpg', store_prices:[{price:120}], rating_avg:4.0, rating_count:12 },
  { id:6, title:'Ático Premium Centro',    city:'Bogotá',   size:60,  image:'img/storage.jpg',  store_prices:[{price:280}], rating_avg:4.8, rating_count:19 },
];

const DB_CHATS = [
  { id:1, name:'Ana García',       last:'¿Está disponible para marzo?',   time:'10:30 AM', unread:2 },
  { id:2, name:'Juan Martínez',    last:'Perfecto, confirmo la reserva.',  time:'09:15 AM', unread:0 },
  { id:3, name:'Luisa Rodríguez',  last:'¿Tiene acceso 24 horas?',         time:'Ayer',     unread:1 },
];

const DB_MSGS_INIT = [
  { id:1, mine:false, text:'¡Hola! ¿La bodega está disponible para marzo?', time:'10:28 AM' },
  { id:2, mine:true,  text:'Hola Ana, sí está disponible desde el 1 de marzo.', time:'10:29 AM' },
  { id:3, mine:false, text:'¿Está disponible para marzo?', time:'10:30 AM' },
];

// ══════════════════════ SHARED HELPERS ══════════════════════

const statusText = (s) => s === 'pending' ? 'Pendiente' : s === 'confirmed' ? 'Confirmada' : 'Rechazada';

const StatusBadge = ({status}) => {
  const map = {
    approved:   {bg:'#DCFCE7', color:'#16A34A', label:'Aprobado'},
    pending:    {bg:'#FEF9C3', color:'#CA8A04', label:'Pendiente'},
    rejected:   {bg:'#FEE2E2', color:'#DC2626', label:'Rechazado'},
    confirmed:  {bg:'#DCFCE7', color:'#16A34A', label:'Confirmada'},
    Active:     {bg:'#CCFBF1', color:'#0F766E', label:'Active'},
    Inactive:   {bg:'#FEE2E2', color:'#DC2626', label:'Inactive'},
    'En proceso':{bg:'#FEF9C3', color:'#CA8A04', label:'En proceso'},
    Completada: {bg:'#DCFCE7', color:'#16A34A', label:'Completada'},
    Rechazada:  {bg:'#FEE2E2', color:'#DC2626', label:'Rechazada'},
  };
  const s = map[status] || {bg:'#F3F4F6', color:'#6B7280', label: status};
  return (
    <span style={{display:'inline-flex', alignItems:'center', gap:6, background:'rgba(255,255,255,0.92)', color:'#374151', padding:'4px 11px', borderRadius:20, fontSize:11.5, fontWeight:600, whiteSpace:'nowrap', boxShadow:'0 1px 3px rgba(0,0,0,0.10)'}}>
      <span style={{width:7, height:7, borderRadius:'50%', background:s.color}}></span>{s.label}
    </span>
  );
};

const SearchInput = ({value, onChange, placeholder='Buscar', width=220}) => (
  <div style={{position:'relative'}}>
    <span style={{position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', display:'flex', pointerEvents:'none'}}><IconSearch size={16} color="#9CA3AF"/></span>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
      style={{paddingLeft:34, paddingRight:12, paddingTop:9, paddingBottom:9, border:'1px solid #D1D5DB', borderRadius:8, fontSize:13, outline:'none', width, fontFamily:'inherit', background:'white'}}/>
  </div>
);

// ══════════════════════ SIDEBAR ══════════════════════

const SidebarItemComp = ({label, icon: Icon, active, onClick, badge}) => (
  <button onClick={onClick} style={{
    display:'flex', alignItems:'center', gap:12, width:'100%',
    padding:'11px 22px', border:'none',
    background: active ? '#F5F3FF' : 'transparent',
    color: active ? '#7551E9' : '#6B7280',
    fontWeight: active ? 600 : 400, fontSize:14,
    borderRight: active ? '3px solid #7551E9' : '3px solid transparent',
    cursor:'pointer', textAlign:'left', fontFamily:'inherit',
  }}
  onMouseEnter={e=>{ if(!active){e.currentTarget.style.background='#F9FAFB';} }}
  onMouseLeave={e=>{ if(!active){e.currentTarget.style.background='transparent';} }}>
    {Icon && <Icon size={18} color={active ? '#7551E9' : '#9CA3AF'}/>}
    <span style={{flex:1}}>{label}</span>
    {badge > 0 && <span style={{background:'#EF4444', color:'white', fontSize:11, fontWeight:700, minWidth:18, height:18, borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 4px'}}>{badge}</span>}
    {active && <IconChevronRight size={13} color="#7551E9"/>}
  </button>
);

const DashSidebar = ({items, pageItems, active, setActive, navigate, open, setOpen}) => {
  const handleClick = (key) => {
    if (key === 'logout') { navigate('landing'); return; }
    setActive(key);
    setOpen(false);
  };
  const Content = () => (
    <>
      <div style={{padding:'20px 22px', borderBottom:'1px solid #F3F4F6', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <img src="img/LOGO_H_1.png" alt="Leodega" style={{height:42}}/>
        <button onClick={()=>setOpen(false)} style={{border:'none',background:'none',cursor:'pointer',display:'block'}} className="lg:hidden">
          <IconX size={18} color="#6B7280"/>
        </button>
      </div>
      <nav style={{flex:1, paddingTop:20, overflowY:'auto'}}>
        {items.map(i => <SidebarItemComp key={i.key} label={i.label} icon={i.icon} active={active===i.key} badge={i.badge||0} onClick={()=>handleClick(i.key)}/>)}
        {pageItems.length > 0 && <>
          <div style={{margin:'28px 0 10px', padding:'0 22px'}}>
            <p style={{fontSize:11, fontWeight:600, color:'#9CA3AF', textTransform:'uppercase', letterSpacing:'0.08em', margin:0}}>Páginas</p>
          </div>
          {pageItems.map(i => <SidebarItemComp key={i.key} label={i.label} icon={i.icon} active={active===i.key} onClick={()=>handleClick(i.key)}/>)}
        </>}
        <SidebarItemComp label="Cerrar sesión" icon={IconLogOut} active={false} onClick={()=>handleClick('logout')}/>
      </nav>
    </>
  );
  return (
    <>
      {open && <div onClick={()=>setOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',zIndex:50}} className="lg:hidden"/>}
      <aside className="lg:hidden" style={{position:'fixed',top:0,left:0,height:'100vh',width:260,background:'white',borderRight:'1px solid #E5E7EB',display:'flex',flexDirection:'column',zIndex:55,transform:open?'translateX(0)':'translateX(-100%)',transition:'transform .3s'}}>
        <Content/>
      </aside>
      <aside className="hidden lg:flex" style={{width:260,minWidth:260,height:'100vh',background:'white',borderRight:'1px solid #E5E7EB',flexDirection:'column',position:'sticky',top:0,flexShrink:0}}>
        <Content/>
      </aside>
    </>
  );
};

// ══════════════════════ DASH HEADER ══════════════════════

const DashHeader = ({roleLabel, avatar, name, onMenu}) => {
  const [notif, setNotif] = React.useState(3);
  return (
    <header style={{background:'white',borderBottom:'1px solid #E5E7EB',padding:'0 28px',display:'flex',alignItems:'center',justifyContent:'space-between',height:68,flexShrink:0}}>
      <button onClick={onMenu} className="lg:hidden" style={{border:'none',background:'none',cursor:'pointer',padding:4}}>
        <IconMenu size={22} color="#374151"/>
      </button>
      <div className="hidden lg:block"></div>
      <div style={{display:'flex',alignItems:'center',gap:20}}>
        <button onClick={()=>setNotif(0)} style={{position:'relative',padding:8,border:'none',background:'none',cursor:'pointer',borderRadius:8}}>
          <IconBell size={20} color="#6B7280"/>
          {notif>0 && <span style={{position:'absolute',top:4,right:4,minWidth:16,height:16,padding:'0 3px',background:'#EF4444',color:'white',fontSize:10,fontWeight:700,borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center'}}>{notif}</span>}
        </button>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <img src={avatar||'img/perfil.jpg'} alt="perfil" style={{width:34,height:34,borderRadius:'50%',objectFit:'cover'}}/>
          <div className="hidden sm:block">
            <p style={{fontSize:13,fontWeight:600,color:'#111827',margin:0}}>{name||'Usuario'}</p>
            <p style={{fontSize:11,color:'#6B7280',margin:0}}>{roleLabel}</p>
          </div>
          <IconChevronDown size={14} color="#9CA3AF"/>
        </div>
      </div>
    </header>
  );
};

// ══════════════════════ MENSAJES (shared) ══════════════════════

const MensajesPage = () => {
  const [activeChat, setActiveChat] = React.useState(DB_CHATS[0].id);
  const [messages, setMessages]     = React.useState(DB_MSGS_INIT);
  const [draft, setDraft]           = React.useState('');
  const chat = DB_CHATS.find(c=>c.id===activeChat);
  const send = () => {
    if (!draft.trim()) return;
    setMessages(m=>[...m,{id:Date.now(),mine:true,text:draft,time:'Ahora'}]);
    setDraft('');
  };
  return (
    <div style={{padding:'20px 28px',background:'#F5F6FA',height:'calc(100vh - 68px)',display:'flex',flexDirection:'column'}}>
      <h1 style={{fontSize:20,fontWeight:600,color:'#111827',marginBottom:16}}>Mensajes</h1>
      <div style={{flex:1,display:'flex',background:'white',borderRadius:12,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',overflow:'hidden',minHeight:0}}>
        <div style={{width:280,borderRight:'1px solid #E5E7EB',overflowY:'auto',flexShrink:0}} className="hidden md:block">
          {DB_CHATS.map(c=>(
            <button key={c.id} onClick={()=>setActiveChat(c.id)} style={{display:'flex',alignItems:'center',gap:10,width:'100%',padding:'14px 16px',border:'none',borderBottom:'1px solid #F3F4F6',cursor:'pointer',textAlign:'left',background:c.id===activeChat?'#F5F3FF':'white',fontFamily:'inherit'}}>
              <img src="img/perfil.jpg" alt={c.name} style={{width:40,height:40,borderRadius:'50%',objectFit:'cover',flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <p style={{fontWeight:600,color:'#111827',fontSize:13,margin:0}}>{c.name}</p>
                  <span style={{fontSize:11,color:'#9CA3AF'}}>{c.time}</span>
                </div>
                <p style={{fontSize:12,color:'#6B7280',margin:'2px 0 0',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{c.last}</p>
              </div>
              {c.unread>0 && <span style={{background:'#7551E9',color:'white',fontSize:10,fontWeight:700,minWidth:18,height:18,borderRadius:9,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>{c.unread}</span>}
            </button>
          ))}
        </div>
        <div style={{flex:1,display:'flex',flexDirection:'column',minWidth:0}}>
          <div style={{padding:'14px 20px',borderBottom:'1px solid #E5E7EB',display:'flex',alignItems:'center',gap:10}}>
            <img src="img/perfil.jpg" alt={chat.name} style={{width:36,height:36,borderRadius:'50%',objectFit:'cover'}}/>
            <div>
              <p style={{fontWeight:600,color:'#111827',fontSize:14,margin:0}}>{chat.name}</p>
              <p style={{fontSize:11,color:'#16A34A',margin:0}}>● En línea</p>
            </div>
          </div>
          <div style={{flex:1,overflowY:'auto',padding:'20px',display:'flex',flexDirection:'column',gap:12,background:'#FAFBFC'}}>
            {messages.map(m=>(
              <div key={m.id} style={{display:'flex',justifyContent:m.mine?'flex-end':'flex-start'}}>
                <div style={{maxWidth:'68%',padding:'9px 14px',borderRadius:16,borderBottomRightRadius:m.mine?4:16,borderBottomLeftRadius:m.mine?16:4,background:m.mine?'#7551E9':'white',color:m.mine?'white':'#111827',fontSize:13,boxShadow:'0 1px 2px rgba(0,0,0,0.06)'}}>
                  {m.text}
                  <div style={{fontSize:10,marginTop:4,color:m.mine?'rgba(255,255,255,0.65)':'#9CA3AF',textAlign:'right'}}>{m.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{padding:'12px 20px',borderTop:'1px solid #E5E7EB',display:'flex',gap:10,alignItems:'center'}}>
            <input value={draft} onChange={e=>setDraft(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')send();}}
              placeholder="Escribe un mensaje..." style={{flex:1,padding:'10px 14px',border:'1px solid #D1D5DB',borderRadius:24,fontSize:13,outline:'none',fontFamily:'inherit'}}/>
            <button onClick={send} style={{width:40,height:40,borderRadius:'50%',background:'#7551E9',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              <IconSend size={16} color="white"/>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════ SETTINGS (shared) ══════════════════════

const SettingsPage = ({role, setRole}) => (
  <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
    <h1 style={{fontSize:20,fontWeight:600,color:'#111827',marginBottom:20}}>Configuración</h1>
    <div style={{maxWidth:600,background:'white',borderRadius:12,padding:'24px 28px',boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
      <div style={{display:'flex',alignItems:'center',gap:14,marginBottom:24,paddingBottom:20,borderBottom:'1px solid #F3F4F6'}}>
        <img src="img/perfil.jpg" alt="Perfil" style={{width:64,height:64,borderRadius:'50%',objectFit:'cover'}}/>
        <div>
          <p style={{fontSize:16,fontWeight:600,color:'#111827',margin:0}}>Juan Pérez</p>
          <p style={{fontSize:13,color:'#6B7280',margin:'2px 0 0'}}>juan.perez@gmail.com</p>
        </div>
        <button style={{marginLeft:'auto',padding:'7px 14px',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontFamily:'inherit',display:'flex',alignItems:'center',gap:5}}>
          <IconEdit size={13}/> Editar
        </button>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:20}}>
        {[['Nombres','Juan'],['Apellidos','Pérez'],['Email','juan.perez@gmail.com'],['Teléfono','0991234567']].map(([l,v])=>(
          <div key={l}>
            <label style={{display:'block',fontSize:12,color:'#6B7280',marginBottom:5}}>{l}</label>
            <input defaultValue={v} style={{width:'100%',padding:'9px 12px',border:'1px solid #D1D5DB',borderRadius:8,fontSize:13,outline:'none',fontFamily:'inherit',boxSizing:'border-box'}}/>
          </div>
        ))}
      </div>
      <div style={{marginBottom:20}}>
        <label style={{display:'block',fontSize:12,color:'#6B7280',marginBottom:8}}>Vista del panel (demo)</label>
        <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
          {[['tenant','Arrendatario'],['landlord','Gestor de bodega'],['admin','Administrador']].map(([k,v])=>(
            <button key={k} onClick={()=>setRole(k)} style={{padding:'7px 14px',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit',border:role===k?'1.5px solid #7551E9':'1px solid #D1D5DB',background:role===k?'#F5F3FF':'white',color:role===k?'#7551E9':'#6B7280'}}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <button style={{padding:'11px 24px',background:'#7551E9',color:'white',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>
        Guardar cambios
      </button>
    </div>
  </div>
);

// ══════════════════════ ADMIN VIEWS ══════════════════════

const AdminBodegasPage = () => {
  const [search, setSearch]   = React.useState('');
  const [sortBy, setSortBy]   = React.useState('newest');
  const [showSort,setShowSort]= React.useState(false);
  const [selected, setSelected] = React.useState(null);
  const sortOpts = {newest:'Newest', oldest:'Oldest', name:'Name A-Z'};
  const filtered = DB_BODEGAS_ADMIN
    .filter(b => b.nameBodega.toLowerCase().includes(search.toLowerCase()) || b.country.toLowerCase().includes(search.toLowerCase()) || b.email.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => sortBy==='newest' ? b.id-a.id : sortBy==='oldest' ? a.id-b.id : a.nameBodega.localeCompare(b.nameBodega));

  if (selected) {
    return (
      <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
        <button onClick={()=>setSelected(null)} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 0',border:'none',background:'none',cursor:'pointer',color:'#7551E9',fontSize:14,fontWeight:500,fontFamily:'inherit',marginBottom:16}}>
          ← Volver a Bodegas
        </button>
        <div style={{background:'white',borderRadius:12,overflow:'hidden',boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
          <div style={{background:'#7551E9',height:140,position:'relative',display:'flex',alignItems:'flex-end',padding:'20px 28px'}}>
            <h2 style={{color:'white',fontSize:22,fontWeight:700,margin:0}}>{selected.nameBodega}</h2>
          </div>
          <div style={{padding:'28px',display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
            {[['ID Bodega',selected.bodega],['Teléfono',selected.phoneNumber],['Email',selected.email],['País',selected.country],['Estado',null]].map(([l,v])=>(
              <div key={l}>
                <p style={{fontSize:12,color:'#9CA3AF',marginBottom:4}}>{l}</p>
                {l==='Estado' ? <StatusBadge status={selected.status}/> : <p style={{fontSize:14,fontWeight:500,color:'#111827',margin:0}}>{v}</p>}
              </div>
            ))}
          </div>
          <div style={{padding:'0 28px 28px',display:'flex',gap:10}}>
            <button style={{padding:'9px 20px',background:selected.status==='Active'?'#FEE2E2':'#DCFCE7',color:selected.status==='Active'?'#DC2626':'#16A34A',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>
              {selected.status==='Active'?'Desactivar':'Activar'} Bodega
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20,flexWrap:'wrap',gap:10}}>
        <h1 style={{fontSize:20,fontWeight:600,color:'#111827',margin:0}}>Bodegas</h1>
        <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
          <SearchInput value={search} onChange={setSearch} placeholder="Search" width={260}/>
          <div style={{position:'relative'}}>
            <button onClick={()=>setShowSort(v=>!v)} style={{display:'flex',alignItems:'center',gap:8,padding:'9px 12px',border:'1px solid #D1D5DB',borderRadius:8,background:'white',cursor:'pointer',fontSize:13,fontFamily:'inherit'}}>
              <span style={{color:'#6B7280'}}>Short by:</span>
              <span style={{color:'#111827',fontWeight:500}}>{sortOpts[sortBy]}</span>
              <IconChevronDown size={14} color="#9CA3AF"/>
            </button>
            {showSort && (
              <div style={{position:'absolute',right:0,top:'calc(100% + 6px)',background:'white',border:'1px solid #E5E7EB',borderRadius:8,boxShadow:'0 4px 16px rgba(0,0,0,0.1)',zIndex:20,minWidth:160,overflow:'hidden'}}>
                {Object.entries(sortOpts).map(([k,v])=>(
                  <button key={k} onClick={()=>{setSortBy(k);setShowSort(false);}} style={{display:'block',width:'100%',textAlign:'left',padding:'9px 14px',border:'none',background:sortBy===k?'#F5F3FF':'white',color:sortBy===k?'#7551E9':'#374151',fontWeight:sortBy===k?600:400,cursor:'pointer',fontSize:13,fontFamily:'inherit'}}>{v}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div style={{background:'white',borderRadius:10,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',overflow:'hidden',overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,minWidth:700}}>
          <thead>
            <tr style={{background:'#F9FAFB',borderBottom:'1px solid #E5E7EB'}}>
              {['NAME BODEGA','BODEGA','PHONE NUMBER','EMAIL','COUNTRY','STATUS'].map(h=>(
                <th key={h} style={{padding:'12px 18px',textAlign:'left',fontWeight:600,color:'#6B7280',fontSize:11,letterSpacing:'0.05em',whiteSpace:'nowrap'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((b,i)=>(
              <tr key={b.id} onClick={()=>setSelected(b)} style={{borderBottom:'1px solid #F3F4F6',cursor:'pointer',background:i%2===0?'white':'#FAFAFB'}}
                onMouseEnter={e=>e.currentTarget.style.background='#F5F3FF'}
                onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#FAFAFB'}>
                <td style={{padding:'13px 18px',fontWeight:500,color:'#111827'}}>{b.nameBodega}</td>
                <td style={{padding:'13px 18px',color:'#374151'}}>{b.bodega}</td>
                <td style={{padding:'13px 18px',color:'#374151'}}>{b.phoneNumber}</td>
                <td style={{padding:'13px 18px',color:'#374151'}}>{b.email}</td>
                <td style={{padding:'13px 18px',color:'#374151'}}>{b.country}</td>
                <td style={{padding:'13px 18px'}}><StatusBadge status={b.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 18px',borderTop:'1px solid #E5E7EB',fontSize:12,color:'#9CA3AF'}}>
          <span>Showing data 1 to {filtered.length} of {DB_BODEGAS_ADMIN.length} entries</span>
          <div style={{display:'flex',gap:4}}>
            {['‹','1','2','3','4','...','40','›'].map((p,i)=>(
              <button key={i} style={{minWidth:28,height:28,borderRadius:6,border:'1px solid #E5E7EB',background:p==='1'?'#7551E9':'white',color:p==='1'?'white':'#6B7280',cursor:'pointer',fontSize:12,fontFamily:'inherit'}}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminReportesPage = () => {
  const [search, setSearch]   = React.useState('');
  const [filtroFecha, setFiltroFecha] = React.useState('');
  const [filtroTipo,  setFiltroTipo]  = React.useState('');
  const [filtroEstado,setFiltroEstado]= React.useState('');
  const [selected, setSelected] = React.useState(null);
  const reset = () => { setFiltroFecha(''); setFiltroTipo(''); setFiltroEstado(''); setSearch(''); };
  const filtered = DB_REPORTES.filter(r =>
    (r.nombre.toLowerCase().includes(search.toLowerCase()) || r.direccion.toLowerCase().includes(search.toLowerCase()) || r.tipo.toLowerCase().includes(search.toLowerCase())) &&
    (filtroFecha==='' || r.fecha.includes(filtroFecha)) &&
    (filtroTipo==='' || r.tipo===filtroTipo) &&
    (filtroEstado==='' || r.estado===filtroEstado)
  );

  if (selected) {
    return (
      <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
        <button onClick={()=>setSelected(null)} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 0',border:'none',background:'none',cursor:'pointer',color:'#7551E9',fontSize:14,fontWeight:500,fontFamily:'inherit',marginBottom:16}}>← Volver a Reportes</button>
        <div style={{background:'white',borderRadius:12,padding:'28px',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',maxWidth:640}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20}}>
            <div>
              <h2 style={{fontSize:18,fontWeight:600,color:'#111827',margin:0}}>Reporte #{String(selected.id).padStart(5,'0')}</h2>
              <p style={{color:'#6B7280',fontSize:13,marginTop:4}}>{selected.fecha}</p>
            </div>
            <StatusBadge status={selected.estado}/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:24}}>
            {[['Usuario',selected.nombre],['Email',selected.email],['Dirección',selected.direccion],['Tipo',selected.tipo]].map(([l,v])=>(
              <div key={l}><p style={{fontSize:11,color:'#9CA3AF',marginBottom:3}}>{l}</p><p style={{fontSize:14,fontWeight:500,color:'#111827',margin:0}}>{v}</p></div>
            ))}
          </div>
          <div style={{display:'flex',gap:10}}>
            <button style={{padding:'9px 20px',background:'#DCFCE7',color:'#16A34A',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Marcar como completada</button>
            <button style={{padding:'9px 20px',background:'#FEE2E2',color:'#DC2626',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Rechazar</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <h1 style={{fontSize:20,fontWeight:600,color:'#111827',marginBottom:16}}>Reportes</h1>
      {/* Filter bar */}
      <div style={{display:'inline-flex',alignItems:'center',gap:0,background:'white',border:'1px solid #E5E7EB',borderRadius:10,padding:'0 4px',marginBottom:16,boxShadow:'0 1px 2px rgba(0,0,0,0.04)',flexWrap:'wrap'}}>
        <span style={{padding:'0 12px',color:'#6B7280',display:'flex',alignItems:'center'}}><IconSearch size={16} color="#6B7280"/></span>
        <select value={filtroFecha} onChange={e=>setFiltroFecha(e.target.value)} style={{padding:'10px 12px',border:'none',background:'transparent',fontSize:13,color:'#374151',outline:'none',cursor:'pointer',fontFamily:'inherit'}}>
          <option value="">Fecha</option><option value="2025">2025</option><option value="2026">2026</option>
        </select>
        <select value={filtroTipo} onChange={e=>setFiltroTipo(e.target.value)} style={{padding:'10px 12px',border:'none',background:'transparent',fontSize:13,color:'#374151',outline:'none',cursor:'pointer',fontFamily:'inherit'}}>
          <option value="">Tipo</option><option value="Acceso">Acceso</option><option value="Seguridad">Seguridad</option><option value="Infraestructura">Infraestructura</option>
        </select>
        <select value={filtroEstado} onChange={e=>setFiltroEstado(e.target.value)} style={{padding:'10px 12px',border:'none',background:'transparent',fontSize:13,color:'#374151',outline:'none',cursor:'pointer',fontFamily:'inherit'}}>
          <option value="">Estado</option><option value="En proceso">En proceso</option><option value="Completada">Completada</option><option value="Rechazada">Rechazada</option>
        </select>
        <button onClick={reset} style={{padding:'10px 14px',border:'none',background:'transparent',color:'#EF4444',cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit',display:'flex',alignItems:'center',gap:4}}>
          ↺ Reiniciar
        </button>
      </div>
      <div style={{background:'white',borderRadius:14,border:'1px solid #EDEEF2',overflow:'hidden',overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,minWidth:640}}>
          <thead>
            <tr style={{borderBottom:'1px solid #EDEEF2'}}>
              {['ID','USUARIO','DIRECCIÓN','FECHA','TIPO','ESTADO'].map(h=><th key={h} style={{padding:'14px 18px',textAlign:'left',fontWeight:600,color:'#9CA3AF',fontSize:11,letterSpacing:'0.06em',textTransform:'uppercase',whiteSpace:'nowrap'}}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s)=>(
              <tr key={s.id} onClick={()=>setSelected(s)} style={{borderBottom:'1px solid #F4F4F7',cursor:'pointer',transition:'background .12s'}}
                onMouseEnter={e=>e.currentTarget.style.background='#FAFAFC'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                <td style={{padding:'14px 18px',color:'#374151'}}>{String(s.id).padStart(5,'0')}</td>
                <td style={{padding:'14px 18px',fontWeight:500,color:'#111827'}}>{s.nombre}</td>
                <td style={{padding:'14px 18px',color:'#6B7280'}}>{s.direccion}</td>
                <td style={{padding:'14px 18px',color:'#6B7280',whiteSpace:'nowrap'}}>{s.fecha}</td>
                <td style={{padding:'14px 18px',color:'#374151'}}>{s.tipo}</td>
                <td style={{padding:'14px 18px'}}><StatusBadge status={s.estado}/></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{padding:'13px 18px',borderTop:'1px solid #EDEEF2',fontSize:12,color:'#9CA3AF'}}>
          Mostrando {filtered.length} reportes
        </div>
      </div>
    </div>
  );
};

// ══════════════════════ LANDLORD VIEWS ══════════════════════

const LandlordBodegasPage = () => {
  const [search, setSearch]     = React.useState('');
  const [sortBy, setSortBy]     = React.useState('newest');
  const [showSort,setShowSort]  = React.useState(false);
  const sortOpts = {newest:'Más recientes', oldest:'Más antiguos', name:'Nombre A-Z'};
  const filtered = DB_BODEGAS_CARDS
    .filter(b=>b.title.toLowerCase().includes(search.toLowerCase())||b.city.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b)=>sortBy==='newest'?b.id-a.id:sortBy==='oldest'?a.id-b.id:a.title.localeCompare(b.title));
  return (
    <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20,flexWrap:'wrap',gap:10}}>
        <h1 style={{fontSize:20,fontWeight:600,color:'#111827',margin:0}}>Bodegas</h1>
        <div style={{display:'flex',gap:10,alignItems:'center',flexWrap:'wrap'}}>
          <SearchInput value={search} onChange={setSearch} width={210}/>
          <div style={{position:'relative'}}>
            <button onClick={()=>setShowSort(v=>!v)} style={{display:'flex',alignItems:'center',gap:8,padding:'9px 12px',border:'1px solid #D1D5DB',borderRadius:8,background:'white',cursor:'pointer',fontSize:13,fontFamily:'inherit'}}>
              <span style={{color:'#6B7280'}}>Ordenar:</span>
              <span style={{color:'#111827',fontWeight:500}}>{sortOpts[sortBy]}</span>
              <IconChevronDown size={14} color="#9CA3AF"/>
            </button>
            {showSort && (
              <div style={{position:'absolute',right:0,top:'calc(100% + 6px)',background:'white',border:'1px solid #E5E7EB',borderRadius:8,boxShadow:'0 4px 16px rgba(0,0,0,0.1)',zIndex:20,minWidth:170,overflow:'hidden'}}>
                {Object.entries(sortOpts).map(([k,v])=>(
                  <button key={k} onClick={()=>{setSortBy(k);setShowSort(false);}} style={{display:'block',width:'100%',textAlign:'left',padding:'9px 14px',border:'none',background:sortBy===k?'#F5F3FF':'white',color:sortBy===k?'#7551E9':'#374151',fontWeight:sortBy===k?600:400,cursor:'pointer',fontSize:13,fontFamily:'inherit'}}>{v}</button>
                ))}
              </div>
            )}
          </div>
          <button style={{display:'flex',alignItems:'center',gap:6,padding:'9px 16px',background:'#7551E9',color:'white',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>
            <IconPlus size={15} color="white"/> Añadir Bodega
          </button>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))',gap:20}}>
        {filtered.map(b=>(
          <div key={b.id} style={{background:'white',borderRadius:14,overflow:'hidden',boxShadow:'0 1px 6px rgba(0,0,0,0.07)',border:'1px solid #E5E7EB',cursor:'pointer',transition:'box-shadow .2s'}}
            onMouseEnter={e=>e.currentTarget.style.boxShadow='0 4px 18px rgba(0,0,0,0.12)'}
            onMouseLeave={e=>e.currentTarget.style.boxShadow='0 1px 6px rgba(0,0,0,0.07)'}>
            <div style={{position:'relative',height:170}}>
              <img src={b.image} alt={b.title} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
              <div style={{position:'absolute',top:10,right:10}}><StatusBadge status={b.publication_status}/></div>
            </div>
            <div style={{padding:'14px 16px'}}>
              <h3 style={{fontWeight:600,color:'#111827',fontSize:14,marginBottom:3}}>{b.title}</h3>
              <p style={{color:'#6B7280',fontSize:12,marginBottom:2}}>{b.direction}, {b.city}</p>
              <p style={{color:'#9CA3AF',fontSize:11}}>{b.storage_type} · {b.size}</p>
              {b.storePrices?.[0] && <p style={{color:'#7551E9',fontWeight:600,fontSize:13,marginTop:6}}>${b.storePrices[0].price} USD/mes</p>}
              <div style={{display:'flex',gap:8,marginTop:12}}>
                <button style={{flex:1,padding:'7px 0',background:'#7551E9',color:'white',border:'none',borderRadius:7,cursor:'pointer',fontSize:12,fontWeight:500,fontFamily:'inherit'}}>Ver</button>
                <button style={{flex:1,padding:'7px 0',background:'#F3F4F6',color:'#374151',border:'none',borderRadius:7,cursor:'pointer',fontSize:12,fontFamily:'inherit'}}>Editar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LandlordSolicitudesPage = () => {
  const [rows, setRows]           = React.useState(DB_SOLICITUDES_L);
  const [search, setSearch]       = React.useState('');
  const [filtroEstado, setFiltro] = React.useState('');
  const [selected, setSelected]   = React.useState(null);
  const reset = () => { setSearch(''); setFiltro(''); };
  const update = (id, status) => setRows(rs=>rs.map(r=>r.id===id?{...r,status}:r));
  const filtered = rows.filter(s =>
    (s.cliente.toLowerCase().includes(search.toLowerCase()) || s.bodega.toLowerCase().includes(search.toLowerCase())) &&
    (filtroEstado==='' || statusText(s.status)===filtroEstado)
  );

  if (selected) {
    const s = rows.find(r=>r.id===selected);
    return (
      <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
        <button onClick={()=>setSelected(null)} style={{display:'flex',alignItems:'center',gap:8,padding:'8px 0',border:'none',background:'none',cursor:'pointer',color:'#7551E9',fontSize:14,fontWeight:500,fontFamily:'inherit',marginBottom:16}}>← Volver a Solicitudes</button>
        <div style={{background:'white',borderRadius:12,padding:'28px',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',maxWidth:640}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20}}>
            <div>
              <h2 style={{fontSize:18,fontWeight:600,color:'#111827',margin:0}}>Solicitud #{String(s.id).padStart(5,'0')}</h2>
              <p style={{color:'#6B7280',fontSize:13,marginTop:4}}>{s.bodega}</p>
            </div>
            <StatusBadge status={s.status}/>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:24}}>
            {[['Cliente',s.cliente],['Bodega',s.bodega],['Dirección',s.direccion],['Inicio',s.start],['Fin',s.end]].map(([l,v])=>(
              <div key={l}><p style={{fontSize:11,color:'#9CA3AF',marginBottom:3}}>{l}</p><p style={{fontSize:14,fontWeight:500,color:'#111827',margin:0}}>{v}</p></div>
            ))}
          </div>
          {s.status==='pending' && (
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>{update(s.id,'confirmed');setSelected(null);}} style={{padding:'9px 20px',background:'#DCFCE7',color:'#16A34A',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Confirmar reserva</button>
              <button onClick={()=>{update(s.id,'rejected');setSelected(null);}} style={{padding:'9px 20px',background:'#FEE2E2',color:'#DC2626',border:'none',borderRadius:8,cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit'}}>Rechazar</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <h1 style={{fontSize:20,fontWeight:600,color:'#111827',marginBottom:16}}>Solicitudes</h1>
      <div style={{display:'inline-flex',alignItems:'center',gap:0,background:'white',border:'1px solid #E5E7EB',borderRadius:10,padding:'0 4px',marginBottom:16,boxShadow:'0 1px 2px rgba(0,0,0,0.04)',flexWrap:'wrap'}}>
        <span style={{padding:'0 8px',color:'#6B7280',display:'flex',alignItems:'center'}}><IconSearch size={15} color="#9CA3AF"/></span>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar cliente o bodega..." style={{padding:'9px 8px',border:'none',background:'transparent',fontSize:13,outline:'none',fontFamily:'inherit',width:200}}/>
        <select value={filtroEstado} onChange={e=>setFiltro(e.target.value)} style={{padding:'9px 12px',border:'none',background:'transparent',fontSize:13,color:'#374151',outline:'none',cursor:'pointer',fontFamily:'inherit'}}>
          <option value="">Estado</option><option value="Pendiente">Pendiente</option><option value="Confirmada">Confirmada</option><option value="Rechazada">Rechazada</option>
        </select>
        <button onClick={reset} style={{padding:'9px 14px',border:'none',background:'transparent',color:'#EF4444',cursor:'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit',display:'flex',alignItems:'center',gap:4}}>
          ↺ Reiniciar
        </button>
      </div>
      <div style={{background:'white',borderRadius:10,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',overflow:'hidden',overflowX:'auto'}}>
        <table style={{width:'100%',borderCollapse:'collapse',fontSize:13,minWidth:640}}>
          <thead>
            <tr style={{background:'#F9FAFB',borderBottom:'1px solid #E5E7EB'}}>
              {['ID','CLIENTE','BODEGA / DIRECCIÓN','INICIO','FIN','ESTADO'].map(h=><th key={h} style={{padding:'12px 18px',textAlign:'left',fontWeight:600,color:'#6B7280',fontSize:11,letterSpacing:'0.05em',whiteSpace:'nowrap'}}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map((s,i)=>(
              <tr key={s.id} onClick={()=>setSelected(s.id)} style={{borderBottom:'1px solid #F3F4F6',cursor:'pointer',background:i%2===0?'white':'#FAFAFB'}}
                onMouseEnter={e=>e.currentTarget.style.background='#F5F3FF'}
                onMouseLeave={e=>e.currentTarget.style.background=i%2===0?'white':'#FAFAFB'}>
                <td style={{padding:'13px 18px',color:'#374151'}}>{String(s.id).padStart(5,'0')}</td>
                <td style={{padding:'13px 18px',fontWeight:500,color:'#111827'}}>{s.cliente}</td>
                <td style={{padding:'13px 18px',color:'#6B7280'}}>{s.bodega} — {s.direccion}</td>
                <td style={{padding:'13px 18px',color:'#6B7280',whiteSpace:'nowrap'}}>{s.start}</td>
                <td style={{padding:'13px 18px',color:'#6B7280',whiteSpace:'nowrap'}}>{s.end}</td>
                <td style={{padding:'13px 18px'}}><StatusBadge status={s.status}/></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{padding:'12px 18px',borderTop:'1px solid #E5E7EB',fontSize:12,color:'#9CA3AF'}}>
          Mostrando {filtered.length} solicitudes
        </div>
      </div>
    </div>
  );
};

const CalendarioPage = () => {
  const days = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  const calDays = Array.from({length:35},(_,i)=>i-2);
  const events = {3:'pendiente',7:'reserva',12:'reserva',15:'pendiente',20:'reserva',25:'reserva',28:'pendiente'};
  return (
    <div style={{padding:'20px 28px',background:'#F5F6FA',minHeight:'100%'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
        <h1 style={{fontSize:20,fontWeight:600,color:'#111827',margin:0}}>Calendario · Junio 2026</h1>
        <div style={{display:'flex',gap:8}}>
          <button style={{width:34,height:34,borderRadius:7,border:'1px solid #D1D5DB',background:'white',cursor:'pointer',fontSize:16,color:'#6B7280'}}>‹</button>
          <button style={{width:34,height:34,borderRadius:7,border:'1px solid #D1D5DB',background:'white',cursor:'pointer',fontSize:16,color:'#6B7280'}}>›</button>
        </div>
      </div>
      <div style={{background:'white',borderRadius:12,padding:18,boxShadow:'0 1px 4px rgba(0,0,0,0.06)'}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:6,marginBottom:6}}>
          {days.map(d=><div key={d} style={{textAlign:'center',fontSize:12,fontWeight:600,color:'#6B7280',padding:'6px 0'}}>{d}</div>)}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:6}}>
          {calDays.map((d,i)=>{
            const valid = d>=1 && d<=30;
            const ev = events[d];
            return (
              <div key={i} style={{minHeight:74,borderRadius:7,padding:7,border:'1px solid #F3F4F6',background:valid?'white':'#FAFAFB'}}>
                {valid && <>
                  <div style={{fontSize:12,fontWeight:500,color:'#374151',marginBottom:3}}>{d}</div>
                  {ev && <div style={{fontSize:10,padding:'2px 6px',borderRadius:4,fontWeight:600,background:ev==='reserva'?'#EDE9FE':'#FEF9C3',color:ev==='reserva'?'#7551E9':'#CA8A04'}}>{ev==='reserva'?'Reserva':'Pendiente'}</div>}
                </>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ══════════════════════ TENANT VIEWS ══════════════════════

const TenantHeader = ({active, setActive, navigate}) => {
  const org = useOrg();
  const company = org.context === 'company';
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navItems = [
    {key:'catalogo', label:'Catálogo'},
    {key:'mensajes', label:'Mensajes'},
    {key:'reservas', label:'Mis reservas'},
    {key:'inventario', label:'Inventario'},
  ];
  if (company) navItems.push({key:'panel-empresa', label:'Panel de la empresa', company:true});
  const leaveIfCompanyView = (ctx) => { if (ctx==='personal' && (active==='panel-empresa'||active==='invitar')) setActive('catalogo'); };
  const go = (k) => { setActive(k); setMobileOpen(false); };
  return (
    <nav style={{position:'sticky',top:0,zIndex:50,background:'white',borderBottom:'1px solid #E5E7EB'}}>
      <div style={{padding:'14px 40px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <img src="img/LOGO_H_1.png" alt="Leodega" style={{height:40,cursor:'pointer'}} onClick={()=>setActive('home')}/>
        <ul style={{display:'flex',gap:26,listStyle:'none',margin:0,padding:0}} className="hidden lg:flex">
          {navItems.map(n=>(
            <li key={n.key}>
              <button onClick={()=>setActive(n.key)} style={{border:'none',background:'none',cursor:'pointer',fontSize:13,fontFamily:'inherit',padding:'4px 0',display:'flex',alignItems:'center',gap:6,
                color:active===n.key?'#7551E9':(n.company?'#7551E9':'#374151'),fontWeight:(active===n.key||n.company)?600:400}}>
                {n.company && <IconBuilding size={15} color="#7551E9"/>}{n.label}
              </button>
            </li>
          ))}
        </ul>
        <div style={{display:'flex',alignItems:'center',gap:12}} className="hidden lg:flex">
          <button style={{position:'relative',padding:8,border:'none',background:'none',cursor:'pointer',borderRadius:8}}>
            <IconBell size={18} color="#6B7280"/>
            <span style={{position:'absolute',top:4,right:4,width:8,height:8,background:'#EF4444',borderRadius:'50%'}}></span>
          </button>
          <OrgContextSwitcher afterChange={leaveIfCompanyView} onCrearOrg={()=>setActive('crear-org')} onInvitaciones={()=>setActive('invitaciones')} onLogout={()=>navigate('login')} incomingPending={org.incomingPending}/>
        </div>
        <button className="lg:hidden" onClick={()=>setMobileOpen(v=>!v)} style={{border:'none',background:'none',cursor:'pointer',padding:4}}>
          {mobileOpen ? <IconX size={22} color="#374151"/> : <IconMenu size={22} color="#374151"/>}
        </button>
      </div>
      {company && (
        <div style={{background:'#F5F3FF',borderTop:'1px solid #EDE9FE',padding:'9px 40px',display:'flex',alignItems:'center',gap:10,fontSize:12.5,color:'#6342D6'}}>
          <IconBuilding size={15} color="#7551E9"/>
          <span><b style={{fontWeight:600}}>Estás operando como {org.activeOrg.name}.</b> Lo que reserves quedará a nombre de la organización y será visible en su panel.</span>
        </div>
      )}
      {mobileOpen && (
        <div style={{position:'absolute',top:'100%',left:0,right:0,background:'white',borderBottom:'1px solid #E5E7EB',padding:'12px 24px',display:'flex',flexDirection:'column',gap:4,zIndex:60,boxShadow:'0 8px 24px rgba(0,0,0,0.08)'}} className="lg:hidden">
          {navItems.map(n=>(
            <button key={n.key} onClick={()=>go(n.key)} style={{border:'none',background:'none',cursor:'pointer',fontSize:14,fontFamily:'inherit',color:active===n.key?'#7551E9':'#374151',fontWeight:active===n.key?600:400,textAlign:'left',padding:'9px 0'}}>{n.label}</button>
          ))}
          <div style={{borderTop:'1px solid #F3F4F6',margin:'6px 0'}}></div>
          <button onClick={()=>go('crear-org')} style={{border:'none',background:'none',cursor:'pointer',fontSize:14,fontFamily:'inherit',color:'#374151',textAlign:'left',padding:'9px 0'}}>Crear organización</button>
          <button onClick={()=>go('invitaciones')} style={{border:'none',background:'none',cursor:'pointer',fontSize:14,fontFamily:'inherit',color:'#374151',textAlign:'left',padding:'9px 0'}}>Mis invitaciones {org.incomingPending>0?`(${org.incomingPending})`:''}</button>
          <button onClick={()=>navigate('login')} style={{border:'none',background:'none',cursor:'pointer',fontSize:14,fontFamily:'inherit',color:'#EF4444',textAlign:'left',padding:'9px 0'}}>Cerrar sesión</button>
        </div>
      )}
    </nav>
  );
};

const TenantStoragePage = () => {
  const [ratings, setRatings]     = React.useState({});
  const [rated,   setRated]       = React.useState(new Set());
  const [search,  setSearch]      = React.useState('');
  const DEFAULT = 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop';
  const warehouses = DB_WAREHOUSES.filter(w=>w.title.toLowerCase().includes(search.toLowerCase())||w.city.toLowerCase().includes(search.toLowerCase()));
  const submitRating = (w) => {
    if (!ratings[w.id]) return;
    setRated(prev=>new Set(prev).add(w.id));
    setRatings(prev=>{const c={...prev};delete c[w.id];return c;});
  };
  return (
    <section style={{background:'white',minHeight:'calc(100vh - 68px)'}}>
      <div style={{background:'linear-gradient(135deg,#7551E9 0%,#9B7BFF 100%)',padding:'48px 24px',textAlign:'center'}}>
        <h2 style={{color:'white',fontSize:28,fontWeight:700,margin:'0 0 12px'}}>Encuentra tu bodega ideal</h2>
        <p style={{color:'rgba(255,255,255,0.85)',fontSize:14,margin:'0 0 24px'}}>Más de 100 bodegas disponibles en toda la región</p>
        <div style={{maxWidth:500,margin:'0 auto',position:'relative'}}>
          <span style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)'}}><IconSearch size={18} color="#9CA3AF"/></span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar por ciudad o nombre..."
            style={{width:'100%',padding:'14px 14px 14px 42px',borderRadius:10,border:'none',fontSize:14,outline:'none',fontFamily:'inherit',boxSizing:'border-box'}}/>
        </div>
      </div>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'40px 24px',display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))',gap:24}}>
        {warehouses.map(w=>{
          const alreadyRated = rated.has(w.id);
          const cur = ratings[w.id] || Math.round(w.rating_avg||0);
          return (
            <div key={w.id} style={{background:'white',borderRadius:16,border:'1px solid #E5E7EB',boxShadow:'0 1px 6px rgba(0,0,0,0.07)',overflow:'hidden',transition:'box-shadow .2s'}}
              onMouseEnter={e=>e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.12)'}
              onMouseLeave={e=>e.currentTarget.style.boxShadow='0 1px 6px rgba(0,0,0,0.07)'}>
              <div style={{position:'relative',height:200}}>
                <img src={w.image||DEFAULT} alt={w.title} style={{width:'100%',height:'100%',objectFit:'cover'}} onError={e=>{e.currentTarget.src=DEFAULT;}}/>
                <button style={{position:'absolute',top:10,right:10,background:'white',border:'none',borderRadius:'50%',padding:8,cursor:'pointer',boxShadow:'0 1px 4px rgba(0,0,0,0.12)'}}>
                  <IconHeart size={18} color="#FF4D6D"/>
                </button>
              </div>
              <div style={{padding:'16px 18px'}}>
                <h3 style={{fontWeight:600,color:'#111827',fontSize:15,margin:'0 0 4px'}}>{w.title}</h3>
                <p style={{color:'#6B7280',fontSize:13,margin:'0 0 6px'}}>{w.city} · {w.size} m²</p>
                <p style={{color:'#3B82F6',fontWeight:700,fontSize:15,margin:'0 0 10px'}}>${w.store_prices?.[0]?.price??'N/A'}</p>
                <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:12}}>
                  {[1,2,3,4,5].map(star=>(
                    <button key={star} onClick={()=>{if(!alreadyRated)setRatings(p=>({...p,[w.id]:star}));}} style={{border:'none',background:'none',padding:1,cursor:alreadyRated?'not-allowed':'pointer',opacity:alreadyRated?.8:1}}>
                      <IconStar size={20} color="#FFA500" fill={cur>=star?'#FFA500':'none'}/>
                    </button>
                  ))}
                  <span style={{fontSize:12,color:'#9CA3AF',marginLeft:4}}>({w.rating_count||0})</span>
                </div>
                <button disabled={!ratings[w.id]||alreadyRated} onClick={()=>submitRating(w)}
                  style={{width:'100%',padding:'8px 0',background:alreadyRated?'#F3F4F6':'#FFA500',color:alreadyRated?'#9CA3AF':'white',border:'none',borderRadius:8,cursor:alreadyRated?'not-allowed':'pointer',fontSize:13,fontWeight:500,fontFamily:'inherit',marginBottom:8,opacity:(!ratings[w.id]&&!alreadyRated)?0.5:1}}>
                  {alreadyRated?'Ya calificado':'Calificar'}
                </button>
                <button style={{width:'100%',padding:'8px 0',background:'white',color:'#374151',border:'1px solid #D1D5DB',borderRadius:8,cursor:'pointer',fontSize:13,fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
                  Ver bodega <IconArrowRight size={14}/>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const TenantCalendarioPage = () => {
  const days = ['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  const calDays = Array.from({length:35},(_,i)=>i-2);
  const events = {5:'reserva',12:'reserva',20:'pendiente'};
  return (
    <div style={{padding:'32px',background:'#F5F6FA',minHeight:'calc(100vh - 68px)'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}>
        <h1 style={{fontSize:20,fontWeight:600,color:'#111827',margin:0}}>Mis Reservas · Junio 2026</h1>
        <div style={{display:'flex',gap:8}}>
          <button style={{width:34,height:34,borderRadius:7,border:'1px solid #D1D5DB',background:'white',cursor:'pointer',fontSize:16,color:'#6B7280'}}>‹</button>
          <button style={{width:34,height:34,borderRadius:7,border:'1px solid #D1D5DB',background:'white',cursor:'pointer',fontSize:16,color:'#6B7280'}}>›</button>
        </div>
      </div>
      <div style={{background:'white',borderRadius:12,padding:18,boxShadow:'0 1px 4px rgba(0,0,0,0.06)',maxWidth:900}}>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:6,marginBottom:6}}>
          {days.map(d=><div key={d} style={{textAlign:'center',fontSize:12,fontWeight:600,color:'#6B7280',padding:'6px 0'}}>{d}</div>)}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:6}}>
          {calDays.map((d,i)=>{
            const valid=d>=1&&d<=30; const ev=events[d];
            return (
              <div key={i} style={{minHeight:74,borderRadius:7,padding:7,border:'1px solid #F3F4F6',background:valid?'white':'#FAFAFB'}}>
                {valid && <>
                  <div style={{fontSize:12,fontWeight:500,color:'#374151',marginBottom:3}}>{d}</div>
                  {ev && <div style={{fontSize:10,padding:'2px 6px',borderRadius:4,fontWeight:600,background:ev==='reserva'?'#EDE9FE':'#FEF9C3',color:ev==='reserva'?'#7551E9':'#CA8A04'}}>{ev==='reserva'?'Reserva':'Pendiente'}</div>}
                </>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ══════════════════════ TENANT APP ══════════════════════

const TenantApp = ({navigate}) => (
  <OrgProvider><TenantAppInner navigate={navigate}/></OrgProvider>
);

const TenantAppInner = ({navigate}) => {
  const org = useOrg();
  const company = org.context === 'company';
  const [active, setActive] = React.useState('catalogo');
  const tenantNav = (r) => {
    if (r==='login') navigate('login');
    else if (r==='register') navigate('register');
    else if (r==='storage') setActive('catalogo');
    else if (r==='dashboard') setActive('home');
  };

  // Home: usa el landing completo (con su propio header), pero botones de auth no aplican
  if (active === 'home') return (
    <div style={{fontFamily:"'Poppins',sans-serif"}}>
      {/* Header de arrendatario reemplaza el landing header */}
      <TenantHeader active={active} setActive={setActive} navigate={navigate}/>
      <div style={{marginTop:0}}>
        <HeroSection/>
        <WorkSection/>
        <ChooseSection/>
        <PopularStorageSection navigate={tenantNav}/>
        <TestimonialSection/>
        <FooterSection/>
      </div>
    </div>
  );

  return (
    <div style={{minHeight:'100vh',background:active==='storage'?'white':'#F5F6FA',fontFamily:"'Poppins',sans-serif"}}>
      <TenantHeader active={active} setActive={setActive} navigate={navigate}/>
      {active==='catalogo'      && <CatalogPage onReservas={()=>setActive('reservas')} orgContext={company?org.activeOrg:null} onCompanyBooked={org.addCompanyReservation}/>}
      {active==='mensajes'      && <MensajesInbox role="cliente"/>}
      {active==='reservas'      && <TenantReservasPage goCatalogo={()=>setActive('catalogo')}/>}
      {active==='inventario'    && <InventarioView/>}
      {active==='crear-org'     && <CrearOrgView goCatalogo={()=>setActive('catalogo')} onCreated={(id)=>{ org.setContext('company', id); setActive('panel-empresa'); }}/>}
      {active==='invitaciones'  && <InvitacionesView goCatalogo={()=>setActive('catalogo')}/>}
      {active==='panel-empresa' && <PanelEmpresaView goInvitar={()=>setActive('invitar')}/>}
      {active==='invitar'       && <InvitarView goPanel={()=>setActive('panel-empresa')}/>}
    </div>
  );
};

// ══════════════════════ ADMIN APP ══════════════════════

const AdminApp = ({navigate, role, setRole}) => {
  const [active, setActive] = React.useState('dashboard');
  const [open,   setOpen]   = React.useState(false);

  // Módulo 6 — estado compartido (cola de aprobación + cuentas + toast)
  const [queue, setQueue]       = React.useState(AD_PENDING_INIT);
  const [accounts, setAccounts] = React.useState(AD_ACCOUNTS_INIT);
  const [toast, setToast]       = React.useState(null);
  React.useEffect(() => {
    if (!toast) return;
    const id = setTimeout(()=>setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  const decide = (id, decision /*'approved'|'rejected'*/) => {
    const b = queue.find(x=>x.id===id);
    setQueue(q => q.filter(x=>x.id!==id));
    setToast(decision==='approved'
      ? {msg:`${b?b.title:'Bodega'} aprobada y publicada`, tone:'ok'}
      : {msg:`${b?b.title:'Bodega'} rechazada — enviada al gestor`, tone:'err'});
  };

  const items = [
    {key:'dashboard',  label:'Resumen',          icon:IconGrid},
    {key:'moderacion', label:'Bodegas por aprobar', icon:IconClock, badge:queue.length},
    {key:'cuentas',    label:'Gestión de cuentas',  icon:IconUser},
    {key:'reportes',   label:'Reportes',         icon:IconFileText},
    {key:'mensajes',   label:'Mensajes',         icon:IconMessageCircle},
  ];
  const pageItems = [{key:'settings', label:'Configuración', icon:IconSettings}];
  return (
    <div style={{display:'flex',minHeight:'100vh',background:'#F5F6FA',fontFamily:"'Poppins',sans-serif"}}>
      <DashSidebar items={items} pageItems={pageItems} active={active} setActive={setActive} navigate={navigate} open={open} setOpen={setOpen}/>
      <div style={{flex:1,display:'flex',flexDirection:'column',minWidth:0}}>
        <DashHeader roleLabel="Administrador" name="Admin Leodega" onMenu={()=>setOpen(true)}/>
        <main style={{flex:1,overflowY:'auto'}}>
          {active==='dashboard'  && <AdminDashboard queue={queue} accounts={accounts} decide={decide} goModeracion={()=>setActive('moderacion')} goCuentas={()=>setActive('cuentas')}/>}
          {active==='moderacion' && <AdminModeracion queue={queue} decide={decide} toast={toast}/>}
          {active==='cuentas'    && <AdminCuentas accounts={accounts} setAccounts={setAccounts} toast={toast} setToast={setToast}/>}
          {active==='reportes'   && <AdminReportesPage/>}
          {active==='mensajes'   && <MensajesInbox role="gestor"/>}
          {active==='settings'   && <SettingsPage role={role} setRole={setRole}/>}
        </main>
      </div>
    </div>
  );
};

// ══════════════════════ LANDLORD APP ══════════════════════

const LandlordApp = ({navigate, role, setRole}) => {
  const [active, setActive]   = React.useState('bodegas');
  const [open,   setOpen]     = React.useState(false);
  const [editBodega, setEdit] = React.useState(null);
  const items = [
    {key:'bodegas',  label:'Mis bodegas',     icon:IconBuilding},
    {key:'publicar', label:'Publicar bodega', icon:IconPlus},
    {key:'reservas', label:'Reservas',        icon:IconFileText},
    {key:'mensajes', label:'Mensajes',        icon:IconMessageCircle},
  ];
  const pageItems = [
    {key:'calendario', label:'Calendario',   icon:IconCalendar},
    {key:'settings',   label:'Configuración',icon:IconSettings},
  ];
  const goPublicar = (b) => { setEdit(b||null); setActive('publicar'); };
  return (
    <div style={{display:'flex',minHeight:'100vh',background:'#F5F6FA',fontFamily:"'Poppins',sans-serif"}}>
      <DashSidebar items={items} pageItems={pageItems} active={active} setActive={setActive} navigate={navigate} open={open} setOpen={setOpen}/>
      <div style={{flex:1,display:'flex',flexDirection:'column',minWidth:0}}>
        <DashHeader roleLabel="Gestor de bodega" name="Carlos Mora" onMenu={()=>setOpen(true)}/>
        <main style={{flex:1,overflowY:'auto'}}>
          {active==='bodegas'    && <GestorMisBodegas goPublicar={goPublicar}/>}
          {active==='publicar'   && <GestorPublicar initial={editBodega} onDone={()=>{setEdit(null);setActive('bodegas');}} onCancel={()=>{setEdit(null);setActive('bodegas');}}/>}
          {active==='reservas'   && <GestorReservas/>}
          {active==='mensajes'   && <MensajesInbox role="gestor"/>}
          {active==='calendario' && <CalendarioPage/>}
          {active==='settings'   && <SettingsPage role={role} setRole={setRole}/>}
        </main>
      </div>
    </div>
  );
};

// ══════════════════════ DASHBOARD ROOT ══════════════════════

const DashboardApp = ({navigate}) => {
  const [role, setRole] = React.useState(
    () => window.sessionStorage.getItem('leodega_role') || 'admin'
  );

  const handleSetRole = (r) => {
    window.sessionStorage.setItem('leodega_role', r);
    setRole(r);
  };

  if (role === 'tenant')   return <TenantApp  navigate={navigate}/>;
  if (role === 'admin')    return <AdminApp    navigate={navigate} role={role} setRole={handleSetRole}/>;
  return                          <LandlordApp navigate={navigate} role={role} setRole={handleSetRole}/>;
};

Object.assign(window, {DashboardApp});
