import { notFound } from "next/navigation";

// /uz/mavjud-emas kabi manzillar uchun tilga mos 404 sahifani ko'rsatadi
export default function CatchAllPage() {
  notFound();
}
