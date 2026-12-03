export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Food Drive",
  "Education",
  "Animal Welfare",
  "Other",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface CommunityEvent {
  _id: string;
  title: string;
  description: string;
  eventType: EventType;
  imageUrl: string;
  location: string;
  eventDate: string;
  createdByUserId: string;
  createdByName: string;
  createdByImage?: string | null;
  participantCount: number;
  createdAt: string;
  updatedAt: string;
  joinedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
