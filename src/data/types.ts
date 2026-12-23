export interface Credentials {
  username: string;
  password: string;
}

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export interface ProductSummary {
  name: string;
  description: string;
  price: number;
}
