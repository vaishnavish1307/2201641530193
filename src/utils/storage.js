export const saveUrls = (urls) => {
  localStorage.setItem("shortenedUrls", JSON.stringify(urls));
};

export const loadUrls = () => {
  const data = localStorage.getItem("shortenedUrls");
  return data ? JSON.parse(data) : [];
};
