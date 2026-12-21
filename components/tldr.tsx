export function TLDR({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 border-l-4 border-[#F6B12C] bg-white/5 p-4 text-left">
      <p className="text-sm font-bold uppercase tracking-widest text-[#F6B12C]">TL;DR</p>
      <p className="mt-1 leading-relaxed">{children}</p>
    </div>
  )
}
