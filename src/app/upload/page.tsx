'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const router = useRouter();

  const handleFileUpload = async (fileType: 'cities' | 'salaries', file: File) => {
    setUploading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', fileType);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: `${fileType === 'cities' ? '城市标准' : '工资'}数据上传成功！` });
      } else {
        setMessage({ type: 'error', text: data.error || '上传失败' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '上传过程中发生错误' });
    } finally {
      setUploading(false);
    }
  };

  const handleCalculate = async () => {
    setUploading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: `计算完成！共处理 ${data.count} 名员工的数据。` });
        setTimeout(() => {
          router.push('/results');
        }, 2000);
      } else {
        setMessage({ type: 'error', text: data.error || '计算失败' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '计算过程中发生错误' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-12 text-gray-900">
            数据管理中心
          </h1>

          {/* 消息提示 */}
          {message && (
            <div
              className={`mb-6 p-4 rounded-lg ${
                message.type === 'success'
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
              }`}
            >
              {message.text}
            </div>
          )}

          <div className="space-y-8">
            {/* 城市数据上传 */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">
                上传城市社保标准
              </h2>
              <p className="text-gray-600 mb-4">
                请上传包含城市社保基数、上限、缴费比例等信息的Excel文件
              </p>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload('cities', file);
                }}
                disabled={uploading}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100
                  disabled:opacity-50"
              />
            </div>

            {/* 工资数据上传 */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">
                上传员工工资数据
              </h2>
              <p className="text-gray-600 mb-4">
                请上传包含员工工号、姓名、月份、工资金额等信息的Excel文件
              </p>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload('salaries', file);
                }}
                disabled={uploading}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100
                  disabled:opacity-50"
              />
            </div>

            {/* 执行计算按钮 */}
            <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">
                执行计算
              </h2>
              <p className="text-gray-600 mb-4">
                点击按钮将根据上传的数据计算每位员工的社保费用（当前使用佛山标准）
              </p>
              <button
                onClick={handleCalculate}
                disabled={uploading}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-semibold
                  hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed
                  transition-colors duration-200"
              >
                {uploading ? '处理中...' : '执行计算并存储结果'}
              </button>
            </div>

            {/* 返回首页 */}
            <div className="text-center">
              <a
                href="/"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                返回首页
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}