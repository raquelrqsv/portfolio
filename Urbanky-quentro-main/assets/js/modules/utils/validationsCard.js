import { pathname } from '../../main.js';
import { cardFlags } from './cardFlags.js';

let currentValue;
const returns = {
  info: { valid: false, text: 'Verifique se foi digitado corretamente.' },
  required: { valid: false, text: 'Campo obrigatório!' },
  valid: { valid: true, text: '' }
};

export function numberValidate(input) {
  currentValue = input.value.replace(/\D/g, '');
  const scheme = cardFlags(currentValue);
  let max;

  switch (scheme) {
    case 'amex':
      max = 15;
      break;

    case 'diners':
      max = 14;
      break;

    default:
      max = 16;
      break;
  }

  if (!currentValue) return returns.required;
  else if (currentValue.length < max) return returns.info;
  else return returns.valid;
}

export function holderValidate(input) {
  if (!input.value) return returns.required;
  else if (currentValue.length < 2) return returns.info;
  else return returns.valid;
}

export function cardExpiryValidate(input) {
  currentValue = input.value.replace(/\D/g, '');

  if (!currentValue) return returns.required;
  else if (currentValue.length < 4) return returns.info;
  else if (currentValue.substr(0, 2) > 12) return returns.info;
  else return returns.valid;
}

export function cvvValidate(input) {
  currentValue = input.value.replace(/\D/g, '');

  if (!currentValue) return returns.required;
  else if (currentValue.length < 3) return returns.info;
  else return returns.valid;
}