import { useState, useRef, useEffect } from 'react';
import { terminalCommands } from '@/lib/filesystem';

interface TerminalAppProps {
  onOpenApp: (appId: string) => void;
}

interface CommandHistory {
  command: string;
  output: string;
}

export const TerminalApp: React.FC<TerminalAppProps> = ({ onOpenApp }) => {
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const prompt = 'arnim@arnimos:~$';

  useEffect(() => {
    // Initial message
    setHistory([
      { command: '', output: 'ARNIM OS Terminal v1.0\nType \'help\' for available commands.\n───────────────────────────────' },
    ]);
    
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    // Scroll to bottom on new history
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const args = trimmedCmd.split(' ');
    const command = args[0];
    let output = '';

    switch (command) {
      case 'help':
        output = terminalCommands.help;
        break;
      
      case 'whoami':
        output = terminalCommands.whoami;
        break;
      
      case 'ls':
        if (args[1] === 'projects') {
          output = terminalCommands.ls_projects;
        } else {
          output = 'projects/  about.txt  sysinfo.exe  mail.exe  terminal.exe  player.exe';
        }
        break;
      
      case 'skills':
        output = terminalCommands.skills;
        break;
      
      case 'contact':
        output = terminalCommands.contact;
        break;
      
      case 'open':
        const appName = args[1];
        const appMap: Record<string, string> = {
          'mail': 'mail',
          'about': 'about',
          'skills': 'skills',
          'sysinfo': 'skills',
          'projects': 'projects',
          'player': 'player',
          'terminal': 'terminal',
        };
        if (appMap[appName]) {
          output = `Opening ${appName}...`;
          setTimeout(() => onOpenApp(appMap[appName]), 500);
        } else {
          output = `Error: Application '${appName}' not found.`;
        }
        break;
      
      case 'clear':
        setHistory([]);
        setCurrentInput('');
        return;
      
      case 'sudo':
        if (args[1] === 'hire') {
          output = terminalCommands.sudo_hire;
          setTimeout(() => onOpenApp('mail'), 1000);
        } else {
          output = `sudo: ${args[1] || ''}: command not found`;
        }
        break;
      
      case 'exit':
        output = 'Closing terminal...';
        setTimeout(() => {
          // Close window - this would need to be handled by parent
        }, 500);
        break;
      
      case '':
        output = '';
        break;
      
      default:
        output = `bash: command not found: ${command}`;
    }

    setHistory(prev => [...prev, { command: cmd, output }]);
    setCurrentInput('');
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand(currentInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const commandHistory = history.filter(h => h.command).map(h => h.command);
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const commandHistory = history.filter(h => h.command).map(h => h.command);
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCurrentInput('');
      }
    }
  };

  return (
    <div 
      className="h-full flex flex-col bg-black p-4 font-code text-sm"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal Output */}
      <div 
        ref={terminalRef}
        className="flex-1 overflow-auto terminal-text"
      >
        {history.map((entry, index) => (
          <div key={index}>
            {entry.command && (
              <div>
                <span className="text-os-green">{prompt}</span>{' '}
                <span className="text-os-green">{entry.command}</span>
              </div>
            )}
            {entry.output && (
              <div className="whitespace-pre-wrap text-os-green mb-2">
                {entry.output}
              </div>
            )}
          </div>
        ))}
        
        {/* Current Input */}
        <div className="flex items-center">
          <span className="text-os-green">{prompt}</span>{' '}
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-os-green font-code"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
          <span className="text-os-green animate-pulse">▌</span>
        </div>
      </div>
    </div>
  );
};
