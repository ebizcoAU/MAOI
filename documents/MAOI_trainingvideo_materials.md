# TalkPOS / Má ơi — Training Video Curriculum
## Product Manager: MAOIAI / TalkPOSAU
## Version: 1.0 · April 2026
## Classification: Internal — Do not distribute

---

## Overview

This curriculum defines **10 training topic series** for TalkPOS / Má ơi users.
Each topic is a standalone module with 2–6 subtopic videos, ordered so a new
business owner can watch from Topic 1 to Topic 10 and be fully operational.

Each video should be 3–10 minutes. Short sub-videos are preferred over long ones.
Total estimated curriculum: ~120 minutes of content.

---

## Topic 1 — Đăng ký & Lần đầu khởi động
### Registration & First Launch
**Audience:** Brand new users, day zero.
**Dependency:** None. This is the entry point.
**Design reference:** Decisions D-017 (4-step HKD registration flow), D-001 (offline-first)

### Why two paths exist
TalkPOS works **fully offline** from day one. Registration has two modes:
- **Online registration** — links to Nexus Cloud for backup and AI features
- **Offline-only mode** — uses CCCD as local identity, no server required (see Decisions-13 for future design)

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 1.1 | Tải & cài đặt ứng dụng | Download & install the app | 3 | iOS & Android |
| 1.2 | Đăng ký trực tuyến — Quét CCCD | Online registration — scan your CCCD | 5 | Camera scan, 4-step flow, PIN setup |
| 1.3 | Chế độ ngoại tuyến — không cần mạng | Offline mode — no internet needed | 4 | Explain offline-first design; when Nexus syncs |
| 1.4 | Màn hình chào & chọn ngôn ngữ | Welcome screen & language choice | 2 | VN/EN toggle |
| 1.5 | Đặt mã PIN & bảo mật thiết bị | Set PIN & device security | 3 | 6-digit PIN, why CCCD is never manually typed |

**Key messages:**
- CCCD scan (not manual entry) is required — prevents errors, enables account recovery
- Data lives on your device first. Nexus is backup, not master.
- You can sell from Minute 1, even without internet.

---

## Topic 2 — Thiết lập hồ sơ doanh nghiệp
### Configure Your Business Profile
**Audience:** New users after registration.
**Dependency:** Topic 1 complete.
**Design reference:** Decisions D-003 (business_type controls UI template), D-017

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 2.1 | Chọn loại hình kinh doanh | Choose your business type | 5 | 14 types: FNB / Retail / Service / Rental — this controls the whole UI |
| 2.2 | Nhập thông tin doanh nghiệp | Enter business details | 4 | Name, address, province, MST (tax ID) if applicable |
| 2.3 | Cài đặt thuế & doanh thu | Tax & revenue settings | 5 | HKD khoán / TNHH, flat-rate vs declared, threshold setup |
| 2.4 | Thêm thành viên gia đình & nhân viên | Add family members & staff | 5 | Staff profiles, roles, access levels |
| 2.5 | Kết nối nhà cung cấp hóa đơn điện tử | Connect eInvoice provider | 6 | TVAN integration, MST verification, eInvoice gate (paid-only, per D-220) |
| 2.6 | Ảnh đại diện & logo cửa hàng | Profile photo & store logo | 2 | Used in receipts and eInvoice headers |

**Key messages:**
- Business type is the most important choice — it changes the entire Bán hàng UI template
- Tax settings determine what appears in the Tax tab
- eInvoice is only issued *after* payment is confirmed (Vietnamese tax law compliance)

---

## Topic 3 — Quản lý thực đơn & danh mục sản phẩm
### Menu & Product Catalogue Management
**Audience:** All users, especially FNB and Retail.
**Dependency:** Topic 2 complete (business type must be set).
**Design reference:** UIUXBANHANG.md templates (COUNTER, TABLE, RETAIL, SERVICE, RENTAL)

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 3.1 | Thêm món / sản phẩm đầu tiên | Add your first item/product | 4 | Name, price, category, emoji icon |
| 3.2 | Tổ chức danh mục & nhóm hàng | Organise categories & groups | 4 | Tabs on the grid: Ăn / Uống / Tráng, etc. |
| 3.3 | Thiết lập tồn kho | Set up inventory tracking | 5 | Enable stock count, low-stock alerts |
| 3.4 | Nhập hàng & cập nhật tồn kho | Receive stock & update inventory | 5 | Purchase entry updates stock automatically |
| 3.5 | Quản lý biến thể sản phẩm | Product variants (size, topping) | 4 | Small / Medium / Large, add-ons |
| 3.6 | Nhập sản phẩm bằng mã vạch / QR | Import products via barcode/QR scan | 4 | Retail template: scan to add product |

**Key messages:**
- Item names are used to train the IVR voice system — good names = better voice recognition
- Inventory is optional but enables the stock reports in Ledger
- For IVR: item names leave the device (anonymised) to improve AI; prices never leave the device

---

## Topic 4 — Tab Bán hàng — Bán & Mua hàng hàng ngày
### The Bán hàng Tab — Daily Buying & Selling
**Audience:** All users. Core daily workflow.
**Dependency:** Topic 3 (menu must exist).
**Design reference:** UIUXBANHANG.md, Decisions D-003 (business type templates)

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 4.1 | Bán hàng bằng chạm (Touch mode) | Sell by touch — tap the grid | 5 | 4×3 grid, order panel, payment methods: Tiền mặt / Chuyển khoản / Ghi nợ |
| 4.2 | Bán hàng bằng giọng nói (IVR mode) | Sell by voice — IVR mode | 6 | Wake word, transcript, AI confirm card, 8s countdown |
| 4.3 | Touch + mã vạch & QR | Touch + barcode/QR scanner | 5 | Retail template: scan to add to cart |
| 4.4 | Quản lý bàn (Table template) | Table management — dine-in restaurants | 5 | Table map, table order panel, Gửi bếp → kitchen display |
| 4.5 | Ghi mua hàng & chi phí | Record purchases & expenses | 4 | Buy side: supplier, amount, category |
| 4.6 | Ghi nợ khách hàng & theo dõi | Record customer debt & follow up | 5 | Nợ tab in Bán hàng, mark as paid, debt list |

**Key messages:**
- IVR Tier 1 cache works 100% offline after warm-up — fast, no internet needed
- Voice records both sales AND purchases with natural language
- The same screen adapts to your business type — a café looks different from a repair shop

---

## Topic 5 — Tab Sổ sách — Xem & Tra cứu giao dịch
### The Ledger Tab — View & Search Transactions
**Audience:** All users. Daily and monthly use.
**Dependency:** Topic 4 (need some transactions to explore).

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 5.1 | Xem doanh thu hôm nay | Today's sales at a glance | 3 | Summary bar: revenue, transactions, debt |
| 5.2 | Tìm kiếm & lọc giao dịch | Search & filter transactions | 4 | By date, item, amount, payment method |
| 5.3 | Tổng kết tháng, quý, năm | Monthly, quarterly, yearly summary | 5 | Quick summary, tap any period for detail |
| 5.4 | Thu nhập cá nhân khác | Add other personal income | 4 | Non-business income for tax completeness |
| 5.5 | Xuất báo cáo & chia sẻ | Export & share reports | 4 | PDF / CSV export, send via Zalo |
| 5.6 | Xem lịch sử đồng bộ | View sync history | 3 | Last sync time, what was pushed to Nexus |

**Key messages:**
- Ledger is the single source of truth — all data is local, no internet needed to view it
- Monthly summary is one tap away — designed for quarterly tax reporting
- Other personal income should be added here for accurate yearly tax calculation

---

## Topic 6 — Tab Thuế — Kê khai, Lương, Giảm trừ
### The Tax Tab — Filing, Payroll, Deductions
**Audience:** HKD business owners filing quarterly tax; also employers.
**Dependency:** Topics 2 (tax settings), 5 (ledger with data).

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 6.1 | Hiểu tab Thuế — tổng quan | Understanding the Tax tab — overview | 4 | What each section does, VN tax basics |
| 6.2 | Xem và kê khai thuế quý | View & file quarterly tax | 7 | HKD khoán: auto-calculate, export XML for eTax GDT |
| 6.3 | Tính lương nhân viên | Calculate employee payroll | 6 | Base salary, BHXH/BHYT/BHTN, net pay |
| 6.4 | Giảm trừ gia cảnh — thêm người phụ thuộc | Family deductions — add dependants | 5 | Spouse, children, parents; CCCD for each |
| 6.5 | Quản lý chi phí & khấu trừ | Manage expenses & deductions | 5 | Deductible expenses, categories, receipts |
| 6.6 | Hóa đơn điện tử — xem & gửi | eInvoice — view & send to customer | 5 | Only available after payment confirmed (D-220) |

**Key messages:**
- Tax XML export connects directly to GDT's eTax portal — no manual re-entry
- eInvoice can only be issued after payment (Vietnamese tax law — D-220)
- Family deductions reduce personal income tax — always keep dependant records up to date

---

## Topic 7 — Sao lưu, Khôi phục & Bảo mật dữ liệu
### Backup, Restore & Data Security
**Audience:** All users — especially when changing phones.
**Dependency:** Topic 1 (registration complete), Topic 2 (profile set up).
**Design reference:** Decisions D-005 (Nexus as backup), offline capability design (future — Decisions-13)

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 7.1 | Cách dữ liệu được lưu trữ | How your data is stored | 4 | SQLite on device is master; Nexus is backup |
| 7.2 | Đồng bộ lên Nexus Cloud | Sync to Nexus Cloud | 4 | Manual sync trigger, auto-sync settings, what syncs |
| 7.3 | Khôi phục dữ liệu trên điện thoại mới | Restore data on a new phone | 5 | CCCD + PIN → full restore from Nexus |
| 7.4 | Chế độ ngoại tuyến nâng cao (sắp ra mắt) | Advanced offline mode (coming soon) | 3 | Preview of planned offline-backup feature from Decisions-13 design |
| 7.5 | Bảo mật PIN & quyền riêng tư | PIN security & privacy | 4 | What never leaves your device: prices, amounts, customer names, CCCD |

**Key messages:**
- Your CCCD is your recovery key — never share your PIN
- Prices and transaction amounts never leave your device (privacy architecture)
- If you lose your phone: install app on new device → CCCD scan → PIN → restore from Nexus
- Advanced offline capability (peer-to-peer backup) is in design phase — coming in a future update

> **Note for production:** Topic 7.4 is a placeholder/teaser video. Update with real implementation
> once the offline-capability feature from Decisions-13 design is built and shipped.

---

## Topic 8 — Thiết bị phần cứng & Nhiều thiết bị
### Hardware Devices & Multi-Device Setup
**Audience:** FNB restaurants, retail shops using receipt printers, scanners, kitchen displays.
**Dependency:** Topics 3–4 (menu and selling configured).
**Design reference:** UIUXBANHANG.md (2–12 device TABLE template), D-002 (LAN server)

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 8.1 | Kết nối máy in hóa đơn | Connect receipt printer | 4 | Bluetooth & network printer setup |
| 8.2 | Kết nối máy quét mã vạch | Connect barcode scanner | 3 | USB & Bluetooth HID scanners |
| 8.3 | Thiết lập màn hình bếp (KDS) | Set up kitchen display (KDS) | 5 | TABLE template: 2–12 devices via LAN server (D-002) |
| 8.4 | Đồng bộ nhiều thiết bị trong cùng cửa hàng | Multi-device sync in the same store | 5 | LAN sync via embedded server, MQTT messages |
| 8.5 | Màn hình quầy khách hàng | Customer-facing display | 3 | Second screen showing order total |

**Key messages:**
- All multi-device sync uses the LAN — works with zero internet
- The embedded LAN server runs on the primary device (D-002)
- Kitchen display is only available in the TABLE business type template

---

## Topic 9 — Tính năng AI giọng nói — IVR nâng cao
### Advanced AI Voice Features
**Audience:** All users who want to go deeper with IVR.
**Dependency:** Topics 3–4 (IVR requires menu items to be seeded).
**Design reference:** Decisions D-012 (IVR tiers), D-006 (privacy boundary)

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 9.1 | Cách IVR hoạt động — 3 tầng | How IVR works — 3 tiers | 4 | Tier 1 cache (<10ms offline), Tier 2 local parser, Tier 3 LLM |
| 9.2 | Huấn luyện AI với sản phẩm của bạn | Train AI with your products | 5 | ivr-train after first 10 sales — how seeding works |
| 9.3 | Lệnh giọng nói đầy đủ — bán, mua, nợ, tra cứu | Full voice commands — sell, buy, debt, search | 8 | Complete command reference with examples |
| 9.4 | Giọng nói khi không có internet | Voice when offline | 4 | Tier 1+2 still work; Tier 3 LLM requires connectivity |
| 9.5 | Persona giọng nói & ngôn ngữ | Voice persona & language | 3 | Vietnamese regional variants, persona settings |

**Key messages:**
- After 10 sales, IVR auto-trains on your specific products — recognition improves rapidly
- Item names are the only data shared with the AI (anonymised) — never prices or amounts
- IVR degrades gracefully offline: Tier 1+2 handle ~95% of requests after warm-up

---

## Topic 10 — Quản lý nhiều cơ sở & Tài khoản doanh nghiệp
### Multi-Location Management & Business Account
**Audience:** Owners with multiple stores or expanding businesses.
**Dependency:** Topics 1–5 (core features mastered on one store).

### Subtopics

| # | Title (VN) | Title (EN) | Minutes | Notes |
|---|-----------|-----------|---------|-------|
| 10.1 | Thêm cơ sở kinh doanh thứ hai | Add a second business location | 5 | New business UUID, separate SQLite, shared CCCD identity |
| 10.2 | Chuyển đổi giữa các cửa hàng | Switch between stores | 3 | Store switcher in Profile tab |
| 10.3 | Báo cáo tổng hợp toàn hệ thống | Consolidated reports across all stores | 5 | Revenue, tax, payroll — aggregate view |
| 10.4 | Phân quyền nhân viên theo cơ sở | Staff permissions per location | 4 | Manager / Staff / Cashier roles |
| 10.5 | Nâng cấp gói — Mã ơi Pro / Enterprise | Upgrade plan — Má ơi Pro/Enterprise | 3 | Plan features, billing, eInvoice quota |

**Key messages:**
- Each store has its own data and can work offline independently
- Consolidated view requires Nexus sync from all stores
- Staff roles are set per-store, not globally

---

## Production Notes

### Recommended video format
- Screen recording of the real app (iOS or Android)
- Narration in Vietnamese (with optional English subtitles for AU market)
- Chapters/timestamps in YouTube description matching subtopic breakdown
- Max resolution: 1080p
- Aspect: 16:9 for web, 9:16 vertical cut for Zalo/social

### Hosting & embedding in MAOI website
The `video-huong-dan` page in MAOI (`/src/app/video-huong-dan/page.tsx`) should be
updated to reflect the 10-topic series with subtopic drill-down. See the accompanying
`page.tsx` update in this deliverable.

### Priority order for production
High priority (ship first):
1. Topics 1, 2, 3, 4 — onboarding and core daily use
2. Topic 5 — ledger (used daily)
3. Topic 7 — backup/restore (critical for retention)

Medium priority:
4. Topic 6 — tax (quarterly use, but high anxiety topic)
5. Topic 9 — advanced IVR

Lower priority (after core set is done):
6. Topics 8, 10

### Placeholder for Topic 7.4
Topic 7.4 (Advanced offline / Decisions-13 design) should be produced as a
2-minute "Coming soon" explainer describing the planned peer-to-peer backup
architecture. Update when the feature ships.

---

*MAOIAI · TalkPOS Training Curriculum v1.0 · April 2026*
*Ebizco Australia Pty Ltd · Internal — do not distribute*