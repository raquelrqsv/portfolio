// Gera corpo de e-mail e abre o cliente padrão via `mailto:` (100% estático)
export function openMailtoReport(items){
  const subject = 'Relatório de Tarefas';
  const lines = [
    'Relatório de Tarefas',
    '====================',
    '',
    ...items.map((t,i)=>{
      const due = t.dueDate ? ` (prazo: ${t.dueDate})` : '';
      return `${i+1}. [${t.status.toUpperCase()}] ${t.title}${due}${t.description?'\n   '+t.description:''}`;
    })
  ];
  const body = encodeURIComponent(lines.join('\n'));
  const href = `mailto:?subject=${encodeURIComponent(subject)}&body=${body}`;
  window.location.href = href;
}

// =========================
// Integração opcional EmailJS
// =========================
// Para usar, descomente o <script> do EmailJS no index.html:
//
// <!-- <script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script> -->
//
// Preencha as chaves abaixo e chame sendWithEmailJS(items, 'destinatario@exemplo.com')
// no app.js (o trecho já está comentado lá).

const EMAILJS_PUBLIC_KEY = '';      // ex.: "YOUR_PUBLIC_KEY"
const EMAILJS_SERVICE_ID = '';      // ex.: "service_abcd123"
const EMAILJS_TEMPLATE_ID = '';     // ex.: "template_efgh456"

export async function sendWithEmailJS(items, toEmail){
  if(!(window.emailjs && EMAILJS_PUBLIC_KEY && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID)){
    throw new Error('EmailJS não configurado.');
  }

  // Inicializa com a public key
  window.emailjs.init(EMAILJS_PUBLIC_KEY);

  // Monta o texto do relatório
  const text = items.map((t,i)=>{
    const due = t.dueDate ? ` (prazo: ${t.dueDate})` : '';
    return `${i+1}. [${t.status.toUpperCase()}] ${t.title}${due}${t.description?'\n   '+t.description:''}`;
  }).join('\n');

  // Params devem bater com os campos do seu Template no EmailJS
  const params = {
    to_email: toEmail || '',          // pode fixar no Template e omitir aqui
    subject: 'Relatório de Tarefas',
    content: text
  };

  // Envia
  return window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params);
}
