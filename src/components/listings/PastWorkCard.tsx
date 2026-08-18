import Image from "next/image";
import { type PastWorkItem } from "@/lib/constants";

export function PastWorkCard({ item }: { item: PastWorkItem }) {
  return (
    <div
      data-past-work-card
      className="group overflow-hidden rounded-2xl border border-mercury/30 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-oxford/30 hover:shadow-2xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-mercury/20">
        <Image
          src={item.image}
          alt={item.type}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-oxford/60 via-oxford/10 to-transparent" />
        <div className="absolute right-3 top-3">
          <span className="rounded-full bg-white/90 px-3 py-1 font-bebas text-[10px] uppercase tracking-[0.12em] text-oxford backdrop-blur-sm">
            {item.type}
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="font-bebas text-2xl tracking-tight text-oxford sm:text-3xl">
          {item.priceRange}
        </p>
        <p className="mt-1 font-body text-sm font-semibold text-oxford/80 leading-snug">
          {item.location}
        </p>
        <p className="mt-3 border-t border-mercury/30 pt-3 font-body text-xs leading-relaxed text-oxford/50">
          {item.description}
        </p>
      </div>
    </div>
  );
}
