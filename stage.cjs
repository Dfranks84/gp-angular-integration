const fs = require('fs');
const n = process.argv[2];
if (!['1','2','3','4'].includes(n)) throw new Error('Choose stage 1, 2, 3 or 4');
for (const f of ['app.component.ts','app.component.html','app.component.css']) fs.copyFileSync(`stages/${n}/${f}`,`src/app/${f}`);
fs.copyFileSync(`stages/${n}/styles.css`,'src/styles.css');
console.log('Stage '+n+' ready');
