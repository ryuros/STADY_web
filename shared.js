/* ── 공통 UI 컴포넌트 ── */

window.StatusBar = function StatusBar({ dark = false }) {
  const col = dark ? 'rgba(255,255,255,0.9)' : C.title;
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:'16px 20px 0', height:48, flexShrink:0 }}>
      <span style={{ fontSize:15, fontWeight:600, color:col, letterSpacing:'-0.3px' }}>9:41</span>
      <div style={{ display:'flex', gap:5, alignItems:'center' }}>
        {[2,3,4,4].map((h,i) => (
          <div key={i} style={{ width:3, height:h+6, borderRadius:1.5,
            background:col, opacity: i===0 ? 0.35 : 1 }}/>
        ))}
        <div style={{ width:3 }}/>
        <div style={{ width:22, height:11, borderRadius:2.5,
          border:`1.5px solid ${col}`, position:'relative', opacity:0.85 }}>
          <div style={{ position:'absolute', left:1.5, top:1.5, right:5, bottom:1.5,
            borderRadius:1, background:col }}/>
          <div style={{ position:'absolute', right:-4, top:'50%', transform:'translateY(-50%)',
            width:2.5, height:6, borderRadius:1, background:col }}/>
        </div>
      </div>
    </div>
  );
};

/* Liquid Glass 버튼 (Figma: backdrop-filter blur(20px)) */
window.GlassBtn = function GlassBtn({ onClick, children, dark = false }) {
  return (
    <button onClick={onClick} style={{
      width:44, height:44, borderRadius:22,
      background: dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.78)',
      border: dark ? '0.5px solid rgba(255,255,255,0.3)' : '0.5px solid rgba(0,0,0,0.08)',
      backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)',
      boxShadow: dark
        ? '0 1px 4px rgba(0,0,0,0.15)'
        : '0 1px 6px rgba(0,0,0,0.10), inset 0 0.5px 0 rgba(255,255,255,0.9)',
      display:'flex', alignItems:'center', justifyContent:'center',
      cursor:'pointer', color: dark ? '#fff' : '#404040', gap:6, padding:'0 2px',
    }}>
      {children}
    </button>
  );
};

/* FAB (Figma: 56×56, #6265FE, bottom right) */
window.FAB = function FAB({ onPress }) {
  return (
    <div style={{ position:'absolute', bottom:40, right:20, zIndex:10 }}>
      <button onClick={onPress} style={{
        width:56, height:56, borderRadius:28,
        background: C.primary, border:'none', cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
        color:'#fff',
        boxShadow:'0 1px 8px rgba(0,0,0,0.12), 0 0 2px rgba(0,0,0,0.10), 0 4px 16px rgba(98,101,254,0.4)',
      }}>
        <Icon.plus/>
      </button>
    </div>
  );
};

/* 콘서트 카드 (Figma: 122×172, borderRadius:2px) */
window.ConcertCard = function ConcertCard({ concert, onClick }) {
  const [from, to] = concert.accent;
  return (
    <div onClick={onClick} style={{
      width:116, height:168, borderRadius:2, overflow:'hidden',
      background:`linear-gradient(160deg, ${from} 0%, ${to} 100%)`,
      position:'relative', cursor:'pointer', flexShrink:0,
    }}>
      {/* 포스터 배경 장식 */}
      <div style={{
        position:'absolute', inset:0,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:56, opacity:0.18, userSelect:'none',
      }}>🎫</div>

      {/* 날짜 배지 (Figma: x:86,y:4 → top-right, 32×32, radius:2, blur:4px) */}
      <div style={{
        position:'absolute', top:4, right:4,
        width:32, height:32, borderRadius:2,
        background:'rgba(255,255,255,0.92)',
        backdropFilter:'blur(4px)', WebkitBackdropFilter:'blur(4px)',
        boxShadow:'inset 0.25px 0.25px 0 rgba(255,255,255,1)',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      }}>
        <span style={{ fontSize:13, fontWeight:700, color:C.dayText, lineHeight:'14px', letterSpacing:'-0.04em' }}>
          {concert.day}
        </span>
        <span style={{ fontSize:8, fontWeight:600, color:C.secondary, letterSpacing:'-0.04em', textTransform:'uppercase' }}>
          {concert.month}
        </span>
      </div>

      {/* 하단 흰색 글라스 오버레이 (Figma: y:124, h:48, white gradient) */}
      <div style={{
        position:'absolute', bottom:0, left:0, right:0, height:48,
        background:'linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.82) 100%)',
        backdropFilter:'blur(6px)', WebkitBackdropFilter:'blur(6px)',
        boxShadow:'0 -2px 8px rgba(0,0,0,0.04)',
        display:'flex', flexDirection:'column', justifyContent:'flex-end', padding:'0 6px 6px',
      }}>
        <span style={{
          fontSize:10, fontWeight:700, color:C.title,
          overflow:'hidden', whiteSpace:'nowrap', textOverflow:'ellipsis',
          letterSpacing:'-0.02em',
        }}>
          {concert.artist}
        </span>
      </div>
    </div>
  );
};
