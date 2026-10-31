/** Nền sáng, thoáng với sắc xanh lá và xanh sông Mekong. */
export function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-canvas-glow absolute inset-0" />
      <div className="bg-grid absolute inset-0 opacity-40" />
    </div>
  );
}
