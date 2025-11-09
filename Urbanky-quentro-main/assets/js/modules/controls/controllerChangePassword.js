import { $ } from '../../main.js';

import {
  confirmPasswordValidate,
  cpfValidate,
  nameValidate,
  passwordValidate,
  telValidate
} from '../utils/validations.js';

import { validateFields } from '../utils/hooks/useValidations.js';
import { showAlert, showValidate } from '../utils/hooks/useError.js';
import { forgotPassword, token, changePassword } from '../services/user/userData.js';
import { useUserData } from '../utils/hooks/user/useUserData.js';

const validadions = {
  cpf: cpfValidate,
  token: nameValidate,
  phone: telValidate,
  password: passwordValidate,
  newPassword: passwordValidate,
  confirmPassword: confirmPasswordValidate
};

export function ctrlChangePassword(target) {
  const form = $('.change-password'),
        submit = form.lastElementChild;

  if (target.tagName === 'LABEL') target.parentElement.children[0].focus();
  else if (target === submit) {
    if (target.className.includes('continue')) code(form);
    else sendNewPassword(form);
  }
}

async function code(form) {
  const fields = {
    cpf: form.children[0].children[0].children[1].children[0].children[0],
    phone: form.children[0].children[0].children[1].children[1].children[0]
  },
  validate = validateFields(fields, validadions);

  $('body .preloader').classList.add('load');

  if (!validate.valid) showValidate((fields[validate.name]));
  else {
    const { status } = await token(fields);
    // const status = true;
    
    if (!status) showAlert();
    else {
      $('details.act').classList.add('prev');
      $('details.act').classList.remove('act');
      
      $('details.next').classList.add('act');
      $('details.next').classList.remove('next');

      $('details[open]').setAttribute('close', '');
      $('details[open]').removeAttribute('open');
      $('details.act').setAttribute('open', '');

      $('.change-password .submit').classList.remove('continue');

      showAlert({
        alert: 'Enviamos o token para o e-mail cadastrado!!!',
        text: 'Copie o token para continuar com o processo.'
      });
    }
  }

  $('body .preloader').classList.remove('load');
}

async function sendNewPassword(form) {
  const params = new URLSearchParams(window.location.search),
        fields = {
          cpf: form.children[0].children[0].children[1].children[0].children[0],
          phone: form.children[0].children[0].children[1].children[1].children[0],
          token: form.children[1].children[0].children[1].children[0].children[0],
          newPassword: form.children[1].children[0].children[1].children[1].children[0],
          confirmPassword: form.children[1].children[0].children[1].children[2].children[0]
        },
        validate = validateFields(fields, validadions);

  $('body .preloader').classList.add('load');

  if (!validate.valid) showValidate(fields[validate.name]);
  else {
    const { status } = await forgotPassword(fields);
    if (!status) showAlert();
    else {
      if (params.get('type') === 'change') sessionStorage.clear();
      window.location.href = 'parabens.html?type=new_password';
    }
  }

  $('body .preloader').classList.remove('load');
}