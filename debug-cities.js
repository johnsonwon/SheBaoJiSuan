// 调试城市数据
const xlsx = require('xlsx');

try {
  // 读取城市文件
  const workbook = xlsx.readFile('D:/Web ProJect/SheBaoJiSuan-1218/cities.xlsx');
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(worksheet);

  console.log('城市数据:');
  data.forEach((row, index) => {
    console.log(`行 ${index + 1}:`, {
      city_name: row.city_name || row.city_namte || row['城市名'] || '未知',
      city_namte: row.city_namte,
      year: row.year,
      base_min: row.base_min,
      base_max: row.base_max,
      rate: row.rate
    });
  });
} catch (error) {
  console.error('错误:', error);
}