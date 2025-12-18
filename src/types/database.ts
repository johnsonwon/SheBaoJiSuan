export interface City {
  id: number;
  city_name: string;
  year: string;
  base_min: number;
  base_max: number;
  rate: number;
  created_at?: string;
}

export interface Salary {
  id: number;
  employee_id: string;
  employee_name: string;
  month: string; // Format: YYYYMM
  salary_amount: number;
  created_at?: string;
}

export interface Result {
  id: number;
  employee_name: string;
  avg_salary: number;
  contribution_base: number;
  company_fee: number;
  created_at?: string;
}

export interface Database {
  public: {
    Tables: {
      cities: {
        Row: City;
        Insert: Omit<City, 'id' | 'created_at'>;
        Update: Partial<City>;
      };
      salaries: {
        Row: Salary;
        Insert: Omit<Salary, 'id' | 'created_at'>;
        Update: Partial<Salary>;
      };
      results: {
        Row: Result;
        Insert: Omit<Result, 'id' | 'created_at'>;
        Update: Partial<Result>;
      };
    };
  };
}