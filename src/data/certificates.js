// Cada certificado aponta para a página de verificação da Coursera.
const verify = (id) => `https://coursera.org/verify/${id}`

export const certificates = [
  { title: 'Introduction to HTML, CSS, & JavaScript', issuer: 'IBM', date: { pt: '16 de out. de 2026', en: 'Oct 16, 2026' }, href: verify('58JZP3QB59DJ') },
  { title: 'UX / UI: Fundamentos para o design de interface', issuer: 'Universidade de São Paulo', badge: 'USP', date: { pt: '3 de out. de 2026', en: 'Oct 3, 2026' }, href: verify('FO6LCCVVFFGD') },
  { title: 'Learn Tailwind CSS', issuer: 'Scrimba', date: { pt: '6 de out. de 2026', en: 'Oct 6, 2026' }, href: verify('JS2903OLCTO0') },
  { title: 'React Basics', issuer: 'Meta', date: { pt: '20 de nov. de 2026', en: 'Nov 20, 2026' }, href: verify('KJ8UE6T9TK8R') },
  { title: 'Python Basics', issuer: 'University of Michigan', badge: 'MICHIGAN', date: { pt: '30 de set. de 2026', en: 'Sep 30, 2026' }, href: verify('MACJNPCEDIQ2') },
  { title: 'JavaScript Basics', issuer: 'University of California, Davis', badge: 'UC DAVIS', date: { pt: '6 de out. de 2026', en: 'Oct 6, 2026' }, href: verify('T6L4E9EC279N') },
  { title: 'Create High-Fidelity Designs and Prototypes in Figma', issuer: 'Google', date: { pt: '6 de out. de 2026', en: 'Oct 6, 2026' }, href: verify('YON11GINYMJO') },
]
