import { $, $_all, pathname } from '../../../main.js';
import { handleAmount } from '../../create_elements/shoppPages/elements/createSummary.js';
import { getDateExtensive, weekDay } from '../../utils/getDate.js';
import { useShoppData } from '../../utils/hooks/useEventData.js';
import { handleCartEvent, handleCartTicket, useCartListData } from '../../utils/hooks/user/useShoppingCart.js';
import { close, open } from './ctrl_shop/ctrlOpen.js';
import { handleBoarding, handleTrip } from './ctrl_shop/ctrlPoints.js';
import { handleQNT, handleSummary } from './ctrl_shop/ctrlQuantity.js';

let currentTicket;
const cartList = window.history.state?.cartList ? useCartListData().cartList.filter(({ id }) => id === window.history.state.cartList[0].id) : useCartListData().cartList,
      changeCurrentTicket = (event_id, ticket_id) => currentTicket = handleCartTicket(event_id, ticket_id);

/* CONTROLLER OPEN */
function openOptions(event) {
  if (!event.target.classList.contains('active')) open(event.target);
  else close(event.target);
}


/* CONTROLLER REMOVER PASSENGER */
function removePassenger(event) {
  const parent = event.target.parentElement.parentElement.parentElement,
        eventCart = handleCartEvent(parent.getAttribute('event_id'));

  changeCurrentTicket(parent.getAttribute('event_id'), parent.id);
  currentTicket.passengers.splice(event.target.getAttribute('key'), 1);
  currentTicket.qnt = currentTicket.passengers.length;

  parent.remove();
  handleSummary(eventCart, 'boarding');
  handleAmount(
    !pathname.includes('carrinho')
      ? handleCartEvent(event.target.parentElement.parentElement.getAttribute('event_id'))?.tickets?.reduce((sum, ticket) => sum += ticket.price * ticket.qnt, 0)
      : cartList.reduce((sum, item) => {
          if (item?.tickets.length > 0) item.tickets.forEach(ticket => sum += ticket.price * ticket.qnt);
          return sum;
        }, 0)
  );
  
  if (currentTicket.qnt < 1) eventCart.tickets.splice(eventCart?.tickets?.findIndex(({ id }) => id === currentTicket.id), 1);

  if (eventCart.tickets.length < 1) {
    const cart = $('nav .cart');

    cart.classList.remove('active');
    cart.children[0].innerHTML = cartList.length;
  }

  [...$_all(`.extra[id="${parent.id}"][date_id="${parent.getAttribute('date_id')}"] .btn[key]`)]
    ?.filter(btn => btn.getAttribute('key') > event.target.getAttribute('key'))
    ?.forEach(btn => btn.setAttribute('key', `${btn.getAttribute('key') - 1}`));

  sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
}


/* CONTROLLER QUANTITY */
function handleValues(event) {
  handleQNT(event.target);
  handleSummary(handleCartEvent(event.target.parentElement.getAttribute('event_id')), 'ticket');
  handleAmount(
    !pathname.includes('carrinho')
      ? handleCartEvent(event.target.parentElement.getAttribute('event_id')).tickets.reduce((sum, { price, qnt }) => sum += price * qnt, 0)
      : cartList.reduce((sum, item) => {
          if (item.tickets.length > 0) item.tickets.forEach(({ price, qnt }) => sum += price * qnt);
          return sum;
        }, 0)
  );
}


/* CONTROLLER DATES */
function handleDate(event) {
  const last = [...event.target.parentElement.children].filter(date => date.classList.contains('active'))[0],
        lastTicekt = $(`.${event.target.parentElement.id.replace('-type', '')}[event_id="${event.target.parentElement.getAttribute('event_id')}"].active`),
        current = $(`.${event.target.parentElement.id.replace('-type', '')}[event_id="${event.target.parentElement.getAttribute('event_id')}"][date_id="${event.target.id}"]`)

  last?.classList.remove('active');
  event.target.classList.add('active');

  lastTicekt?.classList?.remove('active');
  current?.classList?.add('active');

  if (current) {
    current.style.animation = 'ticket-enable .75s ease-in';
    setTimeout(_ => current.removeAttribute('style'), 740);
  }

  if (event.target.parentElement.id.includes('boarding')) {
    const beginDate = useShoppData(event.target.parentElement.getAttribute('event_id')).event_date.filter(({ id }) => id === event.target.id)[0].begin_date;
    event.target.parentElement.parentElement.parentElement.children[1].textContent = `${weekDay(beginDate?.substr(0, 10), true)}, ${getDateExtensive(beginDate, true)}`;
  }
}


/* CONTROLLER BOARDING POINTS */
function handlePoints(event, element) {
  element.children[0].removeAttribute('open');
  
  event.target.parentElement.getAttribute('point') === '' ? handleBoarding(event) : handleTrip(event);
  element.lastElementChild.classList.add('active');
  // sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
}


/* EXPORTS */
export {
  currentTicket,
  changeCurrentTicket,
  handleDate,
  handlePoints,
  handleValues,
  openOptions,
  removePassenger
}