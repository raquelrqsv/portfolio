import { $, $_all, pathname } from '../../../main.js';
import { cart_id } from '../../controls/controllerShoppingCart.js';
import { forLogin, userLogin } from '../../controls/ctrlForms.js';
import { handleAmount } from '../../create_elements/shoppPages/elements/createSummary.js';
import { capitalizeFirst } from '../capitalizeText.js';
import { useCartListData, useDeletCart } from './user/useShoppingCart.js';
import { useLogged, useRefrshLogin } from './user/useUserData.js';

export function showValidate(field) {
  const validate = $('.validate');

  validate.parentElement.classList.add('active');
  validate.classList.add('active');

  if(field?.getAttribute('fieldname'))
    validate.children[0].innerHTML = `O campo <span class="field">${field.getAttribute('fieldName')}</span> precisa ser preenchido corretamente`;

  validate.children[1].children[0].onclick = () => {
    validate.parentElement.classList.remove('active');
    validate.classList.remove('active');
    field?.getAttribute('fieldname') && field?.focus();
  }
}

export function showAlert(messager = { alert: 'Houve um problema!!!', text: 'Tente novamente mais tarde.' }) {
  const validate = $('.validate');

  validate.parentElement.classList.add('active');
  validate.classList.add('active');
  validate.children[0].innerHTML = `<span class="field">${messager.alert}</span> ${messager.text}`;

  if (messager.alert.includes('expirou')) expiredToken();
  else if (messager.alert.includes('certeza')) {
    let aux = false;
    creatNewBTN(validate, 'sim', 'choose');

    validate.children[1].children[0].textContent = 'Não';
    validate.children[1].children[1].onclick = async () => {
      $('.preloader').classList.add('load');
      if (useLogged()) {
        const choose = await useDeletCart({ data: [{ event_id: cart_id, ticket_id: '' }]}),
              msn = !choose.status ? choose.message.split(', ') : 'Item removido com sucesso!!!';

        aux = choose.status;
        validate.children[0].innerHTML = `<span class="field">${!aux ? msn[0] : msn}</span> ${!aux ? (msn[1] || '') : ''}`;

      } else {
        aux = !aux;
        validate.children[0].innerHTML = `<span class="field">Item removido com sucesso!!!</span>`;
      }
      
      if (!aux) {
        validate.children[1].children[1].remove();
        expiredToken();

      } else {
        const { cartList } = useCartListData();
    
        cartList.splice(cartList.findIndex(({ id }) => id === cart_id), 1);
        window.history.state?.cartList?.splice(window.history.state?.cartList.findIndex(({ id }) => id === cart_id), 1);
    
        $(`.event[event_id="${cart_id}"]`)?.previousSibling?.classList.remove('hr');
        $(`.event[event_id="${cart_id}"]`).remove();
    
        sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
    
        
        [...$('.summary .description .info').children].forEach(item => {
          if (item.classList.contains('products') || item.classList.contains('rate'))
            [...item.children].forEach((child, i) => {
              if (i > 0)
                child.getAttribute('event_id') === cart_id &&
                  child?.remove();
            });
        });
    
        handleAmount(cartList.reduce((sum, item) => {
          if (item.tickets.length > 0) item.tickets.forEach(({ price, qnt }) => qnt > 0 && (sum += price * qnt));
          return sum;
        }, 0));
    
        if (cartList.length < 1 || window.history.state?.cartList?.length < 1) window.location.href = './';
    
        validate.children[1].children[1].remove();
        validate.children[1].children[0].textContent = 'Fechar';
      }

      $('.preloader').classList.remove('load');
    }
  }
  
  validate.children[1].children[0].onclick = async () => {
    if (messager.alert.toLocaleLowerCase().includes('usuário criado')){
      $('.preloader').classList.add('load');
      await userLogin(forLogin);
      $('.preloader').classList.remove('load');
    }

    validate.parentElement.classList.remove('active');
  }

  function expiredToken() {
    creatNewBTN(validate, 'login')

    validate.children[1].children[1].onclick = async () => {
      $('.preloader').classList.add('load');
      const login = await useRefrshLogin(),
            msn = !login.status ? login.message.split(', ') : 'Usuário logado com sucesso!!!';

      if (login.status) validate.children[1].children[1].remove();
      validate.children[0].innerHTML = `<span class="field">${!login.status ? msn[0] : msn}</span> ${!login.status ? (msn[1] || '') : ''}`;

      $('.preloader').classList.remove('load');

      if (pathname.includes('voucher') || pathname.includes('compra')) window.location.reload();

      return login.status
    }
  }
}

export function showAlertModal(messager = { alert: '', text: '' }) {
  const validate = $('.shopping-modal .validate');

  validate.parentElement.classList.add('active');
  validate.classList.add('active');
  validate.children[0].innerHTML = `${messager.alert} <span class="field">${messager.text}</span>`;
  
  validate.children[1].children[0].onclick = () => validate.parentElement.remove('active');
}

export function showAlertBoardingPoint(messager = { event_id: '', alert: '', text: '' }) {
  const validate = $('.validate');

  validate.parentElement.classList.add('active');
  validate.classList.add('active');
  validate.children[0].innerHTML = `<span class="field">${messager.alert}</span> ${messager.text}`;
  
  validate.children[1].children[0].onclick = () => {
    console.log(messager.event_id)
    // const options = $(`.tickets-options[event_id="${messager.event_id}"]`);
    
    // if (options.classList.contains('disabled')) {
    //   options.classList.remove('disabled');
    //   options.style.animation = 'enable-display .75s ease-in';

    //   setTimeout(settingHeight, 100);
    //   setTimeout(_ => options.removeAttribute('style'), 750);
    // }

    validate.parentElement.classList.remove('active');
  }
}

function creatNewBTN(validate, title, nameClass) {
  if (validate.children[1].children.length < 2) {
    const clone = validate.children[1].children[0].cloneNode(true);

    clone.innerHTML = capitalizeFirst(title);
    clone.classList.remove('error');
    clone.classList.add(nameClass || title.toLowerCase());
    validate.children[1].appendChild(clone);
  }
}