export interface CalculationResult {
  employee_name: string;
  avg_salary: number;
  contribution_base: number;
  company_fee: number;
}

export interface CityRate {
  city_name: string;
  base_min: number;
  base_max: number;
  rate: number;
}

export interface EmployeeSalaryGroup {
  employee_name: string;
  total_salary: number;
  month_count: number;
  avg_salary: number;
}