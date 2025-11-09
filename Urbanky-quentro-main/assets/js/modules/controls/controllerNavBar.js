import { $, pathname, } from '../../main.js';
import { useCartListData, } from '../utils/hooks/user/useShoppingCart.js';

const nav = _ => $('nav'),
      { cartList } = useCartListData();

/*
  INDEX
  
    ICONS = nav().children[4];
      SHOPPING-CART = nav().children[4].children[1];
      LOGIN = nav().children[4].children[2];
      TOOGLE = nav().children[4].children[3];

    MENU SHOPPING-CART = nav().children[1];
    MENU ACCOUNT = nav().children[2];
    MENU TOOGLE = nav().children[3];
*/


/* CONTROLLER */
// Controller open menu
function openMenu(event) {
  if (event.target.classList.contains('active')) closeMenu(event.target);
  else {
    event.target.classList.add('active');
    $(`.${event.target.getAttribute('menu')}`).classList.add('menu-active');
    
    if (event.target.classList.contains('toogle')) closeMenu($('.icons-toogle .account.active'));
    else if (event.target.classList.contains('account')) closeMenu($('.icons-toogle .toogle.active'));
  }
}

function goToShoppingCart() {
  window.history.replaceState({ reload: true }, '', `${window.location.href}`);
  window.history.pushState({ open: false, reload: true }, '', './carrinho-de-compras.html');
  window.location.reload();
}

// function goToNextPage(path) {
//   window.history.replaceState({ reload: true }, '', `./${pathname}`);
//   window.history.pushState({ reload: true }, '', `./${path}.html`);
//   window.location.reload();
// }

// Close
function closeMenu(element) {
  if (element) {
    element.classList.remove('active');
    $(`.${element.getAttribute('menu')}`).classList.remove('menu-active');
  }
}

// Controller logout
function exit() {
  sessionStorage.clear();
  if (pathname !== 'index.htlm' || pathname !== '') window.location.replace(window.location.origin);
  else window.location.reload();
}

// function closeAll(element) {
//   closeAccount(element);
//   closeToogle(element);
// }

export {
  exit,
  goToShoppingCart,
  openMenu
}
