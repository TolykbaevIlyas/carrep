
export interface CarEntry {
  car: Car;
  url: string;
}

// Типы для фильтров
export interface CarFilters {
  brand: string;
  model: string;
  color: string;
  sort: string;
  direction: string;
}

export interface Car {
  id?: number;
  brand: string;
  model: string;
  year: number;
  price: number;
}

export interface CarResponse {
  content: Car[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

export interface Car {
  id?: number;
  brand: string;
  model: string;
  color?: string; // Опционально, если у тебя есть color в бекенде
  year: number;
  price: number;
}

export interface CarResponse {
  content: Car[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}

// Убираем ненужные типы если они не используются
export interface CarEntry {
  car: Car;
  url: string;
}

export interface CarFilters {
  brand: string;
  model: string;
  color: string;
  sort: string;
  direction: string;
}