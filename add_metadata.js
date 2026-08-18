const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(filePath));
    } else {
      results.push(filePath);
    }
  });
  return results;
}

const files = walk('./src/app');
const pageDirs = new Set();
files.forEach(f => {
  if (path.basename(f) === 'page.tsx') {
    pageDirs.add(path.dirname(f));
  }
});

pageDirs.forEach(dir => {
  const layoutPath = path.join(dir, 'layout.tsx');
  if (!fs.existsSync(layoutPath)) {
    let folderName = path.basename(dir);
    if (folderName.startsWith('[')) folderName = 'Detail';
    if (folderName === '(store)' || folderName === '(auth)' || folderName === '(admin)' || folderName === 'app') return; // root layouts
    
    // Convert to Title Case
    const title = folderName.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    const content = `import { Metadata } from 'next';

export const metadata: Metadata = {
  title: '${title} | Mengal Sales',
  description: '${title} page of Mengal Sales.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
`;
    fs.writeFileSync(layoutPath, content);
    console.log('Created layout for:', dir);
  }
});
