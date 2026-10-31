"use client";

import { ToastContainer } from "react-toastify";

/** Container hiển thị Toast toàn cục (react-toastify v11 tự inject CSS). */
export function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="light"
      toastClassName="!rounded-2xl !font-sans !shadow-xl"
    />
  );
}
