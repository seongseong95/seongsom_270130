const fs = require('node:fs');
const path = 'index.html';
const html = fs.readFileSync(path, 'utf8');

// Match the existing block independent of LF/CRLF line endings and indentation.
const target = /const now=performance\.now\(\)\/1000, phase=\(now\+\(i\*1\.73\)\)%8\.4;\s*let moveX=0,moveY=0,walkLean=0;\s*if\(phase<3\.1\)\{moveX=Math\.sin\(phase\*5\.4\)\*Math\.min\(5,cellW\*\.025\);moveY=Math\.abs\(Math\.sin\(phase\*5\.4\)\)\*-2\.5;walkLean=Math\.sin\(phase\*5\.4\)\*\.035;\}\s*else if\(phase>=4\.2&&phase<4\.9\)\{moveY=-Math\.sin\(\(phase-4\.2\)\/\.7\*Math\.PI\)\*18;\}\s*else if\(phase>=6\.0&&phase<6\.45\)\{moveX=Math\.sin\(\(phase-6\.0\)\/\.45\*Math\.PI\)\*7;moveY=-Math\.sin\(\(phase-6\.0\)\/\.45\*Math\.PI\)\*5;\}/;
const replacement = `// Visual-only guest wandering: saved coordinates and Supabase records are never changed.
const now=performance.now()/1000, phase=(now+(i*1.73))%12.0;
let moveX=0,moveY=0,walkLean=0;
if(phase<7.0){
  const stride=Math.sin(phase*8.2);
  const travel=Math.sin((phase/7.0)*Math.PI*2+i*0.63);
  moveX=travel*Math.min(30,cellW*0.14);
  moveY=Math.abs(stride)*-3.8;
  walkLean=stride*0.055;
}else if(phase>=7.7&&phase<8.45){
  moveY=-Math.sin((phase-7.7)/0.75*Math.PI)*15;
}else if(phase>=9.3&&phase<10.0){
  const greet=Math.sin((phase-9.3)/0.7*Math.PI);
  moveX=greet*5; moveY=-greet*3; walkLean=greet*0.035;
}`;
const matches = html.match(target) || [];
if (matches.length !== 1) throw new Error(`Expected exactly one original guest-motion block; found ${matches.length}. No file changes made.`);
const patched = html.replace(target, replacement);
if (patched === html) throw new Error('Patch produced no changes.');
fs.writeFileSync(path, patched);
console.log('Guest visual motion patch applied once. Persistent guest data was not touched.');
