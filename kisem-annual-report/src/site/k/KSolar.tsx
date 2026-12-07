// Drone thermal inspection of a ground-mounted solar PV plant (19 Nov 2026): the whole site flown in
// thermal and visual, each module checked, and the findings costed. Figures come from the inspection
// data; the plant is not named.
import { useState } from 'react';

const KPI: [string, string, string][] = [
  ['5.01 MWp', 'Plant size', '9,284 modules of 540 W'],
  ['441', 'Modules with a fault', '4.8% of the plant'],
  ['60.6 kW', 'Output lost', 'About 1.2% of capacity'],
  ['1.19 lakh kWh', 'Energy lost a year', '≈ ₹3.6 lakh a year at ₹3/kWh'],
];

const SEV: [string, number, string][] = [
  ['Critical', 10, '#DC2626'],
  ['Major', 190, '#EA580C'],
  ['Moderate', 101, '#D97706'],
  ['Minor', 84, '#65A30D'],
];

const DEFECTS: [string, number, string][] = [
  ['Multiple-cell hotspots', 275, 'Several hot cells in one module; the largest cause of lost output.'],
  ['Single-cell hotspot', 51, 'One cell running hot, often from a crack or a bad solder joint.'],
  ['Cracked cell', 41, 'Part of a cell hot along a crack line.'],
  ['Shading', 41, 'Hot cells from shadows of nearby structures or vegetation.'],
  ['PID pattern', 23, 'Potential-induced degradation: a patchwork of warm cells along a string.'],
  ['Busbar / interconnect', 18, 'Hot ribbons and joints inside the module.'],
  ['Soiling', 17, 'Dust and bird droppings heating the cells under them.'],
  ['Bypass diode failure', 10, 'A third of the module dead because a diode has failed.'],
  ['Module offline', 10, 'Uniformly warm modules producing nothing: disconnected strings or connectors.'],
];

const FINDS: [string, string][] = [
  ['Ten modules are producing nothing', 'They run uniformly warm with no output. An electrical check of connectors, string fuses and inverter inputs brings them back at little cost.'],
  ['62 modules carry a fire risk', 'Hotspots reach 95 °C, up to 44 °C above healthy cells next to them. These modules are to be isolated and replaced first.'],
  ['Most loss comes from hotspots', 'Multiple-cell hotspots make up about two-thirds of the faulty modules and most of the lost kilowatts.'],
  ['Cleaning and vegetation pay back fast', 'Soiling and shading hotspots need no new hardware: a cleaning cycle and clearing grass and shadows recover the output.'],
  ['PID shows along whole strings', 'Grounding and string polarity are to be checked, with anti-PID measures where the pattern repeats.'],
];

export function KSolar() {
  const [layer, setLayer] = useState<'thermal' | 'visual'>('thermal');
  const maxD = DEFECTS[0][1];
  const total = SEV.reduce((a, s) => a + s[1], 0);
  return (
    <section id="solar" className="sec">
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 20, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 720 }}>
            <span className="eyebrow">Project · Drone inspection</span>
            <h2 className="h2">A 5 MW solar plant, checked from the air</h2>
            <p className="lede">A drone flew the whole plant in thermal and visual in November 2026. Every module was checked for hotspots, failed diodes, cracks, soiling and shading, and each fault was costed in lost kilowatts and rupees.</p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}><span className="pill" style={{ height: 36, background: 'var(--wash)', fontSize: 13, cursor: 'default' }}>Saurashtra, Gujarat</span><span className="pill" style={{ height: 36, background: 'var(--wash)', fontSize: 13, cursor: 'default' }}>Flown 19 Nov 2026</span></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))', gap: 12 }}>
          {KPI.map(([v, k, s]) => (
            <div key={k} className="tile" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span className="n" style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-.03em', lineHeight: 1.1 }}>{v}</span>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{k}</span>
              <span style={{ fontSize: 13, color: 'var(--sub)' }}>{s}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ flex: '999 1 520px', minWidth: 0, borderRadius: 28, background: '#12101F', color: '#FFFFFF', padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#C4B8FF' }}>Whole-plant map from the drone</span>
              <div role="group" aria-label="Map layer" style={{ display: 'flex', gap: 6 }}>
                {(['thermal', 'visual'] as const).map(l => <button key={l} type="button" aria-pressed={layer === l} onClick={() => setLayer(l)} style={{ height: 34, padding: '0 14px', borderRadius: 999, border: `1px solid ${layer === l ? '#FFFFFF' : 'rgba(255,255,255,.2)'}`, background: layer === l ? '#FFFFFF' : 'transparent', color: layer === l ? '#12101F' : '#DDDAE6', font: 'inherit', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>{l === 'thermal' ? 'Thermal' : 'Visual'}</button>)}
              </div>
            </div>
            <div style={{ position: 'relative', aspectRatio: '2600 / 2309', borderRadius: 18, overflow: 'hidden', background: '#1E1A33' }}>
              {(['thermal', 'visual'] as const).map(l => <img key={l} src={`/solar/${l}-map.webp`} alt={l === layer ? (l === 'thermal' ? 'Thermal map of the solar plant: warmer modules show orange' : 'Visual map of the solar plant from the drone') : ''} aria-hidden={l !== layer} loading="lazy" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', opacity: l === layer ? 1 : 0, transition: 'opacity .4s ease' }} />)}
            </div>
            <span style={{ fontSize: 13, color: '#8E88A8' }}>Stitched from hundreds of drone frames. In thermal, bright orange cells are running hotter than the modules around them.</span>
          </div>

          <div style={{ flex: '1 1 340px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="tile" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-.02em' }}>How serious the faults are</h3>
              <div style={{ display: 'flex', height: 14, borderRadius: 999, overflow: 'hidden' }}>{SEV.map(([k, n, c]) => <span key={k} title={`${k}: ${n}`} style={{ width: `${(100 * n) / total}%`, background: c }} />)}</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
                {SEV.map(([k, n, c]) => <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14 }}><span style={{ width: 10, height: 10, borderRadius: 3, background: c, flexShrink: 0 }} />{k} <span className="n" style={{ marginLeft: 'auto', fontWeight: 700 }}>{n}</span></span>)}
              </div>
            </div>
            <figure style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div style={{ aspectRatio: '4 / 5', borderRadius: 16, overflow: 'hidden', background: '#1E1A33' }}><img className="ph" src="/solar/hotspot-visual.jpg" alt="Drone photo of a module row with the faulty module marked" loading="lazy" /></div>
              <div style={{ aspectRatio: '4 / 5', borderRadius: 16, overflow: 'hidden', background: '#1E1A33' }}><img className="ph" src="/solar/hotspot-thermal.jpg" alt="Thermal image of the same module: four hot regions, 90 °C against 50 °C for healthy cells" loading="lazy" style={{ objectPosition: 'center 85%' }} /></div>
              <figcaption style={{ gridColumn: 'span 2', fontSize: 13, color: 'var(--sub)' }}>The same module in visual and thermal: it looks normal to the eye, but four cells run at 90 °C, 40 °C above the healthy cells beside them.</figcaption>
            </figure>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div className="tile" style={{ flex: '1 1 460px', minWidth: 0, padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: '-.02em' }}>What was found, by kind of fault</h3>
            {DEFECTS.map(([k, n, s]) => (
              <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: 8, borderTop: '1px solid var(--line)' }}>
                <span style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 15, fontWeight: 600 }}>{k}<span className="n">{n}</span></span>
                <span style={{ height: 6, borderRadius: 999, background: 'var(--wash)', overflow: 'hidden' }}><span style={{ display: 'block', height: '100%', width: `${(100 * n) / maxD}%`, background: '#D67800', borderRadius: 999 }} /></span>
                <span style={{ fontSize: 13, color: 'var(--sub)' }}>{s}</span>
              </div>
            ))}
          </div>
          <div style={{ flex: '1 1 400px', minWidth: 0, borderRadius: 24, padding: 22, background: '#E1F0E8', color: '#063D23', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700, letterSpacing: '-.02em' }}>Main findings for plant efficiency</h3>
            <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {FINDS.map(([t, s], i) => (
                <li key={t} style={{ display: 'flex', gap: 12 }}>
                  <span className="n" style={{ fontSize: 13, fontWeight: 800, color: '#0B7A45', minWidth: 22 }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}><span style={{ fontSize: 15, fontWeight: 700 }}>{t}</span><span style={{ fontSize: 14, lineHeight: 1.5, opacity: 0.85 }}>{s}</span></span>
                </li>
              ))}
            </ol>
            <span style={{ fontSize: 13, fontWeight: 600, marginTop: 'auto' }}>Fixing the faults recovers up to 60 kW of output, and offline modules are repaid in about 18 months by their own generation.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
