export const initialProductState = {
  title: '',
  price: '',
  description: '',
  category: '',
  image: 'https://i.pravatar.cc/150?img=1',
};

export const generateTempId = (products) => {
  return Math.max(...products.map(p => p.id || 0), 0) + 1;
};
