'use client'

import { Send } from 'lucide-react'
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'

import { submitLead, type LeadFormState } from '@/lib/actions'
import { cn } from '@/lib/utils'

const initialState: LeadFormState = {
  ok: false,
  message: 'Cho 9Solution biết bài toán của bạn.',
}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button className="button button-primary form-submit" disabled={pending} type="submit">
      <span>{pending ? 'Đang gửi...' : 'Gửi thông tin'}</span>
      <Send aria-hidden="true" size={16} />
    </button>
  )
}

type LeadFormProps = {
  sourcePage: string
}

export function LeadForm({ sourcePage }: LeadFormProps) {
  const [state, formAction] = useActionState(submitLead, initialState)

  return (
    <form action={formAction} className="lead-form">
      <input name="sourcePage" type="hidden" value={sourcePage} />
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input autoComplete="off" id="website" name="website" tabIndex={-1} type="text" />
      </div>

      <div className="form-grid">
        <label>
          <span>Họ tên</span>
          <input name="name" placeholder="Nguyễn Minh" required type="text" />
        </label>
        <label>
          <span>Công ty</span>
          <input name="company" placeholder="Tên doanh nghiệp" required type="text" />
        </label>
      </div>

      <div className="form-grid">
        <label>
          <span>Số điện thoại</span>
          <input name="phone" placeholder="09..." required type="tel" />
        </label>
        <label>
          <span>Email</span>
          <input name="email" placeholder="email@congty.vn" type="email" />
        </label>
      </div>

      <label>
        <span>Quy mô đội ngũ</span>
        <select name="companySize" defaultValue="">
          <option value="" disabled>
            Chọn quy mô
          </option>
          <option value="under-20">Dưới 20 người</option>
          <option value="20-100">20-100 người</option>
          <option value="100-300">100-300 người</option>
          <option value="300-plus">Trên 300 người</option>
        </select>
      </label>

      <label>
        <span>Bài toán cần giải quyết</span>
        <textarea
          name="challenge"
          placeholder="Ví dụ: báo cáo đang làm thủ công, phê duyệt qua chat, dữ liệu sales bị rời rạc..."
          required
          rows={5}
        />
      </label>

      <label>
        <span>Ghi chú thêm</span>
        <textarea name="note" placeholder="Thời gian mong muốn, hệ thống đang dùng..." rows={3} />
      </label>

      <div className="form-footer">
        <p aria-live="polite" className={cn('form-message', state.ok && 'form-message-success')}>
          {state.message}
        </p>
        <SubmitButton />
      </div>
    </form>
  )
}
