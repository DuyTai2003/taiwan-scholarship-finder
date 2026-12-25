# 🎓 Taiwan Scholarship Finder — Học Bổng Đài Loan

<div align="center">

**🇬🇧 English** &nbsp;|&nbsp; **🇻🇳 Tiếng Việt** &nbsp;|&nbsp; **🇨🇳 简体中文** &nbsp;|&nbsp; **🇹🇼 繁體中文**

*A scholarship search tool for Vietnamese students to study in Taiwan*

[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)
[![i18n](https://img.shields.io/badge/i18n-4%20languages-brightgreen)](#)

[🌐 Live Demo](https://duytai2003.github.io/taiwan-scholarship-finder/) · [📝 Report Bug](https://github.com/DuyTai2003/taiwan-scholarship-finder/issues)

</div>

## 📸 Preview / 預覽

![Desktop search](./screenshots/finder-2027.jpg)

[Mobile preview](./screenshots/mobile-2027.jpg)

### Admissions and funding

The fall 2027 update covers NTU (undergraduate), NCKU, NYCU, NCCU and TIGP. The dates describe admissions. Each record links to the admission period and to the provider's funding terms. Older records are retained for reference. A saved ID follows the institution when its entry is updated.

- Add reviewed calls in [rounds.js](./src/data/rounds.js) with a stable ID, source links, review date, funding category, degree levels and all four translations. Keep the original dataset for records without an update.
- Use Taiwan dates (YYYY-MM-DD) and 24-hour times (HH:mm). An exact cutoff closes the entry at that instant. Date-only entries stay visible until the day ends in Taipei. Applicants should confirm the actual time.
- Run `npm test` and `npm run build` after editing. The tests use a fixed snapshot date so that old rounds cannot silently roll into the next cycle.
- Filters are stored in the URL. Bookmarks stay in the current browser. A saved-only URL uses the recipient's bookmarks.



---

## 🇬🇧 English

### Overview

**Taiwan Scholarship Finder** is an open-source web application that helps Vietnamese students easily search and compare scholarship programs for studying in Taiwan. Data is aggregated from official sources of the Taiwanese government, universities, and international organizations.

This project was developed as part of an undergraduate **Computer Science** application portfolio for Taiwanese universities.

### ✨ Key Features

- 🔍 **Smart Search** — Search by university name, scholarship, organization with unaccent support
- Filter by degree, provider, funding and Taiwan admission status. Compare up to three entries.
- 🌐 **Multilingual (i18n)** — Supports 4 languages: Vietnamese, English, 简体中文, 繁體中文
- Save a shortlist in this browser and reopen it from the header.
- 📄 **Pagination** — Page navigation with goto page, first/last buttons
- 📱 **Responsive Design** — Mobile, tablet, and desktop compatible
- ♿ **Accessible** — ARIA labels, screen-reader support, keyboard navigation
- ⚠️ **Error Boundary** — Graceful error handling with retry

### 🏗️ Architecture

```
src/
├── App.jsx                    # Root component + layout orchestration
├── main.jsx                   # React
├── components/
│   ├── EmptyState/            # No results state with reset button
│   ├── ErrorBoundary/         # Runtime error catcher
│   ├── Footer/                # Site footer
│   ├── Header/                # Sticky header + language switcher
│   ├── Hero/                  # Taipei SVG
│   ├── Pagination/            # Pagination with first/last/jump
│   ├── ScholarshipGrid/       # Grid layout + scholarship cards
│   ├── SearchFilters/         # Search bar + multi-filter controls
│   └── Details.jsx            # Compare · So sánh · 比較 · 比较
├── context/
│   ├── FavoritesContext.jsx   # Favorites state (localStorage)
│   └── LanguageContext.jsx    # Language state + auto-detection
├── data/
│   ├── rounds.js              # 2027
│   ├── interface.js           # VI · EN · 繁 · 简
│   ├── i18n.json              # 4-language translation data
│   └── scholarships.json      # Scholarship dataset
├── hooks/
│   └── useScholarships.js     # Filter + search + pagination logic
└── styles/
    └── global.css             # CSS variables + reset + utilities
```

### 🛠️ Tech Stack

| Technology | Purpose |
|-----------|----------|
| React 18 | UI Framework |
| Vite 5 | Ultra-fast build tool |
| CSS Modules | Scoped CSS, no conflicts |

### 🚀 Quick Start

```bash
git clone https://github.com/DuyTai2003/taiwan-scholarship-finder.git
cd taiwan-scholarship-finder
npm install
npm run dev          # Dev server (http://localhost:5173)
npm run build        # Production build
npm run preview      # Preview production build
```

### 🔗 Links

- GitHub: [DuyTai2003/taiwan-scholarship-finder](https://github.com/DuyTai2003/taiwan-scholarship-finder)
- Live Demo: [GitHub Pages](https://duytai2003.github.io/taiwan-scholarship-finder/)

---

## 🇻🇳 Tiếng Việt

### Tổng Quan

**Taiwan Scholarship Finder** là ứng dụng web mã nguồn mở giúp sinh viên Việt Nam dễ dàng tìm kiếm và so sánh các chương trình học bổng du học Đài Loan. Dữ liệu được tổng hợp từ các nguồn chính thức của chính phủ, trường đại học và tổ chức quốc tế tại Đài Loan.

Dự án này được phát triển như một phần trong hồ sơ ứng tuyển ngành **Khoa Học Máy Tính (Computer Science)** bậc đại học tại Đài Loan.

### ✨ Tính Năng Nổi Bật

- 🔍 **Tìm kiếm thông minh** — Tìm theo tên trường, học bổng, tổ chức với hỗ trợ unaccent search
- Lọc theo bậc học, đơn vị, mức tài trợ và trạng thái tuyển sinh theo giờ Đài Loan. So sánh tối đa ba mục.
- 🌐 **Đa ngôn ngữ (i18n)** — Hỗ trợ 4 ngôn ngữ: Tiếng Việt, English, 简体中文, 繁體中文
- Lưu danh sách trên trình duyệt và mở lại từ thanh đầu trang.
- 📄 **Phân trang** — Điều hướng trang với goto page, nút đầu/cuối
- 📱 **Responsive** — Tương thích mobile, tablet, desktop
- ♿ **Accessibility** — ARIA labels, hỗ trợ screen-reader, điều hướng bàn phím
- ⚠️ **Error Boundary** — Xử lý lỗi runtime với nút thử lại

### 🏗️ Kiến Trúc

```
src/
├── App.jsx                    # Component gốc + điều phối layout
├── main.jsx                   # React
├── components/
│   ├── EmptyState/            # Trạng thái không tìm thấy + nút reset
│   ├── ErrorBoundary/         # Bắt lỗi runtime
│   ├── Footer/                # Chân trang
│   ├── Header/                # Header sticky + chọn ngôn ngữ
│   ├── Hero/                  # Taipei SVG
│   ├── Pagination/            # Phân trang với first/last/jump
│   ├── ScholarshipGrid/       # Grid layout + card học bổng
│   ├── SearchFilters/         # Thanh tìm kiếm + bộ lọc
│   └── Details.jsx            # Compare · So sánh · 比較 · 比较
├── context/
│   ├── FavoritesContext.jsx   # State yêu thích (localStorage)
│   └── LanguageContext.jsx    # State ngôn ngữ + tự động phát hiện
├── data/
│   ├── rounds.js              # 2027
│   ├── interface.js           # VI · EN · 繁 · 简
│   ├── i18n.json              # Dữ liệu dịch 4 ngôn ngữ
│   └── scholarships.json      # Dữ liệu học bổng
├── hooks/
│   └── useScholarships.js     # Logic lọc + tìm kiếm + phân trang
└── styles/
    └── global.css             # CSS variables + reset + utilities
```

### 🛠️ Công Nghệ Sử Dụng

| Công Nghệ | Mục Đích |
|-----------|----------|
| React 18 | UI Framework |
| Vite 5 | Build tool siêu nhanh |
| CSS Modules | Scoped CSS, không xung đột |

### 🚀 Khởi Động Nhanh

```bash
git clone https://github.com/DuyTai2003/taiwan-scholarship-finder.git
cd taiwan-scholarship-finder
npm install
npm run dev          # Dev server (http://localhost:5173)
npm run build        # Build production
npm run preview      # Xem trước bản production
```

---

## 🇨🇳 简体中文

### 概述

**台湾奖学金查询系统**是一个开源网页应用，帮助越南学生轻松搜索和比较赴台留学的奖学金项目。数据来源于台湾政府、大学和国际机构的官方渠道。

本项目是为申请台湾大学**计算机科学**本科专业而开发的作品集项目。

### ✨ 核心功能

- 🔍 **智能搜索** — 按大学名称、奖学金、机构搜索，支持无重音搜索
- 按学历、机构、资助类型和招生状态筛选。可同时比较三项，时间以台湾时间为准。
- 🌐 **多语言** — 支持4种语言：越南语、英语、简体中文、繁體中文
- 在浏览器中收藏并从页首查看。
- 📄 **分页导航** — 支持跳转页码、首页/末页按钮
- 📱 **响应式设计** — 兼容手机、平板、桌面端
- ♿ **无障碍访问** — ARIA 标签、屏幕阅读器支持、键盘导航
- ⚠️ **错误边界** — 运行时错误优雅处理，支持重试

### 🏗️ 架构

```
src/
├── App.jsx                    # 根组件 + 布局编排
├── main.jsx                   # React
├── components/
│   ├── EmptyState/            # 无结果状态 + 重置按钮
│   ├── ErrorBoundary/         # 运行时错误捕获
│   ├── Footer/                # 页脚
│   ├── Header/                # 粘性头部 + 语言切换
│   ├── Hero/                  # Taipei SVG
│   ├── Pagination/            # 分页（首页/末页/跳转）
│   ├── ScholarshipGrid/       # 网格布局 + 奖学金卡片
│   ├── SearchFilters/         # 搜索栏 + 多维筛选
│   └── Details.jsx            # Compare · So sánh · 比較 · 比较
├── context/
│   ├── FavoritesContext.jsx   # 收藏状态（localStorage）
│   └── LanguageContext.jsx    # 语言状态 + 自动检测
├── data/
│   ├── rounds.js              # 2027
│   ├── interface.js           # VI · EN · 繁 · 简
│   ├── i18n.json              # 四语翻译数据
│   └── scholarships.json      # 奖学金数据集
├── hooks/
│   └── useScholarships.js     # 筛选 + 搜索 + 分页逻辑
└── styles/
    └── global.css             # CSS 变量 + 重置 + 工具类
```

### 🛠️ 技术栈

| 技术 | 用途 |
|-----------|----------|
| React 18 | UI 框架 |
| Vite 5 | 超快构建工具 |
| CSS Modules | 作用域 CSS，无冲突 |

### 🚀 快速开始

```bash
git clone https://github.com/DuyTai2003/taiwan-scholarship-finder.git
cd taiwan-scholarship-finder
npm install
npm run dev          # 开发服务器 (http://localhost:5173)
npm run build        # 生产构建
npm run preview      # 预览生产版本
```

---

## 🇹🇼 繁體中文

### 概述

**台灣獎學金查詢系統**是一個開源網頁應用，幫助越南學生輕鬆搜尋和比較赴台留學的獎學金項目。資料來源於台灣政府、大學和國際機構的官方管道。

本專案是為申請台灣大學**資訊工程學系（Computer Science）**學士班而開發的作品集專案。

### ✨ 核心功能

- 🔍 **智慧搜尋** — 按大學名稱、獎學金、機構搜尋，支援無重音符號搜尋
- 按學位、機構、補助類別及招生狀態篩選。可同時比較三項，時間以臺灣時間為準。
- 🌐 **多語言** — 支援4種語言：越南語、英語、簡體中文、繁體中文
- 在瀏覽器中收藏，從頁首查看。
- 📄 **分頁導航** — 支援跳轉頁碼、首頁/末頁按鈕
- 📱 **響應式設計** — 相容手機、平板、桌面端
- ♿ **無障礙存取** — ARIA 標籤、螢幕閱讀器支援、鍵盤導航
- ⚠️ **錯誤邊界** — 執行時期錯誤優雅處理，支援重試

### 🏗️ 架構

```
src/
├── App.jsx                    # 根元件 + 佈局編排
├── main.jsx                   # React
├── components/
│   ├── EmptyState/            # 無結果狀態 + 重置按鈕
│   ├── ErrorBoundary/         # 執行時期錯誤捕獲
│   ├── Footer/                # 頁腳
│   ├── Header/                # 黏性頭部 + 語言切換
│   ├── Hero/                  # Taipei SVG
│   ├── Pagination/            # 分頁（首頁/末頁/跳轉）
│   ├── ScholarshipGrid/       # 網格佈局 + 獎學金卡片
│   ├── SearchFilters/         # 搜尋欄 + 多維篩選
│   └── Details.jsx            # Compare · So sánh · 比較 · 比较
├── context/
│   ├── FavoritesContext.jsx   # 收藏狀態（localStorage）
│   └── LanguageContext.jsx    # 語言狀態 + 自動偵測
├── data/
│   ├── rounds.js              # 2027
│   ├── interface.js           # VI · EN · 繁 · 简
│   ├── i18n.json              # 四語翻譯資料
│   └── scholarships.json      # 獎學金資料集
├── hooks/
│   └── useScholarships.js     # 篩選 + 搜尋 + 分頁邏輯
└── styles/
    └── global.css             # CSS 變數 + 重置 + 工具類
```

### 🛠️ 技術棧

| 技術 | 用途 |
|-----------|----------|
| React 18 | UI 框架 |
| Vite 5 | 超快建構工具 |
| CSS Modules | 作用域 CSS，無衝突 |

### 🚀 快速開始

```bash
git clone https://github.com/DuyTai2003/taiwan-scholarship-finder.git
cd taiwan-scholarship-finder
npm install
npm run dev          # 開發伺服器 (http://localhost:5173)
npm run build        # 生產建構
npm run preview      # 預覽生產版本
```

### 👨‍💻 About the Author

Nguyen Truong Duy (阮長維) — Aspiring Computer Science student applying to Taiwan universities.

GitHub: [DuyTai2003/taiwan-scholarship-finder](https://github.com/DuyTai2003/taiwan-scholarship-finder)

---

<div align="center">

Built with ❤️ using React 18, Vite 5 and Vitest

MIT License © 2026 Nguyen Truong Duy

</div>
