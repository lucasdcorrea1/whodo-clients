// src/types/Consultancy.ts

export interface ConsultancySubscription {
  signedAt: string; // Data de assinatura
  hours: number;    // Número de horas contratadas
  planId: "growth" | "premium" | "enterprise" | string; // Identificador do plano
}

export interface Consultancy {
  id: number;
  message: string;
  createdAt: string;
  viewed: boolean;
  name: string;       // Nome do cliente
  email: string;      // Email do cliente
  subscription: ConsultancySubscription;
}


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

// src/types/Product.ts

export interface ProductImage {
  url: string;
  isMain: boolean; // obrigatória
}

export interface Product {
  id?: string;
  name: string;
  sku?: string;
  description: string; // obrigatória; use uma string vazia se não houver valor
  price: number;
  priceDiscount?: number;
  stockQuantity?: number;
  weight?: number;
  isActive?: boolean;
  freeShipping?: boolean;
  categories?: string[];
  images?: ProductImage[];
  seoTags?: string[];
  seoBrands?: string[];
  seoTitle?: string;
  seoDescription?: string;
}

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
  templateJsonData?: string; // Opcional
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

