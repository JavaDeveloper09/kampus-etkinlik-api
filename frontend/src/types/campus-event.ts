export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

// Kategori listesi (form ve filtre bunu kullanır)
export const CATEGORIES: Category[] = ["Seminer", "Atölye", "Söyleşi", "Yarışma"];

// API'den gelen etkinlik (backend'deki Event modeliyle aynı)
export interface CampusEvent {
  _id: string; // MongoDB kimliği
  title: string;
  category: Category;
  date: string; // GG-AA-YYYY, örn. "15-10-2026"
  time: string; // SS:DD, örn. "14:00"
  location: string;
  capacity: number;
  description: string;
  owner: string; // etkinliği oluşturan kullanıcının _id'si
  createdAt: string;
  updatedAt: string;
}

// Formdaki değerler: kategori boş olabilir; tarih YYYY-AA-GG; kontenjan metin
export interface EventFormData {
  title: string;
  category: Category | "";
  date: string;
  time: string;
  location: string;
  capacity: string;
  description: string;
}

// API'ye gönderilen gövde: _id ve owner yok (owner'ı backend token'dan bulur)
export interface EventInput {
  title: string;
  category: Category;
  date: string; // GG-AA-YYYY
  time: string;
  location: string;
  capacity: number;
  description: string;
}

// Her alana en fazla bir hata mesajı
export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;