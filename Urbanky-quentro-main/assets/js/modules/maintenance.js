export async function maintenance() {
  const url = 'https://api-pay.atlanticpay.com/v1//variable',
        clientToken = 'df6a9454-2f98-46e1-b94c-1e6920caf0eb';

  return await fetch(url, { headers: { client_token: clientToken }})
           .then(res => res.json())
           .then(({ data }) => data[0].has_maintenance);
}