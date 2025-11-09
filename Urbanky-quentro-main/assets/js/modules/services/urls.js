export const clientToken = 'df6a9454-2f98-46e1-b94c-1e6920caf0eb',
             baseUrl = 'assets/php',
             baseServices = (service, fields) => {
               const keys = Object.keys(fields),
                     keysMapped = keys.map(key => `${key}=${fields[key]}`);
                     
               return `${baseUrl}/services/${service}?${(keysMapped.join('&'))}`;
             };