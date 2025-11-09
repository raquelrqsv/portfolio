import { $, $_cel } from '../../../main.js';
import { openOptions } from '../../controls/shopping-cart/ctrlShop.js';
import { useEvent, useShoppData } from '../../utils/hooks/useEventData.js';
import { handleCartEvent } from '../../utils/hooks/user/useShoppingCart.js';
import { generateDate } from './elements/createDates.js';


/* CREATE OPITONS FOR TICKETS AND BOARDINGS */
async function createOptions(event_id, element) {
  let aux;
  const addedEl = $_cel('div');

  aux = (useShoppData(event_id) || (await useEvent(event_id)).event);

  generateChooseBTN(aux, element);

  addedEl.classList.add('tickets-options');
  element.appendChild(addedEl);

  await generateDate(aux, addedEl);
}

// Create buttons for shop
function generateChooseBTN(event, element) {
  const choose = $_cel('div'),
          btnTicket = $_cel('button'),
            iTicket = $_cel('span'),
            textTicket = $_cel('p'),

          btnTransport = $_cel('button'),
            iTransport = $_cel('span'),
            textTransport = $_cel('p');
  
  iTicket.textContent = 'confirmation_number';
  iTicket.classList.add('material-symbols-outlined');

  textTicket.textContent = 'Adicionar ingresso';
  textTicket.classList.add('btn-name');
  
  iTransport.textContent = 'directions_bus';
  iTransport.classList.add('material-symbols-outlined');

  textTransport.textContent = 'Adicionar transporte';
  textTransport.classList.add('btn-name');

  btnTicket.classList.add('btn', 'btn-choose');
  btnTicket.setAttribute('event_id', event.id);
  btnTicket.setAttribute('type', 'tickets');
  btnTicket.onclick = openOptions;
  btnTicket.appendChild(iTicket);
  btnTicket.appendChild(textTicket);

  btnTransport.classList.add('btn', 'btn-choose');
  btnTransport.setAttribute('event_id', event.id);
  btnTransport.setAttribute('type', 'boardings');
  btnTransport.onclick = openOptions;
  btnTransport.appendChild(iTransport);
  btnTransport.appendChild(textTransport);

  choose.classList.add('choose');
  choose.appendChild(btnTicket);
  choose.appendChild(btnTransport);

  if (event?.tickets?.filter(ticket => ticket?.type.toLowerCase() === 'ingresso').length < 1) btnTicket.setAttribute('disabled', '');
  if (event?.tickets?.filter(ticket => ticket?.type.toLowerCase() === 'transporte').length < 1) btnTransport.setAttribute('disabled', '');

  element.appendChild(choose);
}


// Check
function checkSummary(event_id) {
  const ticket = $(`div[event_id="${event_id}"] .summary-tickets`),
        boarding = $(`div[event_id="${event_id}"] .summary-boardings`);

  setTimeout(_ => {
    if (ticket.children[1].children.length > 0) {
      ticket.children[1].classList.remove('disabled');
      ticket.children[1].classList.add('hr');
      
      removeStyle(ticket);
    }
  
    if (boarding.children[1].children.length > 0) {
      boarding.children[1].classList.remove('disabled');
      
      removeStyle(boarding);
    }
  }, 750);

  function removeStyle(element) {
    element.classList.remove('disabled');
    element.style.animation = 'display-enable .75s ease-in';

    setTimeout(_ => element.removeAttribute('style'), 740);
  }
}

export { createOptions, checkSummary } 