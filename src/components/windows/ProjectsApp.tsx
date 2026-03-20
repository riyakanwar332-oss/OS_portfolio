import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import type { Project } from '@/lib/data';

interface ProjectsAppProps {
  onOpenProject: (url: string) => void;
}

export const ProjectsApp: React.FC<ProjectsAppProps> = ({ onOpenProject }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleProjectDoubleClick = (project: Project) => {
    onOpenProject(project.url);
  };

  return (
    <div className="h-full flex flex-col bg-os-window-bg">
      {/* Toolbar */}
      <div className="h-10 bg-os-window-title border-b border-os-border flex items-center px-2 gap-2">
        <button className="px-2 py-1 text-os-text-dim hover:text-os-cyan hover:bg-os-cyan/10 rounded">
          ←
        </button>
        <button className="px-2 py-1 text-os-text-dim hover:text-os-cyan hover:bg-os-cyan/10 rounded">
          →
        </button>
        <button className="px-2 py-1 text-os-text-dim hover:text-os-cyan hover:bg-os-cyan/10 rounded">
          ↑
        </button>
        <div className="h-5 w-px bg-os-border mx-1" />
        <span className="font-mono text-sm text-os-text">📁 projects/</span>
        <div className="flex-1" />
        <div className="flex items-center gap-1 px-2 py-1 bg-os-window-bg border border-os-border rounded">
          <span className="text-os-text-dim">🔍</span>
          <input 
            type="text" 
            placeholder="Search..."
            className="bg-transparent border-none outline-none font-mono text-sm text-os-text w-24"
            readOnly
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-48 bg-os-window-title border-r border-os-border p-2">
          <div className="font-mono text-xs text-os-cyan mb-2">FOLDERS</div>
          <div className="flex items-center gap-2 p-1 bg-os-cyan/10 text-os-cyan rounded">
            <span>📁</span>
            <span className="font-mono text-sm">projects</span>
          </div>
          <div className="ml-4 mt-1 space-y-1">
            {projects.map(p => (
              <div 
                key={p.id}
                className={`flex items-center gap-2 p-1 rounded cursor-pointer ${
                  selectedProject?.id === p.id 
                    ? 'bg-os-cyan/20 text-os-cyan' 
                    : 'text-os-text-dim hover:text-os-text'
                }`}
                onClick={() => handleProjectClick(p)}
                onDoubleClick={() => handleProjectDoubleClick(p)}
              >
                <span>📄</span>
                <span className="font-mono text-xs">{p.filename}</span>
              </div>
            ))}
          </div>
        </div>

        {/* File List */}
        <div className="flex-1 flex flex-col">
          <div className="flex-1 overflow-auto">
            <table className="w-full">
              <thead className="bg-os-window-title sticky top-0">
                <tr className="text-left">
                  <th className="px-4 py-2 font-mono text-xs text-os-text-dim">Name</th>
                  <th className="px-4 py-2 font-mono text-xs text-os-text-dim">Type</th>
                  <th className="px-4 py-2 font-mono text-xs text-os-text-dim">Stack</th>
                  <th className="px-4 py-2 font-mono text-xs text-os-text-dim">Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project, index) => (
                  <motion.tr
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`border-b border-os-border cursor-pointer transition-colors ${
                      selectedProject?.id === project.id 
                        ? 'bg-os-cyan/10' 
                        : 'hover:bg-os-cyan/5'
                    }`}
                    onClick={() => handleProjectClick(project)}
                    onDoubleClick={() => handleProjectDoubleClick(project)}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span>📄</span>
                        <span className="font-mono text-sm text-os-text">{project.filename}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-os-text-dim">PROJECT FILE</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 flex-wrap">
                        {project.stack.map((tech: string) => (
                          <span 
                            key={tech}
                            className="px-2 py-0.5 bg-os-cyan/10 text-os-cyan text-xs font-mono rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="font-mono text-xs text-os-green">● COMPLETE</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Preview Pane */}
          {selectedProject && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 'auto' }}
              className="border-t border-os-border bg-os-window-title p-4"
            >
              <div className="font-orbitron text-os-cyan text-lg mb-2">
                {selectedProject.title}
              </div>
              <p className="font-mono text-sm text-os-text mb-3">
                {selectedProject.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  {selectedProject.stack.map(tech => (
                    <span 
                      key={tech}
                      className="px-2 py-1 bg-os-cyan/10 text-os-cyan text-xs font-mono rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <motion.button
                  onClick={() => onOpenProject(selectedProject.url)}
                  className="px-4 py-2 bg-os-cyan/20 border border-os-cyan text-os-cyan font-mono text-sm hover:bg-os-cyan/30 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    boxShadow: '0 0 10px rgba(0, 255, 255, 0.3)',
                  }}
                >
                  [OPEN REPOSITORY]
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};
