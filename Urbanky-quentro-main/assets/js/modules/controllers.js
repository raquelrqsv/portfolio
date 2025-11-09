import { $, $_all, pathname, protectPages } from '../main.js';
import { clickBTN, ctrlScroll } from './animations.js';

import { useEvents } from './utils/hooks/useEventData.js';
import { useLogged } from './utils/hooks/user/useUserData.js';
import { useCartListData } from './utils/hooks/user/useShoppingCart.js';

import { getDevice } from './utils/device.js';
import { ddi } from './utils/ddi.js';
import { addMask } from './utils/addMask.js';

import { createHomePage } from './create_elements/homePage.js';
import { changePasswordPage } from './create_elements/changePasswordPage.js';
import { buyEventPage } from './create_elements/buyEventPage.js';
import { shoppingCartPage } from './create_elements/shoppingCartPage.js';
import { paymentsPage } from './create_elements/paymentsPage.js';
import { faqPage } from './create_elements/faqPage.js';
import { vouchersPage } from './create_elements/vouchersPage.js';
import { congratulationsPage } from './create_elements/congratulationsPage.js';

// import { ctrlNavbar } from './controls/controllerNavBar.js';
import { createNavbar } from './create_elements/navbar.js';
// import { ctrlHome } from './controls/controllerHome.js';
// import { ctrlRegister } from './controls/controllerRegister.js';
// import { ctrlBuyEvent } from './controls/controllerBuyEvent.js';
// import { ctrlShopping } from './controls/shopping-cart/controllerShoppingCart.js';
import { ctrlPayment } from './controls/controllerPayment.js';
import { ctrlSac, imgUpload } from './controls/controllerSac.js';                                               
import { ctrlEmpresa, imgEmpresaUpload } from './controls/controllerEmpresa.js';
// import { ctrlFAQ } from './controls/controllerFAQ.js';
import { ctrlChangePassword } from './controls/controllerChangePassword.js';
import { createFooter } from './create_elements/footer.js';

let compare = '';
const doc = document.documentElement,
      body = document.body;

export function ctrl() {
  changeColor();

  /* ADDED START PAGES */
  window.onload = (async () => {
    const { cartList } = useCartListData();

    await useEvents();
    await createNavbar();
    
    if (cartList.length > 0) {
      const cartItems = $('nav .cart');
      cartItems.classList.add('active');
      cartItems.children[0].innerHTML = cartList.length;
    }
    
    // Login
    if (useLogged()) {
      //const wallet = body.classList.contains('desktop')
      //                 ? $('header nav .menu ul .wallet')
      //                 : $('header nav .menu-toogle ul .wallet');

      // $('nav .form-nav').classList.add('disabled');
      // wallet.removeAttribute('disabled');
      $('nav .account').classList.add('logged');
      
      // $('nav .user').classList.remove('disabled');
      // $('nav .user').classList.remove('disabled');
      
      // $('nav .menu-account').classList.remove('unlogged');
      // $('nav .menu-account .form-nav').classList.remove('active');
    }
    
    protectPages();

    window.onpopstate = _ => window.location.reload();
      // Generate page HOME
      if (pathname === 'index.html' || pathname === '') {
        createHomePage();
        compare = $('.categories .container');
      }

      // Generate page CHANGE PASSWORD
      else if (pathname.includes('trocar')) changePasswordPage();
      
      // Generate page SHOPPING EVENT
      else if (pathname.includes('compra-de')) buyEventPage();
      
      // Generate page SHOPPING CART
      else if (pathname.includes('carrinho')) shoppingCartPage();
      
      // Generate page PAYMENT
      else if (pathname.includes('pagamento')) {
        paymentsPage();
        compare = $('.payment .container');
      }
      
      // Generate page SAC
      else if (pathname.includes('sac')) imgUpload();
      
      // Generate page EMPRESA
      else if (pathname.includes('empresa')) imgEmpresaUpload();
      
      // Generate page FAQ
      else if (pathname.includes('faq')) faqPage();
      
      // Generate page VOUCHERS
      else if (pathname.includes('voucher')) vouchersPage();
      
      // Generate page SUCCESS
      else if (pathname.includes('parabens')) congratulationsPage();

      // Controller retrun top in the page
      if (compare !== '') ctrlScroll(compare, $('.init'));

      // Add mask in the forms
      $_all('form')?.forEach(form => {
        if ($('form select[id="ddi"]')) ddi();
        addMask(form);
    });

    // Check pix
    checkPIX();

    // Add footer
    createFooter();

    // year
    $_all('#date').forEach(date => date.innerHTML = new Date().getFullYear());

    // Finish load page
    $('.preloader').classList.remove('loading');
  });
  
  /* CONTROLLER FOR CLICKS */
  doc.onclick = event => {
    clickBTN(event);

    // Controller page CHANGE PASSWORD
    if (pathname.includes('trocar')) ctrlChangePassword(event.target);
    
    // Controller page PAYMENT
    else if (pathname.includes('pagamento')) {
      ctrlPayment(event.target);
      // $('nav .form-nav .form-register').classList.contains('active') && ctrlRegister(event.target);
    }
    
    // Controller page SAC
    else if (pathname.includes('sac')) ctrlSac(event.target);
    
    // Controller page EMPRESA
    else if (pathname.includes('empresa')) ctrlEmpresa(event.target);
  }
}

function changeColor() {
  !getDevice() && body.classList.add('desktop');
    
  // Change color
  if (Math.random() < .325) body.classList.add('secondary');
  else if (Math.random() < .650) body.classList.add('ternary');
  else body.classList.add('primary');
}

function checkPIX() {
  if (!pathname.includes('pagamento'))
    sessionStorage.removeItem('pix');
}