// Leodega — Módulo 1: Catálogo de bodegas (Cliente). Mapa de Ecuador + filtros (ciudad / tamaño / precio).

const EC_BODEGAS = [
// Quito
{ id: 1, title: 'Bodega Industrial Calderón', city: 'Quito', sector: 'Calderón', lat: -0.0980, lng: -78.4220, size: 380, price: 720, type: 'Bodega Indep.', image: 'img/Bodega1.jpg', rating: 4.7, reviews: 28 },
{ id: 2, title: 'Galpón Sur Quitumbe', city: 'Quito', sector: 'Quitumbe', lat: -0.2950, lng: -78.5500, size: 240, price: 520, type: 'Galpón', image: 'img/bod1.png', rating: 4.5, reviews: 19 },
{ id: 3, title: 'Mini Storage La Carolina', city: 'Quito', sector: 'La Carolina', lat: -0.1810, lng: -78.4830, size: 20, price: 190, type: 'Mini Storage', image: 'img/storage.jpg', rating: 4.9, reviews: 41 },
{ id: 4, title: 'Bodega Cumbayá', city: 'Quito', sector: 'Cumbayá', lat: -0.2050, lng: -78.4280, size: 150, price: 560, type: 'Bodega Indep.', image: 'img/bod3.png', rating: 4.6, reviews: 23 },
// Guayaquil
{ id: 5, title: 'Bodega Industrial Vía a Daule', city: 'Guayaquil', sector: 'Vía a Daule', lat: -2.1010, lng: -79.9290, size: 420, price: 780, type: 'Bodega Indep.', image: 'img/bod2.png', rating: 4.8, reviews: 32 },
{ id: 6, title: 'Galpón Logístico Centro', city: 'Guayaquil', sector: 'Centro', lat: -2.1894, lng: -79.8891, size: 260, price: 540, type: 'Galpón', image: 'img/bodega2.jpg', rating: 4.6, reviews: 21 },
{ id: 7, title: 'Mini Storage Urdesa', city: 'Guayaquil', sector: 'Urdesa', lat: -2.1700, lng: -79.9008, size: 18, price: 160, type: 'Mini Storage', image: 'img/storage.jpg', rating: 4.9, reviews: 47 },
{ id: 8, title: 'Contenedor Puerto Marítimo', city: 'Guayaquil', sector: 'Puerto Sur', lat: -2.2750, lng: -79.9050, size: 38, price: 210, type: 'Contenedor', image: 'img/bodegaa.webp', rating: 4.1, reviews: 9 },
// Cuenca
{ id: 9, title: 'Bodega Parque Industrial', city: 'Cuenca', sector: 'Parque Industrial', lat: -2.8650, lng: -78.9750, size: 300, price: 480, type: 'Galpón', image: 'img/bod1.png', rating: 4.7, reviews: 26 },
{ id: 10, title: 'Mini Bodega El Vergel', city: 'Cuenca', sector: 'El Vergel', lat: -2.9100, lng: -79.0000, size: 22, price: 150, type: 'Mini Storage', image: 'img/storage.jpg', rating: 4.8, reviews: 33 },
// Otras ciudades
{ id: 11, title: 'Galpón Portuario Manta', city: 'Manta', sector: 'Zona Portuaria', lat: -0.9450, lng: -80.7250, size: 200, price: 420, type: 'Galpón', image: 'img/Bodega1.jpg', rating: 4.4, reviews: 15 },
{ id: 12, title: 'Bodega Industrial Ambato', city: 'Ambato', sector: 'Av. Indoamérica', lat: -1.2700, lng: -78.6300, size: 180, price: 390, type: 'Bodega Indep.', image: 'img/bod3.png', rating: 4.3, reviews: 11 },
{ id: 13, title: 'Bodega Bananera Machala', city: 'Machala', sector: 'Vía Pasaje', lat: -3.2650, lng: -79.9600, size: 350, price: 500, type: 'Bodega Indep.', image: 'img/bod2.png', rating: 4.5, reviews: 17 },
{ id: 14, title: 'Mini Storage Loja Centro', city: 'Loja', sector: 'Centro', lat: -3.9950, lng: -79.2050, size: 25, price: 170, type: 'Mini Storage', image: 'img/storage.jpg', rating: 4.6, reviews: 14 },
{ id: 15, title: 'Galpón Comercial Sto. Domingo', city: 'Santo Domingo', sector: 'Anillo Vial', lat: -0.2480, lng: -79.1700, size: 160, price: 360, type: 'Galpón', image: 'img/bodega2.jpg', rating: 4.2, reviews: 8 }];


const CITY_FOCUS = {
  'Todas las ciudades': { lat: -1.60, lng: -78.70, zoom: 6.4 },
  'Quito': { lat: -0.18, lng: -78.48, zoom: 11.5 },
  'Guayaquil': { lat: -2.18, lng: -79.90, zoom: 11.5 },
  'Cuenca': { lat: -2.89, lng: -78.99, zoom: 12 },
  'Ambato': { lat: -1.27, lng: -78.63, zoom: 12.5 },
  'Manta': { lat: -0.95, lng: -80.72, zoom: 12.5 },
  'Machala': { lat: -3.26, lng: -79.96, zoom: 12.5 },
  'Loja': { lat: -3.99, lng: -79.20, zoom: 12.5 },
  'Santo Domingo': { lat: -0.25, lng: -79.17, zoom: 12.5 }
};
const CITIES = Object.keys(CITY_FOCUS);

const SIZE_OPTS = [
{ v: 0, l: 'Cualquier tamaño' },
{ v: 25, l: 'Desde 25 m²' },
{ v: 50, l: 'Desde 50 m²' },
{ v: 100, l: 'Desde 100 m²' },
{ v: 200, l: 'Desde 200 m²' }];

const PURPLE = '#7551E9';

// ─── Estrellas ───────────────────────────────────────────────────────────────
const Stars = ({ rating, reviews }) =>
<div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
    <IconStar size={14} color="#FFA500" fill="#FFA500" />
    <span style={{ fontSize: 12, fontWeight: 600, color: '#374151' }}>{rating.toFixed(1)}</span>
    <span style={{ fontSize: 12, color: '#9CA3AF' }}>({reviews})</span>
  </div>;


// ─── Tarjeta (cuadrícula, vista por defecto) ──────────────────────────────────
const CatalogCard = ({ b, onDetail, fav, onFav }) =>
<div style={{ background: 'white', borderRadius: 16, border: '1px solid #E5E7EB', boxShadow: '0 1px 6px rgba(0,0,0,0.06)', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'box-shadow .2s,transform .2s' }}
onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 8px 26px rgba(0,0,0,0.12)';e.currentTarget.style.transform = 'translateY(-3px)';}}
onMouseLeave={(e) => {e.currentTarget.style.boxShadow = '0 1px 6px rgba(0,0,0,0.06)';e.currentTarget.style.transform = 'none';}}>
    <div style={{ position: 'relative', height: 188 }}>
      <img src={b.image} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(17,24,39,0.78)', color: 'white', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 20, backdropFilter: 'blur(4px)' }}>{b.type}</span>
      <button onClick={(e) => {e.stopPropagation();onFav && onFav();}} aria-pressed={fav} title={fav ? 'Quitar de favoritos' : 'Guardar en favoritos'} style={{ position: 'absolute', top: 10, right: 10, background: 'white', border: 'none', borderRadius: '50%', width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>
        <IconHeart size={17} color={fav ? '#FF4D6D' : '#9CA3AF'} fill={fav ? '#FF4D6D' : 'none'} />
      </button>
    </div>
    <div style={{ padding: '15px 17px', display: 'flex', flexDirection: 'column', flex: 1 }}>
      <h3 style={{ fontWeight: 600, color: '#111827', fontSize: 15, margin: '0 0 3px', lineHeight: 1.3 }}>{b.title}</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#6B7280', fontSize: 12.5, marginBottom: 10 }}>
        <IconMapPin size={13} color="#9CA3AF" /> {b.sector}, {b.city}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12.5, color: '#374151' }}><IconRuler size={14} color="#9CA3AF" />{b.size} m²</span>
        <Stars rating={b.rating} reviews={b.reviews} />
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
        <div>
          <span style={{ fontSize: 19, fontWeight: 700, color: '#111827' }}>${b.price}</span>
          <span style={{ fontSize: 12.5, color: '#6B7280' }}> /mes</span>
        </div>
        <button onClick={() => onDetail(b)} style={{ padding: '9px 16px', background: PURPLE, color: 'white', border: 'none', borderRadius: 9, cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6 }}>
          Ver detalle <IconArrowRight size={14} color="white" />
        </button>
      </div>
    </div>
  </div>;


// ─── Vista de mapa (Leaflet) ───────────────────────────────────────────────────
const MapView = ({ list, onDetail, activeId, setActiveId, focus }) => {
  const mapRef = React.useRef(null);
  const mapObj = React.useRef(null);
  const markers = React.useRef({});

  React.useEffect(() => {
    if (!window.L || !mapRef.current) return;
    const map = window.L.map(mapRef.current, { scrollWheelZoom: false, zoomControl: true }).
    setView([focus.lat, focus.lng], focus.zoom);
    window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CARTO', subdomains: 'abcd', maxZoom: 19
    }).addTo(map);
    mapObj.current = map;
    return () => {map.remove();mapObj.current = null;markers.current = {};};
  }, []);

  // Vuela a la ciudad seleccionada
  React.useEffect(() => {
    const map = mapObj.current;
    if (!map) return;
    map.flyTo([focus.lat, focus.lng], focus.zoom, { duration: 0.9 });
  }, [focus.lat, focus.lng, focus.zoom]);

  // Redibuja marcadores
  React.useEffect(() => {
    const map = mapObj.current;
    if (!map || !window.L) return;
    Object.values(markers.current).forEach((m) => m.remove());
    markers.current = {};
    list.forEach((b) => {
      const active = b.id === activeId;
      const icon = window.L.divIcon({
        className: '', iconSize: null, iconAnchor: [0, 0],
        html: `<div style="transform:translate(-50%,-100%);background:${active ? '#111827' : PURPLE};color:white;font:600 12px/1 Poppins,sans-serif;padding:7px 11px;border-radius:18px;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.28);border:2px solid white;cursor:pointer;">$${b.price}</div>`
      });
      const mk = window.L.marker([b.lat, b.lng], { icon }).addTo(map);
      mk.on('click', () => setActiveId(b.id));
      markers.current[b.id] = mk;
    });
  }, [list, activeId]);

  const active = list.find((b) => b.id === activeId);

  return (
    <div style={{ display: 'flex', gap: 18, height: 'calc(100vh - 250px)', minHeight: 480 }} className="cat-map-wrap">
      <div style={{ width: 340, flexShrink: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingRight: 4 }} className="cat-map-list">
        <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 2px' }}><strong style={{ color: '#111827' }}>{list.length}</strong> bodega{list.length !== 1 ? 's' : ''} disponible{list.length !== 1 ? 's' : ''}</p>
        {list.map((b) =>
        <button key={b.id} onClick={() => {setActiveId(b.id);}} onMouseEnter={() => setActiveId(b.id)}
        style={{ display: 'flex', gap: 12, padding: 10, background: b.id === activeId ? '#F5F3FF' : 'white', border: b.id === activeId ? `1.5px solid ${PURPLE}` : '1px solid #E5E7EB', borderRadius: 12, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', alignItems: 'center' }}>
            <img src={b.image} alt={b.title} style={{ width: 66, height: 66, borderRadius: 9, objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ minWidth: 0, flex: 1 }}>
              <p style={{ fontWeight: 600, color: '#111827', fontSize: 13.5, margin: '0 0 3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{b.title}</p>
              <p style={{ color: '#6B7280', fontSize: 11.5, margin: '0 0 4px' }}>{b.sector}, {b.city} · {b.size} m²</p>
              <p style={{ margin: 0 }}><span style={{ fontWeight: 700, color: '#111827', fontSize: 14 }}>${b.price}</span><span style={{ fontSize: 11, color: '#6B7280' }}> /mes</span></p>
            </div>
          </button>
        )}
      </div>
      <div style={{ flex: 1, position: 'relative', borderRadius: 16, overflow: 'hidden', border: '1px solid #E5E7EB', minWidth: 0 }}>
        <div ref={mapRef} style={{ position: 'absolute', inset: 0, zIndex: 1 }}></div>
        {active &&
        <div style={{ position: 'absolute', left: 16, bottom: 16, zIndex: 500, width: 280, background: 'white', borderRadius: 14, boxShadow: '0 8px 30px rgba(0,0,0,0.22)', overflow: 'hidden' }}>
            <div style={{ position: 'relative', height: 120 }}>
              <img src={active.image} alt={active.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button onClick={() => setActiveId(null)} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <IconX size={15} color="#374151" />
              </button>
              <span style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(17,24,39,0.78)', color: 'white', fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 20 }}>{active.type}</span>
            </div>
            <div style={{ padding: '12px 14px' }}>
              <p style={{ fontWeight: 600, color: '#111827', fontSize: 14, margin: '0 0 3px' }}>{active.title}</p>
              <p style={{ color: '#6B7280', fontSize: 12, margin: '0 0 8px' }}>{active.sector}, {active.city} · {active.size} m²</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span><span style={{ fontWeight: 700, fontSize: 16, color: '#111827' }}>${active.price}</span><span style={{ fontSize: 12, color: '#6B7280' }}> /mes</span></span>
                <button onClick={() => onDetail(active)} style={{ padding: '7px 13px', background: PURPLE, color: 'white', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 12.5, fontWeight: 600, fontFamily: 'inherit' }}>Ver detalle</button>
              </div>
            </div>
          </div>
        }
      </div>
    </div>);

};

// ─── Modal detalle (stub previo a Módulo 2) ─────────────────────────────────────
const DetailModal = ({ b, onClose }) => {
  if (!b) return null;
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.55)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: 'white', borderRadius: 18, maxWidth: 560, width: '100%', overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ position: 'relative', height: 240 }}>
          <img src={b.image} alt={b.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <button onClick={onClose} style={{ position: 'absolute', top: 12, right: 12, background: 'rgba(255,255,255,0.92)', border: 'none', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <IconX size={18} color="#374151" />
          </button>
          <span style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(17,24,39,0.78)', color: 'white', fontSize: 12, fontWeight: 600, padding: '5px 12px', borderRadius: 20 }}>{b.type}</span>
        </div>
        <div style={{ padding: '22px 26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 6 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#111827', margin: 0 }}>{b.title}</h2>
            <Stars rating={b.rating} reviews={b.reviews} />
          </div>
          <p style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6B7280', fontSize: 13.5, margin: '0 0 18px' }}>
            <IconMapPin size={15} color="#9CA3AF" /> {b.sector}, {b.city} — Ecuador
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
            {[['Tamaño', `${b.size} m²`], ['Tipo', b.type], ['Precio', `$${b.price}/mes`]].map(([l, v]) =>
            <div key={l} style={{ background: '#F9FAFB', borderRadius: 10, padding: '12px 14px' }}>
                <p style={{ fontSize: 11, color: '#9CA3AF', margin: '0 0 3px' }}>{l}</p>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#111827', margin: 0 }}>{v}</p>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button title="Disponible en el Módulo 2" style={{ flex: 1, padding: '13px 0', background: PURPLE, color: 'white', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'inherit' }}>
              Reservar al instante
            </button>
            <button onClick={onClose} style={{ padding: '13px 22px', background: 'white', color: '#374151', border: '1px solid #D1D5DB', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 500, fontFamily: 'inherit' }}>
              Cerrar
            </button>
          </div>
          <p style={{ fontSize: 11.5, color: '#9CA3AF', textAlign: 'center', margin: '12px 0 0' }}>Reserva instantánea — el pago confirma el alquiler sin aprobación del gestor.</p>
        </div>
      </div>
    </div>);

};

// ─── Página catálogo ────────────────────────────────────────────────────────────
const CatalogPage = ({ onReservas, orgContext, onCompanyBooked }) => {
  const [city, setCity] = React.useState('Todas las ciudades');
  const [minSize, setMinSize] = React.useState(0);
  const [priceMin, setPriceMin] = React.useState('');
  const [priceMax, setPriceMax] = React.useState('');
  const [detail, setDetail] = React.useState(null);
  const [activeId, setActiveId] = React.useState(null);
  const [favs, setFavs] = React.useState(() => {
    try {return new Set(JSON.parse(window.localStorage.getItem('leodega_favs') || '[]'));} catch (e) {return new Set();}
  });
  const toggleFav = (id) => setFavs((prev) => {
    const n = new Set(prev);
    n.has(id) ? n.delete(id) : n.add(id);
    try {window.localStorage.setItem('leodega_favs', JSON.stringify([...n]));} catch (e) {}
    return n;
  });

  const clear = () => {setCity('Todas las ciudades');setMinSize(0);setPriceMin('');setPriceMax('');};

  const filtered = EC_BODEGAS.filter((b) => {
    if (city !== 'Todas las ciudades' && b.city !== city) return false;
    if (b.size < minSize) return false;
    if (priceMin !== '' && b.price < Number(priceMin)) return false;
    if (priceMax !== '' && b.price > Number(priceMax)) return false;
    return true;
  });

  const focus = CITY_FOCUS[city] || CITY_FOCUS['Todas las ciudades'];
  const hasFilters = city !== 'Todas las ciudades' || minSize > 0 || priceMin !== '' || priceMax !== '';
  // Por defecto: cuadrícula (como antes). Al aplicar cualquier filtro: mapa.
  const view = hasFilters ? 'map' : 'grid';
  const selStyle = { padding: '10px 12px', border: '1px solid #D1D5DB', borderRadius: 9, fontSize: 13, color: '#374151', outline: 'none', fontFamily: 'inherit', background: 'white', cursor: 'pointer' };

  return (
    <div style={{ padding: '26px 32px 40px', background: '#F5F6FA', minHeight: 'calc(100vh - 68px)' }}>
      {/* Encabezado */}
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#111827', margin: '0 0 4px' }}>Catálogo de bodegas</h1>
        <p style={{ fontSize: 14, color: '#6B7280', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
          <IconMapPin size={15} color="#9CA3AF" /> {city === 'Todas las ciudades' ? 'Ecuador' : `${city}, Ecuador`} · precios en USD
        </p>
      </div>

      {/* Barra de filtros */}
      <div style={{ background: 'white', borderRadius: 14, border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', padding: '14px 16px', marginBottom: 20, display: 'flex', gap: 14, alignItems: 'flex-end', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: PURPLE, fontWeight: 600, fontSize: 13, paddingBottom: 9 }}>
          <IconSliders size={17} color={PURPLE} /> Filtros
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <label style={{ fontSize: 11.5, color: '#9CA3AF', fontWeight: 500 }}>Ciudad</label>
          <select value={city} onChange={(e) => {setCity(e.target.value);setActiveId(null);}} style={{ ...selStyle, minWidth: 180 }}>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <label style={{ fontSize: 11.5, color: '#9CA3AF', fontWeight: 500 }}>Tamaño mínimo</label>
          <select value={minSize} onChange={(e) => setMinSize(Number(e.target.value))} style={{ ...selStyle, minWidth: 160 }}>
            {SIZE_OPTS.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <label style={{ fontSize: 11.5, color: '#9CA3AF', fontWeight: 500 }}>Precio /mes (USD)</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <input type="number" value={priceMin} onChange={(e) => setPriceMin(e.target.value)} placeholder="Mín" style={{ ...selStyle, width: 84, cursor: 'text' }} />
            <span style={{ color: '#9CA3AF' }}>—</span>
            <input type="number" value={priceMax} onChange={(e) => setPriceMax(e.target.value)} placeholder="Máx" style={{ ...selStyle, width: 84, cursor: 'text' }} />
          </div>
        </div>
        {hasFilters &&
        <button onClick={clear} style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, padding: '9px 14px', background: '#FEE2E2', color: '#DC2626', border: 'none', borderRadius: 9, cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: 'inherit' }}>
            <IconX size={14} color="#DC2626" /> Limpiar filtros
          </button>
        }
      </div>

      {/* Estado vacío / Cuadrícula (por defecto) / Mapa (al filtrar) */}
      {filtered.length === 0 ?
      <div style={{ background: 'white', borderRadius: 16, border: '1px dashed #D1D5DB', padding: '64px 24px', textAlign: 'center', maxWidth: 520, margin: '30px auto' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#F5F3FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
            <IconMapPin size={28} color={PURPLE} />
          </div>
          <h3 style={{ fontSize: 18, fontWeight: 600, color: '#111827', margin: '0 0 8px' }}>No encontramos bodegas con esos criterios</h3>
          <p style={{ fontSize: 14, color: '#6B7280', margin: '0 0 22px', lineHeight: 1.5 }}>Intenta ampliar tu búsqueda: prueba otra ciudad, sube el rango de precio o reduce el tamaño mínimo.</p>
          <button onClick={clear} style={{ padding: '11px 24px', background: PURPLE, color: 'white', border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontWeight: 600, fontFamily: 'inherit' }}>Limpiar filtros</button>
        </div> :
      view === 'grid' ?
      <>
          <p style={{ fontSize: 13.5, color: '#6B7280', margin: '0 0 16px' }}><strong style={{ color: '#111827' }}>{filtered.length}</strong> bodegas disponibles en Ecuador</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 22 }}>
            {filtered.map((b) => <CatalogCard key={b.id} b={b} onDetail={setDetail} fav={favs.has(b.id)} onFav={() => toggleFav(b.id)} />)}
          </div>
        </> :

      <MapView list={filtered} onDetail={setDetail} activeId={activeId} setActiveId={setActiveId} focus={focus} />
      }

      {detail && <BookingFlow b={detail} onClose={() => setDetail(null)} onReservas={onReservas} orgContext={orgContext} onConfirmed={onCompanyBooked} />}
    </div>);

};

Object.assign(window, { CatalogPage });