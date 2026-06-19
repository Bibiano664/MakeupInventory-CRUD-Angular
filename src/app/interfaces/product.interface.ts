export type ProductCategory = 'Base' | 'Labial' | 'Sombras' | 'Brochas' | 'Skincare' | 'Otro';
export type ProductStatus = 'Disponible' | 'Bajo stock' | 'Agotado';

export interface Product {
  id: number;
  name: string;
  brand: string;
  category: ProductCategory;
  shade: string;
  price: number;
  stock: number;
  minStock: number;
  expirationDate: string;
  imageUrl: string;
  description: string;
  favorite: boolean;
}
