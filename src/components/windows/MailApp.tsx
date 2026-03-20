import { useState } from 'react';
import { motion } from 'framer-motion';
import { personal } from '@/lib/data';

type ViewState = 'inbox' | 'sent' | 'compose';

export const MailApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('inbox');
  const [formData, setFormData] = useState({
    from: '',
    subject: '',
    message: '',
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personal.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`;
    window.location.href = mailtoLink;
  };

  const inboxEmails = [
    {
      id: 1,
      from: 'system@arnimos.dev',
      subject: 'Welcome to ARNIM OS',
      preview: 'Thanks for visiting. If you\'d like to collaborate, hit COMPOSE and send a signal...',
      date: '2024-01-01',
    },
  ];

  return (
    <div className="h-full flex bg-os-window-bg">
      {/* Sidebar */}
      <div className="w-48 bg-os-window-title border-r border-os-border flex flex-col">
        <div className="p-4 border-b border-os-border">
          <div className="font-orbitron text-os-cyan text-lg">MAIL</div>
          <div className="font-mono text-os-text-dim text-xs">v1.0</div>
        </div>
        
        <nav className="flex-1 p-2">
          <button
            onClick={() => setCurrentView('inbox')}
            className={`w-full flex items-center gap-2 p-2 rounded font-mono text-sm transition-colors ${
              currentView === 'inbox'
                ? 'bg-os-cyan/20 text-os-cyan'
                : 'text-os-text hover:bg-os-cyan/10'
            }`}
          >
            <span>📥</span>
            <span>INBOX ({inboxEmails.length})</span>
          </button>
          
          <button
            onClick={() => setCurrentView('sent')}
            className={`w-full flex items-center gap-2 p-2 rounded font-mono text-sm transition-colors ${
              currentView === 'sent'
                ? 'bg-os-cyan/20 text-os-cyan'
                : 'text-os-text hover:bg-os-cyan/10'
            }`}
          >
            <span>📤</span>
            <span>SENT</span>
          </button>
          
          <button
            onClick={() => setCurrentView('compose')}
            className={`w-full flex items-center gap-2 p-2 rounded font-mono text-sm transition-colors ${
              currentView === 'compose'
                ? 'bg-os-cyan/20 text-os-cyan'
                : 'text-os-text hover:bg-os-cyan/10'
            }`}
          >
            <span>✏️</span>
            <span>COMPOSE</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {currentView === 'inbox' && (
          <div>
            <div className="border-b border-os-border p-3 bg-os-window-title">
              <span className="font-mono text-os-text-dim text-sm">INBOX</span>
            </div>
            <div>
              {inboxEmails.map(email => (
                <motion.div
                  key={email.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 border-b border-os-border hover:bg-os-cyan/5 cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-os-cyan text-sm">{email.from}</span>
                    <span className="font-mono text-os-text-dim text-xs">{email.date}</span>
                  </div>
                  <div className="font-mono text-os-text text-sm mb-1">{email.subject}</div>
                  <div className="font-mono text-os-text-dim text-xs">{email.preview}</div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {currentView === 'sent' && (
          <div className="p-8 text-center">
            <div className="text-4xl mb-4">📭</div>
            <div className="font-mono text-os-text-dim">No sent messages</div>
          </div>
        )}

        {currentView === 'compose' && (
          <div className="p-4">
            <div className="border-b border-os-border pb-2 mb-4">
              <span className="font-mono text-os-cyan text-sm">NEW MESSAGE</span>
            </div>
            
            <form onSubmit={handleSend} className="space-y-4">
              <div>
                <label className="block font-mono text-os-text-dim text-xs mb-1">TO</label>
                <input
                  type="text"
                  value={personal.email}
                  readOnly
                  className="w-full p-2 bg-os-window-title border border-os-border text-os-cyan font-mono text-sm"
                />
              </div>
              
              <div>
                <label className="block font-mono text-os-text-dim text-xs mb-1">FROM</label>
                <input
                  type="email"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full p-2 bg-os-window-title border border-os-border text-os-text font-mono text-sm placeholder:text-os-text-dim/50"
                  required
                />
              </div>
              
              <div>
                <label className="block font-mono text-os-text-dim text-xs mb-1">SUBJECT</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Enter subject..."
                  className="w-full p-2 bg-os-window-title border border-os-border text-os-text font-mono text-sm placeholder:text-os-text-dim/50"
                  required
                />
              </div>
              
              <div>
                <label className="block font-mono text-os-text-dim text-xs mb-1">MESSAGE</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Type your message..."
                  rows={8}
                  className="w-full p-2 bg-os-window-title border border-os-border text-os-text font-mono text-sm placeholder:text-os-text-dim/50 resize-none"
                  required
                />
              </div>
              
              <motion.button
                type="submit"
                className="w-full py-3 bg-os-magenta/20 border border-os-magenta text-os-magenta font-mono text-sm hover:bg-os-magenta/30 transition-colors"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 0 20px rgba(255, 0, 255, 0.4)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                [SEND TRANSMISSION]
              </motion.button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
