import { OrderItem } from './product';

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
}
