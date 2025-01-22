// Centralize a definição da interface em um arquivo compartilhado
export interface Consultancy {
  id: number;
  type: string;
  message: string;
  viewed: boolean;
  createdAt: string;
  name: string; // Client name
  email: string; // Client email
};

export interface Plan {
  id: string;
  name: string;
  oldPrice: number;
  newPrice: number;
  description: string;
  details: string[];
  images: string[];
  gradient: string;
  buttonGradient: string;
  border: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string; // Opcional
  price: number;
  stock: number;
  images?: { id: string; url: string; isMain: boolean }[]; // Opcional
};

export interface PaginatedResponse<T> {
  items: T[];
  totalPages: number;
};

export interface Subscription {
  id: string;
  value: number;
};

export interface Company {
  id: string;
  name: string;
  themeId: string;
  description?: string; // Opcional
  logoUrl?: string; // Opcional
};
export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  likes: number;
  views: number;
  createdAt: string;
  imageUrls?: string[]; // Permite múltiplas imagens
  authorProfile?: { // Novo campo opcional para autor
    fullName?: string; // Nome completo do autor
    imageProfile?: string; // URL da imagem de perfil do autor
  };
}

export interface AuthResponse {
  token: string;
  user: User;
  data: any;
};

export interface UserRole {
  roleName: string;
};

export interface User {
  id: number;
  name: string;
  email: string;
  userRoles: UserRole[];
  profile?: {
    imageProfile?: string; // Torna a propriedade opcional para evitar erros quando não for definida
  };
};

