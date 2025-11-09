import { useEvent, useShoppData } from '../useEventData.js';
import { useUserData } from './useUserData.js';
import { cartData, delCart, insertCart } from '../../../services/user/shoppingCartData.js';
import { addUserAttribute } from '../../changeObjAttribute.js';
import { $, pathname } from '../../../../main.js';
import { validID, validTicket } from '../../validateIDS.js';

const cartList = JSON.parse(sessionStorage.getItem('shoppingCart')) || [],
      noTickets = JSON.parse(sessionStorage.getItem('noTickets')) || [],
      handleCartEvent = event_id => cartList?.filter(event => event.id === event_id)[0],
      handleCartTicket = (event_id, ticket_id) => handleCartEvent(event_id)?.tickets?.filter(ticket => ticket.id === ticket_id)[0],
      useCartListData = () => ({ cartList: cartList }),
      useNoTickets = () => ({ noTickets: noTickets });

async function setCart(data) {
  const { event, tickets } = await useEvent(data.event_id);
  let create = true;
        
  for (let i = 0; i < cartList.length; i++)
    if (data.event_id === cartList[i].id) {
      create = false;
      break;
    }

  if (create) {
    createShopEvent(event);

    if (data.ticket_id === '') noTickets.push(cartList.filter(item => item.id === data.event_id));
    else if (validTicket(data.event_id, data.ticket_id)) createShopTicket(handleCartEvent(event.id).tickets, tickets.filter(({ id }) => id === data.ticket_id)[0], data.quantidade);

  } else {
    for (let i = 0; i < cartList.length; i++) 
      if (cartList[i].id === data.event_id && validTicket(data.event_id, data.ticket_id)) {
        createShopTicket(cartList[i].tickets, tickets.filter(ticket => ticket.id === data.ticket_id)[0], data.quantidade);
        break;
      }
  }

  sessionStorage.setItem('shoppingCart', JSON.stringify(cartList));
  sessionStorage.setItem('noTickets', JSON.stringify(noTickets));
}

function addEventCart(event_id, ticket_id, qnt) {
  const event = useShoppData(event_id);

  createShopEvent(event);
  createShopTicket(
    handleCartEvent(event.id).tickets,
    event.tickets.filter(ticket => ticket.id === ticket_id)[0],
    qnt
  );

  if (!pathname.includes('carrinho')) {
    $('nav .cart').classList.add('active');
    $('nav .cart').children[0].innerHTML = cartList.length;
  }
}

function createShopEvent(event) {
  cartList.push({
    id: event.id,
    event_name: event.event_name,
    pictures: event.pictures,
    installments: event.installments || 1,
    fee_convenience: event?.fee_convenience || 1,
    tickets: []
  });
}

function createShopTicket(tickets, ticket, qnt) {
  tickets.push({
    id: ticket.id,
    boarding_point_id: '',
    event_id: ticket.event_id,
    event_date_id: ticket.event_date_id,
    passengers: [],
    pcd: false,
    position: ticket.position,
    price: ticket.price,
    stage: ticket.stage,
    qnt: (qnt?.value || qnt) || '0',
    title: ticket.title,
    trip_id: '',
    type: ticket.type
  });
}

async function useInsertCart(obj) {
  addUserAttribute(obj);

  const { status, message } = await insertCart(obj);
  return { status: status, message: message };
}

async function useGetCartList() {
  const { data, status, message } = await cartData(useUserData());

  if (status)
    for (let i = 0; i < data.length; i++)
      if (validID(data[i].event_id))
        await setCart(data[i]);

  return { status: status, message: message };
}

async function useDeletCart(obj) {
  addUserAttribute(obj);
  const { status, message } = await delCart(obj);
  return { status: status, message: message };
}

async function useChangeCart(event) {
  let status = true, message = '';

  if (noTickets.filter(item => item.id === event.id)[0]) {

    const delItem = await useDeletCart({
      data: [{
        event_id: event.id,
        ticket_id: ''
      }]
    });

    status = delItem.status;
    message = delItem.message;

    if (status) {
      noTickets.splice(noTickets.map(item => item.id).indexOf(event.id), 1);
      sessionStorage.setItem('noTickets', JSON.stringify(noTickets));
    }
  }

  if (status) {
    const addCart = await useInsertCart({
      data:
        event?.tickets?.map(ticket => {
          if (ticket.qnt > 0)
            return {
              ticket_id: ticket.id,
              quantidade: ticket.qnt,
              event_id: ticket.event_id
            }
        })
    });

    status = addCart.status;
    message = addCart.message;
  }
  
  return { status: status, message: message };
}

export {
  addEventCart,
  createShopEvent,
  createShopTicket,
  handleCartEvent,
  handleCartTicket,
  useCartListData,
  useNoTickets,
  useDeletCart,
  useChangeCart,
  useGetCartList,
  useInsertCart
}