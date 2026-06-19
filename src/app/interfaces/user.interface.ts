export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Administrador' | 'Almacén' | 'Ventas';
}

export interface LoginRequest {
  email: string;
  password: string;
}
