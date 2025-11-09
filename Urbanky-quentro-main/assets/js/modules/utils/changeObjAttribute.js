import { useUserData } from './hooks/user/useUserData.js';

export function addUserAttribute(obj) {
  for (const field in useUserData())
    if (field === 'access_token' || field === 'user_id')
      obj[field] = useUserData()[field];
    
  if (obj?.data?.length > 0) {
    obj.data.forEach(data => data.user_id = useUserData().user_id);
    obj.data = JSON.stringify(obj.data);
  }
}

export function addUserAttributePayment(obj) {
  for (const field in useUserData())
    switch(field) {
      case 'access_token':
        obj[field] = useUserData()[field];
        break;

      case 'user_id':
        obj[field] = useUserData()[field];
        break;

      case 'full_name':
        obj[field] = useUserData()[field];
        break;

      case 'email':
        obj[field] = useUserData()[field];
        break;

      case 'cpf':
        obj[field] = useUserData()[field];
        break;

      case 'phone':
        obj[field] = useUserData()[field];
        break;

      default: break;
    }
}