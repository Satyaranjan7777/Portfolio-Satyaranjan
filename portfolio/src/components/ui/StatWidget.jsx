import GlowCard from './GlowCard';

const StatWidget = ({ label, value, color = "#38BDF8" }) => (
  <GlowCard className="p-4 flex flex-col items-center justify-center text-center">
    <div className="text-2xl font-bold mb-1" style={{ color: color }}>{value}</div>
    <div className="text-[10px] uppercase tracking-wider text-slate-500 font-mono">{label}</div>
  </GlowCard>
);

export default StatWidget;
