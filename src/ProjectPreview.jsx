import React from 'react';
import { Container, Database, Monitor, Network, Radio, Server, SquareTerminal } from 'lucide-react';

const ordexLayers = [
  { name: 'React', detail: 'Menu & cart', icon: Monitor },
  { name: 'Spring Boot', detail: 'Orders & sessions', icon: Server },
  { name: 'PostgreSQL', detail: 'Order data', icon: Database },
];

const panels = {
  webserv: {
    label: 'HTTP/1.0 server',
    icon: Network,
    theme: 'bg-[#1a293c] text-[#bfd8f8]',
    lines: ['> GET / HTTP/1.0', '< HTTP/1.0 200 OK'],
  },
  minishell: {
    label: 'Unix shell',
    icon: SquareTerminal,
    theme: 'bg-[#242f1e] text-[#d9f6ad]',
    lines: ['$ echo hello | wc -w', '1'],
  },
  inception: {
    label: 'Docker Compose',
    icon: Container,
    theme: 'bg-[#2d263b] text-[#e0cff7]',
    nodes: ['Nginx', 'WordPress', 'MariaDB'],
  },
  cub3d: {
    label: 'Raycasting',
    icon: Monitor,
    theme: 'bg-[#35281f] text-[#ffd7ab]',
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
      <figure className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden bg-night p-5 text-white sm:p-8 xl:p-9">
        <div className="project-pattern absolute inset-0 -z-10 text-accent/9 [mask-image:linear-gradient(to_bottom_right,transparent,black)]" aria-hidden="true" />
        <figcaption className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[.105em] text-[#c1d1b8] uppercase">
          <Network size={16} aria-hidden="true" />Order flow
        </figcaption>
        <ol className="grid gap-3 min-[37rem]:grid-cols-3">
          {ordexLayers.map(({ name, detail, icon: Icon }) => (
            <li key={name} className="flex items-center gap-3 rounded-lg border border-[#4c6041] bg-[#222e1e] p-3 min-[37rem]:block">
              <Icon size={19} className="shrink-0 text-accent min-[37rem]:mb-3" aria-hidden="true" />
              <div>
                <strong className="block text-sm font-semibold">{name}</strong>
                <span className="mt-1 block text-xs text-[#c0cdb8]">{detail}</span>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 flex items-center gap-2 border-t border-[#45553e] pt-4 text-sm text-[#d6e3cb]">
          <Radio size={17} className="shrink-0 text-accent" aria-hidden="true" />Live status updates via Server-Sent Events
        </p>
      </figure>
    );
  }

  const panel = panels[project.id];
  if (!panel) return null;

  const { theme, label, icon: Icon, lines, nodes, map } = panel;

  return (
    <div aria-hidden="true" className={`relative isolate flex min-h-37 flex-col justify-between gap-3.5 overflow-hidden px-5 py-4 sm:px-6 ${theme}`}>
      <div className="project-pattern absolute inset-0 -z-10 opacity-9 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <Icon className="absolute top-8 right-6 -z-10 rotate-[-12deg] opacity-10" size={124} strokeWidth={0.65} />
      <div className="flex items-center gap-2 font-mono text-xs tracking-wide">
        <Icon size={16} />
        {label}
      </div>
      {lines && (
        <div className="w-fit max-w-full rounded-lg border border-current/25 bg-black/20 px-4 py-3 font-mono text-xs leading-6 sm:text-sm">
          {lines.map((line) => <div key={line}>{line}</div>)}
        </div>
      )}
      {nodes && (
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          {nodes.map((node) => <span key={node} className="rounded-lg border border-current/25 bg-black/20 px-3.5 py-2.5">{node}</span>)}
        </div>
      )}
      {map && (
        <div className="grid w-fit grid-cols-[repeat(16,1fr)] gap-0.5 rounded-lg border border-current/25 bg-black/20 p-2.5">
          {map.join('').split('').map((cell, index) => (
            <span
              key={index}
              className={`size-1.5 rounded-[1px] ${cell === '1' ? 'bg-current/50' : cell === 'C' ? 'bg-[#f9a661]' : 'bg-current/8'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
