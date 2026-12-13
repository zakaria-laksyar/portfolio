import React from 'react';
import { Database, Monitor, Network, Radio, Server } from 'lucide-react';
import ordexImage from './assets/ordex-red.webp';
import webservImage from './assets/webserv-cover.webp';
import minishellImage from './assets/minishell-cover.webp';
import inceptionImage from './assets/inception-cover.webp';
import mazeImage from './assets/cub3d-red.webp';

const covers = {
  ordex: { src: ordexImage, alt: 'A plated order and a digital order display at a restaurant kitchen pass' },
  webserv: { src: webservImage, alt: 'Red Ethernet cables plugged into a black network rack' },
  minishell: { src: minishellImage, alt: 'A black laptop with a terminal window and red backlit keys' },
  inception: { src: inceptionImage, alt: 'Three stacked black server modules with red status lights' },
  cub3d: { src: mazeImage, alt: 'A pixel-art maze corridor with a red-lit doorway' },
};

const orderLayers = [
  { name: 'React', detail: 'Menu and cart', icon: Monitor },
  { name: 'Spring Boot', detail: 'Orders and sessions', icon: Server },
  { name: 'PostgreSQL', detail: 'Order data', icon: Database },
];

function ProjectImage({ cover, className }) {
  return (
    <img
      src={cover.src}
      alt={cover.alt}
      className={className}
      width="1200"
      height="800"
      loading="lazy"
      decoding="async"
    />
  );
}

function OrdexPreview({ cover }) {
  return (
    <figure className="flex flex-col overflow-hidden border-t border-edge bg-paper lg:border-t-0 lg:border-l">
      <ProjectImage cover={cover} className="min-h-44 max-h-84 w-full flex-1 object-cover object-center sm:min-h-52" />
      <figcaption className="border-t border-edge p-4 sm:p-5">
        <p className="eyebrow mb-3 flex items-center gap-2 text-accent">
          <Network size={16} aria-hidden="true" />Order flow
        </p>
        <ol className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
          {orderLayers.map(({ name, detail, icon: Icon }) => (
            <li key={name} className="min-w-0 rounded-lg border border-edge bg-panel p-2 sm:p-3">
              <Icon size={17} className="mb-2 text-accent sm:size-5" aria-hidden="true" />
              <strong className="block text-xs leading-tight sm:text-sm">{name}</strong>
              <span className="mt-1 block text-xs leading-snug text-muted">{detail}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 flex items-center gap-2 text-sm text-copy">
          <Radio size={17} className="shrink-0 text-accent" aria-hidden="true" />Live updates via Server-Sent Events
        </p>
      </figcaption>
    </figure>
  );
}

export default function ProjectPreview({ project }) {
  const cover = covers[project.id];
  if (!cover) return null;
  if (project.id === 'ordex') return <OrdexPreview cover={cover} />;

  return <ProjectImage cover={cover} className="aspect-[2.15] min-h-40 w-full border-b border-edge bg-paper object-cover" />;
}
