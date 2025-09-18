import { Notify, Dialog } from 'quasar'
import type { AxiosError } from 'axios'

export interface ApiErrorResponse {
  detail?: string
  message?: string
  errors?: Record<string, string[]>
  status_code?: number
}

export class ErrorHandler {
  static handleApiError(error: AxiosError<ApiErrorResponse | unknown>, customMessage?: string) {
    let message = customMessage || 'خطایی رخ داده است'
    let detail = ''

    if (error.response?.data) {
      const data = error.response.data as ApiErrorResponse

      // Handle different error response formats
      if (data.detail) {
        message = data.detail
      } else if (data.message) {
        message = data.message
      } else if (data.errors) {
        // Handle validation errors
        const firstError = Object.values(data.errors)[0]
        if (Array.isArray(firstError) && firstError.length > 0) {
          message = firstError[0]
        }
      }

      // Add status code context
      switch (error.response.status) {
        case 400:
          detail = 'درخواست نامعتبر است'
          break
        case 401:
          detail = 'شما اجازه دسترسی ندارید'
          break
        case 403:
          detail = 'دسترسی محدود شده است'
          break
        case 404:
          detail = 'منبع مورد نظر یافت نشد'
          break
        case 422:
          detail = 'داده‌های ورودی نامعتبر است'
          break
        case 429:
          detail = 'تعداد درخواست‌ها بیش از حد مجاز است'
          break
        case 500:
          detail = 'خطای داخلی سرور'
          message = 'متأسفانه مشکلی در سرور رخ داده است. لطفا بعداً تلاش کنید.'
          break
        case 502:
        case 503:
        case 504:
          detail = 'سرور در دسترس نیست'
          message = 'سرور موقتاً در دسترس نیست. لطفا بعداً تلاش کنید.'
          break
      }
    } else if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
      message = 'اتصال به اینترنت قطع است'
      detail = 'لطفا اتصال اینترنت خود را بررسی کنید'
    } else if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      message = 'زمان اتصال به پایان رسید'
      detail = 'لطفا مجدداً تلاش کنید'
    }

    return { message, detail, status: error.response?.status }
  }

  static showErrorNotification(error: AxiosError<ApiErrorResponse | unknown>, customMessage?: string) {
    const { message, detail } = this.handleApiError(error, customMessage)

    Notify.create({
      type: 'negative',
      message,
      caption: detail,
      position: 'top',
      timeout: 5000,
      actions: [
        {
          icon: 'close',
          color: 'white',
          round: true,
          handler: () => {}
        }
      ]
    })
  }

  static showErrorDialog(error: AxiosError<ApiErrorResponse | unknown>, title = 'خطا', customMessage?: string) {
    const { message, detail, status } = this.handleApiError(error, customMessage)

    Dialog.create({
      title,
      message: detail ? `${message}\n\n${detail} (کد خطا: ${status})` : message,
      ok: {
        label: 'متوجه شدم',
        color: 'primary',
        unelevated: true
      },
      persistent: false
    })
  }

  static handleFormValidationError(error: AxiosError<ApiErrorResponse | unknown>) {
    const errorData = error.response?.data as ApiErrorResponse

    if (errorData?.errors) {
      const errors: Record<string, string> = {}

      Object.entries(errorData.errors).forEach(([field, messages]) => {
        if (Array.isArray(messages) && messages.length > 0) {
          errors[field] = messages[0]
        }
      })

      return errors
    }

    return {}
  }

  static showSuccessNotification(message: string, caption?: string) {
    Notify.create({
      type: 'positive',
      message,
      caption,
      position: 'top',
      timeout: 4000,
      actions: [
        {
          icon: 'close',
          color: 'white',
          round: true,
          handler: () => {}
        }
      ]
    })
  }

  static showWarningNotification(message: string, caption?: string) {
    Notify.create({
      type: 'warning',
      message,
      caption,
      position: 'top',
      timeout: 5000,
      actions: [
        {
          icon: 'close',
          color: 'white',
          round: true,
          handler: () => {}
        }
      ]
    })
  }

  static showInfoNotification(message: string, caption?: string) {
    Notify.create({
      type: 'info',
      message,
      caption,
      position: 'top',
      timeout: 4000,
      actions: [
        {
          icon: 'close',
          color: 'white',
          round: true,
          handler: () => {}
        }
      ]
    })
  }

  static handleNetworkError() {
    this.showErrorNotification(
      {
        code: 'NETWORK_ERROR',
        message: 'Network Error'
      } as AxiosError<unknown>,
      'مشکل در اتصال به اینترنت'
    )
  }

  static confirmAction(
    title: string,
    message: string,
    confirmLabel = 'تأیید',
    cancelLabel = 'لغو'
  ): Promise<boolean> {
    return new Promise((resolve) => {
      Dialog.create({
        title,
        message,
        cancel: {
          label: cancelLabel,
          color: 'grey-7',
          flat: true
        },
        ok: {
          label: confirmLabel,
          color: 'primary',
          unelevated: true
        },
        persistent: false
      })
        .onOk(() => resolve(true))
        .onCancel(() => resolve(false))
    })
  }
}