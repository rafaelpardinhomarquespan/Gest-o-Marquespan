import React from 'react';

interface AndroidPhoneShellProps {
  children: React.ReactNode;
}

export const AndroidPhoneShell: React.FC<AndroidPhoneShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {children}
    </div>
  );
};
