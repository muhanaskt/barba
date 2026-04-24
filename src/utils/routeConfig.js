export const navItems = [
  { path: '/', label: 'Home', namespace: 'home', number: '01 / 04', chromeTone: 'dark' },
  { path: '/work', label: 'Work', namespace: 'work', number: '02 / 04', chromeTone: 'dark' },
  { path: '/about', label: 'About', namespace: 'about', number: '03 / 04', chromeTone: 'dark' },
  { path: '/contact', label: 'Contact', namespace: 'contact', number: '04 / 04', chromeTone: 'dark' }
];

const fallbackRoute = {
  path: '*',
  label: 'Missing',
  namespace: 'missing',
  number: '00 / 00',
  chromeTone: 'dark'
};

export function getRouteConfig(pathname) {
  return navItems.find((item) => item.path === pathname) ?? fallbackRoute;
}
