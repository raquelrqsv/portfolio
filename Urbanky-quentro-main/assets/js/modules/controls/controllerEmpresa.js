import { $, $_cel } from '../../main.js';

import {
  cpfValidate,
  emailValidate,
  nameValidate,
  civilValidate,
  telValidate,
  rgValidate,
  multipleChoiceValidate, // Nova validação para múltipla escolha
  faturamentoValidate, // Nova validação para faturamento mensal
  pepNameValidate, // Nova validação para nome do PEP
  noValidation,
  imgValidate
  
} from '../utils/validationsEmpresa.js';

let getProblem;// Função para definir o valor do campo problem quando uma opção é selecionada
function setGetProblemValue() {
  const selectedProblem = document.querySelector('[name="problem"]:checked');
  if (selectedProblem) {
    getProblem = selectedProblem.value;
  } else {
    getProblem = ''; // Define um valor padrão ou trata a ausência de seleção
  }
}

// Adiciona um ouvinte de eventos a todos os botões de opção do campo problem
const problemOptions = document.querySelectorAll('[name="problem"]');
problemOptions.forEach(option => {
  option.addEventListener('change', setGetProblemValue);
});


const imgFiles = [];
const fileInput = document.getElementById('upload-file');
const listUploads = document.querySelector('.list-uploads');

function handleFileInputChange() {
  const selectedFiles = fileInput.files;

  if (selectedFiles.length > 0) {
    // Processe ou armazene os arquivos selecionados conforme necessário
    for (const file of selectedFiles) {
      imgFiles.push(file);

      // Opcional: exibir a lista de arquivos enviados
      const fileDiv = document.createElement('div');
      fileDiv.textContent = file.name;
      listUploads.appendChild(fileDiv);
    }
  }

  alert('Files uploaded successfully!');
}


export function ctrlEmpresa(target) {
  const form = $('.form-sac'),
    submit = $('.form-section .container .submit');

    if (target.tagName === 'LABEL') {
      
      if(target?.previousElementSibling?.classList?.contains('select')){
        const civil = $("details.select")
        

        if (civil.getAttribute("open")) civil.removeAttribute("open")
        else civil.setAttribute("open","")
      } else if(target.parentElement.parentElement.tagName == "UL")
    
      $("details.select").removeAttribute("open")
      
    }
        
  /* Evento de clique no botão de envio */
  target === submit && send(form);
}


function onClickValidate(field) {
  const validate = document.querySelector('.validate');
   
  if (validate) {
    validate.parentElement.classList.add('active');
    validate.classList.add('active');
    validate.classList.add('isShowing');

    if (field?.length < 1) validate.children[0].innerHTML = 'É necessário que <span class="field">pelo menos uma imagem</span> seja selecionada';

    else if(field?.getAttribute('fieldname'))
      validate.children[0].innerHTML = `O campo <span class="field">${field.getAttribute('fieldName')}</span> precisa ser preenchido corretamente`;
      
    else if (!field)
      validate.children[0].innerHTML = 'É necessário que <span class="field">selecione sim ou não </span>';

    validate.children[1].children[0].onclick = () => {
      validate.parentElement.classList.remove('active');
      
      if (field?.length > 0 || field)
        field?.getAttribute('fieldname') && field?.focus();
    }
  }
}

/* Validation fields for send */
function validateFields(fields) {
  const valid = {},
        validations = {
          name: nameValidate,
          adress: noValidation,
          cpf: cpfValidate,
          email: emailValidate,
          phone: telValidate,
          nomeMae: nameValidate,
          rg: rgValidate, // Validação para RG
          emissor: noValidation,
          naturalidade: noValidation,
          profissao: noValidation,
          civil: civilValidate,
          faturamento: faturamentoValidate, // Validação para faturamento mensal
          imgs: imgValidate,
          ounacio: multipleChoiceValidate, // Validação para múltipla escolha
          resfisc: multipleChoiceValidate, // Validação para múltipla escolha
          vistop: multipleChoiceValidate, // Validação para múltipla escolha
          pep: multipleChoiceValidate, // Validação para múltipla escolha
          clpep: multipleChoiceValidate, // Validação para múltipla escolha
          pepName: pepNameValidate, // Validação para nome do PEP
          pepCpf: cpfValidate,
          messager: nameValidate
        };

  for (let field in fields) {
    const values = {};

    values.name = field;
    values.valid = validations[field]?.(fields[field])?.valid; // Encadeamento opcional adicionado
    valid[field] = values;
  }

  return (() => {
    for (let field in valid) {
      if (!valid[field]?.valid) // Encadeamento opcional adicionado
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
  request.open('post', 'assets/php/sendEmpresa.php');
  request.send(data);
}


/* Send form */
export function send(form) {
  const fields = {
    name: form.querySelector('[name="name"]'),
    adress: form.querySelector('[name="adress"]'),
    cpf: form.querySelector('[name="cpf"]'),
    email: form.querySelector('[name="email"]'),
    phone: form.querySelector('[name="phone"]'),
    nomeMae: form.querySelector('[name="nomeMae"]'),
    rg: form.querySelector('[name="rg"]'), // Campo de RG
    emissor: form.querySelector('[name="emissor"]'),
    naturalidade: form.querySelector('[name="naturalidade"]') ,
    profissao: form.querySelector('[name="profissao"]'),
    civil: [...form.querySelectorAll('[name="civil"]')].filter(input => input.checked)[0],
    faturamento: form.querySelector('[name="faturamento"]'), // Campo de faturamento mensal,
    imgs: imgFiles,
    ounacio: [...document.querySelectorAll('[name="ounacio"]')].filter(input => input.checked)[0],
    resfisc: [...document.querySelectorAll('[name="resfisc"]')].filter(input => input.checked)[0],
    vistop: [...document.querySelectorAll('[name="vistop"]')].filter(input => input.checked)[0],
    pep: [...document.querySelectorAll('[name="pep"]')].filter(input => input.checked)[0],
    clpep: [...document.querySelectorAll('[name="clpep"]')].filter(input => input.checked)[0],
    pepName: form.querySelector('[name="pepName"]'), // Campo de nome do PEP
    pepCpf: form.querySelector('[name="pepCpf"]'),
    messager: form.querySelector('[name="messager"]')
  };

  let valid = validateFields(fields);
  
  if (valid.valid) sendEmail(fields);
  else onClickValidate(fields[valid.name]);
}


/* Upload images SAC */
export function imgEmpresaUpload() {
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
    request.open('post', 'assets/php/upload.php');
    request.send(data);
    imgFiles.push(imgDrop);
  }
}