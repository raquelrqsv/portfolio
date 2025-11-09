import { $_cel } from '../../main.js';
import { handleSubmit } from '../controls/ctrlForms.js';

function createForms(fields, formClass, contentEl, check) {
  const form = $_cel('form'),
        submit = $_cel('button');

  form.classList.add(`form-${formClass}`);
  submit.classList.add('btn', 'submit');

  fields.forEach(field => {
    if (
      !field.name.toLowerCase().includes('img') ||
      !field.name.toLowerCase().includes('radio') ||
      !field.name.toLowerCase().includes('details')
    ) {
      const fieldEl = $_cel('div'),
              input = $_cel('input'),
              label = $_cel('label');

      input.id = `${formClass}-${field.name}`;
      input.name = `${formClass}_${field.name}`;
      input.type = !field.name.toLowerCase().includes('password') ? 'text' : 'password';

      if (field.name.toLowerCase().includes('uf')) input.classList.add('uf')
      if (field.maxLength) input.maxLength = field.maxLength;

      input.setAttribute('fieldname', field.label);
      input.setAttribute('required', '');

      label.onclick = _ => input.focus();
      label.setAttribute('for', `${formClass}-${field.name}`);
      label.textContent = field.label;

      fieldEl.classList.add('fields');

      fieldEl.appendChild(input);
      fieldEl.appendChild(label);

      if (field.name.toLowerCase().includes('phone')) {
        const ddi = $_cel('select');
        ddi.id = 'ddi';
        ddi.name = `${formClass}_ddi`;
        fieldEl.insertBefore(ddi, fieldEl.children[1]);
      }

      if (field.example) {
        const example = $_cel('label');

        example.onclick = _ => input.focus();
        example.ariaLabel = `${formClass}-${field.name}`;
        example.textContent = field.example;

        label.classList.add('field');
        example.classList.add('example');

        fieldEl.appendChild(example);
      }

      form.appendChild(fieldEl);
    }

    contentEl.appendChild(form);
  });

  if (check) {
    const terms = $_cel('div'),
            check = $_cel('div'),
              checkbox = $_cel('input'),
              span = $_cel('span'),
              div = $_cel('div'),

            text = $_cel('a');

    terms.classList.add(`${formClass}-terms`);
    terms.appendChild(check);
    terms.appendChild(text);

    check.classList.add('checkbox');
    check.appendChild(checkbox);
    check.appendChild(span);
    check.appendChild(div);

    checkbox.type = 'checkbox';

    span.classList.add('material-symbols-outlined');
    span.textContent = 'check';

    text.href = './assets/terms/TERMOS_DE_USO_URBANKY_PLAY_PRIMEIRO_SEMESTRE_DE_2024.pdf';
    text.target = '_blanc';
    text.innerHTML = '<p>li e aceito os termos e condições.</p>';

    form.appendChild(terms);
  }

  submit.onclick = handleSubmit;
  submit.type = 'submit';
  submit.textContent = 'Continuar';

  form.appendChild(submit);
}

export { createForms }