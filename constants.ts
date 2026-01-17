
import { Property, TeamMember, PortfolioProject } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Azure Peninsula',
    location: 'Malibu, California',
    price: '$12,500,000',
    beds: 6,
    baths: 7.5,
    sqft: 8500,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    category: 'Portfolio',
    description: 'A modern architectural masterpiece perched on the cliffs of Malibu.'
  },
  {
    id: '2',
    title: 'Skyline Residences',
    location: 'Dubai, UAE',
    price: '$4,200,000',
    beds: 3,
    baths: 4,
    sqft: 3200,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    category: 'Project',
    status: 'Under Construction',
    description: 'Ultra-luxury apartments featuring panoramic views of the Burj Khalifa.'
  },
  {
    id: '3',
    title: 'The Verdant Manor',
    location: 'Cotswolds, UK',
    price: '£8,900,000',
    beds: 8,
    baths: 6,
    sqft: 12000,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1200',
    category: 'Portfolio',
    description: 'A historic estate blended with contemporary luxury amenities.'
  },
  {
    id: '4',
    title: 'Lumina Waterfront',
    location: 'Miami, Florida',
    price: '$6,750,000',
    beds: 4,
    baths: 5,
    sqft: 4800,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
    category: 'Project',
    status: 'Pre-Launch',
    description: 'Boutique waterfront living with private docks and infinity pools.'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Alexander Vance',
    role: 'Chief Architect',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    bio: 'Pioneer of modern minimalist living with 20 years of global experience.'
  },
  {
    id: '2',
    name: 'Elena Rodriguez',
    role: 'Principal Broker',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    bio: 'Specializing in high-value asset acquisition for international clients.'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: '1',
    title: 'AVD Recidencia',
    location: 'Bandra, Mumbai',
    category: 'AVD Recidencia',
    image: '/PortfolioProjects/avdRecidencia.png',
    status: 'Completed',
    type: 'Residential',
    description: 'Premium residential towers with modern amenities and contemporary design.'
  },
  {
    id: '2',
    title: 'Amin Alturus',
    location: 'Bandra, Mumbai',
    category: 'Amin Alturus',
    image: '/PortfolioProjects/aminAltrus.png',
    status: 'Completed',
    type: 'Residential',
    description: 'Elegant high-rise living with panoramic city views and world-class facilities.'
  },
  {
    id: '3',
    title: 'AVD AVADH',
    location: 'Kamatnagar, Bhiwandi',
    category: 'AVD-AVADH',
    image: '/PortfolioProjects/awadBhiwandi.png',
    status: 'Ongoing',
    type: 'Residential',
    description: 'A residential building of 1+2 BHK luxury apartments designed according to customer specifications.'
  },
  {
    id: '4',
    title: 'The Business Point',
    location: 'Andheri West, Mumbai',
    category: 'The Business Point',
    image: '/PortfolioProjects/theBusinessPoint.png',
    status: 'Completed',
    type: 'Commercial',
    description: 'Premium commercial space in the heart of Andheri West, perfect for modern businesses.'
  },
  {
    id: '5',
    title: 'AVD Universe',
    location: 'Thane, Mumbai',
    category: 'AVD BHIWANDI',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800',
    status: 'Ongoing',
    type: 'Residential',
    description: 'Futuristic residential complex with smart home features and sustainable design.'
  },
  {
    id: '6',
    title: 'AVD Heights',
    location: 'Bhiwandi, Mumbai',
    category: 'AVD BHIWANDI',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    status: 'Upcoming',
    type: 'Residential',
    description: 'Upcoming luxury residential project with stunning architecture and premium finishes.'
  }
];
