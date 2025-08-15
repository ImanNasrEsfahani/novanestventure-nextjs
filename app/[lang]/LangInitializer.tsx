// components/LangInitializer.tsx
'use client';

import { useEffect } from 'react';
import { useLang } from 'stores/langStore';

export default function LangInitializer({ lang }: { lang: string }) {
  useEffect(() => {
    useLang.setState({ lang });
  }, [lang]);

  return null;
}
