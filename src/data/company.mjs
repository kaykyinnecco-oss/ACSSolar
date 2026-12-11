export const company = {
  name: 'ACS Solar',
  cnpj: '15.179.490/0001-02',
  since: 2018,
  ceo: 'André Soares',
  projects: 500,
  clients: 600,
  area: 'Todo o estado do Rio de Janeiro',
  hours: '8h às 18h',
};

export const contacts = {
  phone: '5522999185534',
  phoneDisplay: '(22) 99918-5534',
  email: 'acsolar@terra.com.br',
  instagram: 'https://www.instagram.com/acs.energiasolar/',
  reviews: 'https://share.google/uHE1CXlo6vi3vCiaz',
};

export const whatsapp = (message) => `https://wa.me/${contacts.phone}?text=${encodeURIComponent(message)}`;
