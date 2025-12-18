import { City, Salary } from '@/types/database';
import { CalculationResult, EmployeeSalaryGroup, CityRate } from '@/types/calculator';

/**
 * 按员工姓名分组并计算年度月平均工资
 */
export function groupSalariesByEmployee(salaries: Salary[]): EmployeeSalaryGroup[] {
  const grouped = salaries.reduce((acc, salary) => {
    if (!acc[salary.employee_name]) {
      acc[salary.employee_name] = {
        employee_name: salary.employee_name,
        total_salary: 0,
        month_count: 0,
        avg_salary: 0,
      };
    }

    acc[salary.employee_name].total_salary += salary.salary_amount;
    acc[salary.employee_name].month_count += 1;

    return acc;
  }, {} as Record<string, EmployeeSalaryGroup>);

  // 计算平均工资
  return Object.values(grouped).map(group => ({
    ...group,
    avg_salary: Math.round(group.total_salary / group.month_count),
  }));
}

/**
 * 根据城市社保标准确定缴费基数
 */
export function determineContributionBase(
  avgSalary: number,
  cityRate: CityRate
): number {
  const { base_min, base_max } = cityRate;

  if (avgSalary < base_min) {
    return base_min;
  } else if (avgSalary > base_max) {
    return base_max;
  } else {
    return avgSalary;
  }
}

/**
 * 计算单个员工的社保费用
 */
export function calculateEmployeeFee(
  employeeGroup: EmployeeSalaryGroup,
  cityRate: CityRate
): CalculationResult {
  const contribution_base = determineContributionBase(
    employeeGroup.avg_salary,
    cityRate
  );

  const company_fee = contribution_base * cityRate.rate;

  return {
    employee_name: employeeGroup.employee_name,
    avg_salary: employeeGroup.avg_salary,
    contribution_base,
    company_fee: Math.round(company_fee * 100) / 100, // 保留两位小数
  };
}

/**
 * 批量计算所有员工的社保费用
 */
export function calculateAllEmployees(
  salaries: Salary[],
  cityRate: CityRate
): CalculationResult[] {
  const employeeGroups = groupSalariesByEmployee(salaries);

  return employeeGroups.map(group =>
    calculateEmployeeFee(group, cityRate)
  );
}