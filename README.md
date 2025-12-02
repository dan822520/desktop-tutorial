# 资产二维码管理系统

一个面向汽车零部件制造业的资产全生命周期管理系统，支持资产入库、在用、调拨、维修、盘点、报废等全流程管理，通过二维码实现"一物一码"的精细化管理。

## 📋 项目概述

### 业务背景
- **行业**：汽车零部件实体制造
- **规模**：4个分公司，约400名员工
- **年产值**：约5亿元人民币
- **目标**：建立统一的数字化资产台账，实现盘点效率提升≥80%，账实一致率≥95%

### 核心功能
- ✅ 资产全生命周期管理（入库→在用→调拨→维修→盘点→报废）
- ✅ 二维码自动生成与打印
- ✅ 跨分公司资产调拨审批流程
- ✅ 设备报修与维修工单管理
- ✅ 智能盘点任务与报告
- ✅ 多角色权限管理（RBAC）
- ✅ 移动端扫码操作（H5/小程序）
- ✅ Web管理后台

## 🏗️ 技术架构

### 后端技术栈
- **框架**：Node.js + Express + TypeScript
- **数据库**：MySQL 5.7+
- **ORM**：Sequelize
- **认证**：JWT (JSON Web Token)
- **二维码**：qrcode库
- **文档**：RESTful API

### 前端技术栈
- **Web管理后台/接口测试台**：React 18 + TypeScript + Vite（原生组件实现，无第三方 UI 框架）
- **移动端 H5（可拓展为微信小程序）**：React 18 + Vite + `@zxing/browser`（内置扫码能力）
- **状态管理**：React Hooks（`useState`、`useEffect` 等）
- **HTTP 客户端**：原生 `fetch` 封装
- **构建工具**：Vite + TypeScript

### 数据库设计
核心数据表包括：
- 组织与用户：`org`、`department`、`role`、`user`、`user_role`
- 资产管理：`asset`、`asset_category`、`asset_photo`
- 业务流程：`asset_transfer`、`asset_repair`、`inventory_task`、`inventory_record`
- 系统日志：`audit_log`

## 📁 项目结构

```
.
├── packages/               # 共享包目录
│   └── shared/             # 前后端通用类型与工具
├── backend/                # 后端服务
│   ├── src/
│   │   ├── config/         # 配置文件
│   │   ├── database/       # 数据库迁移与种子数据
│   │   ├── controllers/    # 控制器
│   │   ├── models/         # Sequelize模型
│   │   ├── routes/         # 路由
│   │   ├── middleware/     # 中间件
│   │   ├── utils/          # 工具函数
│   │   └── index.ts        # 应用入口
│   ├── package.json
│   └── tsconfig.json
├── web-admin/              # Web管理后台
├── mobile-app/             # 移动端 H5 应用
├── docs/                   # 文档
├── .github/                # CI/CD 配置
└── package.json            # Monorepo 根配置
```

## 🚀 快速开始

### 环境要求
- Node.js >= 16.x
- MySQL >= 5.7
- npm 或 yarn

### 1. 安装依赖

本项目采用 Monorepo 结构，请在根目录执行安装：

```bash
npm install
```

这将自动安装所有子项目（backend, web-admin, mobile-app, shared）的依赖。

### 2. 配置环境变量

```bash
# 复制环境变量模板
cp backend/.env.example backend/.env

# 编辑配置文件
# 修改数据库连接信息、JWT密钥等
vi backend/.env
```

关键配置项：
```env
# 数据库配置
DB_HOST=localhost
DB_PORT=3307
DB_NAME=asset_qrcode_db
DB_USER=root
DB_PASSWORD=123456

# JWT配置
JWT_SECRET=your_jwt_secret_key_change_this_in_production

# 服务器配置
PORT=3000
NODE_ENV=development
```

### 3. 初始化数据库

本项目使用 Sequelize Migrations 管理数据库结构。

```bash
# 进入后端目录
cd backend

# 运行迁移（创建表结构）
npm run migrate

# 填充种子数据（创建初始角色和账号）
npm run db:seed
```


初始账号：
- **超级管理员**：用户名 `admin`，密码 `admin123`
- **测试员工**：用户名 `employee001`，密码 `123456`

> 提示：后续可以通过接口测试台中的“测试数据”面板或调用 `/api/test-data` 接口快速生成更多角色与业务数据。

### 5. 启动后端服务

```bash
# 在根目录运行（推荐）
npm run dev:backend

# 或进入目录运行
cd backend
npm run dev
```

服务启动后访问：http://localhost:3000

### 6. 启动前端应用

#### Web 管理后台（接口测试台）

```bash
# 在根目录运行
npm run dev:web
```

访问：http://localhost:5173（默认端口，可在 `vite.config.ts` 中调整）。

#### 移动端 H5（扫码入口，可封装为小程序 WebView）

```bash
# 在根目录运行
npm run dev:mobile
```

访问：http://localhost:4174。首次进入请配置 API 地址并使用有效账号登录，即可体验登录、扫码资产、查看个人信息等核心流程。

> 若需要在微信小程序中使用，可将 H5 应用部署到 HTTPS 域名并使用 WebView 方式嵌入，扫码能力沿用浏览器 API。

### 7. API测试

使用Postman或curl测试API：

```bash
# 健康检查
curl http://localhost:3000/health

# 登录
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# 获取资产列表（需要JWT token）
curl http://localhost:3000/api/assets \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 8. 测试数据填充工具

接口测试前端新增“测试数据”标签页（仅超级管理员可见），可一键完成以下操作：

1. **填充演示数据**：创建 3 个组织、3 个部门、4 个测试账号以及覆盖资产、调拨、维修、盘点的完整样例数据。
2. **卸载演示数据**：删除所有以 `TEST-` 标识的演示数据，避免污染自定义环境。
3. **查看状态**：随时查看测试数据是否已安装以及各业务实体数量。

填充后将新增以下测试账号（默认密码 `Test1234!`）：

| 用户名 | 角色 | 用途 |
|--------|------|------|
| `test-super` | SUPER_ADMIN | 验证超级管理员流程及测试数据面板 |
| `test-manager` | ORG_ADMIN | 演示调拨、盘点审批流程 |
| `test-tech` | REPAIR_STAFF, EMPLOYEE | 演示维修派工与扫码盘点 |
| `test-employee` | EMPLOYEE | 演示普通员工提交申请 |

也可以直接通过 API 进行操作（需要超级管理员 Token）：

```bash
# 查询测试数据状态
curl http://localhost:3000/api/test-data \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# 填充测试数据
curl -X POST http://localhost:3000/api/test-data \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# 卸载测试数据
curl -X DELETE http://localhost:3000/api/test-data \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 📚 API文档

## 📱 移动端 H5 功能概览

- **统一登录**：支持输入后端 API 地址与账号密码，完成 JWT 登录并缓存 Token。
- **扫码资产**：基于浏览器摄像头能力和 `@zxing/browser` 实现实时扫码，自动请求 `/api/assets/scan/:asset_id` 接口。
- **手动录入兜底**：扫码异常时可手动输入资产编号进行查询。
- **资产详情展示**：成功扫码后以卡片形式展示资产状态、位置、负责人、分类等关键信息。
- **个人中心**：展示当前用户组织、部门、角色信息，并支持在移动端直接调整 API 地址。
- **待办占位**：保留审批、盘点等高级功能入口，引导管理员前往 Web 后台处理。

> 该 H5 应用可作为微信小程序 WebView 外壳的核心页面代码，后续仅需封装微信登录或调用微信扫码能力即可无缝迁移。

## 🖥️ Web 管理后台（接口测试台）能力

- **账号登录与 Token 管理**：输入 API 地址与凭证后即可登录，自动缓存 Token 并展示 `/auth/profile` 响应。
- **资产模块**：提供资产列表、创建、详情、扫码查询、二维码批量生成等接口操作表单。
- **调拨 / 报修 / 盘点**：分别提供待办接口的调用器，方便在开发阶段验证流程 API。
- **组织与用户管理**：支持超级管理员维护组织、部门、用户、角色与分配关系。
- **测试数据面板**：一键安装/卸载官方测试数据集，便于演示环境初始化。

### 认证接口

| 方法 | 路径 | 说明 |
|------|------|------|
| POST | `/api/auth/login` | 用户登录 |
| GET | `/api/auth/profile` | 获取当前用户信息 |
| POST | `/api/auth/logout` | 用户登出 |

### 资产管理接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | `/api/assets` | 获取资产列表 | 所有用户 |
| GET | `/api/assets/:id` | 获取资产详情 | 所有用户 |
| GET | `/api/assets/scan/:asset_id` | 扫码查询资产 | 所有用户 |
| POST | `/api/assets` | 创建资产 | 管理员 |
| PUT | `/api/assets/:id` | 更新资产 | 管理员 |
| DELETE | `/api/assets/:id` | 删除资产（标记报废） | 管理员 |
| POST | `/api/assets/qrcode/batch` | 批量生成二维码 | 管理员 |

### 测试数据接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | `/api/test-data` | 获取测试数据安装状态及数量 | SUPER_ADMIN / ORG_ADMIN |
| POST | `/api/test-data` | 填充官方测试数据集 | SUPER_ADMIN |
| DELETE | `/api/test-data` | 卸载官方测试数据集 | SUPER_ADMIN |

### 调拨管理接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | `/api/transfers` | 获取调拨列表 | 所有用户 |
| POST | `/api/transfers` | 创建调拨申请 | 所有用户 |
| PUT | `/api/transfers/:id/approve` | 审批调拨 | 管理员 |

### 报修管理接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | `/api/repairs` | 获取维修工单列表 | 所有用户 |
| POST | `/api/repairs` | 创建报修 | 所有用户 |
| PUT | `/api/repairs/:id/assign` | 派单 | 管理员 |
| PUT | `/api/repairs/:id/complete` | 完成维修 | 维修人员/管理员 |

### 盘点管理接口

| 方法 | 路径 | 说明 | 权限 |
|------|------|------|------|
| GET | `/api/inventory/tasks` | 获取盘点任务列表 | 所有用户 |
| POST | `/api/inventory/tasks` | 创建盘点任务 | 管理员 |
| POST | `/api/inventory/tasks/:task_id/scan` | 扫码盘点 | 所有用户 |
| PUT | `/api/inventory/tasks/:id/finish` | 完成盘点 | 管理员 |
| GET | `/api/inventory/tasks/:id/report` | 获取盘点报告 | 所有用户 |

## 👥 角色权限说明

### 角色定义

| 角色代码 | 角色名称 | 权限范围 |
|---------|---------|---------|
| SUPER_ADMIN | 超级管理员 | 全部权限，可访问所有组织数据 |
| ORG_ADMIN | 分公司管理员 | 管理本公司资产、审批调拨/报修 |
| DEPT_ADMIN | 部门资产管理员 | 管理本部门资产、执行盘点 |
| REPAIR_STAFF | 维修人员 | 接收和处理维修工单 |
| EMPLOYEE | 普通员工 | 查看资产、提交报修/调拨申请 |

### 权限矩阵

| 功能 | 超管 | 分公司管理员 | 部门管理员 | 维修人员 | 员工 |
|-----|------|------------|-----------|---------|-----|
| 资产查看 | ✅ 全部 | ✅ 本公司 | ✅ 本部门 | ✅ 相关 | ✅ 相关 |
| 资产创建/编辑 | ✅ | ✅ | ✅ 部分字段 | ❌ | ❌ |
| 调拨申请 | ✅ | ✅ | ✅ | ❌ | ✅ |
| 调拨审批 | ✅ | ✅ | ❌ | ❌ | ❌ |
| 报修提交 | ✅ | ✅ | ✅ | ❌ | ✅ |
| 维修派单 | ✅ | ✅ | ✅ | ❌ | ❌ |
| 维修处理 | ✅ | ✅ | ✅ | ✅ | ❌ |
| 盘点任务创建 | ✅ | ✅ | ❌ | ❌ | ❌ |
| 盘点执行 | ✅ | ✅ | ✅ | ❌ | ❌ |

## 🔧 开发指南

### 添加新的API接口

1. **创建模型**（如果需要新表）
```typescript
// backend/src/models/YourModel.ts
import { Model, DataTypes } from 'sequelize';
import sequelize from '../config/database';

class YourModel extends Model {
  // 定义字段类型
}

YourModel.init({
  // 定义字段
}, {
  sequelize,
  tableName: 'your_table',
  timestamps: true
});

export default YourModel;
```

2. **创建控制器**
```typescript
// backend/src/controllers/yourController.ts
import { Request, Response, NextFunction } from 'express';
import { YourModel } from '../models';

export const getList = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await YourModel.findAll();
    res.json({ data });
  } catch (error) {
    next(error);
  }
};
```

3. **创建路由**
```typescript
// backend/src/routes/your-routes.ts
import { Router } from 'express';
import * as controller from '../controllers/yourController';
import { authenticate } from '../middleware/auth';

const router = Router();
router.use(authenticate);
router.get('/', controller.getList);

export default router;
```

4. **注册路由**
```typescript
// backend/src/index.ts
import yourRoutes from './routes/your-routes';
app.use('/api/your-resource', yourRoutes);
```

### 数据库迁移

生产环境建议使用专业的数据库迁移工具，如：
- Sequelize CLI
- TypeORM migrations
- 手动SQL脚本版本管理

### 代码规范

- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 统一使用 async/await 处理异步
- 错误统一通过 next(error) 传递给错误处理中间件
- 所有API返回格式统一：`{ data: ..., message: ... }` 或 `{ error: ... }`

## 🔒 安全建议

1. **生产环境必须修改**：
   - JWT_SECRET
   - 数据库密码
   - 默认管理员密码

2. **HTTPS部署**：生产环境必须使用HTTPS

3. **速率限制**：已内置，可根据实际需求调整

4. **SQL注入防护**：使用Sequelize参数化查询自动防护

5. **XSS防护**：前端需对用户输入进行转义

6. **CSRF防护**：JWT已经天然防护CSRF

## 📦 部署指南

> 需要跨平台的详细部署脚本与运维建议，请参阅 [docs/deployment.md](docs/deployment.md)。

### Docker部署（推荐）

```bash
# 构建后端镜像
cd backend
docker build -t asset-qrcode-backend .

# 运行容器
docker run -d \
  -p 3000:3000 \
  -e DB_HOST=your_db_host \
  -e DB_PASSWORD=your_db_password \
  --name asset-backend \
  asset-qrcode-backend
```

### 4. 启动前端接口测试台

```bash
cd web-admin
npm run dev
```

开发模式下默认监听 `http://localhost:5173`，通过浏览器访问即可。在登录页填写后端 API 地址（如 `http://localhost:3000/api`）与测试账号，登录后可在页面中直接调用资产、调拨、维修、盘点等核心接口，便于功能验证。

如需打包成静态站点，可执行：

```bash
npm run build
```

编译产物默认输出到 `web-admin/dist`，可部署到任意支持静态文件的服务器（Windows、macOS、Linux 环境均可使用 Node.js 安装依赖后构建）。

### Linux服务器部署

```bash
# 1. 安装Node.js和MySQL
# 2. 克隆代码
git clone <your-repo-url>
cd asset-qrcode-system/backend

# 3. 安装依赖
npm install --production

# 4. 构建
npm run build

# 5. 使用PM2管理进程
npm install -g pm2
pm2 start dist/index.js --name asset-backend
pm2 save
pm2 startup
```

### Nginx反向代理配置

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location / {
        root /path/to/web-admin/dist;
        try_files $uri $uri/ /index.html;
    }
}
```

## 🧪 测试

### 单元与集成测试

后端已集成 Jest 测试框架。

```bash
# 运行后端测试
npm test --workspace=backend
```

### CI/CD

本项目配置了 GitHub Actions，每次提交会自动运行构建和测试。

## 📈 性能优化建议

1. **数据库索引**：已在关键字段创建索引
2. **分页查询**：所有列表接口支持分页
3. **缓存策略**：可使用Redis缓存用户信息和权限
4. **CDN**：静态资源（二维码图片）使用CDN
5. **数据库连接池**：已配置Sequelize连接池

## 🐛 常见问题

### 1. 数据库连接失败
- 检查MySQL是否启动
- 检查.env中的数据库配置
- 确认数据库用户权限

### 2. JWT token过期
- 默认有效期7天，可在配置文件修改
- 前端需实现token刷新机制

### 3. 二维码图片无法访问
- 确保 `uploads/qrcodes` 目录存在
- 检查文件权限
- 确认静态文件服务配置正确

## 🛠️

## 🚀 私有化/内网部署指南 (Intranet Deployment)

本系统完全支持在公司内网或私有服务器上部署。我们提供了 `docker-compose` 配置，可一键拉起所有服务。

### 1. 准备工作
- 一台安装了 **Docker** 和 **Docker Compose** 的服务器（Linux/Windows/Mac 均可）。
- 确保服务器端口 `80` (Web) 和 `3306` (DB) 未被占用。

### 2. 部署步骤

1.  **获取代码**
    将项目代码上传至您的内网服务器。

2.  **构建前端资源**
    在服务器上（或本地构建后上传 `dist` 目录）：
    ```bash
    npm install
    npm run build --workspaces
    ```
    *注意：确保 `web-admin/dist` 和 `mobile-app/dist` 目录已生成。*

3.  **启动服务**
    在项目根目录下运行：
    ```bash
    docker-compose up -d
    ```

4.  **访问系统**
    - **Web 管理后台**: `http://服务器IP/`
    - **移动端 App**: `http://服务器IP/mobile/`
    - **API 接口**: `http://服务器IP/api/`

### 3. 关于 AI 模块的内网说明
- **外网访问**: 如果您启用了 AI 模块 (`ENABLE_AI_CHAT=true`)，后端服务器需要能够访问 `api.openai.com` (外网)。
- **纯内网模式**: 如果服务器无法访问外网，请在 `.env` 或 `docker-compose.yml` 中设置 `ENABLE_AI_CHAT=false`，系统将自动隐藏 AI 相关功能，不影响其他业务使用。
- **私有大模型**: 如果贵司有内部部署的大模型 (如 LLaMA, ChatGLM)，我们可以修改 `AIService` 接入您的内部 API 地址。

### 4. 数据备份
数据库文件默认挂载在 Docker Volume `db_data` 中。建议定期备份该 Volume 或使用 mysqldump 导出数据。
## 架构改进计划 (Refactoring Roadmap)

基于项目现状分析，计划进行以下架构优化与功能完善：

1.  **统一数据验证 (Data Validation)**
    - ✅ **已完成**：引入 `Joi` 中间件，统一处理请求参数校验。

2.  **工程化与代码复用 (Monorepo & Code Sharing)**
    - ✅ **已完成**：引入 Workspace 机制，提取 `packages/shared` 包。

3.  **增强日志与监控 (Logging)**
    - ✅ **已完成**：引入 `Winston` 日志库，实现分级日志管理。

4.  **自动化测试 (Testing)**
    - ✅ **已完成**：引入 `Jest`，完成核心业务逻辑的集成测试。

5.  **数据库迁移规范 (Database Migrations)**
    - ✅ **已完成**：引入 Sequelize CLI Migration 机制。

6.  **CI/CD 流水线**
    - ✅ **已完成**：配置 GitHub Actions，实现自动构建与测试。

## 🗺️ 路线图

### 已完成
- ✅ 后端核心API开发
- ✅ 数据库设计与实现
- ✅ 认证与权限系统
- ✅ 二维码生成功能

### 待开发
- ⏳ Web管理后台前端
- ⏳ 移动端H5应用
- ⏳ Excel批量导入导出
- ⏳ 数据报表与统计图表
- ⏳ 微信小程序版本
- ⏳ 与财务系统对接

## 📞 联系与支持

- 问题反馈：[GitHub Issues](your-repo-url/issues)
- 技术文档：[Wiki](your-repo-url/wiki)

## 📄 开源协议

MIT License

---

**注意**：本系统为企业内部使用，请妥善保管账号密码和敏感配置信息。
