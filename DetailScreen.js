window.DetailScreen = function DetailScreen({ concert, onBack }) {
  const { useState } = React;
  const { StatusBar, GlassBtn } = window;

  const [setlistExpanded, setSetlistExpanded] = useState(false);
  const [from, to] = concert.accent;
  const visible = setlistExpanded ? concert.setlist : concert.setlist.slice(0, 5);

  /* 섹션 카드 */
  const SectionCard = ({ title, count, children, right }) => (
    <div style={{ background:C.white, borderRadius:12, marginBottom:8, overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 16px 8px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          {/* Figma: section title 18px Bold #000516 */}
          <span style={{ fontSize:18, fontWeight:700, color:C.navy }}>{title}</span>
          {count > 0 && (
            <span style={{
              fontSize:11, fontWeight:700, color:C.primary,
              background:`${C.primary}18`, borderRadius:100, padding:'2px 8px',
            }}>{count}</span>
          )}
        </div>
        {right}
      </div>
      <div style={{ padding:'0 16px 14px' }}>{children}</div>
    </div>
  );

  /* 메타 정보 행 */
  const InfoRow = ({ icon, text }) => (
    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
      <span>{icon}</span>
      {/* Figma: 15px Medium #64738F */}
      <span style={{ fontSize:15, fontWeight:500, color:C.secondary }}>{text}</span>
    </div>
  );

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%' }}>
      {/* 포스터 헤더 */}
      <div style={{
        flexShrink:0, height:248,
        background:`linear-gradient(140deg, ${from} 0%, ${to} 100%)`,
        position:'relative', overflow:'hidden',
      }}>
        <div style={{ position:'absolute', inset:0,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:100, opacity:0.12, userSelect:'none' }}>🎫</div>

        <StatusBar dark/>

        <div style={{ display:'flex', justifyContent:'space-between', padding:'0 16px' }}>
          <GlassBtn dark onClick={onBack}><Icon.back/></GlassBtn>
          <GlassBtn dark><Icon.more/></GlassBtn>
        </div>

        {/* Figma: artist 12px Bold 0.06em #fff@75%, title 22px Bold #fff */}
        <div style={{ position:'absolute', bottom:20, left:20, right:20 }}>
          <p style={{ fontSize:12, fontWeight:700, color:'rgba(255,255,255,0.75)',
            letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:5 }}>
            {concert.artist}
          </p>
          <h2 style={{ fontSize:22, fontWeight:700, color:'#fff', lineHeight:'130%' }}>
            {concert.title}
          </h2>
        </div>
      </div>

      {/* 스크롤 콘텐츠 */}
      <div style={{ flex:1, overflow:'auto', background:'#F2F4F9', padding:'10px 16px 40px' }}>

        {/* 공연 정보 카드 */}
        <div style={{ background:C.white, borderRadius:12, padding:'14px 16px', marginBottom:8 }}>
          <InfoRow icon={<Icon.cal/>} text={`${concert.date}  ${concert.time}`}/>
          <InfoRow icon={<Icon.pin/>} text={concert.venue}/>
          {concert.seat && <InfoRow icon={<Icon.chair/>} text={concert.seat}/>}
        </div>

        {/* 셋리스트 */}
        <SectionCard
          title="Setlist"
          count={concert.setlist.length}
          right={concert.setlist.length > 0 && (
            <button style={{
              display:'flex', alignItems:'center', gap:4,
              border:'none', background:'none', cursor:'pointer',
              color:C.primary, fontSize:13, fontWeight:600,
            }}>
              <Icon.music/> Listen to the entire setlist
            </button>
          )}
        >
          {concert.setlist.length === 0 ? (
            <p style={{ fontSize:14, color:C.placeholder }}>셋리스트가 등록되지 않았어요.</p>
          ) : (
            <>
              {visible.map((song, i) => (
                <div key={i} style={{
                  display:'flex', alignItems:'center', gap:12, padding:'9px 0',
                  borderBottom: i < visible.length - 1 ? `1px solid ${C.border}` : 'none',
                }}>
                  <span style={{ width:18, fontSize:12, fontWeight:700, color:C.primary, textAlign:'center' }}>{i+1}</span>
                  <span style={{ flex:1, fontSize:15, fontWeight:500, color:C.navy }}>{song}</span>
                  <div style={{ width:20, height:20, borderRadius:10, background:'#1DB954',
                    display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Icon.spotify/>
                  </div>
                </div>
              ))}
              {concert.setlist.length > 5 && (
                <button
                  onClick={() => setSetlistExpanded(e => !e)}
                  style={{
                    width:'100%', marginTop:10, padding:9, borderRadius:8,
                    border:`1px solid ${C.border}`, background:C.lightBg,
                    fontSize:13, fontWeight:600, color:C.secondary,
                    cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:4,
                  }}>
                  {setlistExpanded ? '접기' : `See all  (+${concert.setlist.length - 5})`}
                  <span style={{ transform: setlistExpanded ? 'rotate(90deg)' : 'none', transition:'transform 0.2s' }}>
                    <Icon.chevronRight/>
                  </span>
                </button>
              )}
            </>
          )}
        </SectionCard>

        {/* 메모리 박스 */}
        <SectionCard title="Memory Box" count={concert.photos}>
          {concert.photos === 0 ? (
            <p style={{ fontSize:14, color:C.placeholder }}>사진이 등록되지 않았어요.</p>
          ) : (
            <div style={{ display:'flex', gap:6, overflow:'auto', paddingBottom:2 }}>
              {Array.from({ length: Math.min(concert.photos, 5) }).map((_, i) => (
                <div key={i} style={{
                  width:70, height:70, borderRadius:8, flexShrink:0,
                  background:`linear-gradient(135deg,${from}88 0%,${to}88 100%)`,
                  display:'flex', alignItems:'center', justifyContent:'center', fontSize:22,
                }}>📷</div>
              ))}
              {concert.photos > 5 && (
                <div style={{ width:70, height:70, borderRadius:8, flexShrink:0,
                  background:C.lightBg, display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:12, fontWeight:700, color:C.secondary }}>
                  +{concert.photos - 5}
                </div>
              )}
            </div>
          )}
          {concert.audio && (
            <div style={{ marginTop:10, display:'flex', alignItems:'center', gap:10,
              padding:'10px 12px', background:C.lightBg, borderRadius:8, border:`1px solid ${C.border}` }}>
              <div style={{ width:32, height:32, borderRadius:16, background:C.primary,
                display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', flexShrink:0 }}>
                <Icon.music/>
              </div>
              <span style={{ flex:1, fontSize:13, fontWeight:500, color:C.label }}>{concert.audio}</span>
            </div>
          )}
        </SectionCard>

        {/* 노트 */}
        <SectionCard title="Note" count={0}>
          {concert.note ? (
            <p style={{ fontSize:15, fontWeight:500, color:C.navy, lineHeight:'160%' }}>{concert.note}</p>
          ) : (
            <p style={{ fontSize:14, color:C.placeholder, lineHeight:'150%' }}>
              How was the performance? Feel free to write about your feelings and impressions from that day.
            </p>
          )}
        </SectionCard>
      </div>
    </div>
  );
};
