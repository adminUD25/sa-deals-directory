
export interface Business {
  id: string;
  name: string;
  address: string;
  category: string;
  specials: string;
  description: string;
  website?: string;
  offerLink?: string;
  status: 'approved' | 'pending' | 'rejected';
}

export type AppView = 'directory' | 'form' | 'admin';