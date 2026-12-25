// Fall 2027. Dates refer to admission, not a separate award deadline.
// Omit cutoff and startTime when the cited announcement only gives a date.
function copy(vi, en, tw, cn) {
  return { vi, en, 'zh-TW': tw, 'zh-CN': cn };
}

const rounds = [
  {
    id: 17, level: ['bachelor'], coverage: 'partial',
    opens: '2026-12-01', startTime: '11:00', deadline: '2027-01-28', cutoff: '16:00',
    link: 'https://admissions.ntu.edu.tw/apply/degree-students/international-students/',
    funding: 'https://admissions.ntu.edu.tw/fees-scholarships/scholarships/',
    value: copy(
      'Hỗ trợ học phí tối đa 100.000 TWD/kỳ và trợ cấp 8.000 TWD/tháng',
      'Up to TWD 100,000 per semester for tuition plus TWD 8,000 per month',
      '每學期學費補助最高 10 萬元，另每月 8,000 元',
      '每学期学费补助最高 10 万元，另每月 8,000 元'),
    method: copy(
      'Đợt 2. Tích chọn học bổng trong hồ sơ đại học quốc tế. Cần GPA từ 3,38 mỗi năm để gia hạn.',
      'Round 2. Select the scholarship in the international undergraduate application. Renewal requires an annual GPA of at least 3.38.',
      '第二梯次。請在外籍學士班申請系統勾選獎學金。續領須每學年 GPA 達 3.38。',
      '第二轮。请在外籍本科申请系统勾选奖学金。续领须每学年 GPA 达 3.38。'),
  },
  {
    id: 3, coverage: 'tuition',
    opens: '2026-12-11', deadline: '2027-03-03',
    link: 'https://oia.ncku.edu.tw/p/404-1032-229817.php?Lang=en',
    funding: 'https://oia.ncku.edu.tw/p/404-1032-229890.php?Lang=en',
    value: copy(
      'Miễn học phí, trợ cấp hằng tháng tùy khoa',
      'Tuition waiver with a monthly stipend set by the college',
      '免學費，每月獎助金由各學院決定', '免学费，每月奖助金由各学院决定'),
    method: copy(
      'Học bổng NCKU Distinguished xét theo hồ sơ nhập học năm đầu. Không cần đơn học bổng riêng.',
      'NCKU Distinguished awards are assessed from first-year admission documents. No separate form is needed.',
      '成大優秀國際學生獎學金依入學資料審查第一年資格，免另填表。',
      '成大优秀国际学生奖学金依据入学资料审核第一年资格，免另填表。'),
  },
  {
    id: 6, coverage: 'variable',
    opens: '2026-12-20', deadline: '2027-03-15', cutoff: '11:59',
    link: 'https://oia-sys.nycu.edu.tw/admission/student/index/index/applyParam/263vg',
    funding: 'https://www.nycu.edu.tw/oia/en/app/data/list?id=799&module=nycu0015',
    value: copy(
      'Có thể được miễn, giảm học phí hoặc nhận trợ cấp tháng',
      'Possible tuition waiver, reduced fees or monthly stipend',
      '可獲學費全免、減免或每月獎助金', '可获学费全免、减免或每月奖助金'),
    method: copy(
      'Chọn “Apply for NYCU Scholarship” trong hồ sơ. Hạn thư giới thiệu là 11:59 ngày 16/03/2027 theo giờ Đài Loan.',
      'Select “Apply for NYCU Scholarship”. Reference letters are due March 16, 2027 at 11:59 AM Taiwan time.',
      '入學時勾選「Apply for NYCU Scholarship」。推薦信截止時間為臺灣時間 2027/03/16 11:59。',
      '入学时勾选“Apply for NYCU Scholarship”。推荐信截止时间为台湾时间 2027/03/16 11:59。'),
  },
  {
    id: 4, coverage: 'tuition',
    opens: '2027-01-19', deadline: '2027-03-04',
    link: 'https://admission.nccu.edu.tw/intladmission/index/index',
    funding: 'https://oic.nccu.edu.tw/Post/1074',
    value: copy('Miễn học phí và phí tín chỉ', 'Tuition and credit fees waived',
      '免學費及學分費', '免学费及学分费'),
    method: copy(
      'Đợt 2. Khoa đề cử tân sinh viên quốc tế chưa có học bổng khác. Trường không nhận đơn xin miễn học phí cá nhân.',
      'Round 2. Colleges nominate new international students with no other scholarships. No individual waiver applications.',
      '第二梯次。由學院推薦未獲其他獎學金的國際新生，不接受個人申請。',
      '第二轮。由学院推荐未获其他奖学金的国际新生，不接受个人申请。'),
  },
  {
    id: 126, type: 'org', level: ['phd'], coverage: 'stipend',
    org: copy('TIGP', 'TIGP', 'TIGP', 'TIGP'),
    name: copy('Viện Hàn lâm Trung ương Đài Loan', 'Academia Sinica', '中央研究院', '中央研究院'),
    keywords: ['Taiwan International Graduate Program', 'Academia Sinica', 'TIGP'],
    opens: '2026-11-01', deadline: '2027-02-01',
    link: 'https://tigp.sinica.edu.tw/posts/192139',
    funding: 'https://tigp.sinica.edu.tw/pages/3446',
    value: copy('Trợ cấp 40.000 TWD/tháng trong năm đầu', 'TWD 40,000 monthly in the first year',
      '第一年每月獎助金 4 萬元', '第一年每月奖助金 4 万元'),
    method: copy(
      'Nộp trực tuyến vào một trong 14 chương trình tiến sĩ TIGP. Có thể gia hạn trợ cấp năm thứ hai tùy kết quả học tập.',
      'Apply online to one of 14 TIGP PhD programs. Second-year support depends on performance.',
      '線上申請 14 個 TIGP 博士學程之一。第二年視表現續領。',
      '在线申请 14 个 TIGP 博士项目之一。第二年视表现续领。'),
  },
];

export function withRounds(data) {
  const catalog = new Map(data.map(item => [item.id, item]));
  for (const round of rounds) {
    const previous = catalog.get(round.id);
    if (!previous && !round.name) continue;
    catalog.set(round.id, {
      name: previous?.name, org: previous?.org, type: previous?.type,
      keywords: previous?.keywords, tags: previous?.tags, level: previous?.level,
      reviewed: '2026-12-25', ...round,
    });
  }
  return [...catalog.values()];
}
