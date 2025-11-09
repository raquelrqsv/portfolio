import { $, $_all, $_cel } from '../../../main.js';
import { useLogged } from '../../utils/hooks/user/useUserData.js';
import { useCartListData, useChangeCart, useInsertCart } from '../../utils/hooks/user/useShoppingCart.js';
import { currentTicket, handleBoarding, handleQNT } from './ctrlQnt.js';
import { showAlert, showAlertModal } from '../../utils/hooks/useError.js';
import { handleSummary } from '../../create_elements/shoppPages/createPageElements.js';
import { quantity } from '../../create_elements/shoppPages/modal.js';

const { cartList } = useCartListData();

export function ctrlModal(target) {
    if (target.parentElement.classList.contains('date')) handleDateActive(target.parentElement);
    else if (target.tagName === 'LABEL') handleBoarding(target);
    else if (target.className.includes('add')) handleQNT(target);
    else if (target.className.includes('decrise')) handleQNT(target);
    else if (target.classList.contains('submit')) handleSubmit(target);
}


/* CONTROLLERS */
// add active date
function handleDateActive(element) {
  let act = false;
  const last = {
    date: $(`.container[event_id="${element.parentElement.getAttribute('event_id')}"] .date.selected`),
    tickets: cartList?.filter(item => item.id === $(`.container[event_id="${element.parentElement.getAttribute('event_id')}"] .date.selected`).parentElement.getAttribute('event_id'))[0]
             .tickets?.filter(ticket => ticket.event_date_id === $(`.container[event_id="${element.parentElement.getAttribute('event_id')}"] .date.selected`).getAttribute('date_id'))
  };

  if (!element.classList.contains('active')) {
    last.date.classList.remove('selected');
    element.classList.add('active');
    
  } else last.date.classList.remove('selected');
    
  if (last.tickets.length < 1) act = false;
  else for (let i = 0; i < last.tickets.length; i++) {
    if (last.tickets[i].qnt > 0) {
      act = true;
      break;
    }
  }

  if (!act) last.date.classList.remove('active');
  
  element.classList.add('selected');
  handleTickets(element);
}

function handleTickets(element) {
  $_all('.tickets-content .ticket').forEach(ticket => {
    if (ticket.getAttribute('date_id') === element.getAttribute('date_id')) ticket.classList.remove('disabled');
    else ticket.classList?.add('disabled');
  });
}

async function handleSubmit(element) {
  $('.preloader').classList.add('load');
  const event_id = element.parentElement.parentElement.getAttribute('event_id');
    
  if (useLogged() && quantity !== currentTicket?.qnt) {
    const { status, message } = await useChangeCart(cartList.filter(item => item.id === event_id)[0]);
  
    if (!status) {
      const msn = message?.split(', ');
      showAlert({
        alert: msn[0],
        text: msn[msn.length - 1 || '']
      });
    }
  }
  
  handleSummary();

  $_all(`.container[event_id="${event_id}"] .tickets .date`)?.forEach(date => date.classList?.remove('selected', 'active'));
  $_all(`.container[event_id="${event_id}"] .tickets .ticket`)?.forEach(ticket => ticket.classList?.add('disabled'));
  $(`.container[event_id="${event_id}"]`)?.classList?.add('disabled');
  $(`section.backdrop`).classList.remove('active');
  $('.preloader').classList.remove('load');
}

function createAlert(message) {
  const contentEl = $('.shopping-modal .container'),
          addedEl = $_cel('div'),
            validate = $_cel('div'),
              title = $_cel('h1'),
              btns = $_cel('div'),
                btn = $_cel('button');

  btn.innerHTML = 'Fechar';

  addedEl.classList.add('backdrop', 'active');
  validate.classList.add('validate');
  title.classList.add('title');
  btns.classList.add('btns');
  btn.classList.add('btn', 'error');

  validate.appendChild(title);
  validate.appendChild(btns);
  btns.appendChild(btn);

  addedEl.appendChild(validate);
  contentEl.appendChild(addedEl)
  showAlertModal(message);
}