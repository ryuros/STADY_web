function App() {
  const { useState } = React;
  const { MainScreen, WriteScreen, DetailScreen } = window;

  const [concerts, setConcerts] = useState(INIT_CONCERTS);
  const [screen, setScreen] = useState('main');   // 'main' | 'write' | 'detail'
  const [selected, setSelected] = useState(null);

  const handleSave = concert => {
    setConcerts(prev => [concert, ...prev]);
    setScreen('main');
  };

  return (
    <div style={{ height:'100%', position:'relative', overflow:'hidden',
      background:'linear-gradient(180deg,#F7F7FB 0%,#FAFAFC 51%,#EDEDE5 100%)' }}>

      {/* MainScreen — detail일 때 숨김 */}
      <div style={{ height:'100%', display: screen === 'detail' ? 'none' : 'block' }}>
        <MainScreen
          concerts={concerts}
          onAdd={() => setScreen('write')}
          onSelect={c => { setSelected(c); setScreen('detail'); }}
        />
      </div>

      {screen === 'detail' && selected && (
        <div className="fade-in" style={{ position:'absolute', inset:0,
          background:'linear-gradient(180deg,#F7F7FB 0%,#FAFAFC 51%,#EDEDE5 100%)' }}>
          <DetailScreen concert={selected} onBack={() => setScreen('main')}/>
        </div>
      )}

      {screen === 'write' && (
        <WriteScreen onClose={() => setScreen('main')} onSave={handleSave}/>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
