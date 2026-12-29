export const nav = [
  { label: 'Home', href: '' }, { label: 'About us', href: 'about/' },
  { label: 'Products', href: 'package/' }, { label: 'Contact', href: 'contact/' },
];
export const footerNav = [
  { label: 'Home', href: '' }, { label: 'About Us', href: 'about/' }, { label: 'Products', href: 'package/' },
  { label: 'Contact', href: 'contact/' }, { label: 'Terms and Conditions', href: '#' }, { label: 'Cookie Policy', href: '#' },
];
export const contact = { phone: 'Phone: +9652759735', tel: '+9652759735', website: 'Website: Petted.com.vn', url: 'https://petted.com.vn' };
export const social = [{ name: 'Facebook', icon: 'f', href: '#' }, { name: 'Instagram', icon: '◎', href: '#' }, { name: 'X', icon: '𝕏', href: '#' }];
// Dán địa chỉ nhận form (vd. Formspree) vào đây. Để trống thì form chưa gửi đi.
export const formEndpoint = '';
export const url = (p = '') => p.startsWith('#') ? p : import.meta.env.BASE_URL.replace(/\/?$/, '/') + p;
export const img = (name: string) => url(`assets/photos/${name}.jpg`);
