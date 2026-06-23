// Leodega — Root App with simple route state

const App = () => {
  const getRoute = () => (window.location.hash.replace('#/', '') || 'landing');
  const [route, setRoute] = React.useState(getRoute());

  const navigate = (r) => {
    window.location.hash = '/' + r;
    window.scrollTo(0, 0);
  };

  React.useEffect(() => {
    const onHash = () => { setRoute(getRoute()); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  switch (route) {
    case 'login':     return <LoginPage navigate={navigate}/>;
    case 'register':  return <RegisterPage navigate={navigate}/>;
    case 'dashboard': return <DashboardApp navigate={navigate}/>;
    case 'storage':   return <LandingPage navigate={navigate}/>;
    default:          return <LandingPage navigate={navigate}/>;
  }
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <TweaksProvider><App/></TweaksProvider>
);
