import { coupons } from '../../../../../__mocks__/coupons.js';

let coupon = '',
    value = 0,
    type = 'money';

export const useCoupon = () => ({ coupon: coupon, value: value });

export function setCoupon(currentCoupon) {
  for (let i = 0; i < coupons.length; i++) {
    if (currentCoupon === coupons[i].code) {
      coupon = currentCoupon;
      type = coupons[i].type.toLowerCase();
      value = coupons[i].discount_value;
      break;

    } else {
      type = 'money';
      value = 0;
    }
  }
}

export function useCalcDiscont(amount) {
  if (type === 'money') return amount -= value;
  else return amount -= (amount * value / 100);
}
