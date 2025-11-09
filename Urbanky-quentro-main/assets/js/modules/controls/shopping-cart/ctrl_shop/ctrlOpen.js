import { $, pathname } from '../../../../main.js';
import { clearElement, populateElement } from '../../../create_elements/shoppPages/elements/summary/createExtra.js';
import { changeCurrentTicket, currentTicket } from '../ctrlShop.js';

/* CONTROLLER OPEN */
function open(element) {
  if (element.getAttribute('add')) addOpen(element);
  else if (element.getAttribute('edit')) editOpen(element);
  else summaryOpen(element);
}

function summaryOpen(element) {
  const summary = $(`div[event_id="${element.getAttribute('event_id')}"] .summary-${element.getAttribute('type')}`);

  element.classList.add('active');

  summary.style.animation = 'display-enable .75s ease-in forwards';
  summary.classList.remove('disabled');

  summary.children[1].classList.add('disabled');

  if (element.getAttribute('type') === 'tickets') {
    if (summary.nextSibling.nextSibling.children[1].children.length > 0) {
      summary.children[1].classList.add('hr');
      summary.nextSibling.classList.add('hr');
    }

  } else {
    summary.previousSibling.classList.add('hr');
    summary.previousSibling.previousSibling.children[1].classList.add('hr');

    if (summary.children[1].children.length > 0) {
      summary.children[1].classList.add('disabled');
      summary.children[2].classList.remove('disabled');
      summary.children[3].classList.remove('disabled');

      summary.children[2].style.animation = 'display-enable .75s ease-in forwards';
      summary.children[3].style.animation = 'display-enable .75s ease-in forwards';
    }
  }

  contentOpen(summary.nextSibling);
  setTimeout(_ => {
    summary.removeAttribute('style');

    if (element.getAttribute('type') === 'boardings') {
      if (summary.children[1].children.length > 0) {
        summary.children[2].removeAttribute('style');
        summary.children[3].removeAttribute('style');
      }
    }
  }, 740);
}

function contentOpen(element) {
  element.style.animation = 'display-enable .75s ease-in forwards';
  element.classList.remove('disabled');

  if (element.classList.contains('boardings'))
    if (element.previousSibling.children[1].children.length > 0)
      element?.classList?.add('disabled');

  if (!pathname.includes('carrinho')) $('.container .description').classList?.add('pl');

  setTimeout(_ => element?.removeAttribute('style'), 740);
}

function editOpen(element) {
  $(`.boardings .wrapper .date[id="${element.getAttribute('date_id')}"]`).click();

  const summary = element.parentElement.parentElement.parentElement.parentElement.parentElement,
        boarding = [...summary.nextSibling.children].filter(item => item.classList.contains('active'))[0];

  changeCurrentTicket(
    summary.getAttribute('event_id'),
    [...boarding.children[1].children].reduce(child => child.children[0].children[0].children[0]?.checked && child.children[0].children[0].children[0]).id
  );
  
  [...boarding.parentElement.children].forEach((child, i) => {
    if (i > 1) {
      child.setAttribute('edit', true);
      child.setAttribute('key', element.getAttribute('key'));

      child?.lastElementChild?.lastElementChild?.removeAttribute('add', true);
      child?.lastElementChild?.lastElementChild?.setAttribute('edit', true);
      child?.lastElementChild?.lastElementChild?.setAttribute('key', element.getAttribute('key'));
    }
  });
  
  populateElement(boarding, element.getAttribute('key'));

  summary.nextSibling.style.animation = 'display-enable .75s ease-in forwards';
  summary.nextSibling.classList.remove('disabled');

  summary.children[2].classList.add('disabled');
  summary.children[3].classList.add('disabled');

  setTimeout(_ => summary.nextSibling.removeAttribute('style'), 740);
}

function addOpen(element) {
  const summary = element.parentElement,
  boarding = [...summary.nextSibling.children].filter(item => item.classList.contains('active'))[0];

  clearElement(boarding);
  
  summary.nextSibling.style.animation = 'display-enable .75s ease-in forwards';
  summary.nextSibling.classList.remove('disabled');

  summary.children[2].classList.add('disabled');
  summary.children[3].classList.add('disabled');

  setTimeout(_ => summary.nextSibling.removeAttribute('style'), 740);
}


/* CONTROLLER CLOSE OPTIONS */
function close(element) {
  element.classList.remove('active');
  summaryClose(element);
}

function summaryClose(element) {
  const summary = $(`div[event_id="${element.getAttribute('event_id')}"] .summary-${element.getAttribute('type')}`);

  if (summary.children[1].children.length < 1) summary.style.animation = 'display-disable .75s ease-out forwards';
  else {
    summary.children[1].classList.remove('disabled');

    if (element.getAttribute('type') === 'boardings') {
      if (summary.previousSibling.previousSibling.children[1].children.length < 0) {
        summary.previousSibling.classList.remove('hr');
        summary.previousSibling.previousSibling.children[1].classList.remove('hr');
      }

      summary.children[2].classList.add('disabled');
      summary.children[3].classList.add('disabled');
    }
  }

  contentClose(summary.nextSibling);

  setTimeout(_ => {
    if (element.getAttribute('type') === 'boardings') {
      $(`div[event_id="${element.getAttribute('event_id')}"] .tickets`).classList.remove('hr');
    }

    if (summary.children[1].children.length > 0) summary.children[1].classList.remove('disabled');
    else {
      summary.classList.add('disabled');
      summary.removeAttribute('style');
    }
  }, 740);
}

function contentClose(element) {
  element.style.animation = 'display-disable .75s ease-out forwards';

  if (!pathname.includes('carrinho')) $('.container .description').classList.remove('pl');

  setTimeout(_ => {
    element.classList.add('disabled');
    element.removeAttribute('style');
  }, 740);
}
/* End controller open and close */

export { open, close }