// Leodega — Módulo 7: vistas reales del cliente (selector + 5 pantallas)

// ── Selector de contexto (junto al avatar, en la barra del cliente) ───────────
const OrgContextSwitcher = ({ afterChange, onCrearOrg, onInvitaciones, onLogout, incomingPending = 0 }) => {
  const org = useOrg();
  const [open, setOpen] = React.useState(false);
  const isCompany = org.context === 'company';
  const cur = org.activeOrg;
  const pick = (ctx, orgId) => {org.setContext(ctx, orgId);setOpen(false);afterChange && afterChange(ctx);};
  const act = (fn) => {setOpen(false);fn && fn();};
  const acctRow = { display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '10px 15px', border: 'none', background: '#fff', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', fontSize: 13, color: O.t2 };
  return (
    <div style={{ position: 'relative' }}>
      <button onClick={() => setOpen((o) => !o)} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '5px 9px 5px 6px',
        border: `1px solid ${isCompany ? O.p100 : O.line}`, background: isCompany ? O.soft : '#fff', borderRadius: 11, cursor: 'pointer' }}>
        {isCompany ? <OrgMark org={cur} size={28} radius={8} /> : <OrgAvatar name={ME.name} src={ME.avatar} size={28} />}
        <div style={{ textAlign: 'left', lineHeight: 1.15 }} className="hidden sm:block">
          <div style={{ fontSize: 9.5, color: O.t4, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em' }}>{isCompany ? 'Empresa' : 'Personal'}</div>
          <div style={{ fontSize: 12.5, color: O.ink, fontWeight: 600, maxWidth: 140, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{isCompany ? cur.short : 'Modo personal'}</div>
        </div>
        <IconChevronDown size={14} color={O.t4} />
      </button>
      {open && <>
        <div onClick={() => setOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 90 }} />
        <div style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', width: 272, background: '#fff', border: `1px solid ${O.line}`, borderRadius: 14, boxShadow: '0 16px 40px rgba(17,24,39,.16)', zIndex: 100, overflow: 'hidden' }}>
          <div style={{ padding: '11px 15px 9px', fontSize: 10.5, fontWeight: 700, color: O.t4, textTransform: 'uppercase', letterSpacing: '.07em' }}>Cambiar contexto</div>
          <button onClick={() => pick('personal')} style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '11px 15px', border: 'none', cursor: 'pointer', background: !isCompany ? O.soft : '#fff', textAlign: 'left' }}>
            <OrgAvatar name={ME.name} src={ME.avatar} size={34} />
            <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 600, color: O.ink }}>Modo personal</div><div style={{ fontSize: 11.5, color: O.t3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ME.email}</div></div>
            {!isCompany && <IconCheck size={16} color={O.primary} />}
          </button>
          {org.orgs.map((o) => {
            const on = isCompany && org.activeOrgId === o.id;
            return (
              <button key={o.id} onClick={() => pick('company', o.id)} style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '11px 15px', border: 'none', cursor: 'pointer', background: on ? O.soft : '#fff', textAlign: 'left', borderTop: `1px solid ${O.hair}` }}>
                <OrgMark org={o} size={34} radius={9} />
                <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 13, fontWeight: 600, color: O.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{o.name}</div><div style={{ fontSize: 11.5, color: O.t3 }}>{o.role === 'admin' ? 'Eres administrador' : 'Miembro'}</div></div>
                {on && <IconCheck size={16} color={O.primary} />}
              </button>);

          })}
          <div style={{ borderTop: `1px solid ${O.hair}`, padding: '6px 0' }}>
            <button onClick={() => act(onCrearOrg)} style={acctRow} onMouseEnter={(e) => e.currentTarget.style.background = O.bg} onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}>
              <IconPlus size={16} color={O.t3} /> Crear organización
            </button>
            <button onClick={() => act(onInvitaciones)} style={acctRow} onMouseEnter={(e) => e.currentTarget.style.background = O.bg} onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}>
              <IconMail size={16} color={O.t3} /> <span style={{ flex: 1 }}>Mis invitaciones</span>
              {incomingPending > 0 && <span style={{ background: O.primary, color: '#fff', fontSize: 11, fontWeight: 700, minWidth: 18, height: 18, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 5px' }}>{incomingPending}</span>}
            </button>
          </div>
          <div style={{ borderTop: `1px solid ${O.hair}`, padding: '6px 0' }}>
            <button onClick={() => act(onLogout)} style={{ ...acctRow, color: O.err }} onMouseEnter={(e) => e.currentTarget.style.background = O.bg} onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}>
              <IconLogOut size={16} color={O.err} /> Cerrar sesión
            </button>
          </div>
        </div>
      </>}
    </div>);

};

// ── 7.1 Crear organización ────────────────────────────────────────────────────
const CrearOrgView = ({ goCatalogo, onCreated }) => {
  const org = useOrg();
  const [razon, setRazon] = React.useState('');
  const [ruc, setRuc] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [logo, setLogo] = React.useState(null);
  const [errs, setErrs] = React.useState({});
  const [created, setCreated] = React.useState(null);
  const fileRef = React.useRef(null);

  const initials = (razon.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('') || 'OR').toUpperCase();

  const onPickLogo = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setLogo(r.result);
    r.readAsDataURL(f);
  };

  const submit = () => {
    const res = org.createOrg({ razon, ruc, email, logo });
    if (res.ok) {org.showToast(`${res.org.short} fue creada`);setCreated(res.org);} else
    setErrs(res.errs);
  };

  return (
    <div style={{ padding: '30px 24px 56px', background: O.bg, minHeight: 'calc(100vh - 68px)' }}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, color: O.t4, marginBottom: 18 }}>
          <button onClick={goCatalogo} style={{ border: 'none', background: 'none', cursor: 'pointer', color: O.t4, fontFamily: 'inherit', fontSize: 12.5, padding: 0 }}>Mi cuenta</button>
          <IconChevronRight size={13} color={O.t4} /><span style={{ color: O.t2, fontWeight: 500 }}>Crear organización</span>
        </div>

        {created ?
        <div style={{ background: '#fff', border: `1px solid ${O.line}`, borderRadius: 18, boxShadow: '0 1px 6px rgba(0,0,0,.05)', overflow: 'hidden', textAlign: 'center' }}>
            <div style={{ padding: '40px 36px 8px' }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: O.okBg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}><IconCheck size={34} color={O.ok} /></div>
              <h1 style={{ fontSize: 23, fontWeight: 700, color: O.ink, margin: '0 0 9px' }}>Tu organización fue creada</h1>
              <p style={{ fontSize: 14, color: O.t3, margin: '0 auto', maxWidth: 380, lineHeight: 1.55 }}>Ya puedes operar en nombre de <b style={{ color: O.t2 }}>{created.name}</b>. Quedó <b style={{ color: O.ok }}>activa</b> al instante y tú eres su administrador.</p>
            </div>
            <div style={{ margin: '24px 36px 0', padding: '16px 18px', background: O.bg, border: `1px solid ${O.line}`, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left' }}>
              <OrgMark org={created} size={46} radius={12} />
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ fontSize: 14.5, fontWeight: 600, color: O.ink }}>{created.name}</div><div style={{ fontSize: 12, color: O.t3, marginTop: 2 }} className="mono">RUC {created.ruc}</div></div>
              <OrgBadge tone="ok" dot>Activa</OrgBadge>
            </div>
            <div style={{ padding: '22px 36px 34px', display: 'flex', gap: 11, justifyContent: 'center', flexWrap: 'wrap' }}>
              <OrgBtn variant="sec" onClick={goCatalogo}>Seguir en modo personal</OrgBtn>
              <OrgBtn variant="pri" iconRight={IconArrowRight} onClick={() => onCreated(created.id)}>Operar como {created.short}</OrgBtn>
            </div>
          </div> :

        <div style={{ background: '#fff', border: `1px solid ${O.line}`, borderRadius: 18, boxShadow: '0 1px 6px rgba(0,0,0,.05)', overflow: 'hidden' }}>
            <div style={{ padding: '26px 30px 20px', borderBottom: `1px solid ${O.hair}`, display: 'flex', gap: 15, alignItems: 'flex-start' }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: O.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><IconBuilding size={23} color={O.primary} /></div>
              <div><h1 style={{ fontSize: 21, fontWeight: 700, color: O.ink, margin: '0 0 5px' }}>Crear organización</h1>
                <p style={{ fontSize: 13.5, color: O.t3, margin: 0, lineHeight: 1.5 }}>Registra tu empresa para reservar bodegas a su nombre. Queda <b style={{ color: O.t2 }}>activa de inmediato</b>, sin aprobación manual.</p></div>
            </div>
            <div style={{ padding: '24px 30px 8px', display: 'flex', flexDirection: 'column', gap: 18 }}>
              {Object.keys(errs).length > 0 && <OrgNotice tone="err" icon={IconAlert} title="Revisa los campos">Corrige los campos resaltados en rojo. No se creó ninguna organización.</OrgNotice>}

              {/* Logo / foto de la organización */}
              <div>
                <label style={{ display: 'block', fontSize: 12.5, color: O.t2, fontWeight: 500, marginBottom: 9 }}>Logo de la organización</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <input ref={fileRef} type="file" accept="image/*" onChange={onPickLogo} style={{ display: 'none' }} />
                  {logo ?
                  <img src={logo} alt="logo" style={{ width: 60, height: 60, borderRadius: 14, objectFit: 'cover', border: `1px solid ${O.line}`, flexShrink: 0 }} /> :
                  <div style={{ width: 60, height: 60, borderRadius: 14, background: O.soft, border: `1px dashed ${O.p100}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: O.primary, fontWeight: 600, fontSize: 20, flexShrink: 0 }}>{initials}</div>
                  }
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', gap: 9 }}>
                      <OrgBtn variant="sec" size="sm" icon={IconUpload} onClick={() => fileRef.current && fileRef.current.click()}>{logo ? 'Cambiar foto' : 'Subir foto'}</OrgBtn>
                      {logo && <OrgBtn variant="sec" size="sm" onClick={() => setLogo(null)}>Quitar</OrgBtn>}
                    </div>
                    <p style={{ fontSize: 11.5, color: O.t4, margin: 0 }}>PNG o JPG, formato cuadrado. Opcional — si no, usamos las iniciales.</p>
                  </div>
                </div>
              </div>

              <OrgField label="Razón social" value={razon} onChange={(e) => {setRazon(e.target.value);setErrs((p) => ({ ...p, razon: null }));}} placeholder="Ej. Importadora Andina S.A." error={errs.razon} />
              <OrgField label="RUC" value={ruc} onChange={(e) => {setRuc(e.target.value.replace(/\D/g, '').slice(0, 13));setErrs((p) => ({ ...p, ruc: null }));}} placeholder="13 dígitos — Ej. 1792146739001" error={errs.ruc} hint={!errs.ruc ? 'Debe tener 13 dígitos y terminar en 001.' : null} />
              <OrgField label="Correo de la organización" value={email} onChange={(e) => {setEmail(e.target.value);setErrs((p) => ({ ...p, email: null }));}} placeholder="operaciones@empresa.com" error={errs.email} />
            </div>
            <div style={{ margin: '8px 30px 0', padding: '12px 14px', background: O.soft, borderRadius: 11, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <IconUser size={16} color={O.primary} />
              <p style={{ fontSize: 12.5, color: O.primaryStrong, margin: 0, lineHeight: 1.5 }}>Quien crea la organización queda como <b style={{ fontWeight: 600 }}>administrador</b>: podrá invitar miembros y gestionar las reservas de la empresa.</p>
            </div>
            <div style={{ padding: '20px 30px 26px', display: 'flex', gap: 11, justifyContent: 'flex-end', marginTop: 14 }}>
              <OrgBtn variant="sec" onClick={goCatalogo}>Cancelar</OrgBtn>
              <OrgBtn variant="pri" icon={IconBuilding} onClick={submit}>Crear organización</OrgBtn>
            </div>
          </div>
        }
      </div>
    </div>);

};

// ── 7.4 Bandeja del invitado — diseño minimalista ────────────────────────────
const FlatMark = ({ org, size = 44, muted }) => (
  <div style={{ width: size, height: size, borderRadius: 10, background: muted ? '#fff' : '#F4F4F6',
    border: `1px solid ${O.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: muted ? O.t4 : O.t2, fontWeight: 600, fontSize: Math.round(size * 0.34), flexShrink: 0, letterSpacing: '.01em' }}>
    {org.initials}
  </div>
);

const InvitacionesView = ({ goCatalogo }) => {
  const org = useOrg();
  const hasInvites = org.incoming.length > 0;
  return (
    <div style={{ padding: '48px 24px 64px', background: '#fff', minHeight: 'calc(100vh - 68px)' }}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <h1 style={{ fontSize: 22, fontWeight: 600, color: O.ink, margin: '0 0 6px', letterSpacing: '-.01em' }}>Invitaciones</h1>
        <p style={{ fontSize: 13.5, color: O.t3, margin: 0 }}>Organizaciones que te invitaron a operar en su nombre.</p>
        <div style={{ height: 1, background: O.hair, margin: '24px 0 0' }} />

        {!hasInvites ?
        <div style={{ padding: '72px 20px', textAlign: 'center' }}>
            <IconMail size={28} color={O.line2} />
            <h3 style={{ fontSize: 15, fontWeight: 600, color: O.t2, margin: '16px 0 6px' }}>No tienes invitaciones</h3>
            <p style={{ fontSize: 13, color: O.t4, margin: '0 auto', maxWidth: 300, lineHeight: 1.5 }}>Cuando una empresa te invite, aparecerá aquí.</p>
          </div> :

        <div>
            {org.incoming.map((inv) => <InviteCard key={inv.id} inv={inv} org={org} />)}
          </div>
        }
      </div>
    </div>);

};

const InviteCard = ({ inv, org }) => {
  const expired = inv.status === 'expired';
  return (
    <div style={{ padding: '26px 0', borderBottom: `1px solid ${O.hair}`, opacity: expired ? 0.62 : 1 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <FlatMark org={inv} muted={expired} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: O.ink, margin: '0 0 4px', letterSpacing: '-.01em' }}>{inv.name}</h2>
          <p style={{ fontSize: 13, color: O.t3, margin: 0, lineHeight: 1.5 }}>
            Invitado por {inv.invitedBy}
            {!expired && <> · vence {inv.expires}</>}
          </p>
        </div>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 500, color: expired ? O.t4 : O.warn, flexShrink: 0, marginTop: 2 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: expired ? O.t4 : O.warn }} />
          {expired ? 'Expirada' : 'Pendiente'}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 16, paddingLeft: 60 }}>
        {expired ?
        <button onClick={() => org.rejectInvite(inv)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, color: O.primary, padding: 0 }}>Solicitar nueva invitación</button> :

        <>
            <button onClick={() => org.acceptInvite(inv)} style={{ border: 'none', background: O.primary, color: '#fff', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 600, padding: '9px 18px', borderRadius: 8 }}
            onMouseEnter={(e) => e.currentTarget.style.background = O.primaryStrong} onMouseLeave={(e) => e.currentTarget.style.background = O.primary}>Aceptar</button>
            <button onClick={() => org.rejectInvite(inv)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, fontWeight: 500, color: O.t3, padding: 0 }}>Rechazar</button>
          </>
        }
      </div>
    </div>);

};

Object.assign(window, { OrgContextSwitcher, CrearOrgView, InvitacionesView });