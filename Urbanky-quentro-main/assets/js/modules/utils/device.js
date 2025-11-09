export function getDevice() {
  const device = navigator.userAgent;
  
  if (device.toLowerCase().indexOf('iphone') !== -1) return true;
  else if (device.toLowerCase().indexOf('ipad') !== -1) return true;
  else if (device.toLowerCase().indexOf('android') !== -1) return true;
  else return false;
}