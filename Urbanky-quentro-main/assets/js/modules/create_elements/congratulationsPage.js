import { $ } from '../../main.js';

export function congratulationsPage() {
  const params = new URLSearchParams(window.location.search);

  if (!params.get('type')) window.history.back();
  else {
    const title = $('main .banner h1'),
          message = $('main .congratulations h3'),
          text = message.nextElementSibling;

    if (params.get('type') === 'sac') title.innerHTML = 'E-MAIL ENVIADO COM SUCESSO';
    else if (params.get('type') === 'voucher') {
      title.innerHTML = 'Sua solicitação de voucher foi realizada com sucesso';
      text.innerHTML = '<a href="./vouchers.html">Click aqui<hr /></a> para acompanhar';

    } else if (params.get('type') === 'new_password') {
      title.innerHTML = 'SENHA ALTERADA COM SUCESSO';
      message.innerHTML = 'Sua solicitação foi realizada com sucesso';
      text.innerHTML = 'Click no ícone de login para logar!!!';
    }
  }
}