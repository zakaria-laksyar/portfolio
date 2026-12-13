import React from 'react';
import { Container, Database, Monitor, Network, Radio, Server, SquareTerminal } from 'lucide-react';
import ordexImage from './assets/ordex-kitchen.webp';
import mazeImage from './assets/cub3d-maze.webp';

const orderLayers = [
  { name: 'React', detail: 'Menu and cart', icon: Monitor },
  { name: 'Spring Boot', detail: 'Orders and sessions', icon: Server },
  { name: 'PostgreSQL', detail: 'Order data', icon: Database },
];

const previews = {
  webserv: {
    label: 'HTTP/1.0',
    icon: Network,
    theme: 'bg-[#26253a]',
    lines: ['> GET / HTTP/1.0', '< HTTP/1.0 200 OK', '< Content-Type: text/html'],
  },
  minishell: {
    label: 'Unix shell',
    icon: SquareTerminal,
    theme: 'bg-[#30243a]',
    lines: ['$ echo hello | wc -w', '1', '$ _'],
  },
  inception: {
    label: 'Docker Compose',
    icon: Container,
    theme: 'bg-[#24283c]',
    nodes: [
      { name: 'Nginx', note: 'HTTPS proxy', icon: Network },
      { name: 'WordPress', note: 'Application', icon: Server },
      { name: 'MariaDB', note: 'Database', icon: Database },
    ],
  },
  cub3d: { label: 'Raycasting', icon: Monitor, image: mazeImage },
};

function OrdexPreview() {
  return (
    <figure className="flex flex-col overflow-hidden border-t border-edge bg-[#1b1728] lg:border-t-0 lg:border-l">
      <img
        className="max-h-84 min-h-44 w-full flex-1 object-cover object-center sm:min-h-52"
        src={ordexImage}
        alt=""
        width="1200"
        height="800"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="border-t border-edge p-4 sm:p-5">
        <p className="eyebrow mb-3 flex items-center gap-2 text-accent">
          <Network size={16} aria-hidden="true" />Order flow
        </p>
        <ol className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
          {orderLayers.map(({ name, detail, icon: Icon }) => (
            <li key={name} className="min-w-0 rounded-lg border border-[#4f425f] bg-[#272033] p-2 sm:p-3">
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
  if (project.id === 'ordex') return <OrdexPreview />;

  const preview = previews[project.id];
  if (!preview) return null;

  const { label, icon: Icon, theme, lines, nodes, image } = preview;

  if (image) {
    return (
      <div aria-hidden="true" className="relative isolate flex aspect-[2.33] min-h-39 items-end overflow-hidden border-b border-edge bg-paper p-4">
        <img className="absolute inset-0 -z-20 size-full object-cover" src={image} alt="" width="1050" height="700" loading="lazy" decoding="async" />
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#181320e6] px-3 py-1.5 text-xs font-medium text-copy">
          <Icon size={16} className="text-accent" />{label}
        </span>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`flex aspect-[2.33] min-h-39 flex-col justify-center gap-3 overflow-hidden border-b border-edge p-4 sm:p-5 ${theme}`}>
      <div className="flex items-center gap-2 font-mono text-xs font-medium text-accent"><Icon size={16} />{label}</div>
      {lines && (
        <div className="w-fit max-w-full overflow-hidden rounded-lg border border-white/14 bg-[#171420]">
          <div className="flex gap-1.5 border-b border-white/10 px-3 py-2.5">
            <span className="size-1.5 rounded-full bg-[#f49aae]" />
            <span className="size-1.5 rounded-full bg-[#edd6a1]" />
            <span className="size-1.5 rounded-full bg-accent" />
          </div>
          <div className="px-3 py-2 font-mono text-xs leading-5 text-[#d9ccec] sm:px-4 sm:text-sm sm:leading-6">
            {lines.map((line) => <div key={line}>{line}</div>)}
          </div>
        </div>
      )}
      {nodes && (
        <div className="grid max-w-sm grid-cols-3 gap-1.5 sm:gap-2">
          {nodes.map(({ name, note, icon: NodeIcon }) => (
            <div key={name} className="min-w-0 rounded-md border border-white/14 bg-[#191b2a] p-2 sm:p-3">
              <NodeIcon size={16} className="mb-2 text-accent" />
              <strong className="block text-xs sm:text-sm">{name}</strong>
              <span className="mt-1 block text-xs text-muted">{note}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
