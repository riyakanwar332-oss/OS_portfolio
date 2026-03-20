
import { aboutContent } from '@/lib/filesystem';

export const AboutApp: React.FC = () => {
  const lines = aboutContent.split('\n');

  return (
    <div className="h-full flex flex-col bg-os-window-bg">
      {/* Menu Bar */}
      <div className="h-8 bg-os-window-title border-b border-os-border flex items-center px-2 gap-4">
        <span className="font-mono text-xs text-os-text-dim hover:text-os-cyan cursor-pointer">File</span>
        <span className="font-mono text-xs text-os-text-dim hover:text-os-cyan cursor-pointer">Edit</span>
        <span className="font-mono text-xs text-os-text-dim hover:text-os-cyan cursor-pointer">View</span>
        <span className="font-mono text-xs text-os-text-dim hover:text-os-cyan cursor-pointer">Help</span>
      </div>

      {/* Editor Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Line Numbers */}
        <div className="w-12 bg-os-window-title border-r border-os-border py-2 text-right pr-2 select-none">
          {lines.map((_, i) => (
            <div key={i} className="font-code text-xs text-os-text-dim leading-5">
              {i + 1}
            </div>
          ))}
          <div className="font-code text-xs text-os-text-dim leading-5">
            {lines.length + 1}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-2 overflow-auto">
          <pre className="font-code text-sm text-os-text leading-5 whitespace-pre-wrap">
            {aboutContent}
          </pre>
          <span className="font-code text-sm text-os-cyan animate-pulse">▌</span>
        </div>
      </div>

      {/* Status Bar */}
      <div className="h-6 bg-os-window-title border-t border-os-border flex items-center px-2 justify-between">
        <span className="font-mono text-xs text-os-text-dim">UTF-8</span>
        <span className="font-mono text-xs text-os-text-dim">{aboutContent.length} chars</span>
      </div>
    </div>
  );
};
