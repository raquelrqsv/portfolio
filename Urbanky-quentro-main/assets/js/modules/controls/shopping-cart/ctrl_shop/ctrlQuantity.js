import { $, $_cel, localeString, pathname } from '../../../../main.js';
import { useCalcRate } from '../../../utils/hooks/payments/useRate.js';
import { useShoppData } from '../../../utils/hooks/useEventData.js';
import { addEventCart, createShopTicket, handleCartEvent, useCartListData } from '../../../utils/hooks/user/useShoppingCart.js';
import { changeCurrentTicket, currentTicket } from '../ctrlShop.js';

const { cartList } = useCartListData();


/* CONTROLLER QUANTITY */
function handleQNT(element) {
  const event_id = element.parentElement.getAttribute('event_id'),
        ticket_id = element.parentElement.parentElement.id,
        eventCart = cartList.filter(item => item.id === event_id)[0],
        qnt = element.nextSibling || element.previousSibling

  qnt.value = element.classList.contains('add')
    ? qnt.value < 6 ? (qnt.value * 1) + 1 : 6
    : qnt.value > 0 ? qnt.value - 1 : 0;

  if (!eventCart && parseInt(qnt.value) > 0) addEventCart(event_id, ticket_id, qnt);
  else {
    changeCurrentTicket(event_id, ticket_id);

    if (currentTicket) currentTicket.qnt = `${qnt.value}`;
    else
      createShopTicket(
        eventCart.tickets,
        useShoppData(event_id).tickets.filter(ticket => ticket.id === ticket_id)[0],
        qnt
      );
  }

  changeCurrentTicket(event_id, ticket_id);
  sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
}


/* CONTROLLER SUMMARY */
function handleSummary(event, typeElement) {
  let quantity = { boarding: 0, ticket: 0 }, amount = { boarding: 0, ticket: 0 };
  const products = $('.summary .products'),
        rates = products.nextElementSibling;

  event?.tickets?.filter(item => (item.type.toLowerCase() === 'transporte' ? 'boarding' : 'ticket') === typeElement)?.forEach(ticket => {
    let add = true;
    const type = ticket.type.toLowerCase().includes('transporte') ? 'boarding' : 'ticket',
          summary = $(`div[event_id="${event.id}"] .summary-${type}s .summary-products`),

          innerText = quantity =>  `(<span class="quantity">${quantity}</span>) ${(ticket?.title || ticket.position.substr(0, 8))} - ${(pathname.includes('carrinho') ? products : $('.container .content')).offsetWidth < 320
                                                                                                                                       ? event.event_name.substr(0, 18) + '...'
                                                                                                                                       : event.event_name}`;

    if (ticket.type.toLowerCase().includes('transporte')) {
      quantity[type] += parseInt(ticket.qnt);
      amount[type] += ticket.price * ticket.qnt;

    } else {
      quantity[type] += parseInt(ticket.qnt);
      amount[type] += ticket.price * ticket.qnt;
    }

    if (quantity[type] < 1) {
      add = false;

        elementChild(summary, ticket)?.remove();
        elementChild(products, ticket)?.remove();
        elementChild(rates, ticket)?.remove();

    } else {
      if (elementChild(products, ticket)) {
        add = false;

        elementChild(summary, ticket).children[0].innerHTML = innerText(quantity[type]);
        elementChild(summary, ticket).children[1].textContent = amount[type].toLocaleString('pt-BR', localeString);

        elementChild(products, ticket).children[0].innerHTML = innerText(quantity[type]);
        elementChild(products, ticket).children[1].textContent = amount[type].toLocaleString('pt-BR', localeString);

        elementChild(rates, ticket).children[0].innerHTML = innerText(quantity[type]);
        elementChild(rates, ticket).children[1].textContent = useCalcRate(amount[type], event.fee_convenience).toLocaleString('pt-BR', localeString);
      }
    }
  
    if ((type === 'boarding' && ticket.boarding_point_id !== '' && add) || (type !== 'boarding' && add)) {
      const infoProd = $_cel('div'),
              nameProd = $_cel('p'),
              valueProd = $_cel('p'),

            infoRate = $_cel('div'),
              nameRate = $_cel('p'),
              valueRate = $_cel('p');

      infoProd.setAttribute('event_id', ticket.event_id);
      infoProd.setAttribute('type', type);

      infoRate.setAttribute('event_id', ticket.event_id);
      infoRate.setAttribute('type', type);

      nameProd.innerHTML = innerText(quantity[type]);
      nameRate.innerHTML = innerText(quantity[type]);

      valueProd.innerHTML = amount[type].toLocaleString('pt-BR', localeString);
      valueRate.textContent = useCalcRate(amount[type], event.fee_convenience).toLocaleString('pt-BR', localeString);

      infoProd.classList.add('product-info');
      nameProd.classList.add('text');
      valueProd.classList.add('value');

      infoRate.classList.add('rate-info');
      nameRate.classList.add('text');
      valueRate.classList.add('value');

      products.appendChild(infoProd);
      infoProd.appendChild(nameProd);
      infoProd.appendChild(valueProd);

      rates.appendChild(infoRate);
      infoRate.appendChild(nameRate);
      infoRate.appendChild(valueRate);

      const clone = infoProd.cloneNode(true);
      clone.classList.add('disabled');
      
      summary.appendChild(clone);
    }
  });

  if (!pathname.includes('carrinho') && products.children.length < 2) $('.summary .description .info')?.classList?.add('disabled');
  else {
    $('.summary .description .info')?.classList?.remove('disabled');
    [...products.children].forEach((child, i) => (i > 0 && i < products.children.length - 1) && child.classList.add('hr'));
    [...rates.children].forEach((child, i) => (i > 0 && i < rates.children.length - 1) && child.classList.add('hr'));
  }
}

function elementChild(element, ticket) {
  return [...element?.children]?.filter(child => (child?.getAttribute('event_id') === ticket.event_id && child?.getAttribute('type') === (ticket.type.toLowerCase().includes('transporte') ? 'boarding' : 'ticket')))[0];
}


export { handleSummary, handleQNT }