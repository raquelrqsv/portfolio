import { $, $_cel, localeString } from '../../../../main.js';
import { openOptions } from '../../../controls/shopping-cart/ctrlShop.js';

// Create the voucher summary
function createSummaryTickets(data, event_id, element) {
  const summaryTickets = $_cel('div'),
          icon = $_cel('div'),
            span = $_cel('span'),
            p = $_cel('p'),

          products = $_cel('div');

  summaryTickets.setAttribute('event_id', event_id);
  summaryTickets.appendChild(icon);
  summaryTickets.appendChild(products);

  icon.classList.add('icon');
  icon.appendChild(span);
  icon.appendChild(p);

  span.classList.add('material-symbols-outlined');

  products.classList.add('summary-products');

  if (data.type.toLowerCase() !== 'transporte') {
    summaryTickets.classList.add('summary-tickets', 'disabled');
    icon.id = 'ticket-type';
    span.textContent = 'confirmation_number';
    p.textContent = 'Ingresso';
    
  } else {
    const extra = $_cel('div'),
          btn = $_cel('button'),
            ico = span.cloneNode(true),
            text = p.cloneNode(true);

    summaryTickets.classList.add('summary-boardings', 'disabled');
    summaryTickets.appendChild(extra);
    summaryTickets.appendChild(btn);

    icon.id = 'boarding-type';
    span.textContent = 'directions_bus';
    p.textContent = 'Transporte';

    extra.classList.add('summary-extra', 'disabled');

    btn.classList.add('btn', 'add-extra', 'disabled');
    btn.setAttribute('event_id', event_id);
    btn.setAttribute('add', true);
    btn.onclick = openOptions;
    btn.appendChild(ico);
    btn.appendChild(text);

    ico.textContent = 'person_add';
    text.textContent = 'Adicionar passageiro';
  }

  element.appendChild(summaryTickets);
}


function handleAmount(value) {
  const amount = $('.container .summary .amount');
  amount.children[0].children[0].textContent = (value || 0).toLocaleString('pt-BR', localeString);

  if (value > 0) amount.parentElement.nextElementSibling?.removeAttribute('disabled');
  else amount.parentElement.nextElementSibling?.setAttribute('disabled', '');
}

export { createSummaryTickets, handleAmount }