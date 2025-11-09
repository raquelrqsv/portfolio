import { getUser, login, refreshLogin } from '../../../services/user/userData.js';

let logged = sessionStorage.getItem('logged') || false;

const user = JSON.parse(sessionStorage.getItem('user')) || {},
      setUser = data => {
        for (const field in data) user[field] = data[field];
        sessionStorage.setItem('user', JSON.stringify(data));
      };

export const useUserData = () => user,
             useLogged = () => logged,

             setLogged = status => {
               logged = status;
               sessionStorage.setItem('logged', status);
             };

export async function useLogin (fields) {
  const { status, data, message } = await login(fields);

  if (status) {
    const getData = await getUser(data),
          newData = {
            user_id: data.user_id,
            access_token: data.access_token,
            name: getData?.preferred_name || `${getData.first_name} ${getData.last_name}`,
            full_name: getData.full_name,
            cpf: getData.documents.tax_id,
            email: getData.email_address,
            phone: `${getData.contacts[0].area_code}${getData.contacts[0].phone_number}`
          }

    setLogged(status);
    setUser(newData);
  }

  return { status: status, message: message };
}

export async function useRefrshLogin () {
  const { data, status, message } = await refreshLogin(user);

  if (status) user.access_token = data.refresh_token;
  
  setLogged(status);
  setUser(user);

  return { status: status, message: message };
}