import { pathname } from '../../main.js';

let password,
  images;

const pattern = /^([a-z]){1,}([a-z0-9._-]){1,}([@]){1}([a-z]){2,}([.]){1}([a-z]){2,}([.]?){1}([a-z]?){2,}$/i,
  returns = {
    info: { valid: false, text: 'Verifique se foi digitado corretamente.' },
    required: { valid: false, text: 'Campo obrigatório!' },
    valid: { valid: true, text: '' }
  };

export function userValidation(input) {
  let currentType;

  if (pattern.test(input.value)) currentType = 'email';
  else currentType = 'cpf';

  if (currentType === 'email') return emailValidate(input);
  else return cpfValidate(input);
}

export function nameValidate(input) {
  if (!input.value) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;

  } else if (input.value.length < 2) return returns.info;
  
  else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}

export function cpfValidate(input) {
  const sections = [
    [...input.value.replace(/\D/g, '').substr(0, 9)],
    [...input.value.replace(/\D/g, '').substr(0, 10)],
    [...input.value.replace(/\D/g, '').substr(9, 11)]
  ];

  if (!input.value) {
    if (input.getAttribute('fieldname'))
      returns.required.text = input.getAttribute('fieldname');

    return returns.required;

  } else {
    const valid = sections[0].reduce((init, n) => {
      if (init.length < 1 || init[init.length - 1] !== n) init.push(n);
      return init;
    }, []);

    if (
      valid.length < 2 || input.value.length < 14 ||
      '012345678909876543210'.includes(input.value.substr(0, 9))
    ) return returns.info;

    else {
      const check = [
        11 - (sections[0].reduce((init, n, i) => init + (n * (10 - i)), 0) % 11),
        11 - (sections[1].reduce((init, n, i) => init + (n * (11 - i)), 0) % 11)
      ];

      if (
        (check[0] > 9 || check[0] == sections[2][0]) &&
        (check[1] > 9 || check[1] == sections[2][1])
      ) {
        returns.valid.text = input.getAttribute('fieldname');
        return returns.valid;

      } else return returns.info;
    }
  }
}


export function emailValidate(input) {
  if (!input.value) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;

  } else {
    const pattern = /^([a-z]){1,}([a-z0-9._-]){1,}([@]){1}([a-z]){2,}([.]){1}([a-z]){2,}([.]?){1}([a-z]?){2,}$/i;

    if (!pattern.test(input.value.toLowerCase())) return returns.info;
    else {
      returns.valid.text = input.getAttribute('fieldname');
      return returns.valid;
    }
  }
}

export function telValidate(input) {
  input.value = input.value.replace(/\D/g, '');


  if (!input.value) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;

  } else if (input.value.length < 11 && input.value.substr(2, 1) !== 9) {
    if (pathname === 'sac.html') return returns.info;
    else return { valid: false, text: 'Use um nº de celular para cadastro' };

  } else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}

export function cepValidate(input) {
  input.value = input.value.replace(/\D/g, '');

  if (!input.value) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;
  } else if (input.value < 8 || '012345678909876543210'.includes(input)) return returns.info;
  else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}

export function addressValidate(input) {
  if (!input.value) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;
  } else if (input.value.length < 2) return returns.info;
  else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}


// Nova função de validação para o Faturamento Mensal
export function faturamentoValidate(input) {
  if (!input.value || isNaN(input.value)) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;
  } else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}

// Nova função de validação para o Nome do PEP
export function pepNameValidate(input) {
  if (!input.value || !/^[a-zA-Z\s]+$/.test(input.value)) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;
  } else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}


function validateRG(rg) {


  // Padrão Regex para validação de RG (você pode ajustá-lo com base em seus requisitos)
  const rgPattern = /^\d{2}\.\d{3}\.\d{3}-\d{1,2}$/;

  // Teste se o RG corresponde ao padrão
  if (!rgPattern.test(rg)) {
    return {
      valid: false,
      text: 'Formato de RG inválido. Por favor, insira no formato XX.XXX.XXX-X.',
    };
  }

  // Lógica de validação adicional, se necessário

  // Se todas as validações passarem, retorne sucesso
  return {
    valid: true,
    text: 'RG válido!',
  };
}

export function rgValidate(input) {
  if (!input)

    return { valid: false, text: 'Erro RG' }

  else if (input.value.replace(/\D/g, '').length < 9)

    return { valid: false, text: 'Preencha corretamente o RG' }

  else return { valid: true, text: '' }
}




// Nova função de validação para o formulário de múltipla escolha
export function multipleChoiceValidate(input) {
  // Obtém o ID do formulário de múltipla escolha
  if (!input) return { valid: false, text: "Selecione sim ou não" }

  else return { valid: true, text: "" }

}


export function passwordValidate(input) {
  if (!input.value) {
    if (input.getAttribute('fieldname'))
      returns.required.text = input.getAttribute('fieldname');

    return returns.required;

  } else if (input.value.length < 6) {
    if (input.getAttribute('fieldname'))
      returns.valid.text = input.getAttribute('fieldname');

    return returns.info;

  } else {
    password = input.value;
    return returns.valid;
  }
}



export function confirmPasswordValidate(input) {
  if (!input.value) {
    returns.required.text = input.getAttribute('fieldname');
    return returns.required;

  } else if (password !== input.value) return returns.info;
  else {
    returns.valid.text = input.getAttribute('fieldname');
    return returns.valid;
  }
}

export function problemValidate(value) {
  if (!value) {
    returns.required.text = 'Selecione um tipo de problema';
    return returns.required;

  } else {
    if (
      value.toLowerCase() === 'cancelamentos' ||
      value.toLowerCase() === 'problemas com vouchers'
    ) images = true;
    else images = false;

    returns.valid.text = 'Selecione um tipo de problema';
    return returns.valid;
  }
}

export function civilValidate(input) {

  if (!input) {
    returns.required.text = 'Selecione um Estado Civil';
    return returns.required;

  }
  else return { valid: true, text: "" }


}

export function imagesValidate(arr) {
  if (images) {
    if (arr.length < 1) {
      returns.required.text = 'Selecione pelo menos uma imagem';
      return returns.required;

    } else return returns.valid;

  } else return returns.valid;


}
export function imgValidate(arr) {
  if (arr.length < 1)
    return { valid: false, text: "Selecione pelo menos uma imagem" }

  else return returns.valid;


}

export function noValidation(input) {

  return returns.valid;
}