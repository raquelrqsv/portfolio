import { $ } from '../../../main.js';
import { useEvent } from '../../utils/hooks/useEventData.js';
import { useCartListData } from '../../utils/hooks/user/useShoppingCart.js';
import { handleModalSummary } from './ctrlQnt.js';
import { createElements } from '../../create_elements/shoppPages/createPageElements.js';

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

  quantity = `${cartList?.filter(item => item.id === event_id)[0]?.tickets?.filter(ticket => ticket?.event_id === event_id)[0]?.qnt}`;
  $(`.container[event_id="${event_id}"]`).classList.remove('disabled');
  
  checkActive(event_id);
  handleModalSummary(event_id);
}

function checkActive(event_id) {
  const dates = $(`.container[event_id="${event_id}"] .dates`),
        tickets = cartList.filter(item => item.id === event_id)[0]?.tickets;

  if (dates?.children?.length < 2) dates?.children[0]?.classList.add('active', 'selected');
  else {
    if (tickets.length < 1) dates?.children[0].classList.add('active', 'selected');
    else tickets?.forEach(ticket => {
      [...dates?.children]?.forEach((date, i) => {
        if (date.getAttribute('date_id') === ticket.event_date_id) {
          date.classList.add('active');
          // $(`.tickets-content .ticket[date_id="${date.getAttribute('date_id')}"]`)?.classList?.remove('disabled');
          if (i === dates?.children?.length - 1) date.classList.add('selected');
          if (ticket?.type?.toLowerCase()?.includes('transport') && ticket.qnt > 0) $(`.boarding-points .content[ticket_id="${ticket.id}"]`).classList.remove('disabled');
        }
      });
    });
  }
}