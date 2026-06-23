// Leodega — Tweaks bridge for Módulo 2 (flujo de reserva instant-book)
// Provee los valores de tweaks vía contexto a todo el árbol y monta el panel.

const TweaksContext = React.createContext(null);
const useBookingTweaks = () => React.useContext(TweaksContext) || BOOKING_TWEAK_DEFAULTS;

const BOOKING_TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "reservaLayout": "sidebar",
  "checkoutFlow": "pages",
  "galeria": "mosaico",
  "mostrarMapa": true,
  "reservasVista": "tarjetas",
  "reseñaUX": "inline",
  "gestorBodegasVista": "tarjetas",
  "gestorPublicar": "guiado",
  "gestorReservasVista": "tabla",
  "adminModeracion": "cola",
  "adminRechazo": "modal"
}/*EDITMODE-END*/;

function TweaksProvider({ children }) {
  const [t, setTweak] = useTweaks(BOOKING_TWEAK_DEFAULTS);
  return (
    <TweaksContext.Provider value={t}>
      {children}
      <TweaksPanel title="Tweaks">
        <TweakSection label="Módulo 2 · Flujo de reserva" />
        <TweakRadio
          label="Panel de reserva"
          value={t.reservaLayout}
          options={[
            { value: 'sidebar', label: 'Lateral' },
            { value: 'bottombar', label: 'Barra inf.' },
          ]}
          onChange={(v) => setTweak('reservaLayout', v)} />
        <TweakRadio
          label="Checkout"
          value={t.checkoutFlow}
          options={[
            { value: 'pages', label: '3 pasos' },
            { value: 'drawer', label: 'Drawer' },
          ]}
          onChange={(v) => setTweak('checkoutFlow', v)} />
        <TweakSection label="Detalle de bodega" />
        <TweakRadio
          label="Galería"
          value={t.galeria}
          options={[
            { value: 'mosaico', label: 'Mosaico' },
            { value: 'carrusel', label: 'Carrusel' },
          ]}
          onChange={(v) => setTweak('galeria', v)} />
        <TweakToggle
          label="Mostrar mapa"
          value={t.mostrarMapa}
          onChange={(v) => setTweak('mostrarMapa', v)} />
        <TweakSection label="Módulo 3 · Mis reservas" />
        <TweakRadio
          label="Vista"
          value={t.reservasVista}
          options={[
            { value: 'tarjetas', label: 'Tarjetas' },
            { value: 'tabla', label: 'Tabla' },
          ]}
          onChange={(v) => setTweak('reservasVista', v)} />
        <TweakRadio
          label="Reseña"
          value={t['reseñaUX']}
          options={[
            { value: 'inline', label: 'En línea' },
            { value: 'modal', label: 'Modal' },
          ]}
          onChange={(v) => setTweak('reseñaUX', v)} />
        <TweakSection label="Módulo 5 · Panel del gestor" />
        <TweakRadio
          label="Mis bodegas"
          value={t.gestorBodegasVista}
          options={[
            { value: 'tarjetas', label: 'Tarjetas' },
            { value: 'tabla', label: 'Tabla' },
          ]}
          onChange={(v) => setTweak('gestorBodegasVista', v)} />
        <TweakRadio
          label="Publicar bodega"
          value={t.gestorPublicar}
          options={[
            { value: 'guiado', label: 'Guiado' },
            { value: 'unico', label: 'Form. único' },
          ]}
          onChange={(v) => setTweak('gestorPublicar', v)} />
        <TweakRadio
          label="Reservas"
          value={t.gestorReservasVista}
          options={[
            { value: 'tabla', label: 'Tabla' },
            { value: 'tarjetas', label: 'Tarjetas' },
          ]}
          onChange={(v) => setTweak('gestorReservasVista', v)} />
        <TweakSection label="Módulo 6 · Panel del administrador" />
        <TweakRadio
          label="Moderación"
          value={t.adminModeracion}
          options={[
            { value: 'cola', label: 'Cola' },
            { value: 'split', label: 'Split' },
          ]}
          onChange={(v) => setTweak('adminModeracion', v)} />
        <TweakRadio
          label="Rechazo"
          value={t.adminRechazo}
          options={[
            { value: 'modal', label: 'Modal' },
            { value: 'inline', label: 'En línea' },
          ]}
          onChange={(v) => setTweak('adminRechazo', v)} />
      </TweaksPanel>
    </TweaksContext.Provider>
  );
}

Object.assign(window, { TweaksContext, useBookingTweaks, TweaksProvider, BOOKING_TWEAK_DEFAULTS });
