import { $_cel } from '../../../../../main.js';
import { sendBoaridng } from '../../../../controls/shopping-cart/ctrl_shop/ctrlPoints.js';
import { addMask } from '../../../../utils/addMask.js';

// Criate form passenger
function createPassenger(element) {
  const passenger = $_cel('form'),
        passengerQuest = $_cel('h3'),
          pcd = $_cel('div'),
            check = $_cel('div'),
              checkbox = $_cel('input'),
              span = $_cel('span'),
              div = $_cel('div'),

            text = $_cel('p'),
        
        submit = $_cel('button'),
        fields = [
          { name: 'fullName', label: 'Nome completo', placeholder: 'Digite o nome completo do passageiro' },
          { name: 'cpf', label: 'Número de CPF', placeholder: 'Número de CPF', maxLength: 14 },
          { name: 'email', label: 'E-mail', placeholder: 'Digite seu e-mail mais usado' },
          { name: 'phone', label: 'Telefone', placeholder: 'Digite seu telefone com DDD', maxLength: 15 },
        ];

  passenger.classList.add('passenger');
  passenger.appendChild(passengerQuest)

  passengerQuest.classList.add('passenger-quest');
  passengerQuest.textContent = 'Para quem é a passagem?';

  pcd.classList.add('pcd');
  pcd.appendChild(check);
  pcd.appendChild(text);

  check.classList.add('checkbox');
  check.appendChild(checkbox);
  check.appendChild(span);
  check.appendChild(div);

  checkbox.type = 'checkbox';
  
  span.classList.add('material-symbols-outlined');
  span.textContent = 'check';

  text.textContent = 'Sou pessoa portadora de necessidade especial';

  submit.classList.add('btn', 'submit');
  submit.setAttribute('add', true);
  submit.setAttribute('disabled', '');
  submit.textContent = 'Confirmar dados';
  submit.type = 'button';
  submit.onclick = sendBoaridng;

  passenger.appendChild(passengerQuest);

  fields.forEach(field => {
    const passengerField = $_cel('div'),
          label = $_cel('label'),
          input = $_cel('input');

    passenger.appendChild(passengerField);

    passengerField.classList.add('passenger-field');
    passengerField.appendChild(label);
    passengerField.appendChild(input);

    label.textContent = field.label;

    input.name = field.name;
    input.type = 'text';
    input.placeholder = field.placeholder;
    input.setAttribute('fieldname', field.label);
    if (field.maxLength) input.maxLength = field.maxLength;
  });

  passenger.appendChild(pcd);
  passenger.appendChild(submit);
  element.appendChild(passenger);
  addMask(passenger);
}

export { createPassenger }