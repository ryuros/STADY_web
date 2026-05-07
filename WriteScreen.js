window.WriteScreen = function WriteScreen({ onClose, onSave }) {
  const { useState } = React;

  const [form, setForm] = useState({
    artist:'', title:'', date:'', venue:'', seat:'',
    setlist:['','','','',''],
    note:'',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const setTrack = (i, v) => {
    const s = [...form.setlist];
    s[i] = v;
    setForm(f => ({ ...f, setlist: s }));
  };

  const handleSave = () => {
    if (!form.artist || !form.title) { alert('아티스트와 공연명은 필수입니다.'); return; }
    const parts = form.date.split('.');
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const mIdx = parts[1] ? parseInt(parts[1]) - 1 : new Date().getMonth();
    onSave({
      id: Date.now(),
      artist: form.artist, title: form.title,
      date: form.date || '', time: '',
      venue: form.venue, seat: form.seat,
      setlist: form.setlist.filter(Boolean),
      note: form.note,
      month: months[mIdx] || 'Jan',
      day: parts[2] || String(new Date().getDate()),
      photos: 0, audio: null,
      accent: ['#D4D5FF','#9899FF'],
    });
  };

  /* 섹션 래퍼 */
  const Section = ({ title, required, children }) => (
    <div style={{ background:C.white, borderRadius:8, padding:16, marginBottom:12 }}>
      <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:14 }}>
        <span style={{ fontSize:18, fontWeight:700, color:C.navy }}>{title}</span>
        <span style={{
          fontSize:11, fontWeight:600,
          color: required ? C.primary : C.secondary,
          background: required ? `${C.primary}18` : C.lightBg,
          borderRadius:100, padding:'2px 8px',
        }}>{required ? 'Required' : 'Optional'}</span>
      </div>
      {children}
    </div>
  );

  /* 인풋 필드 */
  const Field = ({ label, value, onChange, placeholder, icon, multi }) => (
    <div style={{ marginBottom:10 }}>
      {label && (
        <p style={{ fontSize:14, fontWeight:600, color:C.label, marginBottom:5 }}>
          {label}
        </p>
      )}
      <div style={{
        display:'flex', alignItems: multi ? 'flex-start' : 'center', gap:10,
        background:C.white, borderRadius:6, padding:'12px 14px',
        border:`1px solid ${C.border}`,
      }}>
        {icon && <span style={{ flexShrink:0, marginTop: multi ? 2 : 0 }}>{icon}</span>}
        {multi ? (
          <textarea
            value={value} onChange={e => onChange(e.target.value)}
            placeholder={placeholder} rows={5}
            style={{ flex:1, border:'none', background:'transparent', fontSize:16,
              fontWeight:500, color:C.navy, resize:'none', lineHeight:'150%' }}
          />
        ) : (
          <input
            value={value} onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
            style={{ flex:1, border:'none', background:'transparent', fontSize:16,
              fontWeight:500, color:C.navy }}
          />
        )}
      </div>
    </div>
  );

  return (
    <div className="fade-in" style={{
      position:'absolute', inset:0, zIndex:20,
      background:'rgba(0,0,0,0.2)',
      display:'flex', flexDirection:'column', justifyContent:'flex-end',
    }}>
      {/* Sheet (Figma: borderRadius 30px 30px 0 0) */}
      <div className="slide-up" style={{
        background:'linear-gradient(180deg,#F5F7F8 0%,#EFF2F5 100%)',
        borderRadius:'30px 30px 0 0', height:'92%',
        display:'flex', flexDirection:'column',
      }}>
        {/* Grabber (Figma: 36×5px, #CCCCCC) */}
        <div style={{ padding:'12px 20px 0', flexShrink:0 }}>
          <div style={{ width:36, height:5, borderRadius:100, background:'#CCCCCC', margin:'0 auto 14px' }}/>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <button onClick={onClose} style={{
              border:'none', background:'rgba(120,120,128,0.16)', cursor:'pointer',
              color:'#999', width:44, height:44, borderRadius:22,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <Icon.x/>
            </button>
            {/* Figma: "New Ticket" SF Pro Semibold 17px #333333 */}
            <span style={{ fontSize:17, fontWeight:600, color:C.title }}>New Ticket</span>
            <button onClick={handleSave} style={{
              background:C.primary, border:'none', borderRadius:8,
              padding:'8px 18px', fontSize:16, fontWeight:700, color:'#fff', cursor:'pointer',
            }}>저장</button>
          </div>
        </div>

        {/* 폼 영역 */}
        <div style={{ flex:1, overflow:'auto', padding:'16px 20px 40px' }}>
          <Section title="Ticket Information" required>
            <Field label="아티스트" value={form.artist} onChange={v => set('artist', v)} placeholder="아티스트 이름"/>
            <Field label="공연명" value={form.title} onChange={v => set('title', v)} placeholder="공연 제목"/>
            <Field label="날짜" value={form.date} onChange={v => set('date', v)} placeholder="예) 2025.11.29" icon={<Icon.cal/>}/>
            <Field label="장소" value={form.venue} onChange={v => set('venue', v)} placeholder="공연 장소" icon={<Icon.pin/>}/>
          </Section>

          <Section title="Seat Information" required>
            <Field label="좌석 번호" value={form.seat} onChange={v => set('seat', v)} placeholder="예) 1층 A구역 5열 10번" icon={<Icon.chair/>}/>
          </Section>

          <Section title="Setlist" required={false}>
            <p style={{ fontSize:13, color:C.secondary, marginBottom:10, lineHeight:'150%' }}>
              셋리스트를 직접 입력하거나 나중에 수정할 수 있어요.
            </p>
            {form.setlist.map((t, i) => (
              <Field key={i} label={`Track ${i+1}`} value={t} onChange={v => setTrack(i, v)} placeholder={`${i+1}번 트랙`}/>
            ))}
            <button
              onClick={() => setForm(f => ({ ...f, setlist: [...f.setlist, ''] }))}
              style={{
                width:'100%', padding:'10px 0', borderRadius:6,
                border:`1px dashed ${C.primary}`, background:C.lightBg2,
                color:C.primary, fontWeight:600, fontSize:14, cursor:'pointer',
              }}>
              + Add track
            </button>
          </Section>

          <Section title="Note" required={false}>
            <Field
              value={form.note} onChange={v => set('note', v)}
              placeholder="How was the performance? Feel free to write about your feelings and impressions from that day."
              multi
            />
            <div style={{ textAlign:'right', fontSize:13, fontWeight:500, color:C.secondary }}>
              <span style={{ color:C.primary }}>{form.note.length}</span> / 5,000
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};
