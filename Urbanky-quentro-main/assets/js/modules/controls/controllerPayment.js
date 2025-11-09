import { $, $_all, $_cel, localeString } from '../../main.js';
import { getCardList, useRemoveCard, useSaveCard } from '../utils/hooks/user/useCards.js';
import { useLogged } from '../utils/hooks/user/useUserData.js';
import { validateFields } from '../utils/hooks/useValidations.js';
import { showAlert, showValidate } from '../utils/hooks/useError.js';
import { noValidation } from '../utils/validations.js';
import { createLoadPix, infoCard } from '../create_elements/paymentsPage.js';
import { cardExpiryValidate, cvvValidate, holderValidate, numberValidate } from '../utils/validationsCard.js';
import { getPIX, totalAmount, useGenaratePIX, usePayment } from '../utils/hooks/payments/usePayment.js';
import { useAddition, useCalcDiscount } from '../utils/hooks/payments/useRate.js';

let currentPIX = getPIX(),
    currentCardCredit = {},
    methodPayment,
    paymentLogged = false,
    lastAmount;

const editPaymentLogged = bool => paymentLogged = bool,
      cards = getCardList(),
      discount = _ => $('.discount'),
      pay = _ => $('.payment-method'),

      validadions = {
        cvc: cvvValidate,
        valid_date: cardExpiryValidate,
        card_type: noValidation,
        holder_name: holderValidate,
        card_number: numberValidate
      };

/*
  INDEX
    STEP = pay().children[1].children[0].children[index]
    METHOD-PIX = pay().children[1].children[3].children[1]
    METHOD-CARD = pay().children[1].children[4].children[1]
    FORM-CARD = pay().children[1].children[4].children[1].children[1]
    INTALLMENTS = pay().children[1].children[4].children[1].children[2]
*/

function ctrlPayment(target) {
  if (discount().children[1].contains(target)) calcDiscount();
  else if(pay().contains(target)) {
    if (target.className.includes('btn-')) activeStep(target);
    else if (target.classList.contains('save-card')) openForm();
    else if (target.classList.contains('add-card')) addCard(pay().children[1].children[4].children[1].children[1]);
    else if (target.classList.contains('close')) removeCard(target);
    else if (target.parentElement.classList.contains('back') || target.classList.contains('back')) backStep(target);
    else if (target.tagName === 'LABEL') target.previousElementSibling.focus();
    else if (target.classList.contains('nextpay')) finishPIX();
    else if (target.classList.contains('submit')) handleSubmit('credit');
    else if (target.classList.contains('switch')) handleSwitch(target);
  
    else if (target.classList.contains('continue')) {
      if (!useLogged()) openForm();
      else installmentActive();
    }
  }
}



/* CONTROLLER DISCOUNT */
function couponValid(event) {
  if (event.target.value !== '') event.target.nextElementSibling.removeAttribute('disabled');
  else event.target.nextElementSibling.setAttribute('disabled', '');
}

async function calcDiscount() {
  lastAmount = totalAmount;

  const end = $('.end-summary'),
        amount = window.history.state.events.reduce((sum, event) => sum += useAddition(event.tickets.reduce((total, { price, qnt }) => total += price * qnt, 0), (event?.fee_convenience || 0)), 0);

  end.lastElementChild.children[1].children[0].textContent = useCalcDiscount(amount, discount().children[0].value).toLocaleString('pt-BR', localeString);
  end.lastElementChild.children[2].children[0].textContent = totalAmount.toLocaleString('pt-BR', localeString);
  
  if (lastAmount !== totalAmount && pay().children[1].children[3].classList.contains('active')) {
    if (!$('.pix .btn.nextpay').getAttribute('disabled'))
      $('.pix .btn.nextpay').setAttribute('disabled', '');

    await createPix();
  }
}


/* CONTROLLER STEPS */
function addStep(index) {
  pay().children[1].children[0].children[index].classList.add('active');
  pay().children[1].children[0].children[index].classList.remove('disabled');
}

function removeStep(index) {
  pay().children[1].children[0].children[index].classList.add('disabled');
  pay().children[1].children[0].children[index].classList.remove('active');
}

function activeStep(element) {
  const btn = element.classList[1].replace('btn-', ''),
        method = [...pay().children[1].children].filter(method => method.className.includes(btn))[0];
  
  btn === 'pix' && createPix();
  method.classList.add('active');
  addStep(1);
}

function backStep(element) {
  element = !element.classList.contains('back')
              ? element.parentElement
              : element;
              
  if ($('.card .enabled')) {
    if (pay().children[1].children[4].children[1].children[2].classList.contains('enabled')) {
      pay().children[1].children[4].children[1].children[2].classList.remove('enabled');
      pay().children[1].children[4].children[1].children[2].classList.remove('enabled');
      setTimeout(_ => pay().children[1].children[4].children[1].children[2].children[1].innerHTML = '', 700);
      
    }

    clearForm();
    $('.card .enabled')?.classList?.remove('enabled');
    pay().children[1].children[4].children[1].style.height = '100%';
    removeStep(2);

  } else {
    if (!$('.pix .btn.nextpay').getAttribute('disabled'))
      $('.pix .btn.nextpay').setAttribute('disabled', '');

    element.offsetParent.classList.remove('active');
    removeStep(1);
  }

  if (pay().getBoundingClientRect().y < 0) window.scrollTo(0, (window.pageYOffset - 64) + pay().getBoundingClientRect().y);
}



/* CONTROLLER CREDIT-CARD */
// Controler FORM
function openForm() {
  pay().children[1].children[4].children[1].children[1].classList.add('enabled');
  $('.method.active .card').style.height = `${pay().children[1].children[4].children[1].children[1].offsetHeight}px`;
}

function clearForm() {
  for (let i = 0; i < pay().children[1].children[4].children[1].children[1].children.length - 2; i++)
    pay().children[1].children[4].children[1].children[1].children[i].children[0].value = '';
}

function checkSwitch(event) {
  if (useLogged()) {
    if (event.target.value.length > 1) $('.form-card .fields .switch').classList.remove('disabled');
    else $('.form-card .fields .switch').classList.add('disabled');
  }
}

function handleSwitch(element) {
  if (!element.classList.contains('active')) element.classList.add('active');
  else element.classList.remove('active');
}


// Add credit-card
async function addCard(form) {
  const fields = {
    card_number: form.children[0].children[0],
    holder_name: form.children[1].children[0],
    valid_date: form.children[2].children[0],
    cvc: form.children[3].children[0],
    card_type: [...$_all('input[name="card_type"]')].filter(item => item.checked)[0]
  },

  { valid, name } = validateFields(fields, validadions);

  if (!valid) showValidate(fields[name]);
  else {
    const sw = $('.form-card .fields .switch'),
          contentEl = $('fieldset.choice-card');

    for (const field in fields) currentCardCredit[field] = fields[field].value?.toUpperCase();
    
    if (useLogged()) {
      if (sw.classList.contains('active')) {
        const { status, message } = await useSaveCard({ data: currentCardCredit });
  
        if (!status) {
          const msn = message?.split(', ');
          showAlert({ alert: msn[0], text: (msn[1] || '') });
  
        } else {
          // currentCardCredit = cards.filter(item => item.card_number === currentCardCredit.card_number)[0];
          // console.log(currentCardCredit)
  
          infoCard(contentEl, currentCardCredit);
          $(`.saved-card[id="${currentCardCredit.id}"] .radio input`).checked = true;
          clearForm();
          cards.length > 0 && $('.btn.continue').removeAttribute('disabled');
          showAlert({ alert: message, text: '' });
        }
      }
    }

    installmentActive();
  }
}

async function removeCard(element) {
  const { status, message } = await useRemoveCard(cards.filter(card => card.id === element.parentElement.id)[0]);

  if (!status) {
    const msn = message.split(', ');
    showAlert({ alert: msn[0], text: (msn[1] || '') });

  } else {
    element.parentElement.remove();
    cards.length < 1 && $('.btn.continue').setAttribute('disabled', '');
    showAlert({ alert: 'Cartão', text: 'removido com segurança' });
  }
}


// Controller installments
function installmentActive() {
  generateInstallments();
  $('.card .installments').classList.add('enabled');
  addStep(2);
}

function generateInstallments() {
  const contentEl = $('.installments fieldset'),
        events = window.history.state.events;
  
  for (
    let i = 1;

    i <= events.reduce((sum, event, j) => {
      sum += parseInt(event.installments);
      if (j > 1 && sum > 6) sum = 6;
      return sum;
    }, 0);

    i++
  ) {
    const addedEl = $_cel('div'),
            radio = $_cel('div'),
              input = $_cel('input'),
              span = $_cel('span'),

            label = $_cel('label'),
              value = $_cel('span'),

            amount = $_cel('span');

    input.id = `${i}`;
    input.name = 'installment';
    input.type = 'radio';

    i < 2 && (input.checked = true);

    label.setAttribute('for', `${i}`);
    label.innerHTML = `${i} ${i < 2 ? 'parcela' : 'parcelas'} `;

    value.innerHTML = (totalAmount / i).toLocaleString('pt-BR', localeString);

    amount.innerHTML = totalAmount.toLocaleString('pt-BR', localeString);

    addedEl.classList.add('installment');
    radio.classList.add('radio');
    radio.classList.add('radio');

    contentEl.appendChild(addedEl);

    addedEl.appendChild(radio);
    addedEl.appendChild(label);
    addedEl.appendChild(amount);

    radio.appendChild(input);
    radio.appendChild(span);

    label.appendChild(value);
  }

  if (contentEl.parentElement.offsetHeight < pay().children[1].children[4].children[1].offsetHeight) contentEl.style.height = `${contentEl.offsetHeight + addValue()}px`;
  else pay().children[1].children[4].children[1].style.height = `${pay().children[1].children[4].children[1].offsetHeight + addValue()}px`
}

function addValue() {
  const result = pay().children[1].children[4].children[1].offsetHeight - pay().children[1].children[4].children[1].children[2].offsetHeight;
  if (pay().children[1].children[4].children[1].children[2].offsetHeight > pay().children[1].children[4].children[1].offsetHeight) return -result
  else return result;
}



/* CONTROLLER PAYMENT */
// Ussing PIX
async function createPix() {
  if (checkLogged()) {
    let next = true, msn = '';
    const qrc = $('.qrcode');
  
    if (Object.keys(currentPIX).length < 1 || Date.parse(currentPIX?.pix_expiration_date_time) <= Date.parse(new Date())) {
      if(!qrc.children[0].classList?.contains('loadQRC')) {
        qrc.innerHTML = '';
        createLoadPix();
      }
  
      const { status, message } = await useGenaratePIX();
  
      currentPIX = getPIX();
      msn = message?.split(', ');
  
      if (!status) {
        next = status;
        showAlert({ alert: (msn[0] || msn), text: (msn[1] || '') });
  
      } else {
        methodPayment = 'pix';
        const voucher = await createVoucher();
        next = voucher.status;
        msn = voucher.message?.split(', ');
      }
    }
  
    if (!next) {
      sessionStorage.removeItem('pix');
      showAlert({ alert: msn[0], text: (msn[1] || '') });

    } else {
      qrc.innerHTML = '';
      $('.method.pix .area-pix').children[0].children[0].textContent = totalAmount.toLocaleString('pt-br', localeString);
    
      new QRCode(qrc, {
        text: currentPIX.payment_method.qr_code.emv,
        width: 190,
        height: 190,
        colorDark : "#030303",
        colorLight : "#F5F5F5",
        correctLevel : QRCode.CorrectLevel.H
      });
    
      $('.method.pix .area-pix').lastElementChild.removeAttribute('disabled');
      setTimeout(_ => $('.pix .btn.nextpay').removeAttribute('disabled'), 40000);
    }
  }
}

function copyQRC() {
  navigator.clipboard.writeText(`${$('.qrcode').title}`)
    .then(_ => showAlert({ alert: '', text: 'Pix copiado com sucesso!' }));
}

function finishPIX() {
  sessionStorage.removeItem('pix');
  window.location.replace('./parabens.html?type=voucher');
}


// Using credit-card
async function handleSubmit() {
  methodPayment = 'credit';
  currentCardCredit = Object.keys(currentCardCredit).length < 1
                        ? cards.filter(card => card.id === [...$('.card .choice-card').children].filter(field => field?.children[0]?.children[0]?.checked)[0].id)[0]
                        : currentCardCredit;

  currentCardCredit.installments = [...$_all('.installments .installment input')].filter(input => input.checked)[0].id
  checkLogged() && await createVoucher();
}


// Check-in logged
function checkLogged() {
  if (useLogged()) return true;
  else {
    paymentLogged = true;
    $('nav .form-register').classList.add('active');
    $('nav .form-login').classList.remove('active');
    $('nav .account').click();

    return false;
  }
}


// Create Voucher
async function createVoucher() {
  methodPayment === 'credit' && $('.preloader').classList.add('load');

  const events = window.history.state.events,
        { status, message } = await usePayment(events, currentCardCredit, methodPayment),
        msn = message.split(', ');

  if (!status) showAlert({ alert: msn[0], text: (msn[1] || '') });
  else if (methodPayment === 'credit') window.location.replace('./parabens.html?type=voucher');

  $('.preloader').classList?.remove('load');
  return { status: status, message: message };
}



/* CONTROLLER HEIGHT */
function settingAddHeight() {
  const summary = $('.container .summary'),
        paymentMethod = summary.nextElementSibling,
        pixHeight = $('.choice .method .pix').offsetHeight,
        cardsHeight = $('.choice .method .card').offsetHeight;
        
  if (pixHeight < cardsHeight) paymentMethod.style.height = paymentMethod.offsetHeight + $('.choice .method .card .saved-card').offsetHeight + 'px';
        
  if (summary.offsetHeight > paymentMethod.offsetHeight) paymentMethod.style.height = summary.offsetHeight + 'px';
  else summary.style.height = paymentMethod.offsetHeight + 'px';
}

function settingDelHeight() {
  const summary = $('.container .summary'),
        paymentMethod = summary.nextElementSibling,
        pixHeight = $('.choice .method .pix').offsetHeight,
        cardsHeight = $('.choice .method .card').offsetHeight;
        
  if (pixHeight < cardsHeight) paymentMethod.style.height = paymentMethod.offsetHeight - $('.choice .method .card .saved-card').offsetHeight + 'px';
        
  if (summary.offsetHeight > paymentMethod.offsetHeight) paymentMethod.style.height = summary.offsetHeight + 'px';
  else summary.style.height = paymentMethod.offsetHeight + 'px';
}



/* EXPORT MODULES */
export {
  currentCardCredit,
  methodPayment,
  paymentLogged,

  checkSwitch,
  copyQRC,
  couponValid,
  ctrlPayment,
  editPaymentLogged
}