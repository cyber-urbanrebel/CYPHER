import { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

function MarketSparkline({ data }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    const chart = createChart(ref.current, { width: 200, height: 70, layout: { background: { color: '#020617' }, textColor: '#cbd5e1' } });
    const series = chart.addAreaSeries({ topColor: 'rgba(16,185,129,0.4)', bottomColor: 'rgba(16,185,129,0.05)', lineColor: '#10b981' });
    series.setData(data.map((value, idx) => ({ time: idx + 1, value })));
    return () => chart.remove();
  }, [data]);

  return <div ref={ref} />;
}

export default MarketSparkline;
