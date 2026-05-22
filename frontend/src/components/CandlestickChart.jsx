import { useEffect, useRef } from 'react';
import { createChart } from 'lightweight-charts';

function CandlestickChart() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    const chart = createChart(ref.current, { width: 780, height: 360, layout: { background: { color: '#020617' }, textColor: '#f8fafc' } });
    const series = chart.addCandlestickSeries();
    series.setData([
      { time: '2026-05-19', open: 62000, high: 65800, low: 61000, close: 65000 },
      { time: '2026-05-20', open: 65000, high: 66800, low: 64000, close: 66100 },
      { time: '2026-05-21', open: 66100, high: 67000, low: 65050, close: 65820 },
    ]);

    return () => chart.remove();
  }, []);

  return <div ref={ref} />;
}

export default CandlestickChart;
