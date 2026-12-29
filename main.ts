import{mkdirSync,writeFileSync}from'node:fs';
const s="Spread mayo on two sourdough slices, pile grated sharp cheddar and Gruyère between them, cook low 4 minutes per side in a dry skillet, and finish with a cheese skirt crisped around the edges.";
const d=process.env.MAKEFUN_OUTPUT_DIR||'out';mkdirSync(d,{recursive:true});writeFileSync(d+'/entry.txt',s+'\n');console.log(s);
