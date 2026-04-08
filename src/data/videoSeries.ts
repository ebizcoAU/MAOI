// src/data/videoSeries.ts
// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for all TalkPOS / Má ơi training video series.
//
// VIDEO FORMAT: 9:16 portrait, <90s per clip, YouTube hosted.
//
// PRODUCTION NOTES (not shown in UI — scriptwriter reference only):
//   Each series has a `scriptNotes` field with subtopic breakdown.
//   These are internal production guidelines; they do NOT render on the website.
//   Subtopics serve as chapter markers in YouTube video descriptions.
//
// VIDEO LINK INTEGRATION:
//   `youtube_id` — the YouTube video ID once uploaded (e.g. "dQw4w9WgXcQ")
//   `youtube_url` — full URL constructed from youtube_id
//   IVR assistant (assistantService.ts) maps topic_id → youtube_url to
//   surface video suggestions during voice help sessions.
// ─────────────────────────────────────────────────────────────────────────────

export interface VideoSeries {
  id: string                     // matches IVR topic_id prefix e.g. 'banhang'
  number: string                 // display number '01'–'10'
  title: string                  // Vietnamese title
  subtitle: string               // English subtitle (not shown to end user)
  desc: string                   // Vietnamese description (shown on card)
  icon: string                   // emoji icon
  category: string               // Vietnamese category label
  categoryColor: string          // hex colour for badge
  duration: string               // total approx e.g. '< 90 giây'
  youtube_id: string | null      // null = not yet uploaded
  // Script notes — NOT rendered in UI. For production team only.
  scriptNotes: {
    subtopics: Array<{ code: string; title: string; seconds: number }>
    keyMessages: string[]
  }
}

export const VIDEO_SERIES: VideoSeries[] = [
  {
    id: 'registration',
    number: '01',
    title: 'Đăng ký & Lần đầu khởi động',
    subtitle: 'Registration & First Launch',
    desc: 'Tải app, quét CCCD, chọn online hay offline, tạo PIN.',
    icon: '🪪',
    category: 'Bắt đầu',
    categoryColor: '#1DB954',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '1.1', title: 'Tải & cài đặt ứng dụng', seconds: 15 },
        { code: '1.2', title: 'Đăng ký trực tuyến — Quét CCCD', seconds: 30 },
        { code: '1.3', title: 'Chế độ ngoại tuyến — không cần mạng', seconds: 20 },
        { code: '1.4', title: 'Đặt mã PIN & bảo mật thiết bị', seconds: 15 },
      ],
      keyMessages: [
        'CCCD scan (not manual entry) prevents errors and enables account recovery',
        'Data lives on device first — Nexus is backup, not master',
        'Can sell from Minute 1, even without internet',
      ],
    },
  },
  {
    id: 'profile',
    number: '02',
    title: 'Thiết lập hồ sơ doanh nghiệp',
    subtitle: 'Configure Business Profile',
    desc: 'Loại hình, thuế, thêm nhân viên, kết nối hóa đơn điện tử.',
    icon: '🏢',
    category: 'Thiết lập',
    categoryColor: '#00b4d8',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '2.1', title: 'Chọn loại hình kinh doanh', seconds: 20 },
        { code: '2.2', title: 'Thông tin doanh nghiệp & thuế', seconds: 20 },
        { code: '2.3', title: 'Thêm thành viên gia đình & nhân viên', seconds: 20 },
        { code: '2.4', title: 'Kết nối nhà cung cấp hóa đơn điện tử', seconds: 20 },
        { code: '2.5', title: 'Logo & ảnh cửa hàng', seconds: 10 },
      ],
      keyMessages: [
        'Business type is the most important choice — it changes the entire Bán hàng UI template',
        'eInvoice only issued after payment confirmed (Vietnamese tax law)',
      ],
    },
  },
  {
    id: 'menu',
    number: '03',
    title: 'Quản lý thực đơn & sản phẩm',
    subtitle: 'Menu & Product Catalogue',
    desc: 'Thêm sản phẩm, danh mục, tồn kho, biến thể và mã vạch.',
    icon: '🧾',
    category: 'Sản phẩm',
    categoryColor: '#F5A623',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '3.1', title: 'Thêm sản phẩm đầu tiên', seconds: 20 },
        { code: '3.2', title: 'Tổ chức danh mục & nhóm hàng', seconds: 15 },
        { code: '3.3', title: 'Thiết lập tồn kho & nhập hàng', seconds: 25 },
        { code: '3.4', title: 'Biến thể & nhập bằng mã vạch', seconds: 20 },
      ],
      keyMessages: [
        'Item names train the IVR voice system — good names = better recognition',
        'Item names leave device anonymised; prices NEVER leave device',
      ],
    },
  },
  {
    id: 'banhang',
    number: '04',
    title: 'Tab Bán hàng — Bán & Mua hàng',
    subtitle: 'Daily Buying & Selling',
    desc: 'Chạm, giọng nói IVR, mã vạch QR, bàn nhà hàng, ghi nợ.',
    icon: '🛒',
    category: 'Bán hàng',
    categoryColor: '#E8381A',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '4.1', title: 'Bán bằng chạm — lưới 4×3', seconds: 20 },
        { code: '4.2', title: 'Bán bằng giọng nói IVR', seconds: 25 },
        { code: '4.3', title: 'Quét mã vạch & QR', seconds: 15 },
        { code: '4.4', title: 'Quản lý bàn — nhà hàng', seconds: 15 },
        { code: '4.5', title: 'Ghi mua & ghi nợ', seconds: 15 },
      ],
      keyMessages: [
        'IVR Tier 1 cache works 100% offline after warm-up',
        'Same screen adapts to business type — café ≠ repair shop',
      ],
    },
  },
  {
    id: 'ledger',
    number: '05',
    title: 'Tab Sổ sách — Xem & Tra cứu',
    subtitle: 'The Ledger Tab',
    desc: 'Doanh thu hôm nay, tìm giao dịch, tổng kết tháng/quý/năm.',
    icon: '📊',
    category: 'Sổ sách',
    categoryColor: '#1DB954',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '5.1', title: 'Doanh thu hôm nay & tóm tắt', seconds: 15 },
        { code: '5.2', title: 'Tìm kiếm & lọc giao dịch', seconds: 20 },
        { code: '5.3', title: 'Tổng kết tháng, quý, năm', seconds: 20 },
        { code: '5.4', title: 'Thu nhập khác & xuất báo cáo', seconds: 20 },
        { code: '5.5', title: 'Lịch sử đồng bộ', seconds: 15 },
      ],
      keyMessages: [
        'All data is local — no internet needed to view ledger',
        'Monthly summary is one tap — designed for quarterly tax filing',
      ],
    },
  },
  {
    id: 'tax',
    number: '06',
    title: 'Tab Thuế — Kê khai, Lương, Giảm trừ',
    subtitle: 'Tax Filing, Payroll & Deductions',
    desc: 'Kê khai thuế quý, tính lương, giảm trừ gia cảnh, HĐĐTử.',
    icon: '🏛️',
    category: 'Thuế',
    categoryColor: '#E8381A',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '6.1', title: 'Tổng quan tab Thuế', seconds: 15 },
        { code: '6.2', title: 'Kê khai thuế quý & xuất XML', seconds: 25 },
        { code: '6.3', title: 'Tính lương & BHXH', seconds: 20 },
        { code: '6.4', title: 'Giảm trừ gia cảnh & chi phí', seconds: 20 },
        { code: '6.5', title: 'Hóa đơn điện tử — xem & gửi', seconds: 10 },
      ],
      keyMessages: [
        'Tax XML exports directly to GDT eTax — no manual re-entry',
        'eInvoice only after payment confirmed (D-220)',
      ],
    },
  },
  {
    id: 'backup',
    number: '07',
    title: 'Sao lưu, Khôi phục & Bảo mật',
    subtitle: 'Backup, Restore & Security',
    desc: 'Lưu trữ cục bộ, đồng bộ Nexus, khôi phục điện thoại mới.',
    icon: '📡',
    category: 'Offline & Sync',
    categoryColor: '#6496ff',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '7.1', title: 'Dữ liệu lưu ở đâu — SQLite local', seconds: 20 },
        { code: '7.2', title: 'Đồng bộ lên Nexus Cloud', seconds: 20 },
        { code: '7.3', title: 'Khôi phục trên điện thoại mới', seconds: 25 },
        { code: '7.4', title: 'Offline nâng cao (sắp ra mắt)', seconds: 15 },
      ],
      keyMessages: [
        'Prices and transaction amounts NEVER leave your device',
        'Recovery: install → CCCD scan → PIN → full restore from Nexus',
        '7.4 is a placeholder — update when offline-capability ships',
      ],
    },
  },
  {
    id: 'hardware',
    number: '08',
    title: 'Thiết bị phần cứng & Nhiều thiết bị',
    subtitle: 'Hardware & Multi-Device',
    desc: 'Máy in, máy quét mã vạch, màn hình bếp KDS, đồng bộ LAN.',
    icon: '🖨️',
    category: 'Phần cứng',
    categoryColor: '#a78bfa',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '8.1', title: 'Máy in hóa đơn — Bluetooth & mạng', seconds: 20 },
        { code: '8.2', title: 'Máy quét mã vạch', seconds: 15 },
        { code: '8.3', title: 'Màn hình bếp KDS — 2–12 thiết bị', seconds: 25 },
        { code: '8.4', title: 'Màn hình quầy khách', seconds: 15 },
      ],
      keyMessages: [
        'Multi-device sync uses LAN only — works with zero internet',
        'Kitchen display only available in TABLE business type',
      ],
    },
  },
  {
    id: 'ivr-advanced',
    number: '09',
    title: 'AI Giọng nói IVR — Nâng cao',
    subtitle: 'Advanced Voice AI',
    desc: '3 tầng IVR, huấn luyện AI, lệnh đầy đủ, offline.',
    icon: '🎤',
    category: 'Giọng nói AI',
    categoryColor: '#E8381A',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '9.1', title: '3 tầng IVR — cache, parser, LLM', seconds: 20 },
        { code: '9.2', title: 'Huấn luyện AI sau 10 giao dịch', seconds: 20 },
        { code: '9.3', title: 'Lệnh giọng nói đầy đủ', seconds: 30 },
        { code: '9.4', title: 'Khi không có internet', seconds: 20 },
      ],
      keyMessages: [
        'After 10 sales IVR auto-trains on your products',
        'Only item names shared with AI (anonymised) — never prices',
      ],
    },
  },
  {
    id: 'multi-store',
    number: '10',
    title: 'Nhiều cơ sở & Tài khoản',
    subtitle: 'Multi-Location & Account',
    desc: 'Thêm cơ sở mới, báo cáo tổng, phân quyền, nâng cấp gói.',
    icon: '🏪',
    category: 'Đa cơ sở',
    categoryColor: '#00b4d8',
    duration: '< 90 giây',
    youtube_id: null,
    scriptNotes: {
      subtopics: [
        { code: '10.1', title: 'Thêm cơ sở thứ hai', seconds: 25 },
        { code: '10.2', title: 'Chuyển đổi & báo cáo tổng hợp', seconds: 25 },
        { code: '10.3', title: 'Phân quyền nhân viên & nâng cấp gói', seconds: 25 },
      ],
      keyMessages: [
        'Each store has its own SQLite — works offline independently',
        'Consolidated view requires Nexus sync from all stores',
      ],
    },
  },
]

// ─── Helper: get youtube URL from series ─────────────────────────────────────
export function getYouTubeUrl(series: VideoSeries): string | null {
  if (!series.youtube_id) return null
  return `https://www.youtube.com/watch?v=${series.youtube_id}`
}

export function getYouTubeEmbed(series: VideoSeries): string | null {
  if (!series.youtube_id) return null
  return `https://www.youtube.com/embed/${series.youtube_id}?rel=0&playsinline=1`
}

// ─── Helper: find series by id ───────────────────────────────────────────────
export function findSeries(id: string): VideoSeries | undefined {
  return VIDEO_SERIES.find(s => s.id === id)
}

// ─── IVR topic → video mapping ───────────────────────────────────────────────
// Maps assistantService topic_id prefixes to VideoSeries IDs.
// Used by HeaderIVRButton to suggest a video after answering a question.
export const IVR_TOPIC_TO_VIDEO: Record<string, string> = {
  // Bán hàng topics → banhang video
  bh_revenue_today:   'banhang',
  bh_revenue_month:   'ledger',
  bh_transactions:    'ledger',
  bh_debt:            'banhang',
  bh_ivr_how:         'ivr-advanced',
  bh_manual_how:      'banhang',
  bh_toggle_switch:   'banhang',
  bh_payment:         'banhang',
  bh_print_bill:      'banhang',
  bh_debt_record:     'banhang',
  bh_add_item:        'menu',
  bh_remove_item:     'menu',
  bh_history:         'ledger',
  bh_top_items:       'ledger',
  bh_sync_status:     'backup',
  // Mua hàng topics
  mh_how_to_start:    'banhang',
  mh_ivr_mode:        'ivr-advanced',
  // Ledger topics
  ledger_today:       'ledger',
  ledger_monthly:     'ledger',
  ledger_filter:      'ledger',
  // Tax topics
  tax_quarterly:      'tax',
  tax_payroll:        'tax',
  tax_deductions:     'tax',
  tax_einvoice:       'tax',
  // Profile topics
  profile_business:   'profile',
  profile_staff:      'profile',
  profile_einvoice:   'profile',
  // Backup topics
  backup_sync:        'backup',
  backup_restore:     'backup',
}