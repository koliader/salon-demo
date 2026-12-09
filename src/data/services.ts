import { asset } from './url';

export const serviceGroups = [
  {
    title: 'Коса',
    photo: asset('/gallery/2.jpg'),
    alt: 'Подстригване в салона',
    items: [
      { name: 'Дамско подстригване', time: '45 мин', price: '18 €' },
      { name: 'Мъжко подстригване', time: '30 мин', price: '10 €' },
      { name: 'Боядисване', time: '90 мин', price: 'от 31 €' },
      { name: 'Сешоар и прическа', time: '30 мин', price: '13 €' },
    ],
  },
  {
    title: 'Нокти',
    photo: asset('/gallery/3.jpg'),
    alt: 'Маникюр с гел лак',
    items: [
      { name: 'Класически маникюр', time: '45 мин', price: '15 €' },
      { name: 'Маникюр с гел лак', time: '60 мин', price: '20 €' },
      { name: 'Педикюр', time: '60 мин', price: '23 €' },
      { name: 'Дизайн на нокът', time: '5 мин', price: 'от 3 €' },
    ],
  },
];

export const services = serviceGroups.flatMap((g) => g.items);
