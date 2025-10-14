import { Company } from "./company";
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  companyId?: string | null; 
  createdAt?: string;
  company?: Company;

}
