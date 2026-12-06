"use client";
import dynamic from "next/dynamic";

// Leaflet touches `window`, so it must never render on the server.
const MapClient = dynamic(() => import("./EcosystemMap"), {
  ssr: false,
  loading: () => <div className="h-[60vh] w-full animate-pulse rounded-md bg-line" aria-label="Loading map" />,
});

export default MapClient;
