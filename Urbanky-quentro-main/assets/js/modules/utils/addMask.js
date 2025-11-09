import { cardFlags } from './cardFlags.js';

export function addMask(form) {
  [...form].forEach(element => {
    if (element.name.toLowerCase().includes('card_number')) {
      element.onkeydown = event => cardNumberMask(event);
      element.onblur = event => cardNumberMask(event);

    } else if (element.name.toLowerCase().includes('cep')) {
      element.onkeydown = cepMask;
      element.onblur = cepMask;

    } else if (element.name.toLowerCase().includes('cpf')) {
      element.onkeydown = cpfMask;
      element.onblur = cpfMask;
      
    } else if (element.name.toLowerCase().includes('expiration_date')) {
      element.onkeydown = expirationDateMask;
      element.onblur = expirationDateMask;


    // } else if (element.name.toLowerCase().includes('password')) {
    //   element.onkeydown = event => event.target.value = event.target.value.replace(/\D/g, '');

    } else if (element.name.toLowerCase().includes('phone')) {
      element.onkeydown = phoneMask;
      element.onblur = phoneMask;
    }
  });
}


/* MASKS */
function cpfMask(event) {
  event.target.value = event.target.value.replace(/\D/g, '')
                                         .replace(/(\d{3})(\d)/, '$1.$2')
                                         .replace(/(\d{3})(\d)/, '$1.$2')
                                         .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

function phoneMask(event) {
  event.target.value = event.target.value.replace(/\D/g, '')
                                         .replace(/(\d{2})(\d)/, '($1) $2')
                                         .replace(/(\d{5})(\d)/, '$1-$2');
}

function cepMask(event) {
  event.target.value = event.target.value.replace(/\D/g, '')
                                         .replace(/(\d{2})(\d)/, '$1.$2')
                                         .replace(/(\d{3})(\d)/, '$1-$2');
}

function cardNumberMask(event) {
  event.target.value = event.target.value.replace(/\D/g, '');

  const scheme = cardFlags(event.target.value);
  switch (scheme) {
    case 'amex':
      event.target.value = event.target.value.replace(/(\d{4})(\d)/, '$1 $2')
                                             .replace(/(\d{6})(\d)/, '$1 $2');

      break;
                      
    case 'diners':
      event.target.value = event.target.value.replace(/(\d{4})(\d)/, '$1 $2')
                                             .replace(/(\d{6})(\d)/, '$1 $2');

      break;

    default:
      event.target.value = event.target.value.replace(/(\d{4})(\d)/, '$1 $2')
                                             .replace(/(\d{4})(\d)/, '$1 $2')
                                             .replace(/(\d{4})(\d)/, '$1 $2');

      break;
  }
}

function expirationDateMask(event) { event.target.value = event.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2') }