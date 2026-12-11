import React from 'react';
import { CircleCheck, Container, Database, Monitor, Network, Radio, SquareTerminal, Utensils } from 'lucide-react';

const panels = {
  webserv: {
    label: 'HTTP/1.0',
    icon: Network,
    theme: 'border-[#41506a] bg-[#171f30] text-[#a9c6ff]',
    lines: ['Connection accepted', 'Route matched', '200 OK'],
  },
  minishell: {
    label: 'Unix shell',
    icon: SquareTerminal,
    theme: 'border-[#4a5133] bg-[#1e2516] text-[#d1f768]',
    lines: ['$ echo hello | wc -w', '1', '$ _'],
  },
  inception: {
    label: 'Docker network',
    icon: Container,
    theme: 'border-[#4c4366] bg-[#221c32] text-[#d1bbfa]',
    nodes: ['Nginx', 'WordPress', 'MariaDB'],
  },
  cub3d: {
    label: 'Raycasting',
    icon: Monitor,
    theme: 'border-[#644b3e] bg-[#30231d] text-[#ffbf9e]',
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

function OrdexPreview() {
  const steps = [
    { name: 'Menu', role: 'Diner', icon: Monitor },
    { name: 'Order API', role: 'Spring Boot', icon: Database },
    { name: 'Kitchen', role: 'Staff', icon: Utensils },
  ];

  return (
    <div aria-hidden="true" className="relative isolate flex flex-col justify-center overflow-hidden bg-[#1b2516] px-5 py-8 sm:px-8 md:py-10">
      <div className="project-pattern absolute inset-0 -z-10 text-[#c8efa9]/8" />
      <div className="absolute top-1/2 left-1/2 -z-10 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="mx-auto w-full max-w-lg overflow-hidden rounded-xl border border-[#586b46] bg-[#192219] shadow-2xl shadow-black/35">
        <div className="flex items-center justify-between gap-3 border-b border-[#384b31] bg-white/4 px-3 py-3 font-mono text-xs sm:px-4">
          <span className="font-bold text-copy">Order workflow</span>
          <span className="flex items-center gap-1.5 text-accent"><Radio size={13} />Live via SSE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 pt-4 sm:gap-3 sm:px-4 sm:pt-5">
          {steps.map(({ name, role, icon: Icon }) => (
            <div key={name} className="flex min-w-0 flex-col gap-1 rounded-md border border-[#3c5235] bg-[#202d1c] p-2 sm:p-3">
              <Icon size={17} className="mb-1 text-accent" />
              <span className="text-xs font-bold text-copy sm:text-sm">{name}</span>
              <span className="text-xs text-muted">{role}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-4 font-mono text-xs text-[#c6d8b9] sm:px-4">
          <CircleCheck size={14} className="text-accent" />
          <span>Order placed</span><span>·</span><span>Preparing</span><span>·</span><span>Ready</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ project }) {
  if (project.id === 'ordex') return <OrdexPreview />;

  const panel = panels[project.id];
  if (!panel) return null;

  const { theme, label, icon: Icon, lines, nodes, map } = panel;

  return (
    <div aria-hidden="true" className={`relative isolate flex min-h-40 flex-col justify-between gap-4 overflow-hidden border-b px-5 py-4 sm:px-6 ${theme}`}>
      <div className="project-pattern absolute inset-0 -z-10 opacity-7" />
      <div className="flex items-center gap-2 font-mono text-xs">
        <Icon size={17} />
        {label}
      </div>
      {lines && (
        <div className="w-fit min-w-[14rem] max-w-full rounded-md border border-current/25 bg-black/35 px-3 py-2 font-mono text-xs leading-5">
          {lines.map((line) => <div key={line}>{line}</div>)}
        </div>
      )}
      {nodes && (
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {nodes.map((node) => <span key={node} className="rounded-md border border-current/30 bg-black/25 px-3 py-2">{node}</span>)}
        </div>
      )}
      {map && (
        <div className="grid w-fit grid-cols-[repeat(16,1fr)] gap-0.5 rounded-md border border-current/25 bg-black/25 p-2">
          {map.join('').split('').map((cell, index) => (
            <span
              key={index}
              className={`size-1.5 rounded-[1px] ${cell === '1' ? 'bg-current/45' : cell === 'C' ? 'bg-[#f7a77e]' : 'bg-current/7'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
