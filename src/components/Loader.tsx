export default function Loader() {
  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24">
      <div className="size-20 animate-spin rounded-full border-8 border-portal/20 border-t-portal shadow-[0_0_40px] shadow-portal/50" />
      <p className="text-lg font-semibold text-heading">Loading characters…</p>
    </div>
  )
}
