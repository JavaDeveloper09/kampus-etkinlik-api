// Backend'in döndürdüğü kullanıcı (şifre hiçbir zaman gelmez)
export interface User {
  _id: string;
  name: string;
  email: string;
}