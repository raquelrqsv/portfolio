import { $, $_all } from '../../../main.js';
import { useCartListData } from '../../utils/hooks/user/useShoppingCart.js';
import { useEvent, useShoppData } from '../../utils/hooks/useEventData.js';
import { currentTicket, handleModalSummary } from '../../controls/shopping-cart/ctrlQnt.js';
import { createElements } from './createPageElements.js';

export let quantity = '0';
const { cartList } = useCartListData();

export async function openModal(element) {
  $('.preloader').classList.add('load');
  await createMenu(element.getAttribute('event_id'));
  $('section.backdrop').classList.add('active');
  $('.preloader').classList.remove('load');
}

async function createMenu(event_id) {
  const dates = $(`.container[event_id="${event_id}"] .dates`);

  if (dates.children.length < 1) {
    const { event, tickets } = await useEvent(event_id);
    createElements(event, tickets);
  }

  $(`.container[event_id="${event_id}"]`).classList.remove('disabled');
  quantity = currentTicket?.qnt || cartList?.filter(item => item.id === event_id)[0]?.tickets?.filter(ticket => ticket?.event_id === event_id)[0]?.qnt;
  
  checkActive(event_id);
  handleModalSummary(useShoppData(event_id));
}

function checkActive(event_id) {
  const elements = {
    dates: $_all(`.container[event_id="${event_id}"] .dates .date`),
    tickets: cartList?.filter(item => item.id === event_id)[0].tickets
  };

  elements.dates?.forEach((date, i) => {
    elements.tickets?.forEach(ticket =>
      (ticket.event_date_id === date.getAttribute('date_id') && ticket.qnt > 0) &&
        date.classList.add('active'));

    if (i < 1) {
      date.classList?.add('active', 'selected');
      $_all(`.container[event_id="${event_id}"] .ticket[date_id="${date.getAttribute('date_id')}"]`).forEach(ticket => ticket.classList?.remove('disabled'));
    }
  });


  $_all(`.container[event_id="${event_id}"] .ticket[date_id="${elements.dates[0].getAttribute('date_id')}"]`).forEach(ticket => ticket.classList?.remove('disabled'));
}