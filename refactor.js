const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk(srcDir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace colors to use brand- variables
  content = content.replace(/text-\[\#10b981\]/g, 'text-brand-primary');
  content = content.replace(/bg-\[\#10b981\]/g, 'bg-brand-primary');
  content = content.replace(/border-\[\#10b981\]/g, 'border-brand-primary');
  content = content.replace(/hover:text-\[\#10b981\]/g, 'hover:text-brand-primary');
  content = content.replace(/hover:bg-\[\#10b981\]/g, 'hover:bg-brand-primary');
  content = content.replace(/hover:bg-\[\#059669\]/g, 'hover:bg-brand-primary-hover');
  content = content.replace(/bg-\[\#10b981\]\/10/g, 'bg-brand-primary/10');
  content = content.replace(/bg-\[\#10b981\]\/20/g, 'bg-brand-primary/20');
  content = content.replace(/border-\[\#10b981\]\/20/g, 'border-brand-primary/20');

  // Replace background and text colors to use brand-base/surface
  // We remove dark: prefixes since the site base is dark natively now
  content = content.replace(/bg-white/g, 'bg-brand-surface');
  content = content.replace(/bg-slate-50/g, 'bg-brand-base');
  content = content.replace(/bg-slate-100/g, 'bg-brand-surface-hover');
  content = content.replace(/bg-slate-800/g, 'bg-brand-surface-hover');
  content = content.replace(/bg-slate-900/g, 'bg-brand-base');
  content = content.replace(/bg-slate-950/g, 'bg-brand-base');
  content = content.replace(/dark:bg-slate-[0-9]+/g, '');
  content = content.replace(/dark:bg-brand-[a-z-]+/g, '');

  content = content.replace(/text-slate-900/g, 'text-brand-text');
  content = content.replace(/text-slate-800/g, 'text-brand-text');
  content = content.replace(/text-slate-600/g, 'text-brand-text-muted');
  content = content.replace(/text-slate-500/g, 'text-brand-text-muted');
  content = content.replace(/text-slate-400/g, 'text-brand-text-muted');
  content = content.replace(/text-slate-300/g, 'text-brand-text');
  content = content.replace(/dark:text-slate-[0-9]+/g, '');
  content = content.replace(/dark:text-white/g, '');

  content = content.replace(/border-slate-200/g, 'border-brand-border');
  content = content.replace(/border-slate-800/g, 'border-brand-border');
  content = content.replace(/dark:border-slate-[0-9]+/g, '');
  content = content.replace(/dark:border-brand-[a-z-]+/g, '');

  // Fix WA CTA colors (User requested native green for WA only)
  if (file.includes('WhatsAppCartDrawer.tsx')) {
    content = content.replace(/bg-brand-primary hover:bg-brand-primary-hover/g, 'bg-[#25D366] hover:bg-[#128C7E]');
    content = content.replace(/\+249900000000/g, '+249 91 088 6698');
  }

  if (file.includes('ProductDetailsClient.tsx')) {
    content = content.replace(/\+249900000000/g, '+249 91 088 6698');
  }

  // Aspect ratios and absolute positioning on images
  content = content.replace(/aspect-square /g, '');
  content = content.replace(/aspect-\[4\/3\] /g, '');
  content = content.replace(/aspect-video /g, '');
  content = content.replace(/aspect-square"/g, '"');
  content = content.replace(/aspect-\[4\/3\]"/g, '"');
  content = content.replace(/aspect-video"/g, '"');
  
  content = content.replace(/className="absolute inset-0 object-cover w-full h-full /g, 'className="w-full h-auto object-cover ');
  content = content.replace(/className="absolute inset-0 object-cover w-full h-full"/g, 'className="w-full h-auto object-cover"');
  
  // Fix placeholder image colors in products.ts
  if (file.includes('products.ts')) {
    content = content.replace(/10b981/g, '22D3EE');
    content = content.replace(/eeeeee\/999999/g, '1E293B/22D3EE');
  }
  // Fix placeholder image colors in page.tsx
  if (file.includes('page.tsx')) {
    content = content.replace(/10b981/g, '22D3EE');
    content = content.replace(/0f172a/g, '0F172A');
  }
  if (file.includes('about\\\\page.tsx') || file.includes('about/page.tsx')) {
    content = content.replace(/10b981/g, '22D3EE');
  }

  // Replace duplicate spaces
  content = content.replace(/  +/g, ' ');

  fs.writeFileSync(file, content);
});

const globalsCss = `@import "tailwindcss";

@theme inline {
  --color-brand-primary: #22D3EE;
  --color-brand-primary-hover: #0891b2;
  --color-brand-base: #0F172A;
  --color-brand-surface: #1E293B;
  --color-brand-surface-hover: #334155;
  --color-brand-text: #F8FAFC;
  --color-brand-text-muted: #94A3B8;
  --color-brand-border: #334155;
  --font-inter: var(--font-inter);
  --font-cairo: var(--font-cairo);
}

@layer base {
  body {
    background-color: var(--color-brand-base);
    color: var(--color-brand-text);
  }
}
`;
fs.writeFileSync(path.join(srcDir, 'app', 'globals.css'), globalsCss);

console.log("Refactoring complete");
