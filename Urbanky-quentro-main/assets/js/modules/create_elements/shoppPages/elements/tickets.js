import { $_cel, localeString } from '../../../../main.js';
import { handleValues } from '../../../controls/shopping-cart/ctrlShop.js';
import { handleSummary } from '../../../controls/shopping-cart/ctrl_shop/ctrlQuantity.js';
import { capitalizeFirst } from '../../../utils/capitalizeText.js';
import { useCalcRate } from '../../../utils/hooks/payments/useRate.js';
import { useShoppData } from '../../../utils/hooks/useEventData.js';
import { handleCartEvent, handleCartTicket } from '../../../utils/hooks/user/useShoppingCart.js';
import { createBoardingPoints } from './tickets/createBoardingPoints.js';

// Create voucher options
async function generateTickets(data, element) {
  await data.tickets.forEach(async ticket => {
      const event = useShoppData(ticket.event_id),
            ticketEl = $_cel('div');
            
    if (data.type.toLowerCase().includes('transport')) {
      const choice = $_cel('h3');
    
      choice.classList.add('choice');
      choice.textContent = 'Escolha sua poltrona';

      ticketEl.appendChild(choice);

      await createBoardingPoints(event, ticketEl, ticket);

    } else {
      const typeEl = $_cel('div'),
              h4 = $_cel('h4'),

            values = $_cel('div'),
              price = $_cel('p'),
              rate = $_cel('p'),
              installments = $_cel('p'),

            quantity = $_cel('div'),
              decrise = $_cel('button'),
              qnt = $_cel('input'),
              add = $_cel('button');

      ticketEl.id = ticket.id;

      h4.textContent = capitalizeFirst(ticket.position);

      values.classList.add('values');
      values.appendChild(price);
      values.appendChild(rate);
      values.appendChild(installments);

      price.classList.add('price');
      price.textContent = ticket.price.toLocaleString('pt-BR', localeString);

      rate.classList.add('rate');
      rate.textContent = `(+ ${useCalcRate(ticket.price, event?.fee_convenience).toLocaleString('pt-BR', localeString)} de taxas)`;

      installments.classList.add('installments');
      installments.textContent = event?.installments < 2 ? 'pagamento à vista' : `em até ${event?.installments}`;

      quantity.classList.add('quantity');
      quantity.setAttribute('event_id', ticket.event_id);
      quantity.setAttribute('type', data.type === 'transporte' ? 'boarding' : 'ticket');
      quantity.appendChild(decrise);
      quantity.appendChild(qnt);
      quantity.appendChild(add);

      decrise.onclick = handleValues;
      decrise.textContent = 'do_not_disturb_on';
      decrise.classList.add('material-symbols-outlined', 'btn', 'decrise');

      add.onclick = handleValues;
      add.textContent = 'add_circle';
      add.classList.add('material-symbols-outlined', 'btn', 'add');

      qnt.classList.add('qnt');
      qnt.type = 'text';
      qnt.value = handleCartTicket(ticket.event_id, ticket.id)?.qnt || '0';

      typeEl.classList.add('type');
      typeEl.appendChild(h4);

      ticketEl.appendChild(typeEl);
      ticketEl.appendChild(values);
      ticketEl.appendChild(quantity);
    }

    ticketEl.setAttribute('event_id', event.id);
    ticketEl.setAttribute('date_id', ticket.event_date_id);
    ticketEl.setAttribute('type', data.type.toLowerCase().includes('transport')? 'boarding' : 'ticket');

    ticketEl.classList.add(data.type.toLowerCase() === 'transporte' ? 'boarding': 'ticket');
    
    if (data.dates[0].id === ticketEl.getAttribute('date_id')) ticketEl.classList.add('active');

    element.appendChild(ticketEl);
    handleSummary(handleCartEvent(ticketEl.getAttribute('event_id')), ticketEl.getAttribute('type'));
  });
}

export { generateTickets }