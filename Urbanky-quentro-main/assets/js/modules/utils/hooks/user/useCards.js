import { deleteCreditCard, myCreditCards, saveCreditCard } from '../../../services/user/creditCardsData.js';
import { useLogged, useUserData } from './useUserData.js';

const cardList = JSON.parse(sessionStorage.getItem('cardList')) || [],

      setCardList = newCard => {
        let add = true, message = 'Cartão adicionado com sucesso!!!';

        if (cardList.length > 0) {
          for (let i = 0; i < cardList.length; i++) {
            if (cardList[i].id !== newCard.id) add = true;
            else {
              message = 'Esse cartão já foi adicionado anteriormente!!!';
              add = false;
              break;
            }
          }
        }

        add && cardList.push(newCard);
        sessionStorage.setItem('cardList', JSON.stringify(cardList));
        return { status: add, message: message };
      },

      getCardList = () => cardList;

async function useGetCards() {
  const { data, status, message } = await myCreditCards(useUserData());
  data?.forEach(item => setCardList(item));
  return { status: status, message: message };
}

function useAddCard(card) {
  card.id = cardList.length > 0 ? `${cardList[cardList.length - 1].id + 1}` : '0';
  card.card_number = card.card_number.replace(/\D/g, '');
  return setCardList(card);
}

async function useSaveCard(obj) {
  let status, message;

  obj.access_token = useUserData().access_token;
  obj.data.id = cardList.length > 0 ? `${cardList[cardList.length - 1].id + 1}` : '0';
  obj.data.user_id = useUserData().user_id;

  obj.data = JSON.stringify(obj.data);

  const valid = await saveCreditCard(obj);
  
  if (!valid.status) {
    status = valid.status;
    message = valid.message;

  } else {
    const get = await useGetCards();
    
    status = get.status;

    if (!status) message = get.message;
    else message = 'Cartão adicionado com sucesso!!!';
  }

  return { status: status, message: message };
}

async function useRemoveCard(card) {
  let status = false, message = '';

  if (useLogged()) {
    const obj = { data: {} };

    for (const field in card) 
      if(field !== 'createdAt' && field !== 'updatedAt') obj.data[field] = card[field];

    obj.access_token = useUserData().access_token;
    obj.data = JSON.stringify(obj.data);

    const del = await deleteCreditCard(obj);

    status = del.status;
    message = del.message;
  }

  if (status) {
    cardList.splice(cardList.map(card => card.id).indexOf(card.id), 1);
    sessionStorage.setItem('cardList', JSON.stringify(cardList));
  }

  return { status: status, message: message };
}

export {
  getCardList,
  useAddCard,
  useSaveCard,
  useRemoveCard,
  useGetCards
};