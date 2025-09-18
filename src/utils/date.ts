import moment from 'moment'
import jMoment from 'jalali-moment'

// Configure Jalali moment locale
jMoment.locale('fa')

export const formatJalaliDate = (date: string | Date, format: string = 'jYYYY/jMM/jDD'): string => {
  return jMoment(date).format(format)
}

export const formatJalaliDateTime = (date: string | Date): string => {
  return jMoment(date).format('jYYYY/jMM/jDD HH:mm')
}

export const formatJalaliTime = (date: string | Date): string => {
  return jMoment(date).format('HH:mm')
}

export const toGregorian = (jalaliDate: string): string => {
  return jMoment(jalaliDate, 'jYYYY/jMM/jDD').format('YYYY-MM-DD')
}

export const toJalali = (gregorianDate: string): string => {
  return jMoment(gregorianDate).format('jYYYY/jMM/jDD')
}

export const formatDateForAPI = (date: Date): string => {
  return moment(date).format('YYYY-MM-DDTHH:mm:ss')
}

export const parseAPIDate = (dateString: string): Date => {
  return moment(dateString).toDate()
}

export const isValidJalaliDate = (dateString: string): boolean => {
  return jMoment(dateString, 'jYYYY/jMM/jDD', true).isValid()
}

export const addDaysToJalali = (jalaliDate: string, days: number): string => {
  return jMoment(jalaliDate, 'jYYYY/jMM/jDD').add(days, 'days').format('jYYYY/jMM/jDD')
}

export const isToday = (date: string | Date): boolean => {
  return jMoment(date).isSame(jMoment(), 'day')
}

export const isFuture = (date: string | Date): boolean => {
  return jMoment(date).isAfter(jMoment())
}

export const isPast = (date: string | Date): boolean => {
  return jMoment(date).isBefore(jMoment())
}

export const getCurrentJalaliDate = (): string => {
  return jMoment().format('jYYYY/jMM/jDD')
}

export const getCurrentJalaliDateTime = (): string => {
  return jMoment().format('jYYYY/jMM/jDD HH:mm')
}

export const jalaliToISO = (jalaliDate: string, time: string = '00:00'): string => {
  const [year, month, day] = jalaliDate.split('/').map(part => part.padStart(2, '0'))
  const paddedYear = year.padStart(4, '0')
  const dateTime = `${paddedYear}/${month}/${day} ${time}`
  return jMoment(dateTime, 'jYYYY/jMM/jDD HH:mm').toISOString()
}

export const ISOToJalali = (isoDate: string): string => {
  return jMoment(isoDate).format('jYYYY/jMM/jDD')
}

export const ISOToJalaliDateTime = (isoDate: string): { date: string, time: string } => {
  const moment = jMoment(isoDate)
  return {
    date: moment.format('jYYYY/jMM/jDD'),
    time: moment.format('HH:mm')
  }
}