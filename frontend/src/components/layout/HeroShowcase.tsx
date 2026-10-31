"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const SHOWCASE = [
  {
    image: "/images/brand-assets/smart-agriculture.jpg",
    alt: "Cánh đồng thông minh kết nối dữ liệu nông nghiệp",
    category: "AI · NÔNG NGHIỆP",
    title: "Công nghệ từ miền đất Mekong",
    description: "Nghiên cứu và ứng dụng AI vào những bài toán thực tiễn.",
  },
  {
    image: "/images/brand-assets/agriculture-dashboard.jpg",
    alt: "Bảng dữ liệu và cảm biến ứng dụng trong nông nghiệp",
    category: "GIẢI PHÁP SỐ",
    title: "Số hóa theo nhu cầu",
    description: "Kết nối công nghệ với công việc hằng ngày của doanh nghiệp và hợp tác xã.",
  },
  {
    image: "/images/brand-assets/green-ai-brain.jpg",
    alt: "Minh họa trí tuệ nhân tạo phát triển cùng công nghệ xanh",
    category: "TRÍ TUỆ NHÂN TẠO",
    title: "AI hữu ích cho công việc",
    description: "Nghiên cứu và phát triển AI cho những nhu cầu cụ thể.",
  },
  {
    image: "/images/brand-assets/connected-world.jpg",
    alt: "Bản đồ kết nối các hệ thống và hoạt động số",
    category: "CHUYỂN ĐỔI SỐ",
    title: "Kết nối hệ sinh thái số",
    description: "Từng bước kết nối quy trình, dữ liệu và công cụ làm việc.",
  },
  {
    image: "/images/brand-assets/health-ai.jpg",
    alt: "Minh họa công nghệ AI kết nối dữ liệu và tri thức",
    category: "AI · NGHIÊN CỨU",
    title: "Công nghệ cho nhiều lĩnh vực",
    description: "Thiết kế giải pháp linh hoạt theo bài toán của mỗi tổ chức.",
  },
  {
    image: "/images/brand-assets/secure-infrastructure.jpg",
    alt: "Hạ tầng số được bảo vệ trong môi trường kết nối",
    category: "HẠ TẦNG SỐ",
    title: "Nền tảng vững chắc",
    description: "Xây dựng hệ thống số đồng bộ, sẵn sàng phát triển lâu dài.",
  },
  {
    image: "/images/brand-assets/digital-knowledge.jpg",
    alt: "Tri thức và công nghệ số cùng phát triển",
    category: "TRI THỨC SỐ",
    title: "Mở lối cho ý tưởng mới",
    description: "Biến nhu cầu và ý tưởng thành sản phẩm số thiết thực.",
  },
  {
    image: "/images/brand-assets/digital-world.jpg",
    alt: "Thế giới số kết nối bởi dữ liệu và công nghệ",
    category: "CÔNG NGHỆ MEKONG",
    title: "Công nghệ xanh, kiến tạo tương lai",
    description: "Đồng hành cùng doanh nghiệp và hợp tác xã trên hành trình số.",
  },
];

export function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const activeSlide = SHOWCASE[activeIndex];

  useEffect(() => {
    if (isPaused || isHovered || shouldReduceMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SHOWCASE.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [isHovered, isPaused, shouldReduceMotion]);

  const showSlide = (direction: number) => {
    setActiveIndex((index) => (index + direction + SHOWCASE.length) % SHOWCASE.length);
  };

  return (
    <div
      className="hero-backdrop group absolute inset-0 z-[2]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsHovered(false);
      }}
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={activeSlide.image}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 1.01 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.9, ease: [0.2, 0.7, 0.25, 1] }}
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.alt}
            fill
            priority={activeIndex === 0}
            quality={100}
            unoptimized
            sizes="100vw"
            className="hero-photo object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div aria-hidden="true" className="hero-backdrop-shade absolute inset-0" />
      <span aria-hidden="true" className="hero-signal-line hero-signal-line-one" />
      <span aria-hidden="true" className="hero-signal-line hero-signal-line-two" />

      <div className="hero-slide-control absolute right-5 top-5 z-20 flex max-w-[calc(100%-2.5rem)] items-end gap-3 text-white lg:bottom-7 lg:right-8 lg:top-auto">
        <div className="min-w-0 max-w-[11rem] text-right sm:max-w-xs">
          <div className="hero-slide-copy" key={activeSlide.title}>
            <p className="text-[9px] font-extrabold uppercase text-lime-200 sm:text-[10px]">{activeSlide.category}</p>
            <h2 className="mt-1 truncate text-sm font-extrabold sm:text-base">{activeSlide.title}</h2>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label="Điều khiển hình ảnh">
          <button type="button" aria-label="Hình trước" onClick={() => showSlide(-1)} className="grid size-9 place-items-center rounded-full border border-white/35 bg-ink-950/25 text-white backdrop-blur transition hover:bg-white/20">
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" aria-label={isPaused ? "Tiếp tục chuyển hình" : "Tạm dừng chuyển hình"} onClick={() => setIsPaused((paused) => !paused)} className="grid size-9 place-items-center rounded-full border border-white/35 bg-ink-950/25 text-white backdrop-blur transition hover:bg-white/20">
            {isPaused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Hình tiếp theo" onClick={() => showSlide(1)} className="grid size-9 place-items-center rounded-full border border-white/35 bg-ink-950/25 text-white backdrop-blur transition hover:bg-white/20">
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="hero-slide-progress absolute bottom-[5.75rem] left-5 z-20 flex items-center gap-2 sm:bottom-9 sm:left-8">
        {SHOWCASE.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Hiển thị hình ${index + 1}: ${slide.title}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            className={`h-1 rounded-full transition-all duration-300 ${index === activeIndex ? "w-7 bg-lime-300" : "w-1.5 bg-white/60 hover:bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}
