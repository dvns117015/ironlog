import { useNavigate } from 'react-router-dom'

export function Privacy() {
  const navigate = useNavigate()
  return (
    <div className="mx-auto max-w-md px-4 pb-16 pt-6 text-sm leading-relaxed text-gray-300">
      <button onClick={() => navigate(-1)} className="mb-4 text-xl text-gray-400">
        ←
      </button>
      <h1 className="mb-4 text-xl font-bold text-white">Chính sách bảo mật</h1>
      <p className="mb-4 text-xs text-gray-500">Cập nhật lần cuối: 31/08/2026</p>

      <p className="mb-4">
        IronLog ("chúng tôi") tôn trọng quyền riêng tư của bạn. Chính sách này giải thích IronLog thu thập,
        sử dụng và bảo vệ dữ liệu của bạn như thế nào khi bạn sử dụng ứng dụng.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">1. Dữ liệu chúng tôi thu thập</h2>
      <ul className="mb-4 list-disc space-y-1 pl-5">
        <li>Thông tin tài khoản: địa chỉ email, tên hiển thị, mật khẩu (được mã hoá, chúng tôi không lưu mật khẩu dạng rõ).</li>
        <li>Dữ liệu tập luyện: buổi tập, bài tập, số hiệp, kg, số rep, thời gian tập, kỷ lục cá nhân.</li>
        <li>Chúng tôi không thu thập vị trí, danh bạ, hay dữ liệu thanh toán.</li>
      </ul>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">2. Cách chúng tôi sử dụng dữ liệu</h2>
      <p className="mb-4">
        Dữ liệu chỉ được dùng để hiển thị lại lịch sử tập luyện, tính toán thống kê (streak, volume, PR) cho
        chính tài khoản của bạn. Chúng tôi không bán hoặc chia sẻ dữ liệu cá nhân cho bên thứ ba nhằm mục
        đích quảng cáo.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">3. Lưu trữ dữ liệu</h2>
      <p className="mb-4">
        Dữ liệu của bạn được lưu trữ an toàn trên hạ tầng của nhà cung cấp dịch vụ backend (Supabase) và chỉ
        tài khoản của bạn mới truy cập được, thông qua cơ chế phân quyền theo từng người dùng.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">4. Quyền của bạn</h2>
      <p className="mb-4">
        Bạn có thể xoá từng buổi tập bất kỳ lúc nào trong ứng dụng. Để yêu cầu xoá toàn bộ tài khoản và dữ
        liệu liên quan, vui lòng liên hệ chúng tôi theo thông tin bên dưới.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">5. Liên hệ</h2>
      <p className="mb-4">
        Nếu có câu hỏi về chính sách này, vui lòng liên hệ:{' '}
        <a className="text-accent" href="mailto:dvns117015@gmail.com">
          dvns117015@gmail.com
        </a>
      </p>
    </div>
  )
}
