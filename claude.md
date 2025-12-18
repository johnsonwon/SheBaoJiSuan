# 五险一金计算器项目 - 上下文管理中枢

## 项目概述
本项目是一个Web应用，用于计算公司为员工缴纳的五险一金费用。系统通过导入城市社保标准和员工工资数据，自动计算每位员工的公司应缴费用。

## 技术栈
- **前端**: Next.js 14 (App Router) + TypeScript
- **样式**: Tailwind CSS
- **后端/数据库**: Supabase (PostgreSQL + 实时API)
- **文件处理**: xlsx (Excel解析)

## 项目结构
```
SheBaoJiSuan-1218/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 认证相关页面
│   ├── api/               # API路由
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   ├── upload/            # 数据上传页
│   └── results/           # 结果展示页
├── lib/                   # 工具库
│   ├── supabase.ts       # Supabase客户端
│   ├── calculator.ts     # 计算核心逻辑
│   └── excel-parser.ts   # Excel解析工具
├── types/                 # TypeScript类型定义
│   ├── database.ts       # 数据库类型
│   └── calculator.ts     # 计算相关类型
├── components/            # React组件
│   ├── ui/               # 基础UI组件
│   ├── upload/           # 上传相关组件
│   └── results/          # 结果展示组件
├── public/               # 静态资源
├── .env.local           # 环境变量
└── package.json         # 项目依赖
```

## 数据库设计

### 表结构

#### 1. cities - 城市社保标准表
```typescript
interface City {
  id: number;
  city_name: string;    // 城市名
  year: string;         // 年份
  base_min: number;     // 社保基数下限
  base_max: number;     // 社保基数上限
  rate: number;         // 综合缴纳比例 (0-1)
}
```

#### 2. salaries - 员工工资表
```typescript
interface Salary {
  id: number;
  employee_id: string;     // 员工工号
  employee_name: string;   // 员工姓名
  month: string;          // 年份月份 (YYYYMM)
  salary_amount: number;   // 工资金额
}
```

#### 3. results - 计算结果表
```typescript
interface Result {
  id: number;
  employee_name: string;     // 员工姓名
  avg_salary: number;        // 年度月平均工资
  contribution_base: number; // 最终缴费基数
  company_fee: number;       // 公司缴纳金额
}
```

## 核心业务逻辑

### 计算流程
1. **数据读取**: 从salaries表获取所有工资数据
2. **分组计算**: 按employee_name分组，计算每位员工的年度月平均工资
3. **基数确定**:
   - 获取目标城市的社保基数（base_min, base_max）
   - 比较平均工资与基数范围，确定最终缴费基数
   - 规则：低于下限用下限，高于上限用上限，中间用实际值
4. **费用计算**: company_fee = contribution_base × rate
5. **结果存储**: 将计算结果保存到results表

### 关键函数
```typescript
// 计算单个员工的公司应缴费用
async function calculateEmployeeFee(
  employeeName: string,
  cityData: City
): Promise<Result>

// 批量计算所有员工
async function calculateAllEmployees(cityName: string): Promise<Result[]>

// 确定缴费基数
function determineContributionBase(
  avgSalary: number,
  baseMin: number,
  baseMax: number
): number
```

## 页面功能说明

### 1. 首页 (/)
- **功能**: 应用入口和导航中心
- **组件**:
  - Header (项目标题)
  - 导航卡片容器
    - 数据上传卡片 (链接到 /upload)
    - 结果查询卡片 (链接到 /results)
- **交互**: 点击卡片进行页面跳转

### 2. 数据上传页 (/upload)
- **功能**: 数据管理和计算触发
- **组件**:
  - 文件上传组件 (支持Excel格式)
  - 操作按钮组
    - 上传城市数据按钮 (导入到cities表)
    - 上传工资数据按钮 (导入到salaries表)
    - 执行计算按钮 (触发批量计算)
  - 操作反馈 (成功/错误提示)
- **交互**:
  - 选择Excel文件
  - 解析并导入数据
  - 触发计算逻辑

### 3. 结果展示页 (/results)
- **功能**: 计算结果可视化
- **组件**:
  - 数据表格 (展示results表所有数据)
    - 列：员工姓名、平均工资、缴费基数、公司费用
  - 空状态提示 (无数据时显示)
  - 刷新按钮 (重新加载数据)
- **交互**:
  - 页面自动加载最新数据
  - 表格排序功能（可选）

## 开发任务清单 (TodoList)

### Phase 1: 环境搭建 ✅
- [x] 分析项目需求
- [x] 创建开发计划
- [ ] 初始化Next.js项目
- [ ] 配置TypeScript
- [ ] 安装Tailwind CSS
- [ ] 配置Supabase

### Phase 2: 基础设施
- [ ] 设置项目目录结构
- [ ] 配置环境变量
- [ ] 创建TypeScript类型定义
- [ ] 设置Supabase数据库表
- [ ] 配置Row Level Security

### Phase 3: 核心功能开发
- [ ] 实现Excel文件解析
- [ ] 开发数据库操作接口
- [ ] 实现核心计算逻辑
- [ ] 创建API路由
- [ ] 开发错误处理机制

### Phase 4: UI开发
- [ ] 实现首页导航卡片
- [ ] 开发文件上传组件
- [ ] 创建数据表格组件
- [ ] 添加加载状态
- [ ] 实现响应式布局

### Phase 5: 集成与测试
- [ ] 集成前后端功能
- [ ] 端到端测试
- [ ] 性能优化
- [ ] 用户体验优化

### Phase 6: 部署与文档
- [ ] 配置生产环境
- [ ] 部署应用
- [ ] 编写用户文档
- [ ] 准备演示数据

## 重要注意事项
1. **数据验证**: 导入Excel时需要验证数据格式和完整性
2. **错误处理**: 提供清晰的错误提示信息
3. **性能考虑**: 大量数据时的分批处理
4. **安全性**: 配置适当的数据库访问权限
5. **用户体验**: 提供操作反馈和进度提示

## 当前项目状态
- 项目阶段：规划阶段
- 已完成：需求分析、技术选型、开发计划
- 待进行：环境初始化、基础框架搭建