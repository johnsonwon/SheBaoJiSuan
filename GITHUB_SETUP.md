# GitHub 上传指南

## 步骤 1：在GitHub上创建新仓库

1. 访问 https://github.com
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - Repository name: `SheBaoJiSuan-1218`
   - Description: `五险一金计算器 - 基于Next.js的企业员工社保公积金费用计算工具`
   - 选择 Public 或 Private（根据你的需求）
   - **不要**勾选 "Initialize this repository with a README"（因为我们已经有本地代码）

## 步骤 2：连接本地仓库到GitHub

创建仓库后，GitHub会显示快速设置页面。运行以下命令（将 `YOUR_USERNAME` 替换为你的GitHub用户名）：

```bash
# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/SheBaoJiSuan-1218.git

# 推送到GitHub
git push -u origin master
```

## 步骤 3：如果需要身份验证

如果提示输入用户名和密码：
- 用户名：你的GitHub用户名
- 密码：你的Personal Access Token（不是GitHub密码）

### 创建Personal Access Token

1. 访问 https://github.com/settings/tokens
2. 点击 "Generate new token"
3. 勾选 `repo` 权限
4. 生成并复制token（token只显示一次）

## 完成后

你的代码就会被推送到GitHub，访问 https://github.com/YOUR_USERNAME/SheBaoJiSuan-1218 即可查看。

## 注意事项

- 确保在 `.env.local` 文件中配置了正确的Supabase凭据
- 不要将 `.env.local` 文件上传到GitHub（已在.gitignore中排除）