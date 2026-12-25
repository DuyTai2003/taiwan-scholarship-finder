import i18n from './i18n.json';

const text = {
  title: ['Tìm học bổng', 'Scholarships in', '探索', '探索'],
  place: ['Đài Loan', 'Taiwan', '臺灣獎學金', '台湾奖学金'],
  intro: ['Tra cứu quyền lợi, so sánh các trường và theo dõi hạn nộp hồ sơ.', 'Explore funding, compare universities and track admission deadlines.', '查詢補助、比較學校並追蹤申請期限。', '查询资助、比较学校并跟踪申请截止日期。'],
  saved: ['Đã lưu', 'Saved', '已收藏', '已收藏'],
  compare: ['So sánh', 'Compare', '比較', '比较'],
  swipe: ["Vuốt ngang để xem các cột còn lại.", "Swipe sideways for more columns.", "左右滑動查看更多欄位。", "左右滑动查看更多列。"],
  limit: ['Chọn tối đa 3 mục', 'Choose up to 3', '最多選 3 項', '最多选 3 项'],
  clear: ['Bỏ chọn', 'Clear selection', '取消選取', '取消选择'],
  search: ['Tìm trường, thành phố, từ khóa…', 'Search schools, cities, keywords…', '搜尋校名、城市、關鍵字…', '搜索校名、城市、关键词…'],
  result: ['kết quả', 'results', '筆結果', '条结果'],
  status: ['Trạng thái', 'Status', '狀態', '状态'],
  open: ['Đang mở', 'Open', '申請中', '申请中'],
  upcoming: ['Sắp mở', 'Upcoming', '即將開放', '即将开放'],
  soon: ['Còn ≤ 7 ngày', '≤ 7 days left', '剩 7 天內', '剩 7 天内'],
  closed: ['Đã hết hạn', 'Closed', '已截止', '已截止'],
  old: ['Dữ liệu kỳ cũ. Hãy xem thông báo mới nhất của trường.', 'Past cycle. Check the school for current terms.', '往期資料，請查閱學校最新公告。', '往期信息，请查阅学校最新公告。'],
  type: ['Đơn vị', 'Provider', '機構類型', '机构类型'],
  tech: ['Đại học công nghệ', 'Technical university', '科技大學', '科技大学'],
  level: ['Bậc học', 'Degree', '學位', '学位'],
  associate: ['Cao đẳng', 'Associate', '專科', '专科'],
  coverage: ['Mức tài trợ', 'Funding', '資助類別', '资助类别'],
  tuition: ['Miễn học phí', 'Tuition waiver', '免學費', '免学费'],
  stipend: ['Trợ cấp', 'Stipend', '獎助金', '津贴'],
  variable: ['Tùy xét duyệt', 'Variable', '依審查結果', '视审核结果'],
  details: ['Chi tiết', 'Details', '詳細資訊', '详情'],
  close: ['Đóng', 'Close', '關閉', '关闭'],
  deadline: ['Hạn tuyển sinh', 'Admission deadline', '入學申請截止', '入学申请截止'],
  previous: ['Hạn kỳ cũ', 'Past deadline', '往期截止日', '往期截止日'],
  opens: ['Mở hồ sơ', 'Opens', '申請開始', '开放申请'],
  method: ['Cách xét học bổng', 'How to apply', '申請方式', '申请方式'],
  benefit: ['Quyền lợi', 'Benefits', '獎學金內容', '奖学金内容'],
  source: ['Lịch tuyển sinh', 'Admissions', '招生時程', '招生时间'],
  website: ['Trang của trường', 'School website', '學校網站', '学校网站'],
  funding: ['Điều kiện học bổng', 'Scholarship terms', '獎學金規定', '奖学金规定'],
  verified: ['Đối chiếu nguồn ngày', 'Sources checked on', '核對日期', '核对日期'],
  note: ['Giờ Đài Loan (UTC+8). Nếu chỉ có ngày, hãy kiểm tra giờ đóng cổng với trường.', 'Taiwan time (UTC+8). Confirm the cutoff with the school if only a date is listed.', '臺灣時間 (UTC+8)。若僅列日期，請向學校確認截止時間。', '台湾时间 (UTC+8)。如果仅列日期，请向学校确认截止时间。'],
  noSaved: ['Chưa có mục nào được lưu', 'No saved items yet', '還沒有收藏', '暂无收藏'],
  saveHint: ['Nhấn biểu tượng đánh dấu trên thẻ để lưu vào trình duyệt này.', 'Use the bookmark on a card to save it in this browser.', '按書籤圖示收藏到此瀏覽器。', '点击书签图标收藏到此浏览器。'],
  storage: ['Trình duyệt chặn lưu trữ. Danh sách chỉ còn đến khi tải lại trang.', 'Storage unavailable. Bookmarks will be lost on reload.', '無法儲存，重新載入後將失去收藏。', '无法存储，重新加载后将失去收藏。'],
  error: ['Không tải được dữ liệu. Vui lòng tải lại trang.', 'Data unavailable. Please reload.', '載入失敗，請重新整理。', '加载失败，请刷新。'],
  footerData: ['Kiểm tra thông báo chính thức trước khi nộp hồ sơ', 'Confirm terms with the provider before applying', '申請前請核對官方公告', '申请前请核对官方公告'],
};

export const labels = Object.fromEntries(['vi', 'en', 'zh-TW', 'zh-CN'].map((lang, i) => {
  const t = i18n[lang];
  return [lang, { ...t, ...t.levels, uni: t.typeUni, org: t.typeOrg, full: t.filterFull, partial: t.filterPartial,
    ...Object.fromEntries(Object.entries(text).map(([key, values]) => [key, values[i]])) }];
}));

export function translated(field, lang) {
  return field?.[lang] || (lang.startsWith('zh') && field?.['zh-TW']) || field?.en || field?.vi;
}
