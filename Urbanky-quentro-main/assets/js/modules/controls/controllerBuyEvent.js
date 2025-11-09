import { $ } from '../../main.js';
import { showAlert } from '../utils/hooks/useError.js';
import { handleCartEvent, useChangeCart } from '../utils/hooks/user/useShoppingCart.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';

async function handleSubmit() {
  $('.preloader').classList.add('load');

  let status = true, message = true;
  const params = new URLSearchParams(window.location.search),
        event = handleCartEvent(params.get('event_id'));

  event.tickets = event.tickets.reduce((arr, ticket) => {
    if (ticket.qnt > 0) {
      if (ticket.type.toLowerCase() === 'ingresso') arr.push(ticket);
      else if (ticket.boarding !== '') arr.push(ticket);
    }

    return arr;
  }, []);

  if (useLogged()) {
    const change = await useChangeCart(event);
    status = change.status;
    message = change.message.split(', ');
  }
  
  
  if (!status) {
    $('.preloader').classList.remove('load');
    showAlert({ alert: message[0], text: (message[1] || '') });

  } else {
    window.history.replaceState({ event_id: event.id, reload: true }, '', `${window.location.href}`);
    window.history.pushState({ events: [event], reload: true }, '', './pagamento.html');
    window.location.reload();
  }
}

export { handleSubmit }