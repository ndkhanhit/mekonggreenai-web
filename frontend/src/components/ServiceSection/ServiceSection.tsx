"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { IService } from "@/types/service.types";
import { serviceApi } from "@/services/api/serviceApi";
import { ServiceCard } from "../ServiceCard/ServiceCard";

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 1, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const FALLBACK_SERVICES: IService[] = [
  {
    id: 1,
    title: "Thiết kế website chuyên nghiệp",
    description: "Thiết kế website hiện đại, dễ sử dụng và phù hợp với mục tiêu kinh doanh của doanh nghiệp.",
    icon: "globe",
    created_at: "",
  },
  {
    id: 2,
    title: "Phần mềm quản lý nghiệp vụ theo yêu cầu",
    description: "Phát triển phần mềm hỗ trợ quản lý công việc và quy trình vận hành theo nhu cầu riêng của doanh nghiệp.",
    icon: "settings",
    created_at: "",
  },
  {
    id: 3,
    title: "Tư vấn chuyển đổi số",
    description: "Tư vấn lộ trình chuyển đổi số phù hợp cho doanh nghiệp và hợp tác xã.",
    icon: "trending-up",
    created_at: "",
  },
  {
    id: 4,
    title: "Nghiên cứu và ứng dụng AI",
    description: "Nghiên cứu, phát triển và ứng dụng trí tuệ nhân tạo vào các bài toán thực tế.",
    icon: "brain",
    created_at: "",
  },
  {
    id: 5,
    title: "Giải pháp công nghệ số theo nhu cầu",
    description: "Đề xuất và triển khai giải pháp công nghệ số phù hợp với mục tiêu và nguồn lực của khách hàng.",
    icon: "lightbulb",
    created_at: "",
  },
];

function ServiceSkeleton() {
  return (
    <div className="flex items-center gap-5 border-b border-ink-200/70 py-6">
      <div className="skeleton h-4 w-10 shrink-0 rounded" />
      <div className="skeleton size-11 shrink-0 rounded-full" />
      <div className="flex-1">
        <div className="skeleton mb-3 h-5 w-2/3 rounded" />
        <div className="skeleton h-4 w-5/6 rounded" />
      </div>
    </div>
  );
}

export function ServiceSection() {
  const shouldReduceMotion = useReducedMotion();
  const [services, setServices] = useState<IService[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    serviceApi.getServices()
      .then((data) => {
        if (active) setServices(data);
      })
      .catch(() => {
        if (active) {
          setServices(FALLBACK_SERVICES);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="services" className="service-stage px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <motion.div
          className="service-intro self-start lg:sticky lg:top-32"
          initial={shouldReduceMotion ? false : { opacity: 1, y: 22 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.25, 1] }}
        >
          <span className="eyebrow mb-4">01 / Dịch vụ công nghệ</span>
          <h2 className="max-w-lg text-3xl font-extrabold leading-tight text-ink-950 sm:text-4xl">
            Giải pháp số theo nhu cầu thực tế.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink-600 sm:text-base">
            Từ thiết kế website đến phần mềm quản lý, chuyển đổi số và AI. Bắt đầu từ bài toán cụ thể của doanh nghiệp, hợp tác xã.
          </p>
          <Link href="/contact" className="btn-primary mt-7">
            Trao đổi nhu cầu
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <p className="mt-8 hidden text-xs font-semibold uppercase text-brand-700/70 lg:block">
            Mekong Green AI · Long Xuyên, An Giang
          </p>
          <div className="service-image-stage group relative mt-9 aspect-[1.55] overflow-hidden rounded-xl border border-white shadow-lg shadow-brand-900/10">
            <Image
              src="/images/brand-assets/agriculture-dashboard.jpg"
              alt="Ảnh minh họa cánh đồng lúa và ứng dụng dữ liệu nông nghiệp"
              fill
              quality={100}
              unoptimized
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden="true" className="service-image-scan" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#063f36]/90 via-[#063f36]/10 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 text-white sm:inset-x-6 sm:bottom-6">
              <p className="text-[10px] font-bold uppercase text-lime-200 sm:text-xs">MEKONG · CÔNG NGHỆ XANH</p>
              <p className="mt-2 max-w-xs text-base font-extrabold leading-snug sm:text-lg">Giải pháp số bắt đầu từ nhu cầu địa phương.</p>
            </div>
            <span className="absolute right-4 top-4 rounded-full border border-white/60 bg-ink-950/25 px-3 py-1 text-[10px] font-bold text-white backdrop-blur">MG / 01</span>
          </div>
        </motion.div>

        <div className="min-w-0 border-y border-ink-200/80 lg:pr-14">
        {isLoading ? (
          <div>
            {Array.from({ length: 5 }).map((_, i) => (
              <ServiceSkeleton key={i} />
            ))}
          </div>
        ) : (
          <motion.div
              className="divide-y divide-ink-200/70"
              variants={containerVariants}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{ once: true, amount: 0.15 }}
            >
              {services.map((service, index) => (
                <motion.div key={service.id} variants={itemVariants}>
                  <ServiceCard service={service} index={index} className="h-full" />
                </motion.div>
              ))}
          </motion.div>
        )}
        </div>
      </div>
    </section>
  );
}
