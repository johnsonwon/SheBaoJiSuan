import * as xlsx from 'xlsx';
import { City, Salary } from '@/types/database';

export interface CityExcelRow {
  city_name: string;
  year: string;
  base_min: number;
  base_max: number;
  rate: number;
}

export interface SalaryExcelRow {
  employee_id: string;
  employee_name: string;
  month: string;
  salary_amount: number;
}

/**
 * 解析城市标准Excel文件
 */
export function parseCityExcel(buffer: ArrayBuffer): City[] {
  const workbook = xlsx.read(buffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet) as any[];

  return data.map((row: any) => ({
    city_name: String(row.city_name || row['city_name'] || row['城市名'] || '').trim(),
    year: String(row.year || row['year '] || row['年份'] || '').trim(),
    base_min: Number(row.base_min || row['base_min '] || row['基数下限'] || 0),
    base_max: Number(row.base_max || row['base_max '] || row['基数上限'] || 0),
    rate: Number(row.rate || row['rate '] || row['比例'] || 0),
  })).filter(city => city.city_name && city.year);
}

/**
 * 解析工资Excel文件
 */
export function parseSalaryExcel(buffer: ArrayBuffer): Salary[] {
  const workbook = xlsx.read(buffer, { type: 'buffer' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet) as any[];

  return data.map((row: any) => ({
    employee_id: String(row.employee_id || row['employee_id '] || row['员工工号'] || '').trim(),
    employee_name: String(row.employee_name || row['employee_name '] || row['员工姓名'] || '').trim(),
    month: String(row.month || row['month '] || row['月份'] || '').replace(/[-\s]/g, '').trim(), // 移除连字符和空格
    salary_amount: Number(row.salary_amount || row['salary_amount '] || row['工资金额'] || 0),
  })).filter(salary =>
    salary.employee_id &&
    salary.employee_name &&
    salary.month &&
    salary.salary_amount > 0
  );
}