import { useReducedMotion } from 'framer-motion';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export default function StatsDonut({ donutData, showPadding }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={donutData}
          dataKey="value"
          nameKey="label"
          cx="50%"
          cy="50%"
          innerRadius={30}
          outerRadius={48}
          paddingAngle={showPadding ? 3 : 0}
          isAnimationActive={!prefersReducedMotion}
          animationDuration={750}
        >
          {donutData.map((entry) => (
            <Cell key={entry.key} fill={entry.color} stroke="none" />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: '14px',
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            color: 'var(--text)',
            fontSize: '12px',
            fontFamily: '"Plus Jakarta Sans", sans-serif',
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
