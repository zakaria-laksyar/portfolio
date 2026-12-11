import React from 'react';
import { Container, Monitor, Network, SquareTerminal } from 'lucide-react';
import ordexImage from './assets/ordex-counter.webp';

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
      <div className="relative isolate aspect-[1.48] overflow-hidden bg-night sm:aspect-[1.8] lg:aspect-auto">
        <img
          src={ordexImage}
          alt=""
          width="1200"
          height="800"
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none"
        />
      </div>
    );
  }

  const panel = panels[project.id];
  if (!panel) return null;

  const { theme, label, icon: Icon, lines, nodes, map } = panel;

  return (
    <div aria-hidden="true" className={`relative isolate flex min-h-44 flex-col justify-between gap-5 overflow-hidden px-5 py-4 sm:px-6 ${theme}`}>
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
