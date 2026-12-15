'use client';

import { useEffect } from 'react';
import { asset } from '../app/base';

// The taste kit's behaviour (nav sheet, hover layer, fragments, diagrams, moments) changes the DOM.
// Loaded before React hydrates, those changes would make hydration fail and React would re-render
// the page without them, so the kit's own module scripts are added only once hydration is done.
// Each one checks document.readyState itself, so a late start runs the same as the starter's tags.
const KIT = ['system.js', 'motion/motion.js', 'layout/layout.js', 'diagrams/mount.js'];

export default function KitScripts() {
  useEffect(() => {
    for (const file of KIT) {
      const src = asset(`assets/${file}`);
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      script.async = false;
      document.body.append(script);
    }
  }, []);
  return null;
}
