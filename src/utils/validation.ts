export const required = (value: string): boolean | string => {
  return !!value || 'این فیلد الزامی است'
}

export const email = (value: string): boolean | string => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return pattern.test(value) || 'ایمیل معتبر نیست'
}

export const minLength = (min: number) => (value: string): boolean | string => {
  return value.length >= min || `حداقل ${min} کاراکتر`
}

export const maxLength = (max: number) => (value: string): boolean | string => {
  return value.length <= max || `حداکثر ${max} کاراکتر`
}

export const username = (value: string): boolean | string => {
  const pattern = /^[a-zA-Z0-9_]{3,20}$/
  return pattern.test(value) || 'نام کاربری باید شامل حروف انگلیسی، اعداد و زیرخط باشد (3-20 کاراکتر)'
}

export const password = (value: string): boolean | string => {
  if (value.length < 8) {
    return 'رمز عبور باید حداقل 8 کاراکتر باشد'
  }
  return true
}

export const confirmPassword = (password: string) => (value: string): boolean | string => {
  return value === password || 'رمز عبور و تکرار آن یکسان نیست'
}

export const persianText = (value: string): boolean | string => {
  const pattern = /^[\u0600-\u06FF\s]+$/
  return pattern.test(value) || 'لطفا متن فارسی وارد کنید'
}

export const numeric = (value: string): boolean | string => {
  const pattern = /^\d+$/
  return pattern.test(value) || 'لطفا عدد وارد کنید'
}

export const price = (value: string): boolean | string => {
  const pattern = /^\d+(\.\d{1,2})?$/
  return pattern.test(value) || 'قیمت معتبر نیست'
}