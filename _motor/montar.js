// Monta o tour de um cliente: node _motor/montar.js dados.json
// dados.json = {"slug":"ticiane","projeto":{...PROJETO do tour...}}
const fs=require('fs'),path=require('path');
const d=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
if(!/^[a-z0-9][a-z0-9-]{1,60}$/.test(d.slug||''))throw new Error('slug inválido: '+d.slug);
if(d.slug.startsWith('_'))throw new Error('slug reservado');
const P=d.projeto;if(!P||!P.sala||!Array.isArray(P.mdf)||!Array.isArray(P.vistas))throw new Error('projeto incompleto');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tpl=fs.readFileSync(path.join(__dirname,'tour_template.html'),'utf8');
const html=tpl.replace('__TITLE__',esc(P.titulo||'Projeto')).replace('__PROJETO__',()=>JSON.stringify(P).replace(/</g,'\\u003c'));
const dir=path.join(__dirname,'..',d.slug);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html);
console.log('ok',d.slug,html.length);
