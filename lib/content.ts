export type Service = {
  slug: string
  title: string
  eyebrow: string
  summary: string
  problem: string
  signs: string[]
  outcomes: string[]
  deliverables: string[]
  process: Array<{
    title: string
    description: string
  }>
  faqs: Array<{
    question: string
    answer: string
  }>
  color: 'coral' | 'blue' | 'magenta'
}

export type Solution = {
  slug: string
  title: string
  category: 'Vận hành' | 'Bán hàng' | 'Dữ liệu' | 'Nhân sự'
  summary: string
  pain: string
  features: string[]
  bestFor: string
  outcome: string
  color: 'coral' | 'blue' | 'magenta' | 'purple'
}

export type Showcase = {
  slug: string
  title: string
  industry: string
  companyProfile: string
  before: string
  solution: string
  results: Array<{
    label: string
    value: string
  }>
  lesson: string
}

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: string
  publishedAt: string
  content: string[]
}

export type FAQ = {
  question: string
  answer: string
}

export const services: Service[] = [
  {
    slug: 'thiet-ke-ung-dung-doanh-nghiep',
    title: 'Thiết kế ứng dụng doanh nghiệp',
    eyebrow: 'Ứng dụng may đo',
    summary:
      'Biến quy trình riêng của doanh nghiệp thành ứng dụng nội bộ dễ dùng, dễ quản lý và không phụ thuộc vào file rời.',
    problem:
      'Khi đội ngũ lớn dần, những file Excel, nhóm chat và form rời bắt đầu tạo ra khoảng trống: không ai biết dữ liệu nào là mới nhất, việc nào đang kẹt, ai chịu trách nhiệm.',
    signs: [
      'Mỗi phòng ban đang theo dõi công việc bằng một cách khác nhau.',
      'Nhân sự mất nhiều thời gian nhập lại cùng một dữ liệu.',
      'Quản lý phải hỏi nhiều người mới biết tình trạng thật.',
      'Phần mềm có sẵn không khớp với cách vận hành của công ty.',
    ],
    outcomes: [
      'Một hệ thống theo đúng quy trình đang chạy trong doanh nghiệp.',
      'Dữ liệu tập trung, giảm nhập liệu trùng và giảm sai sót.',
      'Vai trò, trạng thái và lịch sử xử lý rõ ràng hơn.',
      'Có nền tảng để tiếp tục mở rộng khi doanh nghiệp tăng trưởng.',
    ],
    deliverables: [
      'Khảo sát quy trình và bản đồ nghiệp vụ.',
      'Prototype để đội ngũ dùng thử trước khi phát triển đầy đủ.',
      'Ứng dụng web quản trị, phân quyền và luồng xử lý.',
      'Tài liệu bàn giao, hướng dẫn vận hành và hỗ trợ sau triển khai.',
    ],
    process: [
      {
        title: 'Gỡ rối quy trình',
        description:
          'Cùng đội ngũ của bạn nhìn lại luồng đang chạy, điểm nghẽn và dữ liệu cần quản lý.',
      },
      {
        title: 'Thiết kế bản dùng thử',
        description:
          'Tạo prototype để người dùng nội bộ kiểm tra trước khi đầu tư phát triển sâu.',
      },
      {
        title: 'Phát triển theo từng chặng',
        description:
          'Ưu tiên phần tạo giá trị nhanh, demo thường xuyên để giảm rủi ro sai hướng.',
      },
      {
        title: 'Bàn giao và cải tiến',
        description:
          'Hướng dẫn sử dụng, theo dõi phản hồi và điều chỉnh sau khi đội ngũ dùng thật.',
      },
    ],
    faqs: [
      {
        question: 'Có cần viết lại toàn bộ quy trình không?',
        answer:
          'Không. 9Solution bắt đầu từ quy trình đang có, sau đó chỉ đề xuất chỉnh những điểm gây chậm, sai hoặc khó đo lường.',
      },
      {
        question: 'Bao lâu có thể thấy bản đầu tiên?',
        answer:
          'Với phạm vi rõ, prototype có thể có trong 1-2 tuần. Bản triển khai thật phụ thuộc vào số luồng và mức tích hợp.',
      },
    ],
    color: 'coral',
  },
  {
    slug: 'tu-dong-hoa-quy-trinh',
    title: 'Tự động hóa quy trình',
    eyebrow: 'Workflow automation',
    summary:
      'Tự động nhắc việc, phê duyệt, đồng bộ dữ liệu và tạo báo cáo để đội ngũ bớt xử lý thủ công.',
    problem:
      'Nhiều doanh nghiệp không thiếu người, mà thiếu luồng làm việc rõ. Khi mọi thứ đi qua chat và trí nhớ, việc dễ bị trễ, sót hoặc xử lý hai lần.',
    signs: [
      'Nhân sự phải copy dữ liệu giữa nhiều phần mềm.',
      'Phê duyệt phụ thuộc vào tin nhắn và dễ bị trôi.',
      'Việc lặp lại hằng ngày chiếm nhiều giờ làm việc.',
      'Không có cảnh báo sớm khi một bước bị kẹt.',
    ],
    outcomes: [
      'Giảm thao tác lặp lại và giảm việc phải nhắc thủ công.',
      'Luồng phê duyệt minh bạch hơn, có lịch sử xử lý.',
      'Dữ liệu được đồng bộ giữa các công cụ quan trọng.',
      'Quản lý thấy được bước nào đang tạo nút thắt.',
    ],
    deliverables: [
      'Bản đồ automation cho các bước ưu tiên.',
      'Workflow phê duyệt, nhắc việc, đồng bộ và cảnh báo.',
      'Kết nối API hoặc webhook với hệ thống đang dùng.',
      'Dashboard theo dõi trạng thái workflow.',
    ],
    process: [
      {
        title: 'Chọn việc lặp lại nhiều nhất',
        description:
          'Ưu tiên các bước tiêu tốn thời gian mỗi ngày và có dữ liệu đầu vào rõ.',
      },
      {
        title: 'Thiết kế rule xử lý',
        description:
          'Xác định điều kiện, người phụ trách, thời hạn, thông báo và ngoại lệ.',
      },
      {
        title: 'Kết nối công cụ',
        description:
          'Gắn automation vào form, CRM, sheet, email hoặc hệ thống nội bộ đang dùng.',
      },
      {
        title: 'Đo hiệu quả',
        description:
          'Theo dõi thời gian xử lý, số việc bị trễ và điểm cần chỉnh sau khi chạy thật.',
      },
    ],
    faqs: [
      {
        question: 'Automation có làm đội ngũ khó thay đổi thói quen không?',
        answer:
          'Có thể, nếu làm quá nhiều ngay từ đầu. Vì vậy 9Solution thường bắt đầu từ một luồng nhỏ, dễ thấy lợi ích và ít gây xáo trộn.',
      },
      {
        question: 'Có kết nối được với phần mềm đang dùng không?',
        answer:
          'Nếu phần mềm có API, webhook hoặc xuất nhập dữ liệu ổn định, khả năng kết nối thường tốt. 9Solution sẽ kiểm tra trước khi cam kết phạm vi.',
      },
    ],
    color: 'blue',
  },
  {
    slug: 'dashboard-bao-cao-du-lieu',
    title: 'Dashboard báo cáo dữ liệu',
    eyebrow: 'Data dashboard',
    summary:
      'Gom dữ liệu rời rạc thành dashboard dễ đọc để chủ doanh nghiệp và quản lý ra quyết định nhanh hơn.',
    problem:
      'Khi báo cáo đến từ nhiều file và nhiều người, số liệu thường chậm hơn thực tế. Chủ doanh nghiệp nhìn thấy kết quả muộn, nên phản ứng cũng muộn.',
    signs: [
      'Mỗi tuần vẫn phải tổng hợp báo cáo bằng tay.',
      'Các phòng ban tranh luận vì số liệu không khớp.',
      'Không biết chỉ số nào đang xấu đi cho đến cuối tháng.',
      'Dữ liệu có nhưng khó biến thành quyết định.',
    ],
    outcomes: [
      'Dashboard tập trung cho các chỉ số điều hành quan trọng.',
      'Bộ lọc theo thời gian, phòng ban, trạng thái hoặc nguồn dữ liệu.',
      'Giảm thời gian tổng hợp báo cáo thủ công.',
      'Có cảnh báo sớm cho chỉ số cần chú ý.',
    ],
    deliverables: [
      'Xác định bộ chỉ số cần theo dõi.',
      'Thiết kế dashboard theo vai trò người xem.',
      'Kết nối dữ liệu từ sheet, database, CRM hoặc phần mềm nội bộ.',
      'Tài liệu định nghĩa chỉ số để cả đội ngũ hiểu giống nhau.',
    ],
    process: [
      {
        title: 'Chọn câu hỏi cần trả lời',
        description:
          'Không bắt đầu từ biểu đồ. 9Solution bắt đầu từ quyết định mà người quản lý cần đưa ra.',
      },
      {
        title: 'Chuẩn hóa nguồn dữ liệu',
        description:
          'Làm rõ dữ liệu đến từ đâu, ai nhập, cập nhật lúc nào và có đáng tin không.',
      },
      {
        title: 'Thiết kế dashboard',
        description:
          'Ưu tiên bố cục dễ đọc, ít nhiễu và phù hợp với từng vai trò.',
      },
      {
        title: 'Theo dõi và tinh chỉnh',
        description:
          'Sau khi dùng thật, loại bỏ chỉ số ít giá trị và bổ sung chỉ số giúp ra quyết định tốt hơn.',
      },
    ],
    faqs: [
      {
        question: 'Có cần dữ liệu phải hoàn hảo mới làm dashboard không?',
        answer:
          'Không. Dashboard tốt thường giúp phát hiện dữ liệu đang thiếu hoặc nhập chưa chuẩn, rồi cải thiện dần.',
      },
      {
        question: 'Dashboard có thay thế báo cáo hiện tại không?',
        answer:
          'Mục tiêu là giảm báo cáo thủ công. Một số báo cáo đặc thù vẫn có thể giữ lại, nhưng nên lấy dữ liệu từ cùng một nguồn chuẩn.',
      },
    ],
    color: 'magenta',
  },
]

export const solutions: Solution[] = [
  {
    slug: 'quan-ly-cong-viec-van-hanh',
    title: 'Quản lý công việc vận hành',
    category: 'Vận hành',
    summary: 'Theo dõi việc, trạng thái, người phụ trách và deadline trong một nơi.',
    pain: 'Việc nằm trong chat, quản lý phải hỏi lại nhiều lần.',
    features: ['Kanban theo quy trình', 'Nhắc deadline', 'Lịch sử xử lý', 'Báo cáo việc trễ'],
    bestFor: 'Đội operations, back office, triển khai dự án.',
    outcome: 'Biết việc đang ở đâu và ai đang giữ bước tiếp theo.',
    color: 'blue',
  },
  {
    slug: 'crm-ban-hang-don-gian',
    title: 'CRM bán hàng đơn giản',
    category: 'Bán hàng',
    summary: 'Quản lý lead, lịch chăm sóc, báo giá và tỷ lệ chuyển đổi.',
    pain: 'Lead thất lạc, sales nhớ lịch chăm sóc bằng tay.',
    features: ['Pipeline bán hàng', 'Nhắc chăm sóc', 'Ghi chú khách hàng', 'Báo cáo chuyển đổi'],
    bestFor: 'Đội sales B2B cần hệ thống gọn, dễ dùng.',
    outcome: 'Không bỏ sót lead tốt và nhìn rõ doanh thu dự kiến.',
    color: 'coral',
  },
  {
    slug: 'bao-cao-quan-tri',
    title: 'Báo cáo quản trị',
    category: 'Dữ liệu',
    summary: 'Dashboard cho doanh thu, vận hành, hiệu suất và cảnh báo sớm.',
    pain: 'Số liệu rải rác, mất nhiều ngày để tổng hợp.',
    features: ['Dashboard realtime', 'Bộ lọc linh hoạt', 'Cảnh báo chỉ số', 'Xuất báo cáo'],
    bestFor: 'Chủ doanh nghiệp và quản lý cấp trung.',
    outcome: 'Có số liệu để quyết định thay vì chờ báo cáo cuối tháng.',
    color: 'magenta',
  },
  {
    slug: 'phe-duyet-noi-bo',
    title: 'Phê duyệt nội bộ',
    category: 'Vận hành',
    summary: 'Chuẩn hóa các luồng đề xuất, duyệt chi, mua hàng và nghiệm thu.',
    pain: 'Phê duyệt qua chat dễ trôi, thiếu lịch sử và khó kiểm soát.',
    features: ['Form đề xuất', 'Luồng duyệt nhiều cấp', 'Thông báo tự động', 'Lưu lịch sử'],
    bestFor: 'Tài chính, hành chính, mua hàng, vận hành.',
    outcome: 'Duyệt nhanh hơn và dễ kiểm tra lại khi cần.',
    color: 'purple',
  },
  {
    slug: 'cong-thong-tin-nhan-su',
    title: 'Cổng thông tin nhân sự',
    category: 'Nhân sự',
    summary: 'Quản lý thông tin nhân sự, yêu cầu nội bộ, nghỉ phép và tài liệu.',
    pain: 'HR phải trả lời lặp lại nhiều câu hỏi và cập nhật nhiều file.',
    features: ['Hồ sơ nhân sự', 'Yêu cầu nội bộ', 'Nghỉ phép', 'Kho tài liệu'],
    bestFor: 'Công ty đang tăng nhân sự và cần giảm việc hành chính.',
    outcome: 'Nhân sự tự phục vụ nhiều hơn, HR bớt việc lặp lại.',
    color: 'blue',
  },
  {
    slug: 'cong-cu-khao-sat-quy-trinh',
    title: 'Khảo sát quy trình',
    category: 'Dữ liệu',
    summary: 'Thu thập vấn đề, đo mức độ ưu tiên và chọn luồng nên số hóa trước.',
    pain: 'Biết công ty cần chuyển đổi số nhưng chưa biết bắt đầu từ đâu.',
    features: ['Form khảo sát', 'Chấm điểm ưu tiên', 'Bản đồ vấn đề', 'Đề xuất lộ trình'],
    bestFor: 'Chủ doanh nghiệp muốn bắt đầu nhỏ và chắc.',
    outcome: 'Có danh sách việc nên làm trước, tránh đầu tư lan man.',
    color: 'coral',
  },
]

export const showcases: Showcase[] = [
  {
    slug: 'cong-ty-dich-vu-80-nhan-su',
    title: 'Công ty dịch vụ 80 nhân sự giảm báo cáo thủ công mỗi tuần',
    industry: 'Dịch vụ B2B',
    companyProfile:
      'Một công ty dịch vụ đang tăng trưởng nhanh, có nhiều nhóm triển khai và nhiều đầu việc sau bán hàng.',
    before:
      'Mỗi nhóm dùng một file riêng. Quản lý phải hỏi từng trưởng nhóm để biết dự án nào trễ, khách nào cần hỗ trợ và việc nào đang chờ duyệt.',
    solution:
      '9Solution thiết kế ứng dụng vận hành nội bộ gồm pipeline dự án, checklist bàn giao, nhắc deadline và dashboard theo trạng thái.',
    results: [
      { label: 'Thời gian tổng hợp báo cáo', value: 'Giảm khoảng 60%' },
      { label: 'Việc trễ được phát hiện', value: 'Sớm hơn 2-3 ngày' },
      { label: 'Nguồn dữ liệu', value: 'Tập trung về một hệ thống' },
    ],
    lesson:
      'Không cần số hóa mọi thứ ngay. Chỉ cần chọn đúng điểm nghẽn, đội ngũ đã thấy nhẹ hơn sau vài tuần.',
  },
  {
    slug: 'chuoi-ban-le-12-chi-nhanh',
    title: 'Chuỗi bán lẻ 12 chi nhánh nhìn rõ tồn kho và yêu cầu nội bộ',
    industry: 'Bán lẻ',
    companyProfile:
      'Một chuỗi bán lẻ có nhiều chi nhánh, thường xuyên phát sinh yêu cầu mua hàng, điều chuyển và xử lý sự cố.',
    before:
      'Yêu cầu từ chi nhánh đi qua nhiều nhóm chat. Một số yêu cầu bị bỏ sót, một số yêu cầu bị xử lý hai lần.',
    solution:
      '9Solution xây luồng yêu cầu nội bộ, phân loại tự động, cảnh báo quá hạn và dashboard theo chi nhánh.',
    results: [
      { label: 'Yêu cầu bị sót', value: 'Giảm rõ rệt' },
      { label: 'Thời gian phản hồi', value: 'Nhanh hơn trong ngày' },
      { label: 'Minh bạch trách nhiệm', value: 'Có người phụ trách từng bước' },
    ],
    lesson:
      'Với đội nhiều chi nhánh, điều quan trọng không chỉ là nhập yêu cầu, mà là biết yêu cầu đang nằm ở bước nào.',
  },
  {
    slug: 'doanh-nghiep-giao-duc-dashboard',
    title: 'Doanh nghiệp giáo dục gom dữ liệu tuyển sinh về một dashboard',
    industry: 'Giáo dục',
    companyProfile:
      'Một đơn vị giáo dục có nhiều nguồn lead, nhiều tư vấn viên và nhiều lớp khai giảng mỗi tháng.',
    before:
      'Dữ liệu lead, lịch gọi, doanh thu và lớp học nằm ở nhiều công cụ. Ban điều hành chờ báo cáo thủ công để ra quyết định.',
    solution:
      '9Solution thiết kế dashboard tuyển sinh, chuẩn hóa nguồn lead và báo cáo tỷ lệ chuyển đổi theo kênh.',
    results: [
      { label: 'Tốc độ xem số liệu', value: 'Từ vài ngày xuống gần realtime' },
      { label: 'Kênh hiệu quả', value: 'Nhìn rõ theo từng chiến dịch' },
      { label: 'Quyết định ngân sách', value: 'Dựa trên dữ liệu hơn' },
    ],
    lesson:
      'Dashboard tốt bắt đầu từ câu hỏi kinh doanh rõ, không bắt đầu từ việc vẽ nhiều biểu đồ.',
  },
]

export const blogPosts: BlogPost[] = [
  {
    slug: 'bat-dau-chuyen-doi-so-tu-dau',
    title: 'Chuyển đổi số nên bắt đầu từ đâu nếu doanh nghiệp còn nhiều việc thủ công?',
    excerpt:
      'Một cách bắt đầu đơn giản: chọn một điểm nghẽn nhỏ, đo được, và có người chịu trách nhiệm rõ.',
    category: 'Chuyển đổi số',
    readTime: '6 phút đọc',
    publishedAt: '2026-06-01',
    content: [
      'Nhiều doanh nghiệp bắt đầu chuyển đổi số bằng câu hỏi: nên mua phần mềm nào? Câu hỏi tốt hơn là: quy trình nào đang làm đội ngũ mất thời gian nhất?',
      'Nếu bắt đầu từ công cụ, doanh nghiệp dễ mua thêm một hệ thống nhưng không giải quyết được điểm nghẽn. Nếu bắt đầu từ quy trình, bạn sẽ biết dữ liệu nào cần gom lại, ai cần dùng và kết quả nào cần đo.',
      'Một bước đi thực tế là chọn một luồng nhỏ như phê duyệt chi phí, theo dõi lead hoặc báo cáo tồn kho. Khi luồng đó chạy tốt, đội ngũ có niềm tin để mở rộng sang phần tiếp theo.',
    ],
  },
  {
    slug: 'khi-nao-can-ung-dung-may-do',
    title: 'Khi nào doanh nghiệp nên làm ứng dụng may đo thay vì mua phần mềm có sẵn?',
    excerpt:
      'Phần mềm có sẵn phù hợp khi quy trình phổ biến. Ứng dụng may đo phù hợp khi quy trình riêng tạo lợi thế vận hành.',
    category: 'Ứng dụng doanh nghiệp',
    readTime: '5 phút đọc',
    publishedAt: '2026-05-22',
    content: [
      'Không phải bài toán nào cũng cần ứng dụng may đo. Nếu nhu cầu của doanh nghiệp rất phổ biến, phần mềm có sẵn thường nhanh và tiết kiệm hơn.',
      'Ứng dụng may đo đáng cân nhắc khi quy trình riêng đang tạo giá trị, nhưng phần mềm có sẵn buộc đội ngũ phải làm vòng hoặc nhập lại dữ liệu nhiều lần.',
      'Cách an toàn là làm prototype trước. Doanh nghiệp dùng thử, phản hồi, rồi mới đầu tư phát triển đầy đủ.',
    ],
  },
  {
    slug: 'dashboard-tot-can-cau-hoi-tot',
    title: 'Một dashboard tốt không bắt đầu từ biểu đồ, mà bắt đầu từ câu hỏi',
    excerpt:
      'Dashboard chỉ hữu ích khi nó giúp người quản lý trả lời câu hỏi và đưa ra quyết định nhanh hơn.',
    category: 'Dữ liệu',
    readTime: '4 phút đọc',
    publishedAt: '2026-05-10',
    content: [
      'Một dashboard có nhiều biểu đồ chưa chắc là dashboard tốt. Nếu người xem vẫn không biết cần làm gì tiếp theo, dashboard đó đang chỉ trang trí số liệu.',
      'Hãy bắt đầu bằng câu hỏi: doanh thu đang chậm ở kênh nào, việc nào đang kẹt, khách hàng nào cần chăm sóc, chi nhánh nào có dấu hiệu bất thường?',
      'Khi câu hỏi rõ, thiết kế dashboard trở nên đơn giản hơn: ít chỉ số hơn, nhưng mỗi chỉ số đều giúp ra quyết định.',
    ],
  },
]

export const faqs: FAQ[] = [
  {
    question: '9Solution phù hợp với doanh nghiệp ở giai đoạn nào?',
    answer:
      'Phù hợp nhất với SME hoặc scale-up đã có quy trình vận hành thật, bắt đầu thấy file rời và thao tác thủ công làm đội ngũ chậm lại.',
  },
  {
    question: 'Có bắt buộc phải làm dự án lớn ngay không?',
    answer:
      'Không. 9Solution ưu tiên bắt đầu từ một bài toán rõ, triển khai gọn, đo hiệu quả rồi mới mở rộng.',
  },
  {
    question: 'SaaS tools và ứng dụng may đo khác nhau thế nào?',
    answer:
      'SaaS tools giúp xử lý nhanh các bài toán phổ biến. Ứng dụng may đo phù hợp khi quy trình của doanh nghiệp có nhiều điểm riêng hoặc cần tích hợp sâu.',
  },
  {
    question: 'Form liên hệ gửi về đâu?',
    answer:
      'Lead được lưu trong Payload CMS để đội ngũ 9Solution theo dõi, phân loại trạng thái và chủ động liên hệ lại.',
  },
]

export const testimonials = [
  {
    quote:
      'Điểm tốt nhất là 9Solution không bắt đầu bằng code, mà bắt đầu bằng việc hiểu đội vận hành đang kẹt ở đâu.',
    role: 'Giám đốc vận hành',
    companyLabel: 'Công ty dịch vụ B2B',
  },
  {
    quote:
      'Dashboard giúp chúng tôi nhìn thấy vấn đề sớm hơn. Trước đây cuối tuần mới biết, giờ trong ngày đã thấy.',
    role: 'Founder',
    companyLabel: 'Doanh nghiệp giáo dục',
  },
]

export const stats = [
  { value: '3', label: 'nhóm bài toán chính: app, automation, dashboard' },
  { value: '4', label: 'bước triển khai rõ ràng từ khảo sát đến cải tiến' },
  { value: '1', label: 'nguồn dữ liệu tập trung để đội ngũ cùng nhìn' },
  { value: '0', label: 'pricing cứng khi chưa hiểu đúng bài toán' },
]
