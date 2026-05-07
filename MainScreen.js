window.MainScreen = function MainScreen({ concerts, onAdd, onSelect }) {
  const { useState, useMemo } = React;
  const { StatusBar, GlassBtn, FAB, ConcertCard } = window;

  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return concerts;
    return concerts.filter(c =>
      c.artist.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.venue.toLowerCase().includes(q)
    );
  }, [query, concerts]);

  const isEmpty = concerts.length === 0;

  return (
    <div style={{ display:'flex', flexDirection:'column', height:'100%', position:'relative' }}>
      <StatusBar/>

      {/* 툴바 (Figma: row, space-between, padding 0 16px) */}
      <div style={{ padding:'4px 16px 8px', display:'flex', justifyContent:'space-between', alignItems:'center', flexShrink:0 }}>
        <GlassBtn><Icon.back/></GlassBtn>
        <div style={{ display:'flex', gap:8 }}>
          <GlassBtn><Icon.filter/></GlassBtn>
          <GlassBtn><Icon.more/></GlassBtn>
        </div>
      </div>

      {/* Large Title (Figma: 34px Bold #333333) */}
      <div style={{ padding:'0 16px 10px', flexShrink:0 }}>
        <h1 style={{ fontSize:34, fontWeight:700, color:C.title, lineHeight:'41px', letterSpacing:'0.01em' }}>
          {isEmpty ? '나의 공연 기록' : `${concerts.length} Tickets`}
        </h1>
      </div>

      {/* 검색창 (등록 후에만 노출) */}
      {!isEmpty && (
        <div style={{ padding:'0 16px 8px', flexShrink:0 }}>
          <div style={{
            display:'flex', alignItems:'center', gap:8,
            background:C.white, borderRadius:10, padding:'9px 12px',
            border:`1px solid ${query ? C.primary : C.border}`,
            transition:'border-color 0.15s',
          }}>
            <Icon.x/>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="아티스트, 공연명, 장소 검색..."
              style={{ flex:1, border:'none', background:'transparent', fontSize:14, color:C.title }}
            />
            {query && (
              <button onClick={() => setQuery('')} style={{ background:'none', border:'none', cursor:'pointer', color:C.placeholder, display:'flex' }}>
                <Icon.x/>
              </button>
            )}
          </div>
        </div>
      )}

      {/* 콘텐츠 */}
      <div style={{ flex:1, overflow:'auto' }}>
        {isEmpty ? (
          /* 빈 상태 (Figma: 아이콘+텍스트 세로 중앙 정렬) */
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            height:'100%', gap:12, paddingBottom:80 }}>
            <div style={{ width:60, height:60, borderRadius:16,
              background:C.lightBg, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Icon.ticket/>
            </div>
            <div style={{ textAlign:'center', padding:'0 32px' }}>
              <p style={{ fontSize:22, fontWeight:700, color:C.navy, marginBottom:8 }}>
                Register your ticket
              </p>
              <p style={{ fontSize:16, fontWeight:500, color:C.secondary, lineHeight:'150%' }}>
                Record/manage the performances I've seen in one place Press the add button to get started.
              </p>
            </div>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', paddingTop:60, gap:8 }}>
            <span style={{ fontSize:32 }}>🔍</span>
            <p style={{ fontSize:14, color:C.secondary }}>검색 결과가 없어요.</p>
          </div>
        ) : (
          /* 갤러리 (Figma: row, wrap, gap:2px, padding:8px 16px) */
          <div style={{ display:'flex', flexWrap:'wrap', gap:2, padding:'8px 16px 100px' }}>
            {filtered.map(c => (
              <ConcertCard key={c.id} concert={c} onClick={() => onSelect(c)}/>
            ))}
          </div>
        )}
      </div>

      <FAB onPress={onAdd}/>
    </div>
  );
};
