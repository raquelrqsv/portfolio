import { useEventsData } from '../utils/hooks/useEventData.js';
import { useCalcDiscont } from '../utils/hooks/payments/useCoupon.js';

import { $, $_all, $_cel, localeString } from '../../main.js';

import { useAddition, useCalcRate } from '../utils/hooks/payments/useRate.js';
import { getCardList, useGetCards } from '../utils/hooks/user/useCards.js';
import { cardFlags } from '../utils/cardFlags.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';
import { showAlert } from '../utils/hooks/useError.js';
import { checkSwitch, copyQRC, couponValid } from '../controls/controllerPayment.js';
import { setAmount, totalAmount, useGetCoupon } from '../utils/hooks/payments/usePayment.js';
import { currentDate } from '../utils/getDate.js';

export function paymentsPage() {
  const coupon = $('.discount .coupon'),
        cvv = $('.form-card .fields #cvv');

  coupon.onkeydown = couponValid;
  cvv.onkeydown = checkSwitch;

  createSummary(window.history.state.events);
  editMethod(window.history.state.events);
  settingHeight();
}

async function createSummary(events) {
  const contentEl = $('.summary .wrapper'),
        total = { amount: 0, rate: 0 },
        tickets = [];

  for (let i = 0; i < events.length; i++) {
    await useGetCoupon(events[i].id);
    
    let amount = 0, dates = [];
    const addedEl = $_cel('div'),
            image = $_cel('div'),

            details = $_cel('div'),
              name = $_cel('h3'),

              info = $_cel('div'),

            values = $_cel('div'),
              rate = $_cel('p'),
              value = $_cel('p'),
              
          hr = $_cel('hr');
          
    image.style.backgroundImage = `url("${events[i]?.pictures?.site_slide_responsive || events[i]?.pictures?.banner}")`;
    name.innerHTML = events[i].event_name;

    addedEl.classList.add('ticket');
    image.classList.add('image');
    details.classList.add('details');
    name.classList.add('name');
    info.classList.add('info');
    values.classList.add('values');
    rate.classList.add('rate');
    value.classList.add('value');

    contentEl.appendChild(addedEl);
    contentEl.appendChild(hr);
    
    addedEl.appendChild(image);
    addedEl.appendChild(details);
    addedEl.appendChild(values);

    details.appendChild(name);
    details.appendChild(info);

    values.appendChild(rate);
    values.appendChild(value);
    
    events[i]?.tickets?.forEach(ticket => {
      const position = (ticket?.title || ticket.position.split('-')[0]),
            place = $_cel('div'),
              span = $_cel('span'),
              type = $_cel('p'),

            price = $_cel('div'),
              quantity = $_cel('p'),
              valueTicket = $_cel('p');
              
      if (dates.indexOf(ticket?.event_date_id) < 0) {
        if ($(`.info .date[date_id="${ticket?.event_date_id}"]`)) {
          $(`.info .date[date_id="${ticket?.event_date_id}"]`).parentElement.appendChild(place);
          $(`.info .date[date_id="${ticket?.event_date_id}"]`).parentElement.appendChild(price);

        } else {
          const dateEl = $_cel('span'),
                fullDate = useEventsData().events.filter(item => item.id === events[i].id)[0]?.event_date.filter(date => date.id === ticket?.event_date_id)[0];
          
          dateEl.classList.add('date');
          dateEl.setAttribute('date_id', fullDate?.id);
          dateEl.innerHTML = fullDate?.begin_date?.substr(0, 10);
  
          info.appendChild(dateEl);
  
          info.appendChild(place);
          info.appendChild(price);
        }
      }

      amount += ticket.price * ticket.qnt;
          
      span.innerHTML = 'confirmation_number';
      type.innerHTML = `${ticket?.type.toUpperCase()} - ${position[0]?.toUpperCase()}${position?.substr(1)}`;
      quantity.innerHTML = `QNT: ${ticket?.qnt}`;
      valueTicket.innerHTML = ticket?.price.toLocaleString('pt-br', localeString);

      place.classList.add('place');
      span.classList.add('material-symbols-outlined');
      type.classList.add('type');
      price.classList.add('price');
      quantity.classList.add('quantity');
      valueTicket.classList.add('value');

      place.appendChild(span);
      place.appendChild(type);

      price.appendChild(quantity);
      price.appendChild(valueTicket);

      tickets.push(ticket);
    });

    total.amount += useAddition(amount, (events[i]?.fee_convenience || 1));
    total.rate += useCalcRate(amount, (events[i]?.fee_convenience || 1));

    rate.innerHTML = `(+ ${useCalcRate(amount).toLocaleString('pt-br', localeString)} de taxa)`;
    value.innerHTML = useAddition(amount).toLocaleString('pt-br', localeString);
  }
  
  amountSummary(total);
}

function amountSummary(values) {
  const end = $('.end-summary'),

        rate = {
          element: end.lastElementChild.children[0].children[0],
          value: values.rate
        },

        amount = {
          element: end.lastElementChild.children[2].children[0],
          value: values.amount
        };

  rate.element.innerHTML = rate.value.toLocaleString('pt-br', localeString);
  amount.element.innerHTML = amount.value.toLocaleString('pt-br', localeString);

  setAmount(values.amount);
}

function editMethod() {
  createLoadPix();
  
  // Loading credit cards
  if (useLogged()) creditCards();
  else {
    [...$('.form-card').children].forEach(field => field.children[0]?.classList?.contains('switch') && field.remove());
    $('.form-card .add-card').innerHTML = 'Continuar';
    $('.btn.save-card').setAttribute('disabled', '');
  }

  $('.pix .favored').children[1].children[0].textContent = currentDate().date;
  // $('.pix .favored').children[1].children[1].textContent = currentDate().time;

  $('.pix .copy').onclick = copyQRC;
}

export function createLoadPix() {
  const loadQRC = $_cel('div'),
        generate = $_cel('h2'),
        lines = $_cel('div'),
          line = $_cel('div');

  $('.qrcode').appendChild(loadQRC);

  loadQRC.classList.add('loadQRC');
  loadQRC.appendChild(generate);
  loadQRC.appendChild(lines);

  lines.classList.add('lines');
  lines.appendChild(line);
  
  generate.classList.add('generate');
  generate.textContent = 'U';
  
  line.classList.add('line');
}

async function creditCards() {
  const { status, message } = await useGetCards();

  if (status) addCards(getCardList());
  else {
    const msn = message.split(', ');
    showAlert({ alert: msn[0], text: msn[1] || '' });
  }
}

function addCards(list) {
  const btnCont = $('.method.card .btn.continue');

  if (list.length < 1) btnCont.setAttribute('disabled', '');
  else list.forEach((card, i) => {
    infoCard($('fieldset.choice-card'), card);
    i === list.length - 1 && ($('input[name="card"]').checked = true);
  });
}

export function infoCard(contentEl, card) {
  const scheme = cardFlags(card.card_number),
        addedEl = $_cel('div'),
          radio = $_cel('div'),
            input = $_cel('input'),
            span = $_cel('span'),

          flag = $_cel('div'),
          infoCard = $_cel('div'),
            functionCard = $_cel('p'),
            number = $_cel('p'),

          close = $_cel('i');

  addedEl.id = `${card.id}`;
  input.id = `${card.id}`;
  input.name = 'card';
  input.type = 'radio';
  
  functionCard.innerHTML = card.card_type;
  number.innerHTML = `**** **** **** ${card.card_number.substr(card.card_number.toString().length - 4)}`;
  flag.innerHTML = flagInnierHTML(scheme);

  addedEl.classList.add('saved-card');
  radio.classList.add('radio');
  flag.classList.add('flag', scheme);
  infoCard.classList.add('info-card');
  functionCard.classList.add('function');
  number.classList.add('number');
  close.classList.add('fa-solid', 'fa-xmark', 'close');
  
  contentEl.insertBefore(addedEl, contentEl.lastElementChild);

  addedEl.appendChild(radio);
  addedEl.appendChild(flag);
  addedEl.appendChild(infoCard);
  addedEl.appendChild(close);

  radio.appendChild(input);
  radio.appendChild(span);

  infoCard.appendChild(functionCard);
  infoCard.appendChild(number);

  flag?.classList?.remove('false');
}

function flagInnierHTML(scheme) {
  let aux;

  switch (scheme) {
    case scheme = 'amex':
      return aux = `<img src="./assets/img/logos/cards-flags/amex-logo.svg" alt="American Express">`;

    case scheme = 'diners':
      return aux = `<img src="./assets/img/logos/cards-flags/diners_horizontal-logo.svg" alt="Diners Club">`;

    case scheme = 'discover':
      return aux = `<img src="./assets/img/logos/cards-flags/discover-logo.svg" alt="discover">`;

    case scheme = 'elo':
      return aux = `<img src="./assets/img/logos/cards-flags/elo-logo.svg" alt="Elo">`;

    case scheme = 'hipercard':
      return aux = `<img src="./assets/img/logos/cards-flags/hipercard-logo.svg" alt="Hipercard">`;

    case scheme = 'jcb':
      return aux = `<img src="./assets/img/logos/cards-flags/jcb-logo.svg" alt="JCB">`;

    case scheme = 'mastercard':
      return aux = `<img src="./assets/img/logos/cards-flags/mastercard-logo.svg" alt="Mastercard">`;

    case scheme = 'visa':
      return aux = `<img src="./assets/img/logos/cards-flags/visa_white-logo.svg" alt="Visa">`;

    default:
      return aux = 'outro';
  }
}

function settingHeight() {
  const summary = $('.container .summary'),
        paymentMethod = summary.nextElementSibling,
        pix = $('.method.pix .pix'),
        cards = $('.method .card');

  if (pix.offsetHeight > cards.offsetHeight) paymentMethod.style.height = `${paymentMethod.offsetHeight + pix.offsetHeight}px`;
  else paymentMethod.style.height = `${paymentMethod.offsetHeight + cards.offsetHeight}px`;

  if (window.innerWidth > 784) {
    if (summary.offsetHeight > paymentMethod.offsetHeight) paymentMethod.style.height = `${summary.offsetHeight}px`;
    else summary.style.height = `${paymentMethod.offsetHeight}px`;
  }
}