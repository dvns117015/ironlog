import { useNavigate } from 'react-router-dom'

export function Terms() {
  const navigate = useNavigate()
  return (
    <div className="mx-auto max-w-md px-4 pb-16 pt-6 text-sm leading-relaxed text-gray-300">
      <button onClick={() => navigate(-1)} className="mb-4 text-xl text-gray-400">
        ←
      </button>
      <h1 className="mb-4 text-xl font-bold text-white">Điều khoản sử dụng</h1>
      <p className="mb-4 text-xs text-gray-500">Cập nhật lần cuối: 31/08/2026</p>

      <p className="mb-4">
        Bằng việc sử dụng IronLog, bạn đồng ý với các điều khoản dưới đây.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">1. Về dịch vụ</h2>
      <p className="mb-4">
        IronLog là ứng dụng ghi lại nhật ký tập gym cá nhân. Ứng dụng không thay thế lời khuyên y tế hoặc
        huấn luyện chuyên nghiệp. Bạn tự chịu trách nhiệm về mức tạ, kỹ thuật và an toàn khi tập luyện.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">2. Tài khoản</h2>
      <p className="mb-4">
        Bạn chịu trách nhiệm bảo mật thông tin đăng nhập của mình. Mỗi tài khoản chỉ được truy cập dữ liệu
        của chính mình.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">3. Giới hạn trách nhiệm</h2>
      <p className="mb-4">
        IronLog được cung cấp "nguyên trạng". Chúng tôi không chịu trách nhiệm cho chấn thương, mất dữ liệu
        hoặc thiệt hại phát sinh từ việc sử dụng ứng dụng.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">4. Thay đổi điều khoản</h2>
      <p className="mb-4">
        Chúng tôi có thể cập nhật điều khoản này theo thời gian. Phiên bản mới nhất luôn có hiệu lực kể từ
        ngày đăng.
      </p>

      <h2 className="mb-2 mt-5 text-base font-bold text-white">5. Liên hệ</h2>
      <p className="mb-4">
        Mọi thắc mắc vui lòng liên hệ:{' '}
        <a className="text-accent" href="mailto:dvns117015@gmail.com">
          dvns117015@gmail.com
        </a>
      </p>
    </div>
  )
}
