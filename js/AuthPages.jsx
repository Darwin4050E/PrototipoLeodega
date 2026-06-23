// Leodega Auth Pages — Login & Register

// ─── LOGIN ────────────────────────────────────────────────────────────────────
const LoginPage = ({navigate}) => {
  const [email, setEmail]       = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading]   = React.useState(false);
  const [error, setError]       = React.useState('');

  const [showRoles, setShowRoles] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowRoles(true); }, 700);
  };

  const pickRole = (role) => {
    window.sessionStorage.setItem('leodega_role', role);
    navigate('dashboard');
  };

  if (showRoles) return (
    <div style={{minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'#F5F6FA', fontFamily:"'Poppins',sans-serif", padding:24}}>
      <img src="img/LOGO_H_1.png" alt="Leodega" style={{height:52, marginBottom:32}}/>
      <div style={{background:'white', borderRadius:16, padding:'36px 40px', boxShadow:'0 4px 24px rgba(0,0,0,0.1)', maxWidth:480, width:'100%', textAlign:'center'}}>
        <h2 style={{fontSize:22, fontWeight:700, color:'#111827', margin:'0 0 8px'}}>¿Cómo deseas ingresar?</h2>
        <p style={{fontSize:14, color:'#6B7280', margin:'0 0 32px'}}>Selecciona tu tipo de perfil para continuar</p>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          {[
            {role:'tenant',   label:'Arrendatario', desc:'Busca y reserva bodegas',       icon:'img/arrendatario.png', color:'#3B82F6'},
            {role:'landlord', label:'Arrendador',    desc:'Gestiona tus bodegas',           icon:'img/arrendador.png',  color:'#7551E9'},
            {role:'admin',    label:'Administrador', desc:'Panel de control total',         icon:'img/LOGO_LEODEGAISO.png', color:'#F59E0B'},
          ].map(({role, label, desc, icon, color}) => (
            <button key={role} onClick={() => pickRole(role)}
              style={{display:'flex', alignItems:'center', gap:16, padding:'16px 20px', border:`2px solid #E5E7EB`, borderRadius:12, background:'white', cursor:'pointer', textAlign:'left', fontFamily:'inherit', transition:'border-color .15s, background .15s'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=color; e.currentTarget.style.background='#FAFAFA';}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='#E5E7EB'; e.currentTarget.style.background='white';}}>
              <div style={{width:48, height:48, borderRadius:12, background:`${color}18`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                <img src={icon} alt={label} style={{width:32, height:32, objectFit:'contain'}}/>
              </div>
              <div>
                <p style={{fontWeight:600, color:'#111827', fontSize:15, margin:0}}>{label}</p>
                <p style={{fontSize:12, color:'#6B7280', margin:'2px 0 0'}}>{desc}</p>
              </div>
              <span style={{marginLeft:'auto', color:'#D1D5DB', fontSize:18}}>›</span>
            </button>
          ))}
        </div>
        <button onClick={() => setShowRoles(false)} style={{marginTop:20, fontSize:13, color:'#9CA3AF', border:'none', background:'none', cursor:'pointer', fontFamily:'inherit'}}>← Volver al login</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col" style={{fontFamily:"'Poppins',sans-serif"}}>
      {/* Header */}
      <header className="flex items-center justify-end gap-3 pt-8 pb-4 pr-8 lg:pt-12 lg:pr-16">
        <img src="img/LOGO_LEODEGAISO.png" alt="Leodega" className="h-10 md:h-12"/>
        <img src="img/LOGO_LEODEGA_TEXTO.png" alt="Leodega texto" className="h-8 md:h-10"/>
      </header>

      {/* Body */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center px-8 lg:px-0 gap-0">
        {/* Form */}
        <div className="w-full lg:w-1/2 bg-white rounded-xl lg:pl-28 lg:pr-20 pb-10">
          <h2 className="text-3xl font-semibold mb-2" style={{color:'#313131'}}>Iniciar Sesión</h2>
          <p className="font-light text-sm mb-6" style={{color:'#646464'}}>Inicia sesión para ver las bodegas</p>

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <fieldset className="border-2 border-gray-300 rounded-lg px-3 pb-2 mb-0" style={{borderWidth:2}}>
              <legend className="text-sm text-gray-700 px-1">Email</legend>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required
                className="w-full text-base focus:outline-none px-2 py-1"
                placeholder="user@gmail.com"/>
            </fieldset>

            {/* Password */}
            <fieldset className="border-2 border-gray-300 rounded-lg px-3 pb-2 mt-3 mb-4" style={{borderWidth:2}}>
              <legend className="text-sm text-gray-700 px-1">Contraseña</legend>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required
                className="w-full text-base focus:outline-none px-2 py-1"
                placeholder="************"/>
            </fieldset>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            {/* Remember + forgot */}
            <div className="flex items-center justify-between mb-6">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input type="checkbox" className="w-5 h-5 rounded" style={{accentColor:'#8b5cf6'}}/>
                Recuérdame
              </label>
              <button type="button" className="text-sm border-none bg-transparent cursor-pointer" style={{color:'#ff8682'}}>
                Olvidé mi contraseña
              </button>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              className="w-full text-white py-4 rounded-lg font-medium text-sm mb-6 border-none cursor-pointer"
              style={{background:'#8b5cf6', opacity: loading ? 0.7 : 1}}>
              {loading ? 'Ingresando...' : 'Iniciar Sesión'}
            </button>

            {/* Register link */}
            <p className="text-center text-gray-700 mb-6 text-sm">
              ¿Todavía no tienes cuenta?{' '}
              <button type="button" onClick={() => navigate('register')}
                className="font-medium border-none bg-transparent cursor-pointer p-0" style={{color:'#ff8682'}}>
                Regístrate
              </button>
            </p>

            {/* Divider */}
            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-gray-300 w-full absolute"></div>
              <span className="bg-white px-4 relative text-gray-400 text-sm">O inicia sesión con</span>
            </div>

            {/* Social */}
            <div className="grid grid-cols-3 gap-4">
              <button type="button" className="border-2 border-gray-300 rounded-lg py-3 flex items-center justify-center hover:bg-blue-50 cursor-pointer bg-white">
                <img src="img/facebook.png" alt="Facebook" className="w-8 h-8"/>
              </button>
              <button type="button" className="border-2 border-gray-300 rounded-lg py-3 flex items-center justify-center hover:bg-gray-50 cursor-pointer bg-white">
                <img src="img/google.png" alt="Google" style={{width:60,height:30,objectFit:'contain'}}/>
              </button>
              <button type="button" className="border-2 border-gray-300 rounded-lg py-3 flex items-center justify-center hover:bg-gray-50 cursor-pointer bg-white">
                <img src="img/apple.png" alt="Apple" style={{width:70,height:40,objectFit:'contain'}}/>
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => navigate('landing')}
              className="text-sm text-gray-400 hover:text-gray-600 border-none bg-transparent cursor-pointer">
              ← Volver al inicio
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="hidden lg:flex w-1/2 justify-center items-center">
          <img src="img/logimage.png" alt="Login illustration"
            style={{width:550, height:600, objectFit:'cover', borderRadius:12, marginTop:-40}}/>
        </div>
      </div>
    </div>
  );
};

// ─── REGISTER ────────────────────────────────────────────────────────────────
const RegisterPage = ({navigate}) => {
  const [form, setForm] = React.useState({name:'',lastName:'',email:'',phone:'',password:'',confirm:''});
  const [showPw,  setShowPw]  = React.useState(false);
  const [showCpw, setShowCpw] = React.useState(false);
  const [errors,  setErrors]  = React.useState({});

  const set = (key) => (e) => setForm(f => ({...f, [key]: e.target.value}));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!/^[0-9]{10}$/.test(form.phone)) errs.phone = 'Formato de número incorrecto';
    if (form.password.length < 8) errs.pass1 = 'La contraseña debe tener al menos 8 caracteres';
    if (form.password !== form.confirm) errs.pass2 = 'Las contraseñas no coinciden';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    navigate('login');
  };

  const FieldSet = ({label, name, type='text', placeholder, extra}) => (
    <div>
      <fieldset className="border-2 border-gray-300 rounded-lg px-3 pb-2" style={{borderWidth:2}}>
        <legend className="text-sm text-gray-700 px-1">{label}</legend>
        <div className="flex items-center relative">
          <input type={type} value={form[name]} onChange={set(name)} required
            className="w-full text-base focus:outline-none px-2 py-1"
            placeholder={placeholder}/>
          {extra}
        </div>
      </fieldset>
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  const EyeBtn = ({show, toggle}) => (
    <button type="button" onClick={toggle}
      className="absolute right-2 text-gray-500 bg-transparent border-none cursor-pointer">
      {show
        ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
        : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      }
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col" style={{fontFamily:"'Poppins',sans-serif"}}>
      {/* Header */}
      <header className="flex items-center justify-end gap-3 pt-8 pb-4 pr-8 lg:pt-12 lg:pr-16">
        <img src="img/LOGO_LEODEGAISO.png" alt="Leodega" className="h-10 md:h-12"/>
        <img src="img/LOGO_LEODEGA_TEXTO.png" alt="Leodega texto" className="h-8 md:h-10"/>
      </header>

      {/* Body */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center px-8 lg:px-0">
        {/* Image */}
        <div className="hidden lg:flex w-1/2 justify-center items-center lg:pr-16">
          <img src="img/reimage.png" alt="Register illustration"
            style={{width:400, height:640, objectFit:'cover', borderRadius:12, marginTop:-80}}/>
        </div>

        {/* Form */}
        <div className="w-full lg:w-1/2 rounded-xl pb-10 lg:pr-10">
          <h2 className="text-3xl font-semibold mb-2 mt-8" style={{color:'#313131'}}>Registrarse</h2>
          <p className="font-light text-sm mb-5" style={{color:'#646464'}}>Vamos a prepararte para que puedas acceder a tu cuenta personal.</p>

          <form onSubmit={handleSubmit}>
            {/* Name row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <FieldSet label="Nombres" name="name" placeholder="Ingrese su nombre"/>
              <FieldSet label="Apellidos" name="lastName" placeholder="Ingrese su apellido"/>
            </div>

            {/* Email + Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <FieldSet label="Email" name="email" type="email" placeholder="user@gmail.com"/>
              <div>
                <fieldset className="border-2 border-gray-300 rounded-lg px-3 pb-2" style={{borderWidth:2}}>
                  <legend className="text-sm text-gray-700 px-1">Phone Number</legend>
                  <input type="tel" value={form.phone} onChange={set('phone')} required
                    className="w-full text-base focus:outline-none px-2 py-1" placeholder="0000000000"/>
                </fieldset>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <fieldset className="border-2 border-gray-300 rounded-lg px-3 pb-2 relative" style={{borderWidth:2}}>
                <legend className="text-sm text-gray-700 px-1">Password</legend>
                <div className="flex items-center relative">
                  <input type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} required
                    className="w-full text-base focus:outline-none px-2 py-1 pr-8" placeholder="***************************"/>
                  <EyeBtn show={showPw} toggle={() => setShowPw(v => !v)}/>
                </div>
              </fieldset>
              {errors.pass1 && <p className="text-red-500 text-xs mt-1">{errors.pass1}</p>}
            </div>

            {/* Confirm */}
            <div className="mb-4">
              <fieldset className="border-2 border-gray-300 rounded-lg px-3 pb-2 relative" style={{borderWidth:2}}>
                <legend className="text-sm text-gray-700 px-1">Confirm Password</legend>
                <div className="flex items-center relative">
                  <input type={showCpw ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} required
                    className="w-full text-base focus:outline-none px-2 py-1 pr-8" placeholder="***************************"/>
                  <EyeBtn show={showCpw} toggle={() => setShowCpw(v => !v)}/>
                </div>
              </fieldset>
              {errors.pass2 && <p className="text-red-500 text-xs mt-1">{errors.pass2}</p>}
            </div>

            {/* Terms */}
            <div className="mb-6">
              <label className="flex items-start gap-2 text-sm text-gray-700 cursor-pointer">
                <input type="checkbox" required className="w-5 h-5 rounded mt-0.5" style={{accentColor:'#8b5cf6'}}/>
                <span>
                  Estoy de acuerdo con los{' '}
                  <span style={{color:'#ff8682', fontWeight:500}}>Términos</span>
                  {' '}y{' '}
                  <span style={{color:'#8b5cf6', fontWeight:500}}>Políticas de Privacidad</span>
                </span>
              </label>
            </div>

            {/* Submit */}
            <button type="submit"
              className="w-full text-white py-4 rounded-lg font-medium text-sm mb-4 border-none cursor-pointer"
              style={{background:'#8b5cf6'}}>
              Crear cuenta
            </button>

            {/* Login link */}
            <p className="text-center text-gray-700 mb-6 text-sm">
              ¿Ya tienes una cuenta?{' '}
              <button type="button" onClick={() => navigate('login')}
                className="font-medium border-none bg-transparent cursor-pointer p-0" style={{color:'#ff8682'}}>
                Inicia Sesión
              </button>
            </p>

            {/* Divider */}
            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-gray-300 w-full absolute"></div>
              <span className="bg-white px-4 relative text-gray-400 text-sm">O regístrate con</span>
            </div>

            {/* Social */}
            <div className="grid grid-cols-3 gap-4">
              <button type="button" className="border-2 border-gray-300 rounded-lg py-2 flex items-center justify-center hover:bg-blue-50 cursor-pointer bg-white">
                <img src="img/facebook.png" alt="Facebook" className="w-8 h-8"/>
              </button>
              <button type="button" className="border-2 border-gray-300 rounded-lg py-2 flex items-center justify-center hover:bg-gray-50 cursor-pointer bg-white">
                <img src="img/google.png" alt="Google" style={{width:60,height:30,objectFit:'contain'}}/>
              </button>
              <button type="button" className="border-2 border-gray-300 rounded-lg py-2 flex items-center justify-center hover:bg-gray-50 cursor-pointer bg-white">
                <img src="img/apple.png" alt="Apple" style={{width:70,height:40,objectFit:'contain'}}/>
              </button>
            </div>
          </form>

          <div className="mt-4 text-center">
            <button onClick={() => navigate('landing')}
              className="text-sm text-gray-400 hover:text-gray-600 border-none bg-transparent cursor-pointer">
              ← Volver al inicio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, {LoginPage, RegisterPage});
