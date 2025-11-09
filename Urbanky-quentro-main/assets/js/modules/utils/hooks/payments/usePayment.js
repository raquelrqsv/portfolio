import { generatePix, getCouponEvent, payment } from '../../../services/paymentData.js';
import { currentDate } from '../../getDate.js';
import { useUserData } from '../user/useUserData.js';
import { getCouponID } from './useRate.js';

let totalAmount = 0;
const pix = JSON.parse(sessionStorage.getItem('pix')) || {},
      coupons = [],

      getPIX = _ => pix,
      setAmount = value => totalAmount = value,
      setCoupons = coupon => coupon.forEach(item => coupons.push(item));

async function useGetCoupon(event_id) {
  let search = true;
  
  for (let i =0; i < coupons.length; i++)
    if (coupons[i]?.event_id[event_id]) {
      search = false;
      break;
    }

    if (search) {
    const { data } = await getCouponEvent(event_id);
    setCoupons(data);
  }
}

async function useGenaratePIX() {
  let status = true, message = '';

  const obj = {
          description: useUserData().user_id,
          currency: 'BRL',
          amount: totalAmount * 100,
          payment_type: 'pix',
          pix_expiration_date_time: currentDate().pix_expiration
        },

        get = await generatePix(JSON.stringify(obj));

  if (status) {
    Object.keys(get.data)?.forEach(key => pix[key] = get.data[key]);
    pix.pix_expiration_date_time = obj.pix_expiration_date_time;
    sessionStorage.setItem('pix', JSON.stringify(pix));
  }

  status = get.status;
  message = get.message;

  return { status: status, message: message }
}

async function usePayment(events, creditCard, method) {
  const data = {
    tickets_array: [],

    user_data: {
      user_id: useUserData().user_id,
      user_name: useUserData().full_name,
      user_email: useUserData().email,
      user_cpf: useUserData().cpf.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
      user_phone: useUserData().phone
    },

    has_pcd: false,
    has_payment: true,
    pix_id: method === 'credit' ? '' : pix.id,

    billing: {
      transaction_type: method,
      transaction_amount: totalAmount * 100,
      card_holder_name: method === 'credit' ? creditCard?.holder_name : '',
      card_number: method === 'credit' ? creditCard?.card_number.replace(/\D/g, '') : '',
      installments: method === 'credit' ? JSON.parse(creditCard?.installments) : 1,
      expiration_year: method === 'credit' ? (`${new Date().getFullYear().toString().substr(0, 2)}${creditCard?.valid_date.substr(3)}`) : '',
      expiration_month: method === 'credit' ? creditCard?.valid_date.substr(0, 2) < 10 ? creditCard?.valid_date.substr(1, 1) : creditCard?.valid_date.substr(0, 2) : '',
      capture: true,
      cvv: method === 'credit' ? creditCard?.cvc : '',

      device_used: {
          device_id: '123abc',
          ip_address: '192.168.0.1'
      }
    }
  };

  events.forEach(event => {
    event.tickets.forEach(ticket => {
      const user_data = [{
        userPay: true,
        name: useUserData().full_name,
        email: useUserData().email,
        phone: useUserData().phone,
        pcd: false,

        document: {
          type: 'CPF',
          number: useUserData().cpf?.replace(/\D/g, '')
        }
      }];

      for (let i = 0; i < ticket.passengers.length; i++)
        user_data.push({
          userPay: false,
          name: ticket?.passengers[i]?.fullName,
          email: ticket?.passengers[i]?.email,
          phone: ticket?.passengers[i]?.phone,
          pcd: ticket?.passengers[i]?.pcd,
          document: {
            type: 'CPF',
            number: ticket?.passengers[i]?.cpf?.replace(/\D/g, '')
          }
        });

      data.tickets_array.push({
        event_id: ticket.event_id,
        event_date_id: ticket.event_date_id,
        
        ticket_data: {
          ticket_id: ticket.id,
          total: ticket.qnt,
          user_data: ticket.type === 'TRANSPORTE' ? user_data : []
        },
        
        boarding_point_id: ticket.boarding_point_id,
        route_trip_id: ticket.trip_id,
        coupon_id: getCouponID(),
        voucher_token_data: '',
        voucher_bracelet_token_data: '',
        voucher_purchase_price: ticket.price,
        voucher_purchase_installment: (parseInt(event?.installments) || 1),
        created_date: '',
        voucher_type: ticket.type
      });
    });
  });

  const { status, message } = await payment({ access_token: useUserData().access_token, data: JSON.stringify(data) });
  return { status: status, message: message };
}

export {
  coupons,
  pix,
  totalAmount,
  
  getPIX,
  setAmount,
  useGetCoupon,
  useGenaratePIX,
  usePayment
};




// const user = useUserData(),
//       tickets_array = [],
//       obj = {
//         access_token: user.access_token,
//         data: ''
//       }

// events.forEach(event => {
//   event.tickets.forEach(ticket => {
//     for (let i = 0; i < ticket.qnt; i++) {
//       const ticket_data = [],
//             user_data = [`{
//               "userPay": true,
//               "name": "${user.full_name}",
//               "email": "${user.email}",
//               "phone": "${user.phone}",
//               "pcd": false,
      
//               "document": {
//                 "type": "CPF",
//                 "number": "${user.cpf}"
//               }
//             }`];

//       if (ticket.type === 'TRANSPORTE') {
//         user_data.push(`{
//           "userPay": false,
//           "name": "${ticket?.passengers[i]?.fullName}",
//           "email": "${ticket?.passengers[i]?.email}",
//           "phone": "${ticket?.passengers[i]?.phone}",
//           "pcd": "${ticket?.passengers[i]?.pcd}",
//           "document": {
//             "type": "CPF",
//             "number": "${ticket?.passengers[i]?.cpf}"
//           }
//         }`);
//       }

//       ticket_data.push(`{
//         "ticket_id": ${ticket.id},
//         "total": 1,

//         "user_data": [${user_data.length < 2 ? user_data[0] : `\n${user_data.join(',\n')}`}],

//         "boarding_point_id": "${ticket.boarding_poit_id}",
//         "route_trip_id": "${ticket.trip_id}",
//         "coupon_id": "${getCouponEvent(ticket.event_id)}",
//         "voucher_token_data": "",
//         "voucher_bracelet_token_data": "",
//         "voucher_purchase_price": ${ticket.price},
//         "voucher_purchase_installment": 1,
//         "created_date": "",
//         "voucher_type": "${ticket.type}"
//       }`);

//       tickets_array.push(ticket_data);
//     }
//   });
// });

// obj.data = `{
//   "ticket_array": [${tickets_array.length < 2 ? tickets_array[0] : `\n${tickets_array.join(',\n')}`}],

//   "user_data": {
//     "user_id": ${user.id},
//     "user_name": ${user.full_name},
//     "user_email": ${user.email},
//     "user_cpf": ${user.cpf},
//     "user_phone": ${user.phone}
//   },

//   "has_pcd": false,
//   "has_payment": true,
//   "pix_id": ${pix.id},

//   "billing": {
//       "transaction_type": ${method},
//       "card_holder_name": ${method === 'credit' ? `"${creditCard?.holder_name}"` : ""},
//       "card_number": ${method === 'credit' ? `"${creditCard?.card_number.replace(/\D/g, '')}"` : ""},
//       "transaction_amount": totalAmount * 100,
//       "installments": 1,
//       "expiration_year": ${method === 'credit' ? (`"${new Date().getFullYear().toString().substr(0, 2)}${creditCard?.valid_date.substr(3)}"`) : ""},
//       "expiration_month": ${method === 'credit' ? `"${creditCard?.valid_date.substr(0, 2) < 10 ? creditCard?.valid_date.substr(1, 1) : creditCard?.valid_date.substr(0, 2)}"` : ""},
//       "capture": true,
//       "cvv": ${method === 'credit' ? `"${creditCard?.cvc}"` : ""},
//       "device_used": {
//           "device_id": "123abc",
//           "ip_address": "192.168.0.1"
//       }
//   }
// }`;