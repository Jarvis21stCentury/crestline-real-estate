"use client";

import { useState } from "react";
import { type Listing } from "@/lib/constants";

export function ListingCard({ listing }: { listing: Listing }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a
      data-listing-card
      href={listing.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-2xl border border-mercury/30 bg-white
        transition-all duration-300 hover:-translate-y-1 hover:border-oxford/30 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-mercury/20">
        {!imgFailed ? (
          <img
            src={listing.photo}
            alt={listing.address}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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

        <div className="absolute inset-0 bg-gradient-to-t from-oxford/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {listing.isAgentListing && (
            <span className="rounded-full bg-oxford px-3 py-1 font-bebas text-[10px] uppercase tracking-[0.12em] text-white">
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
        <p className="font-bebas text-2xl tracking-tight text-oxford sm:text-3xl">
          {listing.price}
        </p>
        <p className="mt-1 font-body text-sm font-semibold text-oxford/80 leading-snug">
          {listing.address}
        </p>
        <p className="font-body text-xs text-oxford/45">
          {listing.city}, {listing.state} {listing.zip}
        </p>

        {(listing.beds > 0 || listing.sqft > 0) && (
          <div className="mt-3 flex items-center gap-3 border-t border-mercury/30 pt-3">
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
  );
}
