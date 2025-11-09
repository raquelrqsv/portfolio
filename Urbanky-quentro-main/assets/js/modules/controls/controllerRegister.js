import { $ } from '../../main.js';
import { register } from '../services/user/userData.js';
import { validateFields } from '../utils/hooks/useValidations.js';

import {
  cepValidate,
  confirmPasswordValidate,
  cpfValidate,
  emailValidate,
  nameValidate,
  noValidation,
  passwordValidate,
  telValidate
} from '../utils/validations.js';

const validadions = {
  cep: cepValidate,
  cpf: cpfValidate,
  city: nameValidate,
  confirmPassword: confirmPasswordValidate,
  complement: noValidation,
  ddi: noValidation,
  email: emailValidate,
  name: nameValidate,
  neighborhood: nameValidate,
  number: noValidation,
  password: passwordValidate,
  phone: telValidate,
  socialName: noValidation,
  street: nameValidate,
  uf: nameValidate
};

export function ctrlRegister(target) {
  const form = $('.register'),
        submit = form.lastElementChild;

  if (target.tagName === 'LABEL') target.parentElement.children[0].focus();
  else if (target === submit) send(form);
}

function showValidate(field) {
  const validate = $('.validate');

  validate.parentElement.classList.add('active');

  if(field?.getAttribute('fieldname'))
    validate.children[0].innerHTML = `O campo <span class="field">${field.getAttribute('fieldName')}</span> precisa ser preenchido corretamente`;

  validate.children[1].children[0].onclick = () => {
    validate.parentElement.classList.remove('active');
    field?.getAttribute('fieldname') && field?.focus();
  }
}

async function sendRegister(fields) {
  $('body .preloader').classList.add('load');
  const { status, message } = await register(fields);
  
  if (status) $('nav .account').click();
  else {
    const validate = $('.validate');
    
    validate.parentElement.classList.add('active');
    validate.children[0].innerHTML = `<span class="field">${message}</span>`;
    validate.children[1].children[0].onclick = () => validate.parentElement.classList.remove('active');
  }

  $('body .preloader').classList.remove('load');
}

export function send(form) {
  const fields = {
    name: form.children[0].children[0],
    socialName: form.children[1].children[0],
    cpf: form.children[2].children[0],
    phone: form.children[3].children[0],
    ddi: [...form.children[3].children[1].children].filter(item => item.selected)[0].value,
    email: form.children[4].children[0],
    cep: form.children[5].children[0],
    street: form.children[6].children[0],
    number: form.children[7].children[0],
    neighborhood: form.children[8].children[0],
    complement: form.children[9].children[0],
    city: form.children[10].children[0],
    uf: form.children[11].children[0],
    password: form.children[12].children[0],
    confirmPassword: form.children[13].children[0]
  }
  
  const validate = validateFields(fields, validadions);

  if (validate.valid) sendRegister(fields);
  else showValidate(fields[validate.name]);
}