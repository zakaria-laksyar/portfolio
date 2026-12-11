import React from 'react';
import { Container, Database, Monitor, Network, Radio, Server, SquareTerminal } from 'lucide-react';

const orderLayers = [
  { name: 'React', detail: 'Menu and cart', icon: Monitor },
  { name: 'Spring Boot', detail: 'Orders and sessions', icon: Server },
  { name: 'PostgreSQL', detail: 'Order data', icon: Database },
];

const previews = {
  webserv: { label: 'HTTP/1.0', icon: Network, lines: ['> GET / HTTP/1.0', '< HTTP/1.0 200 OK'] },
  minishell: { label: 'Unix shell', icon: SquareTerminal, lines: ['$ echo hello | wc -w', '1'] },
  inception: { label: 'Docker Compose', icon: Container, nodes: ['Nginx', 'WordPress', 'MariaDB'] },
  cub3d: {
    label: 'Raycasting',
    icon: Monitor,
    map: [
      '1111111111111100',
      '1000001000000111',
      '1011001000100001',
      '1001001000111101',
      '11010C0000000001',
      '1001000111000001',
      '1000000000000001',
      '1111111111111111',
    ],
  },
};

export default function ProjectPreview({ project }) {
  if (project.id === 'ordex') {
    return (
      <figure className="relative isolate flex h-full flex-col justify-center overflow-hidden rounded-xl border border-[#43543c] bg-[#141d11] p-4 sm:p-6">
        <div className="technical-grid absolute inset-0 -z-10 text-accent/9 [mask-image:linear-gradient(to_bottom_right,transparent,black)]" aria-hidden="true" />
        <figcaption className="eyebrow mb-5 flex items-center gap-2 text-accent">
          <Network size={16} aria-hidden="true" />Order flow
        </figcaption>
        <ol className="grid gap-2.5 min-[35rem]:grid-cols-3">
          {orderLayers.map(({ name, detail, icon: Icon }) => (
            <li key={name} className="flex items-center gap-3 rounded-lg border border-[#43543c] bg-[#222e1e] p-3 min-[35rem]:block">
              <Icon size={20} className="shrink-0 text-accent min-[35rem]:mb-3" aria-hidden="true" />
              <div>
                <strong className="block text-sm leading-tight">{name}</strong>
                <span className="mt-1 block text-xs leading-snug text-muted">{detail}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex items-center gap-2.5 border-t border-[#43543c] pt-4 text-sm text-muted">
          <Radio size={17} className="shrink-0 text-accent" aria-hidden="true" />Live updates via Server-Sent Events
        </p>
      </figure>
    );
  }

  const preview = previews[project.id];
  if (!preview) return null;

  const { label, icon: Icon, lines, nodes, map } = preview;

  return (
    <div aria-hidden="true" className="relative isolate flex h-full min-h-36 flex-col justify-between gap-4 overflow-hidden rounded-lg border border-[#44563c] bg-[radial-gradient(ellipse_at_top_right,#394629,transparent_76%)] bg-[#151b14] p-3.5 text-accent">
      <div className="technical-grid absolute inset-0 -z-10 opacity-8" />
      <div className="flex items-center gap-2 font-mono text-xs"><Icon size={15} />{label}</div>
      {lines && (
        <div className="w-fit rounded-md border border-white/12 bg-black/25 px-2.5 py-2 font-mono text-xs leading-5 text-[#daefc8]">
          {lines.map((line) => <div key={line}>{line}</div>)}
        </div>
      )}
      {nodes && (
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {nodes.map((node) => <span key={node} className="rounded-md border border-white/12 bg-black/25 px-2 py-1.5 text-[#daefc8]">{node}</span>)}
        </div>
      )}
      {map && (
        <div className="grid w-fit grid-cols-[repeat(16,1fr)] gap-0.5 rounded-md border border-white/12 bg-black/25 p-2">
          {map.join('').split('').map((cell, index) => (
            <span key={index} className={`size-1.5 rounded-[1px] ${cell === '1' ? 'bg-accent/45' : cell === 'C' ? 'bg-[#f6ad73]' : 'bg-accent/8'}`} />
          ))}
        </div>
      )}
    </div>
  );
}
