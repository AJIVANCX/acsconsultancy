"use client";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917000000000"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        bg-green-500
        text-white
        h-16
        w-16
        rounded-full
        flex
        items-center
        justify-center
        text-3xl
        shadow-2xl
        hover:scale-110
        transition
      "
    >
      💬
    </a>
  );
}