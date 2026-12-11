import React from 'react';
import { Database, Monitor, Radio, Server } from 'lucide-react';

const orderLayers = [
  { name: 'React', detail: 'Menu and cart', icon: Monitor },
  { name: 'Spring Boot', detail: 'Orders and sessions', icon: Server },
  { name: 'PostgreSQL', detail: 'Order data', icon: Database },
];

export default function ProjectPreview() {
  return (
    <figure className="relative isolate flex h-full flex-col justify-center overflow-hidden border-t border-[#dce3fd] bg-tint p-5 sm:p-8 lg:border-t-0 lg:border-l xl:p-10">
      <div className="technical-grid absolute inset-0 -z-10 text-blue/9 [mask-image:linear-gradient(to_bottom_right,transparent,black)]" aria-hidden="true" />
      <figcaption className="eyebrow mb-5 text-blue">Order flow</figcaption>
      <ol className="grid gap-2.5 min-[35rem]:grid-cols-3">
        {orderLayers.map(({ name, detail, icon: Icon }) => (
          <li key={name} className="flex items-center gap-3 rounded-md border border-[#d4defe] bg-white p-3.5 min-[35rem]:block">
            <Icon size={20} className="shrink-0 text-blue min-[35rem]:mb-3" aria-hidden="true" />
            <div>
              <strong className="block text-sm leading-tight">{name}</strong>
              <span className="mt-1 block text-xs leading-snug text-muted">{detail}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-5 flex items-center gap-2.5 border-t border-[#d4defe] pt-4 text-sm text-[#2a3b71]">
        <Radio size={17} className="shrink-0 text-blue" aria-hidden="true" />Live updates via Server-Sent Events
      </p>
    </figure>
  );
}
