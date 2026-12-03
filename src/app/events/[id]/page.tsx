import type { Metadata } from "next";
import { EventDetail } from "@/components/event-detail";

export const metadata: Metadata = { title: "Event details" };

export default async function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EventDetail eventId={id} />;
}
