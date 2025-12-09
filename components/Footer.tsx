import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-white border-t border-slate-100 text-center">
        <div className="flex flex-col items-center justify-center gap-2">
            <h2 className="text-xl font-bold tracking-tighter">LUMINA.</h2>
            <p className="text-xs text-slate-400">© 2024 Lumina Studio. All rights reserved.</p>
        </div>
    </footer>
  );
};

export default Footer;