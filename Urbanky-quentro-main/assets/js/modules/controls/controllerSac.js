import { $, $_cel } from '../../main.js';
import { baseUrl } from '../services/urls.js';

import {
  cpfValidate,
  emailValidate,
  imagesValidate,
  nameValidate,
  noValidation,
  problemValidate,
  telValidate
} from '../utils/validations.js';

let getProblem;
const imgFiles = [];

export function ctrlSac(target) {
  const form = $('.form-sac'),
        details = form.children[5].children[0],
        select = details.children[1].children,
        label = form.children[5].children[1],
        field = form.children[6],
        submit = $('.form-section .container .submit');

  target === label && !details.getAttribute('[open]') && details.setAttribute('open', '');
  
  [...select].forEach(item => {
    item.onclick = () => {
      label.classList.add('select-act');

      if (
          item.children[0].getAttribute('for') === 'item_1'||
          item.children[0].getAttribute('for') === 'item_3'
        ) {
          const check = cpfValidate(form.children[2].children[0]);

          if (!check.valid) {
            const validate = $('.validate');
            
            form.children[2].children[1].innerHTML = check.text;
            validate.parentElement.classList.add('active');
            validate.classList.add('active');
            validate.children[0].innerHTML = 'Favor preencher o campo de CPF antes de selecionar uma imagem';
            
            validate.children[1].children[0].onclick = () => {
              validate.parentElement.classList.remove('active');
              form.children[2].children[0].focus();
            }

          } else {
            form.children[2].children[1].innerHTML = check.text;
            field.classList.remove('no-img');
          }

      } else field.classList.add('no-img')
      
      getProblem = item.children[0].innerHTML;
      details.removeAttribute('open');
    }
  });

  target === submit && send(form);
}


/* On click validate */
function onClickValidate(field) {
  const validate = $('.validate');

  validate.parentElement.classList.add('active');
    
  if (field?.length < 1)
    validate.children[0].innerHTML = 'É necessário que <span class="field">pelo menos uma imagem</span> seja selecionada';
  
  else if(field?.getAttribute('fieldname'))
  validate.children[0].innerHTML = `O campo <span class="field">${field.getAttribute('fieldName')}</span> precisa ser preenchido corretamente`;
    
  else if (!field)
    validate.children[0].innerHTML = 'É necessário que <span class="field">selecione um tipo de problema</span>';
  
  validate.children[1].children[0].onclick = () => {
    validate.parentElement.classList.remove('active');
    field?.getAttribute('fieldname') && field?.focus();
  }
}


/* Validation fields for send */
function validateFields(fields) {
  const valid = {},
        validations = {
          name: nameValidate,
          socialName: noValidation,
          cpf: cpfValidate,
          email: emailValidate,
          phone: telValidate,
          problem: problemValidate,
          imgs: imagesValidate,
          messager: nameValidate
        };

  for (let field in fields) {
    const values = {};
    
    values.name = field;
    values.valid =  validations[field](fields[field]).valid;
    valid[field] = values;
  }

  // return valid

  return (() => {
    for (let field in valid) {
      if (!valid[field].valid)
        return valid[field];
    }

    return { name: '', valid: true };
  })();
}


/* Sende e-mail */
async function sendEmail(fields) {
  const preload = $('body .preloader'),
        data = new FormData(),
        request = new XMLHttpRequest();

  preload.classList.add('load');
  
  for (let field in fields) {
    if (field === 'imgs')
      for (let i = 0; i < imgFiles.length; i++)
        data.append(`file${i}`, imgFiles[i]);
        
    else if (field === 'problem')
      data.append('problem', fields[field]);
    
    else data.append(field, fields[field].value);
  }

  request.addEventListener('load', async () => {
    preload.classList.remove('load');
    $('.form-sac').reset();
    window.location.href = './email-validate.html';
  });

  request.responseType = 'json';
  request.open('post', `${baseUrl}/sendEmail.php`);
  request.send(data);
}


/* Send form */
export function send(form) {
  const fields = {
          name: form?.children[0].children[0],
          socialName: form?.children[1].children[0],
          cpf: form?.children[2].children[0],
          email: form?.children[3].children[0],
          phone: form?.children[4].children[0],
          problem: getProblem,
          imgs: imgFiles,
          messager: form?.children[7].children[0]
        };
        
  let valid = validateFields(fields);
  
  if (valid.valid) sendEmail(fields);
  else onClickValidate(fields[valid.name]);
}


/* Upload images SAC */
export function imgUpload() {
  const upload = $('.form-sac .fields .area-upload'),
        drop = upload?.children[1],
        highlight = 'highlight';

  drop?.addEventListener('dragenter', () => upload.classList.add(highlight));
  drop?.addEventListener('dragleave', () => upload.classList.remove(highlight));
  drop?.addEventListener('drop', () => upload.classList.remove(highlight));

  drop?.addEventListener('change', () => {
    const imgDrop = drop.files[0],
          info = validateFile(imgDrop),
          bar = $_cel('div'),
          fill = $_cel('div'),
          text = $_cel('div');

    bar.classList.add('bar');
    fill.classList.add('fill');
    text.classList.add('text');

    bar.appendChild(fill);
    bar.appendChild(text);
    fill.style.minWidth = '0';

    if (!info.error) {
      text.innerHTML = info.success;
      sendFile(bar, imgDrop);

    } else {
      fill.innerHTML = info.error;
      bar.classList.add('error');
      fill.style.minWidth = '100%';

      (() => {
        bar.onclick = () => bar.remove()
      })();
    }

    upload.children[2].appendChild(bar);
  });

  // Validation and max length image
  function validateFile(file) {
    const mineTypes = ['image/jpeg', 'image/png', 'application/pdf'];

    if (mineTypes.indexOf(file.type) === -1)
      return { error: `
                        Extensões permitidas: jpeg, jpg, png ou pdf<br />
                        Tamanho máximo por arquivo: 2MB<br />
                        O arquivo ${file.name} tem o formato não permitido<br />
                        Clique novamente para selecionar um novo arquivo
                      `
      };

    else if (file.size > 2 * 1024 * 1024)
      return { error: `
                        Extensões permitidas: jpeg, jpg, png ou pdf<br />
                        Tamanho máximo por arquivo: 2MB<br />
                        O arquivo ${file.name} ultrapassou limite de 2MB<br />
                        Clique novamente para selecionar um novo arquivo
                      `
      };
  
    else return { success: `Enviando: ${file.name}` };
  }

  // Amination loading upload image
  function sendFile(bar, imgDrop) {
    const cpf = $('.fields [name=cpf]'),
          data = new FormData(),
          request = new XMLHttpRequest();
    
    data.append('cpf', cpf.value);
    data.append('file', imgDrop);

    request.addEventListener('load', () => {
      if (request.response?.status === 'success') {
        bar.children[1].innerHTML = `
                                      <a
                                        href="${request.response?.path}"
                                        target="_blank"
                                      >
                                        ${request.response?.name}
                                      </a>
                                      <i class="fas fa-check></i>
                                    `;

      } else {
        bar.children[1].innerHTML = `
                                      Erro ao enviar: ${request.response?.name}
                                      <i class="fa-solid fa-xmark"></i>
                                    `;

        bar.classList.add('error');
      }
    });

    request.upload.addEventListener('progress', event => {
      const percent = (event.loaded / event.total) * 100;
      bar.children[0].style.minWidth = `${percent}%`;
      
      setTimeout(() => bar.classList.add('complete'), 1000);
    });

    request.responseType = 'json';
    request.open('post', `${baseUrl}/upload.php`);
    request.send(data);
    imgFiles.push(imgDrop);
  }
}