import { $, pathname } from '../../main.js';
import { showAlert } from '../utils/hooks/useError.js';
import { useCartListData } from '../utils/hooks/user/useShoppingCart.js';

const cartList = window.history.state?.cartList ? useCartListData().cartList.filter(({ id }) => id === window.history.state.cartList[0].id) : useCartListData().cartList;
let cart_id;

function handleSubmit() {
  let valid = { status: true };
  const events = cartList.filter(event => {
    const aux = event,
          input = $(`.event[event_id="${event.id}"]`)?.children[0];

    aux.tickets = aux?.tickets?.filter(ticket => {
      if (ticket.qnt > 0) {
        if (ticket.type.toLowerCase() === 'ingresso') return ticket;
        else if (ticket.boarding_point_id !== '') return ticket;
      }
    });

    if (event.tickets.reduce((sum, item) => sum += item.qnt, 0) > 0) input.checked = true;
    if (input.checked) return aux;
  });
  
  window.history.replaceState({ reload: true }, '', `./${pathname}`);
  window.history.pushState({ events: events, reload: true }, '', './pagamento.html');
  window.location.reload();
}

function removeEvent(event) {
  cart_id = event.target.parentElement.getAttribute('event_id');
  showAlert({ alert: 'Tem certeza', text: 'que deseja remover?' });
}

function settingHeight() {
  const content = $('.container .content'),
        summary = content.nextElementSibling;

  if (window.innerWidth > 783) summary.style.minHeight = `${content.offsetHeight}px`;
}

export {
  cart_id,
  handleSubmit,
  removeEvent,
  settingHeight
}