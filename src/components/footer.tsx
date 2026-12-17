'use client';

import { useEffect, useState } from 'react';

export default function Footer() {
  const [year, setYear] = useState<number>(0);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-border bg-background">
      <div className="h-12 flex items-center justify-center px-4">
        <p className="text-xs text-muted-foreground">
          © {year || new Date().getFullYear()} Mustaqil Startup. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}