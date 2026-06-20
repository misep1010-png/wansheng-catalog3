# 万晟 Wansheng 产品报价系统

LIZARD 莱瑟塔 & VIBRANT 台球皇冠 产品目录 + 在线报价 + 后台管理系统。

包含三个部分：
- **客户选品页面**（`/`）— 浏览产品、按颜色选择、加入购物车
- **报价设置工具**（同一页面内）— 销售按数量/品类设置折扣，生成报价单
- **管理后台**（`/admin`）— 密码登录后可随时修改产品、价格、图片、查看历史报价

技术栈：Next.js（React 全栈框架）+ PostgreSQL 数据库 + Drizzle ORM。图片以压缩后的 base64 形式直接存在数据库里，不需要额外的图床/存储服务，部署更简单。

---

## 一、本地运行（用于开发/测试，非必须）

如果你只是想部署上线，可以跳到「二、部署上线」。

```bash
npm install
cp .env.example .env     # 然后编辑 .env，填入你的数据库连接信息
npm run db:push          # 创建数据表
npm run db:seed          # 导入初始的 50 个系列 / 240 个 SKU
npm run dev               # 启动开发服务器 http://localhost:3000
```

---

## 二、部署上线

推荐组合：**Vercel**（托管网站，免费）+ **Neon**（托管 PostgreSQL 数据库，免费额度足够这个项目用）。整个过程不需要会写代码，跟着步骤点鼠标就行，大约 15-20 分钟。

### 第 1 步：创建数据库（Neon）

1. 打开 https://neon.tech ，用 GitHub 或邮箱注册一个免费账号
2. 创建一个新项目（New Project），随便起个名字，比如 `wansheng-db`
3. 创建成功后，Neon 会给你一个 **连接字符串**（Connection String），形如：
   ```
   postgresql://user:password@xxxxx.neon.tech/neondb?sslmode=require
   ```
   复制保存好这一长串文字，等下要用。

> 也可以用 Supabase（https://supabase.com）或 Railway（https://railway.app），步骤类似，都有免费额度。

### 第 2 步：把代码上传到 GitHub

1. 打开 https://github.com ，注册/登录账号
2. 新建一个仓库（New repository），比如叫 `wansheng-catalog`，设为 Private（私有）
3. 把这个项目文件夹的代码上传上去。最简单的方式：在仓库页面找到 "uploading an existing file"，把整个项目文件夹（除了 `node_modules` 和 `.next` 这两个文件夹不用传）拖进去上传

   或者如果你熟悉命令行：
   ```bash
   cd wansheng-app
   git init
   git add .
   git commit -m "first commit"
   git remote add origin <你的仓库地址>
   git push -u origin main
   ```

### 第 3 步：部署到 Vercel

1. 打开 https://vercel.com ，用 GitHub 账号登录（这样能直接看到你刚上传的仓库）
2. 点击 "Add New" → "Project"
3. 选择刚才的 `wansheng-catalog` 仓库，点击 Import
4. 在 "Environment Variables" 这一步，添加三个变量（值从下面对应位置获取）：

   | 变量名 | 值 |
   |---|---|
   | `DATABASE_URL` | 第 1 步从 Neon 复制的连接字符串 |
   | `ADMIN_PASSWORD` | 你自己设置一个管理后台密码 |
   | `SESSION_SECRET` | 随便一串足够长的随机字符（比如 32 位随机字母数字） |

5. 点击 Deploy，等待 1-2 分钟构建完成
6. 完成后 Vercel 会给你一个网址，形如 `https://wansheng-catalog.vercel.app`，这就是你的网站了

### 第 4 步：初始化数据库表 + 导入产品数据

这一步只需要做一次。在你自己电脑上（已经 `npm install` 过的项目文件夹里）：

```bash
# 临时把 .env 里的 DATABASE_URL 换成 Neon 的连接字符串（生产环境的）
npm run db:push     # 创建数据表结构
npm run db:seed     # 导入 50 个系列、240 个 SKU 的初始数据（含图片）
```

执行完后，刷新你的 Vercel 网址，应该就能看到完整的产品目录了。

### 第 5 步（可选）：绑定自己的域名

在 Vercel 项目的 Settings → Domains 里可以添加自己的域名（比如 `catalog.yourcompany.com`），跟着提示在你的域名服务商那边加一条 DNS 记录即可，免费。

---

## 三、日常使用

### 客户访问

把网址（`https://你的域名` 或 Vercel 给的网址）直接发给客户即可，客户打开就能浏览选品、生成报价单。

### 你自己改产品/价格/图片

访问 `你的网址/admin`，输入你设置的 `ADMIN_PASSWORD` 登录，就能：
- 修改任意产品的价格、名称、材质、尺寸、MOQ
- 上传新图片（点击产品缩略图即可更换，会自动压缩，不需要提前处理）
- 新增/删除/归档某个颜色或整个系列（"归档" = 暂时隐藏，不在客户端显示，但数据保留，可随时恢复）
- 查看所有客户确认过的历史报价单（"报价记录" 标签页）

改完之后**立即生效**，客户刷新页面就能看到最新数据，不需要重新部署。

### 修改管理密码

在 Vercel 项目的 Settings → Environment Variables 里把 `ADMIN_PASSWORD` 改成新密码，保存后 Vercel 会自动重新部署（约 1 分钟），之后用新密码登录即可。

---

## 四、技术细节（给后续维护的开发者看）

- **`src/db/schema.ts`** — 数据库表结构（系列 series / 颜色变体 color_variant / 报价 quote / 报价明细 quote_line）
- **`src/app/api/`** — 所有后端接口：`/api/series` 是公开的产品目录接口；`/api/admin/*` 需要登录态 cookie 才能访问；`/api/quotes` 是客户确认报价时调用的保存接口
- **`src/app/CatalogApp.tsx`** + **`src/app/components/`** — 客户端三步流程（选品 → 调价 → 报价单）
- **`src/app/admin/`** — 管理后台（登录页 + 仪表盘 + 系列编辑器 + 报价记录）
- **图片处理**：上传图片时，浏览器端用 Canvas 把图片压缩到 320px 宽、JPEG 质量 78%，转成 base64 后直接存数据库的 `img` 字段，没有用任何需要服务器原生编译的图片库（如 sharp），这样部署到 Vercel 这类 Serverless 平台不会有兼容性问题
- **管理员登录**：没有用户名/用户表，只有一个共享密码（存在 `ADMIN_PASSWORD` 环境变量里），登录后写一个签名的 JWT cookie（7 天有效期）。这适合小团队内部使用，如果以后需要多人各自登录、权限分级，需要额外开发用户系统

### 重新生成完整产品目录（如果以后供应商发来新版 PDF）

`src/db/seed-data.json` 是初始导入用的产品数据快照。如果以后要整体替换成新版本的产品信息表，需要重新跑一遍数据提取流程（把新 PDF 喂给 Claude 重新生成这个 JSON 文件），然后清空数据库重新 `db:push` + `db:seed`。日常的单个产品改价格/改图片不需要这一步，直接用管理后台改就行。
