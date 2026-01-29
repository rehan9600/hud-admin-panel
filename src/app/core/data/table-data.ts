export interface DataTableRow {
  name: string;
  position: string;
  office: string;
  age: number;
  startDate: string;
  salary: string;
}

export interface BasicTableRow {
  id: number;
  name: string;
  price: string;
}

const names = [
  'Tiger Nixon',
  'Garrett Winters',
  'Ashton Cox',
  'Cedric Kelly',
  'Airi Satou',
  'Brielle Williamson',
  'Herrod Chandler',
  'Rhona Davidson',
  'Colleen Hurst',
  'Sonya Frost',
  'Jena Gaines',
  'Quinn Flynn',
  'Charde Marshall',
  'Haley Kennedy',
  'Tatyana Fitzpatrick'
];

const positions = [
  'System Architect',
  'Accountant',
  'Junior Technical Author',
  'Senior Javascript Developer',
  'Software Engineer',
  'Office Manager',
  'Support Lead',
  'Sales Assistant',
  'Developer',
  'Marketing Designer',
  'Regional Director'
];

const offices = [
  'Edinburgh',
  'Tokyo',
  'San Francisco',
  'London',
  'New York',
  'Singapore',
  'Sydney',
  'Paris',
  'Berlin'
];

export const datatableRows: DataTableRow[] = Array.from({ length: 57 }, (_, index) => {
  const name = names[index % names.length];
  const position = positions[index % positions.length];
  const office = offices[index % offices.length];
  const age = 21 + ((index * 3) % 35);
  const startDate = new Date(2011, (index * 7) % 12, ((index * 13) % 27) + 1)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .replace(/ /g, ' ');
  const salary = `$${(42000 + (index * 1300) % 120000).toLocaleString('en-US')}`;

  return { name, position, office, age, startDate, salary };
});

export const basicTableRows: BasicTableRow[] = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  name: `Item ${index + 1}`,
  price: `$${index + 1}`
}));
