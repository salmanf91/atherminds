// Company contact and location metadata shared across Navbar, Footer, Contact, and JSON-LD.
// Keep placeholder slots marked TODO(owner) until replaced with verified business details.

export const COMPANY = {
  name: 'Atherminds',
  // TODO(owner): Confirm registered legal entity name (e.g., Atherminds Software Pvt Ltd or LLP).
  legalName: 'Atherminds',
  tagline: 'Custom software, ERPNext implementation, Tally sync, and web & mobile apps built for growing Indian businesses.',
  city: 'Mangaluru',
  state: 'Karnataka',
  country: 'India',
  // TODO(owner): Add PIN code if you want it shown publicly with the office address.
  streetAddress: 'Milestone 25, Balmatta',
  displayLocation: 'Mangaluru, Karnataka, India',
  phone: '+91 87480 77464',
  phoneHref: 'tel:+918748077464',
  email: 'sales@atherminds.com',
  whatsappNumber: '918748077464',
  whatsappPrefill: 'Hi Atherminds, I would like to discuss a software project.',
  // TODO(owner): Confirm exact office latitude and longitude once street address is finalized.
  geo: {
    latitude: null,
    longitude: null,
  },
  // TODO(owner): Add verified social profile URLs (LinkedIn, GitHub, X).
  sameAs: [],
};

export function getWhatsAppHref() {
  if (COMPANY.whatsappNumber) {
    const cleanNum = COMPANY.whatsappNumber.replace(/[^\d]/g, '');
    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(COMPANY.whatsappPrefill)}`;
  }
  return '/contact?channel=whatsapp';
}
