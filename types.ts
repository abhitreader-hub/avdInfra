
export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  category: 'Portfolio' | 'Project';
  status?: 'Under Construction' | 'Completed' | 'Pre-Launch';
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  status: 'Completed' | 'Ongoing' | 'Upcoming';
  type: 'Residential' | 'Commercial';
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
