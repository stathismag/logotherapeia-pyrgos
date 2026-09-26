import { contact } from './settings.js';

export const footerSocials = [
	contact.facebook && { name: 'Facebook', url: contact.facebook, icon: 'mdi:facebook' },
	contact.instagram && { name: 'Instagram', url: contact.instagram, icon: 'mdi:instagram' },
].filter(Boolean);

export const footerLists = [
	{
		title: 'Το Κέντρο',
		items: [
			{ title: 'Υπηρεσίες', slug: '/services' },
			{ title: 'Σχετικά', slug: '/about' },
			{ title: 'Επικοινωνία', slug: '/contact' },
		],
	},
	{
		title: 'Υπηρεσίες',
		items: [
			{ title: 'Λογοθεραπεία', slug: '/services#logotherapeia' },
			{ title: 'Εργοθεραπεία', slug: '/services#ergotherapeia' },
			{ title: 'Παιγνιοθεραπεία', slug: '/services#paignioterapeia' },
		],
	},
	{
		title: 'Επικοινωνία',
		items: [
			{ title: contact.city, slug: '/contact' },
			{ title: 'Κλείστε ραντεβού', slug: '/contact#form' },
		],
	},
];
