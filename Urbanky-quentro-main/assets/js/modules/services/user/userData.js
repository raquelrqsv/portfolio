import { baseServices, baseUrl } from '../urls.js';
import { useState } from '../../utils/hooks/user/useUfState.js';

export async function token(obj) {
  const postfields = `{
    "document": "${obj.cpf.value.replace(/\D/g, '')}",
    "contact": "${obj.phone.value.replace(/\D/g, '')}"
  }`;
  
  try {
    return await fetch(`${baseUrl}/services/user/token.php?postfields=${postfields}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     const { message, validations } = JSON.parse(res);
                     return { status: validations, message: message };
                   });

  } catch {
    return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde.' }
  }
}

export async function register(obj) {
  const nameData = obj.register_name.value?.split(' '),
        state = useState(obj.register_uf.value),
        postfields = `{
          "code_recommendation": "",
          "account_type": "CF",
          "first_name": "${nameData[0]}",
          "last_name": "${nameData[nameData.length - 1]}",
          "preferred_name": "${obj.register_socialName.value}",
          "full_name": "${obj.register_name.value}",
          "profile_picture": "",
          "email_address": "${obj.register_email.value}",
          "stored_password": "${obj.register_password.value}",
          "gender": "O",
          "device_id": "",
          "access_token": "",
          "document": {
              "occupation": "",
              "place_of_birth": "",
              "birth_date": "",
              "mother_name": "",
              "monthly_income": 0,
              "marital_status": "SINGLE",
              "pep": false,
              "tax_id": "${obj.register_cpf.value.replace(/\D/g, '')}",
              "passport": "",
              "national_card": {
                  "document_number": "",
                  "issue_date": "",
                  "issue_organ": ""
              }
          },
          "address": {
              "state": "${state}",
              "city": "${obj.register_city.value}",
              "street": "${obj.register_street.value}",
              "neighborhood": "${obj.register_neighborhood.value}",
              "street_number": "${obj.register_number.value}",
              "zip_code": "${obj.register_cep.value.replace(/\D/g, '')}",
              "complement": "${obj.register_complement.value}",
              "lat": "",
              "lng": "",
              "address_proof_picture": ""
          },
          "contacts": {
              "country_code": "${obj.register_ddi.value}",
              "area_code": "${obj.register_phone.value.replace(/\D/g, '').substr(0, 2)}",
              "phone_number": "${obj.register_phone.value.replace(/\D/g, '').substr(2)}"
          }
        }`;
        
  try {
    return await fetch(`${baseUrl}/services/user/register.php?postfields=${postfields}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     let { message, validations } = JSON.parse(res);
  
                     if (message === 'Data already exists or is not available!') message = 'Usuário já exite!!!';
                     else if (message !== 'User created successfully') message = 'Houve um erro, tente novamente mais tarde!!!';
  
                     return { status: validations, message: message };
                   });
    
  } catch {
    return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde.' }
  }
}

export async function login(obj) {
  const postfields = `{
    "username": "${obj.login_user.value}",
    "password": "${obj.login_password.value}",
    "device_id": "",
    "FCM_id": ""
  }`;
  
  try {
    return await fetch(`${baseUrl}/services/user/login.php?postfields=${postfields}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     let { data, validations, message }= JSON.parse(res);
                     if (!validations) message = 'Usuário ou senha inválidos.';
                     return { status: validations, data: data, message: message };
                   });

  } catch {
    return { status: false, data: {}, message: 'Houve um erro!!! Tente novamente mais tarde' };
  }
}

export async function refreshLogin(obj) {
  const postfields = `{"refresh_token": "${obj.access_token}"}`;
  
  try {
    return await fetch(`${baseUrl}/services/user/refreshLogin.php?postfields=${postfields}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     let { data, validations, message }= JSON.parse(res);
                     
                     if (message !== 'Token is generated successfully') message = 'Houve um erro, tente novamente mais tarde';
                     return {data: data, status: validations, message: message };
                   });

  } catch {
    return { status: false, data: {}, message: 'Houve um erro!!! Tente novamente mais tarde' };
  }
}

export async function getUser(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{ "user_id": "${obj.user_id}" }`
  };
  
  try {
    return await fetch(baseServices('user/getUser.php', fields))
                   .then(res => res.ok && res.json())
                   .then(res => JSON.parse(res).data);

  } catch {
    return {}
  }
}

export async function changePassword(obj) {
  const fields = {
    access_token: obj.access_token,
    postfields: `{
      "user_id": "${obj.user_id}",
      "current_password": "${obj.password.value}",
      "new_password": "${obj.newPassword.value}",
    }`
  };
  
  try {
    return await fetch(baseServices('user/changePassword.php', fields))
                   .then(res => res.ok && res.json())
                   .then(res => {
                     let { validations, message } = JSON.parse(res);
                     return { status: validations, message: message };
                   });

  } catch {
    return { status: false, message: 'Houve um erro!!! Tente novamente mais tarde' }
  }
}

export async function forgotPassword(obj) {
  const postfields = `{
    "user_access": "${obj.phone.value}",
    "new_password": "${obj.newPassword.value}",
    "token": "${obj.token.value}"
  }`;
  
  try {
    return await fetch(`${baseUrl}/services/user/newPassword.php?postfields=${postfields}`)
                   .then(res => res.ok && res.json())
                   .then(res => {
                     let { validations, message } = JSON.parse(res);
                     return { status: validations, message: message }
                   });

  } catch {
    return { status: false }
  }
}