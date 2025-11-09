import { $, pathname } from '../../../../main.js';
import { handleAmount } from '../../../create_elements/shoppPages/elements/createSummary.js';
import { clearElement, createExtra, editExtra } from '../../../create_elements/shoppPages/elements/summary/createExtra.js';
import { showAlert, showAlertBoardingPoint, showValidate } from '../../../utils/hooks/useError.js';
import { useShoppData } from '../../../utils/hooks/useEventData.js';
import { validateFields } from '../../../utils/hooks/useValidations.js';
import { addEventCart, createShopTicket, handleCartEvent, handleCartTicket, useCartListData } from '../../../utils/hooks/user/useShoppingCart.js';
import { cpfValidate, emailValidate, nameValidate, noValidation, telValidate } from '../../../utils/validations.js';
import { changeCurrentTicket, currentTicket } from '../ctrlShop.js';
import { handleSummary } from './ctrlQuantity.js';

const cartList = window.history.state?.cartList ? useCartListData().cartList.filter(({ id }) => id === window.history.state.cartList[0].id) : useCartListData().cartList;
let lastTicketID;

/* CONTROLLER BOARDING POINTS */
// Choose seat
function handleTicket(event) {
  const fieldset = event.target.parentElement.parentElement.parentElement.parentElement,
        ticket_id = event.target.id;

  lastTicketID = currentTicket?.id || ticket_id;

  if (fieldset.parentElement.getAttribute('edit')) {
    changeCurrentTicket(fieldset.getAttribute('event_id'), lastTicketID);

    if (currentTicket) {
      if (currentTicket.id !== ticket_id) {
        lastTicketID = currentTicket.id;

        currentTicket.id = ticket_id;
        currentTicket.title = event.target.parentElement.nextSibling.textContent;
      }
    }
  } else {
    if (!handleCartEvent(fieldset.getAttribute('event_id'))) addEventCart(fieldset.getAttribute('event_id'), ticket_id, 0);
    else if (!handleCartTicket(fieldset.getAttribute('event_id'), ticket_id))
      createShopTicket(
        handleCartEvent(fieldset.getAttribute('event_id'))?.tickets,
        useShoppData(fieldset.getAttribute('event_id')).tickets.filter(({ id }) => id === ticket_id)[0],
        1
      );

      changeCurrentTicket(fieldset.getAttribute('event_id'), ticket_id);
  }

  [...fieldset.children].forEach(field => {
    const input = field.children[0].children[0].children[0];

    if (input.checked) {
      fieldset.nextSibling.id = ticket_id;
      fieldset.nextSibling.removeAttribute('disabled');
      fieldset.nextSibling.lastElementChild.classList.remove('active');

      [...fieldset.nextSibling.children[0].children].forEach((child, i) => {
        if (i > 0) [...child.children]?.filter(li => li.classList.contains('active'))[0]?.classList.remove('active');
        else if ([...child.children].filter(input => input.checked)[0]) {
          [...child.children].filter(input => input.checked)[0].checked = false;

          [...[...fieldset.nextSibling.nextSibling.children].filter(item => item.classList.contains('active'))[0].children[0].children].forEach((item, j) => {
            if (j > 0) item.classList.remove('active');
            else
              for (let k = 0; k < item.children.length; k++) {
                if (k < 1 && [...item.children[k].children].filter(el => el.checked)[0]) [...item.children[k].children].filter(el => el.checked)[0].checked = false;
                else [...item?.children[k]?.children]?.filter(el => el.classList.contains('active'))[0]?.classList?.remove('active');
              }
          });
        }
      });
    }
  });

  currentTicket.event_date_id = $(`.dates#boarding-type[event_id="${fieldset.getAttribute('event_id')}"] .date.active`).id;
  fieldset.parentElement.lastElementChild.id = ticket_id;
  // sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
}

// Boarding_point_id
function handleBoarding(event) {
  const boarding = event.target.parentElement.parentElement.parentElement.parentElement.parentElement,
        current = $(`div .trips-info[boarding_id="${event.target.getAttribute('for')}"]`),
        last = [...current.parentElement.children].filter(item => item.classList.contains('active'))[0],
        label = [...event.target.parentElement.parentElement.children].filter(li => li.classList.contains('active'))[0],
        event_id = current.parentElement.parentElement.getAttribute('event_id'),
        ticket_id = current.parentElement.previousSibling.id;
        
  if (last && last !== current) {
    const labelTrip = [...last.children[0].children[0].children[1].children].filter(item => item.classList.contains('active'))[0];

    last?.classList?.remove('active');
    last?.setAttribute('disabled', '');
    last.children[0]. children[1].classList.remove('active');
    
    if (labelTrip) {
      const input = [...last.children[0].children[0].children[0].children].filter(item => item.checked)[0];

      labelTrip.classList.remove('active');
      input.checked = false;
    }
  }

  current?.classList?.add('active');
  current?.removeAttribute('disabled');

  current.children[0].id = current.parentElement.previousSibling.id;

  if (label) label.classList.remove('active');

  event.target.parentElement.classList.add('active');

  changeCurrentTicket(event_id, ticket_id);
  currentTicket.boarding_point_id = event.target.getAttribute('for');
  currentTicket.trip_id = '';
  
  current?.parentElement?.parentElement?.lastElementChild?.lastElementChild?.setAttribute('disabled', '');
  boarding.lastElementChild.lastElementChild.removeAttribute('disabled');

  if (boarding.getAttribute('edit'))
    [...boarding.lastElementChild.children].forEach((child, i) => {
      if (child.className.includes('field')) child.children[1].value = currentTicket.passengers[boarding.getAttribute('key')][child.children[1].name];
      else if (child.classList.contains('pcd')) child.children[0].children[0].checked = currentTicket.passengers[boarding.getAttribute('key')]['pcd'];
    });
}

// Trip_id
function handleTrip(event) {
  const boarding = event.target.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement.parentElement,
        label = [...event.target.parentElement.parentElement.children].filter(li => li.classList.contains('active'))[0],
        ticket_id = event.target.parentElement.parentElement.parentElement.parentElement.id;

  if (label) label.classList.remove('active');
  event.target.parentElement.classList.add('active');

  changeCurrentTicket(boarding.getAttribute('event_id'), ticket_id);
  currentTicket.trip_id = event.target.getAttribute('for');
}



/* CONTROLLER PASSAGER */
function sendBoaridng(event) {
  const fields = {},
        validations = {
          cpf: cpfValidate,
          email: emailValidate,
          fullName: nameValidate,
          pcd: noValidation,
          phone: telValidate
        };
        
  [...event.target.parentElement.children].forEach(field => {
    if (field?.children[1]?.tagName === 'INPUT') fields[field.children[1].name] = field.children[1];
    else if (field?.children[0]?.children[0]?.tagName === 'INPUT') fields['pcd'] = field.children[0].children[0].checked;
  });
  
  const { valid, name } = validateFields(fields, validations);
  changeCurrentTicket(event.target.parentElement.parentElement.getAttribute('event_id'), event.target.parentElement.id);

  if (currentTicket.boarding_point_id === '') showAlertBoardingPoint({ event_id: currentTicket.event_id, alert: 'Selecione um ponto de Embarque', text: '' });
  else if (!valid) showValidate(fields[name]);
  else {
    const values = {},
          boardings = event.target.parentElement.parentElement.parentElement,
          boarding = event.target.parentElement.parentElement;

    boardings.classList.add('disabled');
    changeCurrentTicket(event.target.parentElement.parentElement.getAttribute('event_id'), event.target.parentElement.id);

    const summary = $(`.summary-boardings[event_id="${currentTicket.event_id}"] .summary-extra`);

    for (const field in fields) values[field] = (fields[field].value || fields[field]);

    if (event.target.getAttribute('edit')) {
      const passenger = currentTicket.passengers[event.target.getAttribute('key')];

      // currentTicket.event_date_id = $(`.dates[event_id="${currentTicket.event_id}"] .date.active`).getAttribute('event_id');

      for (const field in values) passenger[field] = values[field];

      if (currentTicket.id !== lastTicketID) {
        const aux = [...summary.children].filter(item => item.id === lastTicketID);

        if (aux.length === 1) {
          const extra = [...summary.children].filter(item => item.id === currentTicket.id)[0];

          if (!extra) aux[0].id = currentTicket.id;
          else {
            const help = currentTicket.passengers;

            changeCurrentTicket(currentTicket.ticket.event_id, currentTicket.id);
            for (let i = 0; i < help.length; i++) currentTicket.passengers.push(help[i]);
          }
        }
      }
      
      editExtra(event.target);
    }
    
    if (event.target.getAttribute('add')) {
      let add = true;

      clearElement(boarding);

      if (currentTicket.passengers?.filter(passenger => passenger.fullName === values.fullName || passenger.cpf === values.cpf || passenger.email === values.email || passenger.phone === values.phone).length > 0) add = false;

      if (!add) showAlert({ alert: 'Esse passageiro', text: 'já foi adicionado na lista de passageiros para essa comprar!!!' })
      else {
        currentTicket.passengers.push(values);
        createExtra(`${currentTicket.passengers[currentTicket.passengers.length - 1].fullName} - ${currentTicket.passengers[currentTicket.passengers.length - 1].cpf}`, currentTicket.passengers.length - 1);
      }
    }

    [...event.target.parentElement.parentElement.parentElement.children].forEach((child, i) => {
      if (i > 1) {
        child?.removeAttribute('edit');
        child?.removeAttribute('key');

        child?.lastElementChild?.lastElementChild?.setAttribute('add', true);
        child?.lastElementChild?.lastElementChild?.removeAttribute('edit');
        child?.lastElementChild?.lastElementChild?.removeAttribute('key');
      }
    });

    currentTicket.qnt = currentTicket.passengers.length;
    sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));

    handleSummary(handleCartEvent(event.target.parentElement.parentElement.getAttribute('event_id')), 'boarding');
    handleAmount(
      !pathname.includes('carrinho')
        ? handleCartEvent(event.target.parentElement.parentElement.getAttribute('event_id'))?.tickets?.reduce((sum, { price, qnt }) => sum += price * qnt, 0)
        : cartList.reduce((sum, { tickets }) => {
            if (tickets.length > 0) tickets.forEach(({ price, qnt }) => sum += price * qnt);
            return sum;
          }, 0)
    );

    summary.style.animation = 'display-enable .75s ease-in forwards';
    summary.nextSibling.style.animation = 'display-enable .75s ease-in forwards';

    summary.classList.remove('disabled');
    summary.nextSibling.classList.remove('disabled');

    setTimeout(_ => {
      summary.removeAttribute('style');
      summary.nextSibling.removeAttribute('style');
    }, 740);
  }
}

export { handleBoarding, handleTicket, handleTrip, sendBoaridng }