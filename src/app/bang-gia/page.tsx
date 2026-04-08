// src/app/bang-gia/page.tsx
import Link from 'next/link'
import PageShell from '@/components/PageShell'
import Pricing from '@/components/Pricing'

export default function PricingPage() {
  return (
    <PageShell>
      <section className="px-page py-section-half bg-white border-b border-[#e5e7eb]">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-xs font-bold tracking-[0.13em] uppercase text-[#0F7B6C] mb-3">Bảng giá</p>
          <h1 className="font-sans font-black text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight mb-4">
            Minh bạch, không ràng buộc
          </h1>
          <p className="text-[#9ca3af] font-light text-lg max-w-xl">
            Giá tự động phù hợp theo doanh thu của bạn. Bắt đầu miễn phí, nâng cấp khi sẵn sàng.
          </p>
        </div>
      </section>

      <Pricing />

      {/* FAQ */}
      <section className="px-page py-section-half max-w-[780px] mx-auto">
        <h2 className="font-sans font-black text-2xl mb-8">Câu hỏi thường gặp về giá</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Doanh thu được khai báo như thế nào?',
              a: 'Bạn tự khai báo doanh thu dự kiến hoặc thực tế hàng quý trong ứng dụng. Hệ thống tự xếp vào đúng gói và điều chỉnh giới hạn nhân viên / thiết bị. Không cần tài liệu xác minh — giống như cách bạn khai báo với cơ quan thuế.',
            },
            {
              q: 'Tại sao số nhân viên tối đa lại liên quan đến doanh thu?',
              a: 'Chúng tôi dùng công thức thực tế: ngân sách lương ≈ 1/3 doanh thu, lương tối thiểu 100 triệu/người/năm. Một doanh nghiệp 1 tỷ không thể nuôi 10 nhân viên — giới hạn bảo vệ bạn khỏi trả tiền cho tính năng bạn không thể dùng đến.',
            },
            {
              q: 'Nếu doanh thu của tôi vượt bracket thì sao?',
              a: 'Ứng dụng sẽ thông báo khi doanh thu bạn khai báo vượt bracket hiện tại. Bạn có 30 ngày để cập nhật gói. Trong 30 ngày đó mọi tính năng vẫn hoạt động bình thường.',
            },
            {
              q: 'Gói Miễn Phí 1 năm có điều kiện gì?',
              a: 'Dành cho hộ kinh doanh có doanh thu dưới 500 triệu đồng/năm. Sau 1 năm, phí là 100.000đ/tháng — giá 4 ổ bánh mì. Không tự động trừ tiền, bạn chủ động chọn tiếp tục.',
            },
            {
              q: 'Gói 04–06 tính phí theo doanh thu hàng tháng hay hàng năm?',
              a: 'Tính theo doanh thu năm bạn khai báo, chia đều thành phí tháng. Ví dụ: DT 4 tỷ × 0,7% = 28M/năm = 2,33M/tháng. Nếu doanh thu thực tế cao hơn, bạn cập nhật khai báo quý tiếp theo.',
            },
            {
              q: 'Edge Computer là gì và tại sao gói 03–06 cần thiết bị này?',
              a: 'Edge Computer là máy tính nhỏ (mini PC hoặc Android box) chạy tại cửa hàng, đóng vai trò server nội bộ cho màn hình bếp, đồng bộ LAN nhiều thiết bị và hoạt động 100% khi mất internet. Liên hệ để được tư vấn thiết bị phù hợp.',
            },
            {
              q: 'MAOI ERP là gì?',
              a: 'Hệ thống quản trị doanh nghiệp mở rộng: kế toán nội bộ, quản lý kho nhiều kho, báo cáo tài chính theo chuẩn VAS, tích hợp ngân hàng tự động đối soát. Bao gồm sẵn trong gói 04–06, tuỳ chọn thêm 400K/tháng trong gói 03.',
            },
            {
              q: 'VIP support nghĩa là gì?',
              a: 'Phản hồi trong vòng 2 giờ qua Zalo / WhatsApp, kể cả ngày cuối tuần. Gói 05–06 có thêm dedicated account manager — một người cụ thể chịu trách nhiệm tài khoản của bạn.',
            },
            {
              q: 'Tôi có thể huỷ gói bất kỳ lúc nào không?',
              a: 'Có. Không có hợp đồng tối thiểu, không phí phạt huỷ. Dữ liệu của bạn luôn là của bạn và có thể xuất ra CSV bất kỳ lúc nào.',
            },
            {
              q: 'Phương thức thanh toán nào được chấp nhận?',
              a: 'Chuyển khoản ngân hàng, ví điện tử (MoMo, ZaloPay), thẻ Visa/Mastercard qua cổng thanh toán.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-white border border-[#e5e7eb] rounded-xl p-6">
              <p className="font-bold mb-2" style={{ fontSize: '15px' }}>{item.q}</p>
              <p className="text-[#9ca3af] font-light leading-relaxed" style={{ fontSize: '13px' }}>{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-[#0F7B6C]/[0.06] border border-[#0F7B6C]/20 rounded-2xl p-7 text-center">
          <p className="font-bold mb-2">Còn thắc mắc về giá?</p>
          <p className="text-[#9ca3af] font-light mb-5" style={{ fontSize: '13px' }}>
            Liên hệ chúng tôi qua Zalo hoặc WhatsApp để được tư vấn miễn phí và báo giá Edge Computer.
          </p>
          <a href="https://zalo.me/84412783132" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0F7B6C] text-white font-bold px-7 py-3 rounded-lg hover:opacity-90 transition-all">
            💬 Chat Zalo / WhatsApp
          </a>
        </div>
      </section>
    </PageShell>
  )
}