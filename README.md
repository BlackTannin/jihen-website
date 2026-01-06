# 极衡科技官网 - 静态网站

这是一个独立的静态HTML网站，专门为SEO优化而设计。

## 项目结构

```
website-static/
├── index.html              # 主页面
├── assets/
│   ├── css/
│   │   └── style.css      # 样式文件
│   ├── js/
│   │   └── main.js        # JavaScript交互
│   └── images/            # 图片资源（需要从 public/website/ 复制）
├── robots.txt             # 搜索引擎爬虫配置
├── sitemap.xml            # 网站地图
└── README.md              # 说明文档
```

## 使用说明

### 1. 修改域名

在以下文件中将 `yourdomain.com` 替换为你的实际域名：

- `index.html` - SEO标签中的URL
- `robots.txt` - Sitemap URL
- `sitemap.xml` - 网站URL

### 2. 部署

#### 方式一：直接部署到静态托管服务

- **GitHub Pages**: 将文件推送到GitHub仓库，启用Pages功能
- **Netlify**: 拖拽文件夹到Netlify
- **Vercel**: 使用Vercel CLI或网页上传
- **阿里云OSS / 腾讯云COS**: 上传所有文件到存储桶，开启静态网站托管

#### 方式二：使用Nginx部署

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/website-static;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## SEO优化特性

✅ **完整的Meta标签**
- Title、Description、Keywords
- Open Graph标签（Facebook分享）
- Twitter Card标签

✅ **结构化数据（JSON-LD）**
- Organization schema
- 帮助搜索引擎理解网站内容

✅ **语义化HTML**
- 使用正确的HTML5语义标签
- 良好的内容层次结构

✅ **robots.txt 和 sitemap.xml**
- 指导搜索引擎爬虫
- 提供网站地图

✅ **性能优化**
- 纯静态HTML，加载速度快
- 无框架依赖，体积小
- 响应式设计，移动端友好

## 功能说明

- **平滑滚动**: 点击导航链接会平滑滚动到对应区域
- **Tabs切换**: 客户案例区域的标签切换功能
- **响应式设计**: 支持桌面、平板、手机等不同设备

## 注意事项

1. **图片路径**: 确保所有图片都放在 `assets/images/` 目录下
2. **域名配置**: 部署前记得修改所有URL为实际域名
3. **联系信息**: 修改页脚按钮的联系方式
4. **内容更新**: 直接编辑 `index.html` 即可更新内容

## 维护建议

- 定期更新 `sitemap.xml` 中的 `lastmod` 日期
- 根据内容变化调整SEO关键词
- 监控Google Search Console了解SEO效果
- 定期检查图片是否正常加载

