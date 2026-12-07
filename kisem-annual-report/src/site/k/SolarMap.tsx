// The solar plant on a real satellite map (Esri World Imagery), with the drone's thermal or visual
// picture laid on top and every rated faulty module outlined; critical and major ones blink.
import { useEffect, useMemo, useState } from 'react';
import ReactMapGL, { Layer, NavigationControl, Source } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import FAULTS from './solar-faults.json';

// [[south, west], [north, east]] of each drone picture.
const BOUNDS = {
  thermal: [[21.818187841367788, 71.83711656019389], [21.821603894839786, 71.84123687694189]],
  visual: [[21.818301376589787, 71.8372190328079], [21.821481790921787, 71.8411994056129]],
} as const;
const SEVC = ['#EF4444', '#F97316', '#FACC15', '#38BDF8'];
const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';

export default function SolarMap({ layer, show }: { layer: 'thermal' | 'visual'; show: boolean[] }) {
  const [[s, w], [n, e]] = BOUNDS[layer];
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setOn(v => !v), 800);
    return () => clearInterval(t);
  }, []);
  const faults = useMemo(() => {
    const o = layer === 'thermal' ? 2 : 6;
    return {
      type: 'FeatureCollection' as const,
      features: (FAULTS.rows as number[][]).filter(r => show[r[0]]).map(r => {
        const x0 = w + (r[o] / 1000) * (e - w), x1 = w + ((r[o] + r[o + 2]) / 1000) * (e - w);
        const y0 = n - (r[o + 1] / 1000) * (n - s), y1 = n - ((r[o + 1] + r[o + 3]) / 1000) * (n - s);
        return { type: 'Feature' as const, properties: { sev: r[0], color: SEVC[r[0]], name: FAULTS.names[r[1]] }, geometry: { type: 'Polygon' as const, coordinates: [[[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]] } };
      }),
    };
  }, [layer, show, n, s, e, w]);
  return (
    <ReactMapGL
      initialViewState={{ bounds: [[71.8371, 21.8181], [71.8413, 21.8217]], fitBoundsOptions: { padding: 12 } }}
      style={{ position: 'absolute', inset: 0 }}
      mapStyle={{ version: 8, sources: { sat: { type: 'raster', tiles: [ESRI], tileSize: 256, maxzoom: 19, attribution: 'Imagery © Esri' } }, layers: [{ id: 'sat', type: 'raster', source: 'sat' }] }}
      maxZoom={21}
      cooperativeGestures
    >
      <NavigationControl position="top-right" showCompass={false} />
      {(['thermal', 'visual'] as const).map(l => {
        const [[bs, bw], [bn, be]] = BOUNDS[l];
        return (
          <Source key={l} id={`drone-${l}`} type="image" url={`/solar/${l}-map.webp`} coordinates={[[bw, bn], [be, bn], [be, bs], [bw, bs]]}>
            <Layer id={`drone-${l}`} type="raster" paint={{ 'raster-opacity': l === layer ? (l === 'thermal' ? 0.9 : 1) : 0 }} />
          </Source>
        );
      })}
      <Source id="faults" type="geojson" data={faults}>
        <Layer id="faults-fill" type="fill" paint={{ 'fill-color': ['get', 'color'], 'fill-opacity': ['case', ['<', ['get', 'sev'], 2], on ? 0.4 : 0.05, 0.3] }} />
        <Layer id="faults-line" type="line" paint={{ 'line-color': ['get', 'color'], 'line-width': ['case', ['<', ['get', 'sev'], 2], on ? 3 : 1, 1.5], 'line-opacity': ['case', ['<', ['get', 'sev'], 2], on ? 1 : 0.25, 0.9] }} />
      </Source>
    </ReactMapGL>
  );
}
