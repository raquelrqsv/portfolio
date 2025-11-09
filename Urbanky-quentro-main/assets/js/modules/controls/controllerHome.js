import { useEventsData } from '../utils/hooks/useEventData.js';
import { $, $_all } from '../../main.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';
import { showAlert } from '../utils/hooks/useError.js';
import { useDeleteAssessment, useInsertAssessment } from '../utils/hooks/user/useAssessment.js';
import { useDeleteFavorite, useFavorite } from '../utils/hooks/user/useFavorite.js';
import { createShopEvent, handleCartEvent, useCartListData, useDeletCart, useInsertCart } from '../utils/hooks/user/useShoppingCart.js';

const list = useEventsData(),
      { cartList } = useCartListData(),
      slide = _ => $('.hero .list li.act'),
      eventHero = _ => useEventsData().events.filter(item => item.id === slide().getAttribute('event_id'))[0],
      eventCategories = element => useEventsData().events.filter(item => item.id === element.parentElement.parentElement.getAttribute('event_id'))[0];


/* CONTROL OPEN */
function openMenu(event) {
  if (!event.target.classList.contains('active')) {
    event.target.classList.add('active');
    event.target.parentElement.classList.add('active');
    
  } else {
    event.target.classList.remove('active');
    event.target.parentElement.classList.remove('active');
  }

  closeInfo();
}


/* CONTROL LIKE */
function ctrlMenu(event) {
  if (event.target.classList.contains('share')) {
    navigator.clipboard.writeText(`${window.location.origin}/compra-de-evento.html?event_id=${eventHero().id}`)
      .then(_ => showAlert({ alert: '', text: 'Link Copiado com sucesso' }));

  } else {
    let status = true, message = '';
    event.target.classList.add('await');

    if (!event.target.classList.contains('active')) {
      event.target.classList.add('active');

      if (useLogged()) {

        if (event.target.classList.contains('like')) {
          const favorite = useFavorite({ event_i: eventHero().id });
          status = favorite.status;
          message = favorite.message.split[', '];

          if (!status) showAlert({ alert: message[0], text: message[1] || '' });

        } /* else {
          const favorite = useFavorite({ event_i: eventHero().id });
          status = favorite.status;
          message = favorite.message.split[', '];

          if (!status) showAlert({ alert: message[0], text: message[1] || '' });
        } */
      }

    } else {
      event.target.classList.remove('active');

      if (useLogged()) {
        event.target.classList.add('await');

        if (event.target.classList.contains('like')) {
          const favorite = useDeleteFavorite({ event_i: eventHero().id });
          status = favorite.status;
          message = favorite.message.split[', '];

          if (!status) showAlert({ alert: message[0], text: message[1] || '' });

        } /* else {
          const favorite = useFavorite({ event_i: eventHero().id });
          status = favorite.status;
          message = favorite.message.split[', '];

          if (!status) showAlert({ alert: message[0], text: message[1] || '' });
        } */

      }
    }

    event.target.classList.remove('await');
  }
}


/* CONTROL QUICK PURCHASE */
async function fastBuy(event) {
  if (event.target.classList.contains('product-btn')) {
    $('body .preloader').classList.add('load');
    let currentEvent = handleCartEvent(eventHero().id);
  
    if (!currentEvent) {
      await addCart(event.target.offsetParent.children[1].children[0]);
      currentEvent = handleCartEvent(eventHero().id);
      sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
      $('body .preloader').classList.remove('load');
    }
    
    window.history.replaceState({ reload: true }, '', '');
    window.history.pushState({ cartList: [currentEvent], open: true, reload: true }, '', `./carrinho-de-compras.html`);
    window.location.reload();
  }
}


/* CONTROL SHOPPING CART */
async function ctrlShoppingCart(event) {
  event.target.classList.add('await');

  if (!event.target.classList.contains('active')) await addCart(event.target);
  else await removeCart(event.target);

  checkShop((eventCategories(event.target) || eventHero()).id);
  event.target.classList.remove('await');
  
  sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
}

async function addCart(element) {
  let status = true, message = '';
  const cart = $('nav .cart'),
        event = eventCategories(element) || eventHero();

  if (useLogged()) {
    const create = await useInsertCart({
      data: [{
        ticket_id: '',
        quantidade: '0',
        event_id: event.id
      }]
    });

    status = create.status;
    message = create.message.split(', ');
  }

  if (!status) showAlert({ alert: message[0], text: message[1] || '' });
  else {
    createShopEvent(event);
    element?.classList.add('active');
    cart.classList.add('active');
    cart.children[0].innerHTML = cartList.length;
  }
}

async function removeCart(element) {
  let status = true, message = '';
  const cart = $('nav .cart'),
        event = eventCategories(element) || eventHero();

  if (useLogged()) {
    const del = await useDeletCart({
      data: [{
        event_id: event.id,
        ticket_id: ''
      }]
    });

    status = del.status;
    message = del.message;
  }

  if (!status) showAlert({ alert: message[0], text: message[1] || '' });
  else {
    element.classList?.remove('active');
    cartList.splice(cartList.map(item => item.id).indexOf(event.id), 1);
    cart.children[0].innerHTML = cartList.length;    
    cartList.length < 1 && cart.classList.remove('active');
  }
}

export function checkShop(event_id) {
  const eventShop = handleCartEvent(event_id);
  
  $_all(`[event_id="${event_id}"] .shop-cart .btn-cart`)?.forEach(btn => {
    if (eventShop) btn?.classList?.add('active');
    else btn?.classList?.remove('active');
  });
}

  
/* CONTROL STARS */
async function ctrlStars(event) {
  let status = true, message = '';
  const rating = event.target.parentElement,
        currentIndex = event.target.getAttribute('star');

  if (!event.target.classList.contains('active')) {
    for (let i = rating.children.length; i > 0; i--)
      currentIndex < i &&
        rating.children[i - 1]?.classList?.add('active');

    if (useLogged()) upDateStars();

  } else {
    for (let i = 0; i < rating.children.length; i++)
      currentIndex > i &&
        rating.children[i]?.classList?.remove('active');

    if ([...rating.children]?.filter(star => star.classList.contains('active')).length > 1)
      if (useLogged()) upDateStars();

    else {
      if (useLogged()) {
        const del = useDeleteAssessment({ event_id: eventHero().id });
  
        status = del.status;
        message = del.message.split(', ');
      }
    }

    event.target?.classList?.remove('active');
  }

  async function upDateStars() {
    const insertStar = await useInsertAssessment({
      event_id: eventHero().id,
      assessment: rating.children.length - currentIndex
    });

    status = insertStar.status;
    message = message?.split(', ');
  }

  if (!status) showAlert({ alert: message[0], text: message[1] || '' });

  closeInfo();
  closeMenu();
  rating.classList.remove('await');
}


/* CONTROL INFO */
function ctrlInfo(event) {
  if (!event.target.parentElement.classList.contains('active')) {
    closeInfo();
    event.target.parentElement.classList.add('active');
    event.target.innerHTML = 'do_not_disturb_on';

  } else {
    event.target.parentElement.classList.remove('active');
    event.target.innerHTML = 'add_circle';
  }

  closeMenu();
}


/* CONTROL PLAY */
function ctrlPlay(element) {
  const play = $('.play'),
        video = play.children[0].children[0],
        pos = element.parentElement.parentElement.getAttribute('event_id') ||
              element.parentElement.parentElement.parentElement.getAttribute('event_id');
              
  play.classList.add('active');
  video.setAttribute('height', `${play.children[0].offsetWidth / 2}`);
  video.src = list[pos].links.youtube;
}

/* CONTROL CLOSE */
// Control close all
function closeAll() {
  closeMenu();
  closeInfo();
  closeModal();
}

// Control close menu
function closeMenu() {
  const item = $('.icons.active');
  item?.classList.remove('active');
  item?.children[0].classList.remove('active');
}

// Control close modal
function closeModal() {
  const item = $('.voucher.active') ;
  if (item) {
    item.classList.remove('active');

    setTimeout(() => {
      item.children[0].children[0].children[2].children[1].remove();
      item.children[0].children[0].children[2].children[0].remove();
    }, 800);
  }
}

// Control close info
function closeInfo() {
  const item = $('.more.active');

  if (item) {
    item.classList.remove('active');
    item.children[0].innerHTML = 'add_circle';
  }
}

// Control close play
function closePlay(element) {
  element.parentElement.parentElement.classList.remove('active');
  element.previousElementSibling.src = '';
}

export {
  ctrlMenu,
  openMenu,
  ctrlInfo,
  ctrlShoppingCart,
  ctrlStars,
  fastBuy
}