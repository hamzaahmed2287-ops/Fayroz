/**
 * FAYROZ — Phase 01 Architecture Roadmap
 * Planned future sections & modular boundaries (without premature implementation)
 */

export const FUTURE_SECTIONS = [
  {
    id: "our-little-memories",
    title: "Our Little Memories",
    phase: 2,
    status: "planned",
  },
  {
    id: "words-from-my-heart",
    title: "Words From My Heart",
    phase: 2,
    status: "planned",
  },
  {
    id: "birthday-wonderland",
    title: "Birthday Wonderland",
    phase: 3,
    status: "planned",
  },
  {
    id: "birthday-guestbook",
    title: "Birthday Guestbook",
    phase: 3,
    status: "planned",
    architectureNotes: {
      storageAdapter: "firebase-firestore-modular", // للربط في المرحلة المناسبة لاحقاً
      publicAccess: "write-only", // إدخال الاسم والرسالة بدون حسابات
      privateAccess: "read-only-owner", // منع قراءة أو تعديل أو حذف رسائل الآخرين للعامة
    },
  },
  {
    id: "forever-special",
    title: "Forever Special",
    phase: 4,
    status: "planned",
  },
];