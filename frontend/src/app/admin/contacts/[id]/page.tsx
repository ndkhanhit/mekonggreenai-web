import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AdminContactDetail } from "@/components/admin/AdminContactDetail";

async function ContactDetailFromParams({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();
  const contactId = Number(id);
  if (!Number.isSafeInteger(contactId) || contactId < 1) notFound();
  return <AdminContactDetail contactId={contactId} />;
}

export default function AdminContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="py-8"><div className="skeleton h-10 w-56 rounded-xl" /><div className="mt-5 skeleton h-64 rounded-2xl" /></div>}>
      <ContactDetailFromParams params={params} />
    </Suspense>
  );
}
