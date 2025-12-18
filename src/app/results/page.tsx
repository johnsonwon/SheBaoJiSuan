'use client';

import { useEffect, useState } from 'react';
import { Result } from '@/types/database';

export default function ResultsPage() {
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const response = await fetch('/api/results');
      const data = await response.json();

      if (response.ok) {
        setResults(data);
      } else {
        setError(data.error || '获取数据失败');
      }
    } catch (err) {
      setError('网络错误');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency: 'CNY',
    }).format(amount);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">加载中...</p>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <div className="text-red-600 mb-4">错误: {error}</div>
            <button
              onClick={fetchResults}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              重试
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (results.length === 0) {
    return (
      <main className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-gray-600 mb-6">暂无计算结果</p>
            <a
              href="/upload"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              去上传数据
            </a>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900">
            计算结果
          </h1>

          {/* 统计信息 */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">员工总数</p>
              <p className="text-2xl font-bold text-gray-900">{results.length}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">总缴费基数</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(results.reduce((sum, r) => sum + r.contribution_base, 0))}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <p className="text-sm text-gray-600 mb-2">公司总费用</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(results.reduce((sum, r) => sum + r.company_fee, 0))}
              </p>
            </div>
          </div>

          {/* 结果表格 */}
          <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      员工姓名
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                      年度月平均工资
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                      缴费基数
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-900">
                      公司应缴费用
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {results.map((result, index) => (
                    <tr key={result.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {result.employee_name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 text-right">
                        {formatCurrency(result.avg_salary)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 text-right">
                        {formatCurrency(result.contribution_base)}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-green-600 text-right">
                        {formatCurrency(result.company_fee)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 返回首页 */}
          <div className="text-center mt-8">
            <a
              href="/"
              className="text-blue-600 hover:text-blue-800 underline mr-4"
            >
              返回首页
            </a>
            <a
              href="/upload"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              上传新数据
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}