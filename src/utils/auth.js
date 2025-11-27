export function storeUser(user){
  localStorage.setItem('qs_user', JSON.stringify(user));
}
export function getStoredUser(){
  return JSON.parse(localStorage.getItem('qs_user') || 'null');
}
export function clearUser(){ localStorage.removeItem('qs_user'); }
