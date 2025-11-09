import { $, pathname } from '../../main.js';
import { currentCardCredit, editPaymentLogged, methodPayment, paymentLogged } from './controllerPayment.js';
import { register } from '../services/user/userData.js';
import { showAlert, showValidate } from '../utils/hooks/useError.js';
import { validateFields } from '../utils/hooks/useValidations.js';
import { useGetAssessment } from '../utils/hooks/user/useAssessment.js';
import { useGetFavorite } from '../utils/hooks/user/useFavorite.js';
import { useCartListData, useGetCartList, useInsertCart } from '../utils/hooks/user/useShoppingCart.js';
import { useLogin } from '../utils/hooks/user/useUserData.js';

import {
  // cepValidate,
  confirmPasswordValidate,
  cpfValidate,
  emailValidate,
  nameValidate,
  noValidation,
  passwordValidate,
  telValidate,
  // userValidation
} from '../utils/validations.js';

import { usePayment } from '../utils/hooks/payments/usePayment.js';

const { cartList } = useCartListData(),
      forLogin = {};

function closeForm(menu) {
  editPaymentLogged(false);
  menu.classList.remove('menu-active');
  $('.icons-toogle .account.active')?.classList?.remove('active');
}


// Controller send form
async function handleSubmit(event) {
  event.preventDefault();
  const fields = {},
        validations = {};

  $('body .preloader').classList.add('load'); 
  
  [...event.target.parentElement.children].forEach(field => {
    if (field.classList.contains('fields')) {
      if (field.children[0]?.name) {
        // if (field.children[1].tagName === 'SELECT') fields[id] = $('select option[selected]')
        fields[field.children[0]?.name] = field.children[0];
        populatesValidations(field.children[0]?.name, validations);

        if (field.children[0]?.name.toLowerCase().includes('phone')) {
          fields[field.children[1].name] = field.children[1]
          populatesValidations(field.children[1]?.name, validations);
        }
      }
    }
  });
  
  const { valid, name } = validateFields(fields, validations);

  if (!valid) showValidate(fields[name]);
  else {
    if (event.target.parentElement.classList.contains('form-login')) await userLogin(fields);
    else await userRegister(fields);
  }
  
  $('body .preloader').classList.remove('load');
}

function populatesValidations(name, validations) {
  // if (name.toLowerCase().includes('cep')) validations[name] = cepValidate;
  if (name.toLowerCase().includes('cpf')) validations[name] = cpfValidate;
  // else if (name.toLowerCase().includes('city')) validations[name] = nameValidate;
  else if (name.toLowerCase().includes('confirmPassword')) validations[name] = confirmPasswordValidate;
  else if (name.toLowerCase().includes('email')) validations[name] = emailValidate;
  else if (name.toLowerCase().includes('social')) validations[name] = noValidation;
  else if (name.toLowerCase().includes('name')) validations[name] = nameValidate;
  // else if (name.toLowerCase().includes('neighborhood')) validations[name] = nameValidate;
  else if (name.toLowerCase().includes('password')) validations[name] = passwordValidate;
  else if (name.toLowerCase().includes('phone')) validations[name] = telValidate;
  // else if (name.toLowerCase().includes('street')) validations[name] = nameValidate;
  // else if (name.toLowerCase().includes('uf')) validations[name] = nameValidate;
  // else if (name.toLowerCase().includes('user')) validations[name] = userValidation;
  else validations[name] = noValidation;
}

// Controller login
async function userLogin(fields) {
  let status = false, message = '', msn = '';
  const login = await useLogin(fields);

  status = login.status;
  message = login.message;
  
  if (!status) {
    msn = message.split(', ');
    showAlert({ alert: msn[0], text: msn[1] || '' });

  } else {
    const aux = [];

    if (cartList.length > 0) {
      for (let i = 0; i < cartList.length; i++) {
        aux.push(cartList[i]);
        cartList.splice(i, 1);
      }
    }

    const getCart = await useGetCartList();

    if (getCart.status) {
      const data = [] ;

      aux.forEach(item => {
        if (cartList.map(el => el.id).indexOf(item.id) < 0) 
          data.push({
            ticket_id: '',
            quantidade: '0',
            event_id: item.id
          });
      });

      if (data.length > 0) await useInsertCart({ data: data });
    }

    for (let i = 0; i < 2; i++) i < 1 ? await useGetFavorite() : await useGetAssessment();
    
    if (!status) {
      msn = message.split(', ');
      showAlert({ alert: msn[0], text: msn[1] || '' });

    } else {
      if (paymentLogged) formPayment();
      else {
        if (!pathname.includes('parabens')) window.location.reload();
        else if (new URLSearchParams(window.location.search)?.get('type') === 'new_password')
            window.location.replace(window.location.origin);
      }
    }
  }
}

// Controller register
async function userRegister(fields) {
  if (!$('.form-register .checkbox input').checked) showAlert({ alert: 'Você precisa aceitar', text: 'nossos termos para proceguir' });
  else {
    const { status, message } = await register(fields);
  
    if (!status) {
      const msn = message.split(', ');
      showAlert({ alert: msn[0], text: (msn[1] || '') });
  
    } else {
      forLogin.login_user = fields['register_email'],
      forLogin.login_password = fields['register_password']
      showAlert({ alert: 'Usuário criado com sucesso!!!', text: '' });
    }
  }
}

// Slider
function sliderForm(event) {
  const form = event.target.offsetParent.parentElement;
  
  if (event.target.classList.contains('nav-register')) {
    form.classList.remove('active');
    form.nextElementSibling.classList.add('active');
    
  } else if (event.target.classList.contains('nav-login')) {
    form.classList.remove('active');
    form.previousElementSibling.classList.add('active');
  }
}

async function formPayment() {
  if (methodPayment !== 'credit') window.location.reload();
  else {
    const { status, message } = await usePayment(window.history.state.events, currentCardCredit, methodPayment),
          msn = message.split(', ');
  
    if (!status) showAlert({ alert: msn[0], text: (msn[1] || '') });
    else window.location.replace('./parabens.html?type=voucher');
  }
}

export {
  forLogin,
  
  closeForm,
  handleSubmit,
  sliderForm,
  userLogin
}