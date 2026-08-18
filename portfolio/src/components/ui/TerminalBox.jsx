const TerminalBox = ({ title = 'bash', children }) => (
  <div className="w-full rounded-xl overflow-hidden border border-slate-700/60 shadow-2xl
                  bg-[#0D1117] backdrop-blur-md">
    {/* Title bar */}
    <div className="bg-[#161B22] px-4 py-3 flex items-center justify-between border-b border-slate-700/40">
      <div className="flex gap-1.5" aria-hidden="true">
        <div className="w-3 h-3 rounded-full bg-[#FF5F57] hover:brightness-110 transition-all" />
        <div className="w-3 h-3 rounded-full bg-[#FFBD2E] hover:brightness-110 transition-all" />
        <div className="w-3 h-3 rounded-full bg-[#28C840] hover:brightness-110 transition-all" />
      </div>
      <div className="text-xs font-mono text-slate-400">{title}</div>
      <div className="w-12" aria-hidden="true" />
    </div>
    {/* Content */}
    <div className="p-6 font-mono text-sm leading-relaxed text-slate-300">
      {children}
    </div>
  </div>
);

export default TerminalBox;
