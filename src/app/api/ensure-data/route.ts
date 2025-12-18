import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST() {
  try {
    // 插入佛山的社保标准
    const { error } = await supabaseAdmin
      .from('cities')
      .insert({
        city_name: '佛山',
        year: '2024',
        base_min: 1900,
        base_max: 28020,
        rate: 0.15
      });

    if (error && !error.message.includes('duplicate')) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: '数据已就绪'
    });
  } catch (error) {
    return NextResponse.json({
      error: (error as Error).message
    }, { status: 500 });
  }
}