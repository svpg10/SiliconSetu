"use client";
import "leaflet/dist/leaflet.css";
import Link from "next/link";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import type { Project } from "@/lib/schemas";
import { STATUS_LABEL, TYPE_COLOR, TYPE_LABEL } from "@/lib/labels";

type Props = {
  projects: Project[];
  center?: [number, number];
  zoom?: number;
  className?: string;
};

// Client-only: load through MapClient (next/dynamic, ssr: false), never import directly.
export default function EcosystemMap({ projects, center = [22.5, 80], zoom = 5, className = "h-[60vh]" }: Props) {
  return (
    <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} className={`w-full rounded-md ${className}`}>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {projects.map((p) => (
        <CircleMarker
          key={p.id}
          center={[p.lat, p.lng]}
          radius={9}
          pathOptions={{ color: "#fff", weight: 2, fillColor: TYPE_COLOR[p.type], fillOpacity: 0.95 }}
        >
          <Popup>
            <strong className="block text-sm">{p.company}</strong>
            <span className="block text-xs text-ink-2">
              {TYPE_LABEL[p.type]} · {p.city.includes("TODO") ? p.state : `${p.city}, ${p.state}`}
            </span>
            <span className="block text-xs text-ink-2">{STATUS_LABEL[p.status]}</span>
            <Link href={`/projects/${p.id}`} className="mt-1 inline-block text-xs font-medium text-brand underline">
              Details
            </Link>
          </Popup>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
