// Everything about the shop in one place. Swap these for the client's real details.
export const CO = { phone: '(555) 010-0177', tel: '+15550100177', email: 'hello@rondoh.example' };
export const SHOPS = [
  { id: 'market', name: 'Market Lane', street: '12 Market Lane, Example City', about: 'The first one. You can watch the glaze being poured from the sidewalk.', hours: [['Monday to Friday', '7 am to 6 pm'], ['Weekend', '8 am to 8 pm']] },
  { id: 'arches', name: 'Station Arches', street: 'Arch 4, Station Road, Example City', about: 'Two minutes from the platforms, and open late for the last train home.', hours: [['Monday to Friday', '6 am to 10 pm'], ['Weekend', '8 am to 11 pm']] },
] as const;
export const shop = (id: unknown) => SHOPS.find((s) => s.id === id);
