import { baseServices } from '../urls.js';

async function saveCreditCard(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: obj.data
  };

  try {
    return await fetch(baseServices('credit-cards/saveCreditCard.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { message, validations } = JSON.parse(res);

                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'User Created!') message = 'Houve um erro, tente novamente mais tarde';
                     
                     return { status: validations, message: message };
                   });
  } catch {
    return { status: false, message: 'Houve um erro, tente novamente mais tarde' }
  }
}

async function myCreditCards(obj) {
  const fields = {
    access_token: obj.access_token,
    user_id: obj.user_id
  };


  try {
    return await fetch(baseServices('credit-cards/getCreditCards.php', fields))
             .then(res => res.json())
             .then(res => {
               let { data, message, validations } = JSON.parse(res);

               if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
               else if (message !== 'User Card Found') message = 'Houve um erro, tente novamente mais tarde';

               return { data: data, status: validations, message: message };
             });

  } catch {
    return { data: [], status: false, message: 'Houve um erro, tente novamente mais tarde' }
  }
}

async function deleteCreditCard(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: obj.data
  };

  try {
    return await fetch(baseServices('credit-cards/deleteCreditCard.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { message, validations } = JSON.parse(res);
                     
                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'User Card Deleted successfully!') message = 'Houve um erro, tente novamente mais tarde';
                     
                     return { status: validations, message: message };
                   });
  } catch {
    return { status: false, message: 'Houve um erro, tente novamente mais tarde' }
  }
}

export {
  saveCreditCard,
  myCreditCards,
  deleteCreditCard
}