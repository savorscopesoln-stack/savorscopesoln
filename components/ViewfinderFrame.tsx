// Corner-bracket "viewfinder" marks — echoes a camera focus frame, video
// crop guides, and a CCTV targeting reticle: one motif that speaks to all
// three of the company's core disciplines. Renders four independent corner
// brackets around whatever it wraps.
export default function ViewfinderFrame({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  const bracket = "absolute h-5 w-5 sm:h-6 sm:w-6";
  const stroke = { borderColor: color };
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <span className={`${bracket} left-0 top-0 border-l-2 border-t-2`} style={stroke} />
      <span className={`${bracket} right-0 top-0 border-r-2 border-t-2`} style={stroke} />
      <span className={`${bracket} bottom-0 left-0 border-b-2 border-l-2`} style={stroke} />
      <span className={`${bracket} bottom-0 right-0 border-b-2 border-r-2`} style={stroke} />
    </div>
  );
}
