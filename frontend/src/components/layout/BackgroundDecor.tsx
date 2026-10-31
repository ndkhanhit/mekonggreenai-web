/** Nền trang trí cố định: lưới mờ + các khối gradient chuyển động tạo chiều sâu cho hiệu ứng glass. */
export function BackgroundDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="animate-blob absolute -top-32 -left-24 size-[32rem] rounded-full bg-brand-300/40 blur-3xl" />
      <div className="animate-blob absolute top-1/4 -right-32 size-[28rem] rounded-full bg-sky-300/35 blur-3xl [animation-delay:-6s]" />
      <div className="animate-blob absolute bottom-0 left-1/3 size-[26rem] rounded-full bg-teal-200/40 blur-3xl [animation-delay:-12s]" />
    </div>
  );
}
