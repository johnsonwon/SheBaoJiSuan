import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { calculateAllEmployees } from '@/lib/calculator';
import { City, Salary, Result } from '@/types/database';
import { CalculationResult } from '@/types/calculator';

export async function POST(request: NextRequest) {
  try {
    // 不解析请求体，直接使用固定的佛山数据
    console.log('收到计算请求，使用佛山数据');

      // 直接获取第一条城市数据（佛山）
    const { data: cityData, error: cityError } = await supabaseAdmin
      .from('cities')
      .select('*')
      .limit(1)
      .single();

    if (cityError || !cityData) {
      return NextResponse.json({ error: '请先上传城市社保标准数据' }, { status: 404 });
    }

    // 类型断言
    const city = cityData as City;

    // 获取所有工资数据
    const { data: salaryData, error: salaryError } = await supabaseAdmin
      .from('salaries')
      .select('*');

    if (salaryError) {
      console.error('获取工资数据错误:', salaryError);
      return NextResponse.json({ error: '获取工资数据失败' }, { status: 500 });
    }

    if (!salaryData || salaryData.length === 0) {
      return NextResponse.json({ error: '没有工资数据，请先上传' }, { status: 400 });
    }

    // 计算所有员工的社保费用
    const calculatedResults: CalculationResult[] = calculateAllEmployees(salaryData as Salary[], {
      city_name: city.city_name,
      base_min: city.base_min,
      base_max: city.base_max,
      rate: city.rate,
    });

    // 转换为数据库Result类型
    const results: Omit<Result, 'id' | 'created_at'>[] = calculatedResults.map(r => ({
      employee_name: r.employee_name,
      avg_salary: r.avg_salary,
      contribution_base: r.contribution_base,
      company_fee: r.company_fee,
    }));

    // 清空现有的结果数据
    await supabaseAdmin.from('results').delete().neq('id', 0);

    // 插入新的计算结果
    const { error: insertError } = await supabaseAdmin
      .from('results')
      .insert(results);

    if (insertError) {
      console.error('插入计算结果错误:', insertError);
      return NextResponse.json({ error: '保存计算结果失败' }, { status: 500 });
    }

    return NextResponse.json({
      message: '计算完成',
      count: results.length,
      results: results,
    });
  } catch (error) {
    console.error('计算处理错误:', error);
    return NextResponse.json({ error: '计算过程中发生错误' }, { status: 500 });
  }
}