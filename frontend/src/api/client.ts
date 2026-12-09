import axios from "axios";

// Token'ın localStorage'daki anahtarı (AuthContext de bunu kullanacak)
export const TOKEN_KEY = "token";

// Tek ortak istemci: adres yalnızca .env'den gelir
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten önce: token varsa Authorization başlığına ekle
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Backend'in hata gövdesi: { error: { message: "..." } }
type ApiErrorBody = {
  error?: { message?: string };
};

// Hatanın HTTP durum kodu (yanıt yoksa undefined)
export function getStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined;
}

// Yakalanan hatayı kullanıcıya gösterilecek tek cümleye çevirir
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Sunucuya ulaşılamadı.";
    }
    const status = error.response.status;
    if (status === 401) return "Giriş yapmalısınız.";
    if (status === 403) return "Bu etkinlik size ait değil.";
    if (status === 404) return "Kayıt bulunamadı.";

    const body = error.response.data as ApiErrorBody | undefined;
    return body?.error?.message ?? "Bir hata oluştu.";
  }
  return "Bir hata oluştu.";
}