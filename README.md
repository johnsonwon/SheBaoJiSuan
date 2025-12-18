# 五险一金计算器

一个基于Next.js和Supabase的企业员工社保公积金费用计算工具。

## 功能特点

- 支持Excel文件批量导入城市社保标准和员工工资数据
- 自动计算每位员工的年度月平均工资
- 根据城市社保标准确定缴费基数
- 计算公司应缴纳的社保费用
- 清晰的结果展示界面

## 技术栈

- **前端**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **数据库**: Supabase (PostgreSQL)
- **语言**: TypeScript

## 快速开始

### 1. 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn

### 2. 安装依赖

```bash
npm install
```

### 3. 配置Supabase

1. 访问 [Supabase](https://supabase.com) 并创建新项目
2. 在项目中创建以下三张表：

```sql
-- 城市社保标准表
CREATE TABLE cities (
  id SERIAL PRIMARY KEY,
  city_name TEXT NOT NULL,
  year TEXT NOT NULL,
  base_min INTEGER NOT NULL,
  base_max INTEGER NOT NULL,
  rate FLOAT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 员工工资表
CREATE TABLE salaries (
  id SERIAL PRIMARY KEY,
  employee_id TEXT NOT NULL,
  employee_name TEXT NOT NULL,
  month TEXT NOT NULL, -- Format: YYYYMM
  salary_amount INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 计算结果表
CREATE TABLE results (
  id SERIAL PRIMARY KEY,
  employee_name TEXT NOT NULL,
  avg_salary FLOAT NOT NULL,
  contribution_base FLOAT NOT NULL,
  company_fee FLOAT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

3. 在项目设置中获取API密钥
4. 创建 `.env.local` 文件并配置环境变量：

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 4. 运行项目

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 使用说明

### 1. 上传数据

- **城市数据**: 包含城市名、年份、基数下限、基数上限、缴费比例
- **工资数据**: 包含员工工号、姓名、月份、工资金额

Excel文件格式示例：

城市数据（cities.xlsx）:
```
city_name | year | base_min | base_max | rate
佛山      | 2024 | 1900     | 28020    | 0.15
```

工资数据（salaries.xlsx）:
```
employee_id | employee_name | month   | salary_amount
001         | 张三          | 202401  | 8000
001         | 张三          | 202402  | 8000
```

### 2. 执行计算

点击"执行计算"按钮，系统将：
- 按员工分组计算年度月平均工资
- 根据佛山社保标准确定缴费基数
- 计算公司应缴纳费用
- 保存计算结果

### 3. 查看结果

在结果页面可以查看：
- 每位员工的平均工资
- 实际缴费基数
- 公司应缴费用
- 汇总统计信息

## 项目结构

```
src/
├── app/                # Next.js页面
│   ├── api/           # API路由
│   ├── upload/        # 上传页面
│   └── results/       # 结果页面
├── lib/               # 工具库
│   ├── supabase.ts    # Supabase客户端
│   ├── calculator.ts  # 计算逻辑
│   └── excel-parser.ts # Excel解析
├── types/             # TypeScript类型定义
└── components/        # React组件
```

## 扩展计划

- [ ] 支持多城市选择
- [ ] 增加数据导出功能
- [ ] 添加历史记录管理
- [ ] 优化大数据量处理性能