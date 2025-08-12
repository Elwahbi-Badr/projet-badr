const KEY = "favoris";

export const getFavs = () =>
  JSON.parse(localStorage.getItem(KEY) || "[]");

export const addFav = (prod) => {
  const list = getFavs();
  if (!list.find(p => p._id === prod._id)) {
    localStorage.setItem(KEY, JSON.stringify([...list, prod]));
  }
};

export const removeFav = (id) => {
  const list = getFavs().filter(p => p._id !== id);
  localStorage.setItem(KEY, JSON.stringify(list));
};
