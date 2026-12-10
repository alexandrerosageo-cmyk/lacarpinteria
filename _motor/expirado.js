// Página "orçamento expirado" de um tour restrito.
// Uso: node _motor/expirado.js /tmp/<slug>.json   ({slug, titulo, whatsapp})
// Grava só <slug>/index.html. O tour original fica no histórico do git (tourSha).
const fs = require('fs'), path = require('path');
const d = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
if (!/^[a-z0-9][a-z0-9-]*$/.test(d.slug || '')) throw new Error('slug inválido');
const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tit = String(d.titulo || '').trim();
const wa = String(d.whatsapp || '5551993782813').replace(/\D/g, '') || '5551993782813';
const msg = 'Olá, Alexandre! Quero retomar o projeto' + (tit ? ' ' + tit : '') + '.';
const logo = fs.readFileSync(path.join(__dirname, 'logo.png')).toString('base64');
const html = `<!DOCTYPE html>
<!-- lc-expirado -->
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>La Carpintería · Orçamento expirado</title>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#f4efe6;color:#1f3a2e;font-family:Poppins,system-ui,sans-serif;padding:24px}
.c{background:#fff;max-width:520px;width:100%;border-radius:18px;box-shadow:0 10px 40px rgba(31,58,46,.12);overflow:hidden;text-align:center}
.top{padding:30px 28px 18px}.top img{width:100%;max-width:300px;height:auto}
.fx{height:6px;background:linear-gradient(90deg,#1f3a2e 0 70%,#c9a46c 70%)}
.b{padding:26px 28px 32px}.tag{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8a6a35;background:#f4ead7;border-radius:999px;padding:6px 14px}
h1{font-size:26px;font-weight:600;margin:16px 0 6px;line-height:1.25}.pj{color:#8a6a35;font-weight:500;margin:0 0 14px}
p{line-height:1.6;color:#3d4f46;margin:0 0 10px}
a.w{display:inline-flex;align-items:center;gap:10px;margin-top:16px;background:#1f3a2e;color:#fff;text-decoration:none;padding:14px 24px;border-radius:999px;font-weight:600;font-size:16px}
a.w:hover{background:#2c5040}a.w svg{width:22px;height:22px;fill:#c9a46c}
.rod{margin-top:22px;font-size:13px;color:#6b7a72}
</style></head>
<body><main class="c"><div class="top"><img src="data:image/png;base64,${logo}" alt="La Carpintería · Móveis sob medida"></div><div class="fx"></div>
<div class="b"><span class="tag">Orçamento expirado</span>
<h1>Este orçamento não está mais disponível</h1>${tit ? `<p class="pj">${esc(tit)}</p>` : ''}
<p>O prazo desta proposta terminou e o tour 3D do projeto foi retirado do ar.</p>
<p>Ainda tem interesse? Fale com a gente e retomamos o seu projeto com o orçamento atualizado.</p>
<a class="w" href="https://wa.me/${wa}?text=${encodeURIComponent(msg)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>Retomar pelo WhatsApp</a>
<p class="rod">Alexandre Rosa · móveis sob medida em MDF e estrutura metálica<br>Projeto, fabricação e instalação</p></div></main></body></html>
`;
fs.mkdirSync(d.slug, { recursive: true });
fs.writeFileSync(path.join(d.slug, 'index.html'), html);
console.log('ok', d.slug);
