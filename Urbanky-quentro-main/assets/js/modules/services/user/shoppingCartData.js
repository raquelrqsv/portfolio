import { baseServices } from '../urls.js';

export async function insertCart(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "user_id": "${obj.user_id}",
      "dados": ${obj.data}
    }`
  };
  
  try {
    return await fetch(baseServices('shopping-cart/createShoppingCart.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { validations, message } = JSON.parse(res);

                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'Shopping Cart Updated!') message = 'Houve um erro, tente novamente mais tarde';

                     return { status: validations, message: message };
                   });
  } catch {
    return { status: false, message: 'Houve um erro, tente novamente mais tarde' };
  }
}

export async function cartData(obj) {
  const fields = {
    access_token: obj.access_token,
    user_id: obj.user_id
  };
  
  try {
    return await fetch(baseServices('shopping-cart/getShoppingCart.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { data, validations, message } = JSON.parse(res);

                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'Shopping Cart Found!') message = 'Houve um erro, tente novamente mais tarde';

                     return { data: data, status: validations, message: message }
                   });
  } catch {
    return { data: [], status: false, message: 'Houve um problama, tente novamente mais tarde' }
  }
}

export async function delCart(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{   
      "user_id": "${obj.user_id}",
      "dados": ${obj.data}
    }`
  };
  
  try {
    return await fetch(baseServices('shopping-cart/delShoppingCart.php', fields))
                   .then(res => res.json())
                   .then(res => {
                     let { validations, message } = JSON.parse(res);

                     if (message === 'Invalid authorization token') message = 'Esta seção expirou, faça o login novamente.';
                     else if (message !== 'Shopping Cart Updated!') message = 'Houve um erro, tente novamente mais tarde.';

                     return { status: validations, message: message };
                   });
  } catch {
    return { status: false, message: 'Houve um erro, tente novamente mais tarde.' };
  }
}