import { countries } from '../../../__mocks__/countryCode.js';
import { $, $_cel } from '../../main.js';

const stripZeros = str => `+${Number(str)}`;

export function ddi() {
  countries.forEach(code => {
    const option = $_cel('option');

    option.value = `${Number(code.fone)}`;
    option.innerHTML = stripZeros(code.fone);
    
    code.iso3 === 'BRA' && option.setAttribute('selected', '');

    $('[id="ddi"]').appendChild(option);
  });
}