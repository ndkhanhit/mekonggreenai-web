"use client";

import React, { useEffect, useState, useCallback } from "react";
import { motion, type Variants } from "framer-motion";
import { Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import type { IService } from "@/types/service.types";
import { serviceApi } from "@/services/api/serviceApi";
import { getErrorMessage } from "@/services/api/httpClient";
import { ServiceCard } from "../ServiceCard/ServiceCard";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

function ServiceSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white/40 p-6 shadow-sm backdrop-blur-md">
      <div>
        <div className="skeleton mb-5 size-12 rounded-xl" />
        <div className="skeleton mb-3 h-6 w-3/4 rounded-md" />
        <div className="skeleton mb-2 h-4 w-full rounded" />
        <div className="skeleton h-4 w-5/6 rounded" />
      </div>
      <div className="skeleton mt-6 h-4 w-1/3 rounded" />
    </div>
  );
}

export function ServiceSection() {
  const [services, setServices] = useState<IService[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState<number>(0);

  const handleRetry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    serviceApi
      .getServices()
      .then((data) => {
        if (!cancelled) {
          setServices(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(getErrorMessage(err, "Không thể tải danh sách dịch vụ."));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  return (
    <section id="services" className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow mb-3">
          <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
          Lĩnh vực hoạt động & Dịch vụ
        </span>
        <h2 className="section-title">
          Giải pháp phần mềm, dữ liệu & chuyển đổi số thực tiễn
        </h2>
        <p className="section-subtitle mx-auto">
          Từ phát triển phần mềm theo yêu cầu, ứng dụng AI & phân tích dữ liệu đến đào tạo, chuyển giao công nghệ và triển khai hạ tầng thiết bị đồng bộ.
        </p>
      </div>

      <div className="mt-12">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <ServiceSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="mx-auto max-w-md rounded-2xl border border-red-100 bg-red-50/70 p-6 text-center backdrop-blur-md">
            <AlertCircle className="mx-auto size-10 text-red-500" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-red-800">{error}</p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
            >
              <RefreshCw className="size-3.5" aria-hidden="true" />
              Thử lại
            </button>
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {services.map((service) => (
              <motion.div key={service.id} variants={itemVariants}>
                <ServiceCard service={service} className="h-full" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
