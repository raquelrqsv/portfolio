import { coupons, setAmount } from './usePayment.js';

let coupon = {};
const getCoupon = _ => coupon,

      getCouponID = event_id => {
        if (Object.keys(coupon).length < 1) return '';
        else return coupon.event_id.indexOf(event_id) > - 1 ? coupon.id : ''
      }

function useAddition(value, rate) { return rate > 0 ? value * rate : value }
function useCalcRate(value, rate) { return rate > 0 ? value * (rate - 1) : 0 }

function useCalcDiscount(value, code) {
  const aux = coupons[coupons.findIndex(coupon => coupon.code === code)];
  let discount;

  if (!aux) discount =  0;
  else {
    coupon = aux;

    if (aux.type !== 'PERCENT') discount =  aux.discount_value;
    else discount =  value * `0.${aux.discount_value}`;
  }

  setAmount(value - discount);
  return discount;
}

export {
  getCoupon,
  getCouponID,
  useAddition,
  useCalcRate,
  useCalcDiscount
}
