import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { parseCityExcel, parseSalaryExcel } from '@/lib/excel-parser';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const type = formData.get('type') as 'cities' | 'salaries';

    if (!file) {
      return NextResponse.json({ error: '请选择文件' }, { status: 400 });
    }

    if (!type || !['cities', 'salaries'].includes(type)) {
      return NextResponse.json({ error: '无效的文件类型' }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();

    if (type === 'cities') {
      console.log('开始解析城市Excel文件...');
      const cities = parseCityExcel(buffer);
      console.log('解析结果:', cities);

      if (cities.length === 0) {
        console.error('解析出的城市数据为空');
        return NextResponse.json({ error: 'Excel文件中没有有效的城市数据，请检查文件格式' }, { status: 400 });
      }

      // 清空现有数据并插入新数据
      console.log('清空cities表...');
      await supabaseAdmin.from('cities').delete().neq('id', 0);

      console.log('插入城市数据...');
      const { data, error } = await supabaseAdmin.from('cities').insert(cities).select();

      if (error) {
        console.error('插入城市数据错误:', error);
        return NextResponse.json({ error: `数据插入失败: ${error.message}` }, { status: 500 });
      }

      console.log('插入成功，插入数量:', data?.length);
      return NextResponse.json({ message: `成功导入 ${cities.length} 条城市数据` });
    } else {
      console.log('开始解析工资Excel文件...');
      const salaries = parseSalaryExcel(buffer);
      console.log('解析结果:', salaries);

      if (salaries.length === 0) {
        console.error('解析出的工资数据为空');
        return NextResponse.json({ error: 'Excel文件中没有有效的工资数据，请检查文件格式' }, { status: 400 });
      }

      // 清空现有数据并插入新数据
      console.log('清空salaries表...');
      await supabaseAdmin.from('salaries').delete().neq('id', 0);

      console.log('插入工资数据...');
      const { data, error } = await supabaseAdmin.from('salaries').insert(salaries).select();

      if (error) {
        console.error('插入工资数据错误:', error);
        return NextResponse.json({ error: `数据插入失败: ${error.message}` }, { status: 500 });
      }

      console.log('插入成功，插入数量:', data?.length);
      return NextResponse.json({ message: `成功导入 ${salaries.length} 条工资数据` });
    }
  } catch (error) {
    console.error('上传处理错误:', error);
    return NextResponse.json({ error: '文件处理失败' }, { status: 500 });
  }
}