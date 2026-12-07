// Drone thermal inspection of a ground-mounted solar PV plant (19 Nov 2026), shown as one compact
// card: the plant map on the left, the figures and findings on the right. The plant is not named.
import { useState } from 'react';

const KPI: [string, string][] = [
  ['5.01 MWp', '9,284 modules'],
  ['441', 'Faulty modules · 4.8%'],
  ['60.6 kW', 'Output lost'],
  ['₹3.6 L', 'Lost a year · 1.19 lakh kWh'],
];

const SEV: [string, number, string][] = [
  ['Critical', 10, '#F87171'],
  ['Major', 190, '#FB923C'],
  ['Moderate', 101, '#FBBF24'],
  ['Minor', 84, '#A3E635'],
];

const DEFECTS: [string, number][] = [
  ['Multi-cell hotspots', 275], ['Single-cell hotspot', 51], ['Cracked cell', 41], ['Shading', 41],
  ['PID', 23], ['Busbar', 18], ['Soiling', 17], ['Bypass diode', 10], ['Offline', 10],
];

const FINDS: [string, string][] = [
  ['10 modules produce nothing', 'Connector and string-fuse check brings them back.'],
  ['62 modules are a fire risk', 'Hotspots up to 95 °C, 44 °C above healthy cells. Replace first.'],
  ['Hotspots cause most of the loss', 'Two-thirds of faulty modules; cleaning and shade clearing are quick wins.'],
];

export function KSolar() {
  const [layer, setLayer] = useState<'thermal' | 'visual'>('thermal');
  const total = SEV.reduce((a, s) => a + s[1], 0);
  const lab = { fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#C4B8FF' } as const;
  return (
    <section id="solar" className="sec">
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 720 }}>
          <span className="eyebrow">Project · Drone inspection</span>
          <h2 className="h2">A 5 MW solar plant, checked from the air</h2>
        </div>

        <article style={{ borderRadius: 28, background: 'radial-gradient(90% 70% at 100% 0%, rgba(214,120,0,.22), rgba(18,16,31,0) 60%), #12101F', color: '#FFFFFF', padding: 16, display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ flex: '1 1 380px', minWidth: 0, position: 'relative', minHeight: 300, borderRadius: 20, overflow: 'hidden', background: '#1E1A33' }}>
            {(['thermal', 'visual'] as const).map(l => <img key={l} src={`/solar/${l}-map.webp`} alt={l === layer ? (l === 'thermal' ? 'Thermal map of the solar plant: warmer modules show orange' : 'Drone photo map of the solar plant') : ''} aria-hidden={l !== layer} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: l === layer ? 1 : 0, transition: 'opacity .4s ease' }} />)}
            <div role="group" aria-label="Map layer" style={{ position: 'absolute', left: 12, top: 12, display: 'flex', gap: 4, padding: 4, borderRadius: 999, background: 'rgba(18,16,31,.72)', backdropFilter: 'blur(8px)' }}>
              {(['thermal', 'visual'] as const).map(l => <button key={l} type="button" aria-pressed={layer === l} onClick={() => setLayer(l)} style={{ height: 30, padding: '0 12px', borderRadius: 999, border: 0, background: layer === l ? '#FFFFFF' : 'transparent', color: layer === l ? '#12101F' : '#DDDAE6', font: 'inherit', fontSize: 12.5, fontWeight: 600, cursor: 'pointer' }}>{l === 'thermal' ? 'Thermal' : 'Visual'}</button>)}
            </div>
            <span style={{ position: 'absolute', left: 12, bottom: 12, height: 28, padding: '0 12px', borderRadius: 999, background: 'rgba(18,16,31,.72)', fontSize: 12, fontWeight: 600, display: 'inline-flex', alignItems: 'center' }}>Saurashtra, Gujarat · flown 19 Nov 2026</span>
          </div>

          <div style={{ flex: '1.3 1 420px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 14, padding: '6px 4px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(130px, 100%), 1fr))', gap: 8 }}>
              {KPI.map(([v, k]) => (
                <div key={k} style={{ borderRadius: 14, padding: '10px 12px', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)' }}>
                  <span className="n" style={{ display: 'block', fontSize: 22, fontWeight: 700, letterSpacing: '-.02em' }}>{v}</span>
                  <span style={{ fontSize: 12, color: '#B9B4CC' }}>{k}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={lab}>Severity of the 385 rated faults</span>
              <div style={{ display: 'flex', height: 10, borderRadius: 999, overflow: 'hidden', gap: 2 }}>{SEV.map(([k, n, c]) => <span key={k} title={`${k}: ${n}`} style={{ width: `${(100 * n) / total}%`, background: c }} />)}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px', fontSize: 12.5, color: '#DDDAE6' }}>{SEV.map(([k, n, c]) => <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: c }} />{k} <b className="n">{n}</b></span>)}</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={lab}>Main findings</span>
              {FINDS.map(([t, s], i) => (
                <div key={t} style={{ display: 'flex', gap: 10, alignItems: 'baseline' }}>
                  <span className="n" style={{ fontSize: 12, fontWeight: 800, color: '#FBBF24' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontSize: 13.5, lineHeight: 1.45 }}><b>{t}.</b> <span style={{ color: '#B9B4CC' }}>{s}</span></span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 'auto' }}>
              {DEFECTS.map(([k, n]) => <span key={k} style={{ height: 26, padding: '0 10px', borderRadius: 999, background: 'rgba(255,255,255,.07)', fontSize: 12, color: '#DDDAE6', display: 'inline-flex', alignItems: 'center', gap: 6 }}>{k}<b className="n" style={{ color: '#FFFFFF' }}>{n}</b></span>)}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
