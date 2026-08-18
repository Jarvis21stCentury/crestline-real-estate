"use client";

import Image from "next/image";

import { useState } from "react";
import { type Listing } from "@/lib/constants";
import { TiltCard } from "@/components/ui/TiltCard";

export function ListingCard({ listing }: { listing: Listing }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div data-listing-card>
    <TiltCard maxTilt={5} perspective={1000} glare className="rounded-2xl">
      <a
        href={listing.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-2xl border border-mercury/30 bg-white
          transition-all duration-300 hover:-translate-y-1 hover:border-oxford/30 hover:shadow-2xl"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-mercury/20">
          {!imgFailed ? (
            <Image
              src={listing.photo}
              alt={listing.address}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-oxford/5 to-oxford/15">
              <svg
                width="36" height="36" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1"
                className="text-oxford/20"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9,22 9,12 15,12 15,22" />
              </svg>
              <p className="font-bebas text-[10px] uppercase tracking-widest text-oxford/30">
                {listing.type}
              </p>
            </div>
          )}

          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-oxford/70 via-oxford/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

          {/* "View Listing" reveal bar */}
          <div className="absolute bottom-0 left-0 right-0 flex translate-y-full items-center justify-between overflow-hidden px-4 py-3 backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 bg-oxford/85">
            {/* shimmer sweep */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/12 to-transparent transition-transform delay-300 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
            <span className="relative flex font-bebas text-xs uppercase tracking-[0.15em] text-white">
              {"View Listing".split("").map((char, i) => (
                <span
                  key={i}
                  className="inline-block translate-y-3 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100"
                  style={{ transitionDelay: `${150 + i * 22}ms` }}
                >
                  {char === " " ? " " : char}
                </span>
              ))}
            </span>
            <svg
              width="14" height="14" viewBox="0 0 14 14" fill="none"
              className="text-gold transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5 group-hover:scale-110"
            >
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {listing.isAgentListing && (
              <span className="animate-pulse rounded-full bg-oxford px-3 py-1 font-bebas text-[10px] uppercase tracking-[0.12em] text-white ring-1 ring-gold/60">
                My Listing
              </span>
            )}
          </div>
          <div className="absolute right-3 top-3">
            <span className="rounded-full bg-white/90 px-3 py-1 font-bebas text-[10px] uppercase tracking-[0.12em] text-oxford backdrop-blur-sm">
              {listing.type}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <p className="inline-block font-bebas text-2xl tracking-tight text-oxford transition-transform duration-300 group-hover:scale-[1.03] sm:text-3xl">
            {listing.price}
          </p>
          <p className="mt-1 font-body text-sm font-semibold text-oxford/80 leading-snug">
            {listing.address}
          </p>
          <p className="font-body text-xs text-oxford/45">
            {listing.city}, {listing.state} {listing.zip}
          </p>

          {(listing.beds > 0 || listing.sqft > 0) && (
            <div className="mt-3 flex translate-y-1 items-center gap-3 border-t border-mercury/30 pt-3 opacity-80 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {listing.beds > 0 && (
                <span className="font-body text-xs text-oxford/60">
                  <strong className="font-semibold text-oxford">{listing.beds}</strong> Bed
                </span>
              )}
              {listing.baths > 0 && (
                <span className="font-body text-xs text-oxford/60">
                  <strong className="font-semibold text-oxford">{listing.baths}</strong> Bath
                </span>
              )}
              {listing.sqft > 0 && (
                <span className="font-body text-xs text-oxford/60">
                  <strong className="font-semibold text-oxford">{listing.sqft.toLocaleString()}</strong> sqft
                </span>
              )}
            </div>
          )}
        </div>
      </a>
    </TiltCard>
    </div>
  );
}
