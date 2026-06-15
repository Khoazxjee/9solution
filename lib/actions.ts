'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type LeadFormState = {
  ok: boolean
  message: string
}

function value(formData: FormData, key: string) {
  const raw = formData.get(key)
  return typeof raw === 'string' ? raw.trim() : ''
}

export async function submitLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  if (value(formData, 'website')) {
    return {
      ok: true,
      message: 'Cảm ơn bạn. 9Solution sẽ liên hệ lại sớm.',
    }
  }

  const name = value(formData, 'name')
  const company = value(formData, 'company')
  const phone = value(formData, 'phone')
  const email = value(formData, 'email')
  const challenge = value(formData, 'challenge')
const companySize = value(formData, 'companySize')
  const note = value(formData, 'note')
  const sourcePage = value(formData, 'sourcePage') || 'website'

  if (!name || !company || !phone || !challenge) {
    return {
      ok: false,
      message: 'Vui lòng nhập tên, công ty, số điện thoại và bài toán cần giải quyết.',
    }
  }

  const allowedCompanySizes = ['under-20', '20-100', '100-300', '300-plus'] as const
  const normalizedCompanySize = allowedCompanySizes.includes(
    companySize as (typeof allowedCompanySizes)[number],
  )
    ? (companySize as (typeof allowedCompanySizes)[number])
    : undefined

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'lead-submissions',
      data: {
        name,
        company,
        phone,
        email: email || undefined,
        challenge,
        companySize: normalizedCompanySize,
        note: note || undefined,
        sourcePage,
      },
    })

    return {
      ok: true,
      message: 'Đã nhận thông tin. 9Solution sẽ liên hệ để hẹn lịch tư vấn.',
    }
  } catch {
    return {
      ok: false,
      message: 'Chưa gửi được thông tin. Vui lòng thử lại hoặc liên hệ trực tiếp qua điện thoại.',
    }
  }
}
