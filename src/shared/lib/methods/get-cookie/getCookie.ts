export const getCookie = (cookieName: string) => {
  const found = `; ${document.cookie}`.split(`; ${cookieName}=`);

  return found.pop()?.split(';').shift() || '';
};
