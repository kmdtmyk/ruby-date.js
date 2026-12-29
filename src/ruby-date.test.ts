import {describe, test, expect} from 'vitest'

import RubyDate from './ruby-date'

declare module 'vitest'{
  interface Matchers<R extends void | Promise<void> = void | Promise<void>, T = unknown>{
    toBeDate: (year: number, month: number, day :number) => R
  }
}

expect.extend({
  toBeDate(received, year, month, day){
    let date = received
    if(date instanceof RubyDate){
      date = date.toDate()
    }
    const pass = (
      date.getFullYear() === year &&
      date.getMonth() + 1 === month &&
      date.getDate() === day
    )
    const expected = `${
      year < 0 ? '-' : ''
    }${
      Math.abs(year).toString().padStart(4, '0')
    }-${
      `${month}`.padStart(2, '0')
    }-${
      `${day}`.padStart(2, '0')
    }`
    const actual = received.toString()
    return {
      pass,
      message(){
        if(pass){
          return `expected date not to be: ${expected}, actual: ${actual}`
        }else{
          return `expected date: ${expected}, actual: ${actual}`
        }
      },
      expected,
      actual,
    }
  }
})

describe('constructor', () => {

  test('no argument', () => {
    expect(new RubyDate()).toBeDate(-4712, 1, 1)
  })

  test('year', () => {
    expect(new RubyDate(1)).toBeDate(1, 1, 1)
    expect(new RubyDate(99)).toBeDate(99, 1, 1)
    expect(new RubyDate(100)).toBeDate(100, 1, 1)
    expect(new RubyDate(1900)).toBeDate(1900, 1, 1)
    expect(new RubyDate(2000)).toBeDate(2000, 1, 1)
    expect(new RubyDate(2100)).toBeDate(2100, 1, 1)
  })

  test('year and month', () => {
    expect(new RubyDate(2018, 0)).toBeDate(2017, 12, 1)
    expect(new RubyDate(2018, 1)).toBeDate(2018, 1, 1)
    expect(new RubyDate(2018, 5)).toBeDate(2018, 5, 1)
    expect(new RubyDate(2018, 12)).toBeDate(2018, 12, 1)
    expect(new RubyDate(2018, 13)).toBeDate(2019, 1, 1)

    expect(new RubyDate(1, 5)).toBeDate(1, 5, 1)
    expect(new RubyDate(50, 0)).toBeDate(49, 12, 1)
    expect(new RubyDate(50, 13)).toBeDate(51, 1, 1)
    expect(new RubyDate(99, 5)).toBeDate(99, 5, 1)
    expect(new RubyDate(100, 5)).toBeDate(100, 5, 1)
  })

  test('year, month and day', () => {
    expect(new RubyDate(2018, 5, 0)).toBeDate(2018, 4, 30)
    expect(new RubyDate(2018, 5, 1)).toBeDate(2018, 5, 1)
    expect(new RubyDate(2018, 5, 31)).toBeDate(2018, 5, 31)
    expect(new RubyDate(2018, 5, 32)).toBeDate(2018, 6, 1)

    expect(new RubyDate(2018, 0, 15)).toBeDate(2017, 12, 15)
    expect(new RubyDate(2018, 1, 15)).toBeDate(2018, 1, 15)
    expect(new RubyDate(2018, 5, 15)).toBeDate(2018, 5, 15)
    expect(new RubyDate(2018, 12, 15)).toBeDate(2018, 12, 15)
    expect(new RubyDate(2018, 13, 15)).toBeDate(2019, 1, 15)

    expect(new RubyDate(1, 5, 15)).toBeDate(1, 5, 15)
    expect(new RubyDate(99, 5, 15)).toBeDate(99, 5, 15)
    expect(new RubyDate(100, 5, 15)).toBeDate(100, 5, 15)
  })

  test('invalid date', () => {
    // @ts-expect-error
    expect(() => new RubyDate('foo')).toThrow()
  })

})

describe('operator', () => {

  // test.skip('==', () => {
  //   expect(new RubyDate(2021, 3, 15) == new RubyDate(2021, 3, 14)).toBe(false)
  //   expect(new RubyDate(2021, 3, 15) == new RubyDate(2021, 3, 15)).toBe(true)
  //   expect(new RubyDate(2021, 3, 15) == new RubyDate(2021, 3, 16)).toBe(false)
  // })

  // test.skip('!=', () => {
  //   expect(new RubyDate(2021, 3, 15) != new RubyDate(2021, 3, 14)).toBe(true)
  //   expect(new RubyDate(2021, 3, 15) != new RubyDate(2021, 3, 15)).toBe(false)
  //   expect(new RubyDate(2021, 3, 15) != new RubyDate(2021, 3, 16)).toBe(true)
  // })

  test('<', () => {
    expect(new RubyDate(2021, 3, 15) < new RubyDate(2021, 3, 14)).toEqual(false)
    expect(new RubyDate(2021, 3, 15) < new RubyDate(2021, 3, 15)).toEqual(false)
    expect(new RubyDate(2021, 3, 15) < new RubyDate(2021, 3, 16)).toEqual(true)
    expect(new RubyDate(-2, 1, 1) < new RubyDate(-1, 1, 1)).toEqual(true)
  })

  test('<=', () => {
    expect(new RubyDate(2021, 3, 15) <= new RubyDate(2021, 3, 14)).toEqual(false)
    expect(new RubyDate(2021, 3, 15) <= new RubyDate(2021, 3, 15)).toEqual(true)
    expect(new RubyDate(2021, 3, 15) <= new RubyDate(2021, 3, 16)).toEqual(true)
    expect(new RubyDate(-2, 1, 1) <= new RubyDate(-1, 1, 1)).toEqual(true)
  })

  test('>', () => {
    expect(new RubyDate(2021, 3, 15) > new RubyDate(2021, 3, 14)).toEqual(true)
    expect(new RubyDate(2021, 3, 15) > new RubyDate(2021, 3, 15)).toEqual(false)
    expect(new RubyDate(2021, 3, 15) > new RubyDate(2021, 3, 16)).toEqual(false)
    expect(new RubyDate(-1, 1, 1) > new RubyDate(-2, 1, 1)).toEqual(true)
  })

  test('>=', () => {
    expect(new RubyDate(2021, 3, 15) >= new RubyDate(2021, 3, 14)).toEqual(true)
    expect(new RubyDate(2021, 3, 15) >= new RubyDate(2021, 3, 15)).toEqual(true)
    expect(new RubyDate(2021, 3, 15) >= new RubyDate(2021, 3, 16)).toEqual(false)
    expect(new RubyDate(-1, 1, 1) >= new RubyDate(-2, 1, 1)).toEqual(true)
  })

})

describe('parse', () => {

  test('year month day', () => {
    expect(RubyDate.parse('2021-01-05')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('2021/01/05')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('2021.01.05')).toBeDate(2021, 1, 5)

    expect(RubyDate.parse('2021-1-5')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('2021/1/5')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('2021.1.5')).toBeDate(2021, 1, 5)

    expect(RubyDate.parse('-2021-01-05')).toBeDate(-2021, 1, 5)
    expect(RubyDate.parse('-2021/01/05')).toBeDate(-2021, 1, 5)
    expect(RubyDate.parse('-2021.01.05')).toBeDate(-2021, 1, 5)

    expect(RubyDate.parse('-0100-01-05')).toBeDate(-100, 1, 5)
  })

  test('day month year', () => {
    expect(RubyDate.parse('05-01-2021')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('05/01/2021')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('05.01.2021')).toBeDate(2021, 1, 5)

    expect(RubyDate.parse('5-1-2021')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('5/1/2021')).toBeDate(2021, 1, 5)
    expect(RubyDate.parse('5.1.2021')).toBeDate(2021, 1, 5)

    expect(RubyDate.parse('05-01--2021')).toBeDate(-2021, 1, 5)
    expect(RubyDate.parse('05/01/-2021')).toBeDate(-2021, 1, 5)
    expect(RubyDate.parse('05.01.-2021')).toBeDate(-2021, 1, 5)

    expect(RubyDate.parse('05-01--0100')).toBeDate(-100, 1, 5)
  })

  test('ISO 8601', () => {
    expect(RubyDate.parse('2021-04-27T02:20:12+00:00')).toBeDate(2021, 4, 27)
    expect(RubyDate.parse('2021-04-27T00:00:00.000Z')).toBeDate(2021, 4, 27)
  })

  test('reject 1582-10-05 ... 1582-10-14', () => {
    expect(RubyDate.parse('1582-10-04')).toBeDate(1582, 10, 4)
    expect(RubyDate.parse('1582-10-05')).toBeNull()
    expect(RubyDate.parse('09/10/1582')).toBeNull()
    expect(RubyDate.parse('October 10, 1582')).toBeNull()
    expect(RubyDate.parse('1582-10-14T23:30:00-04:00')).toBeNull()
    expect(RubyDate.parse('1582-10-15')).toBeDate(1582, 10, 15)
  })

  test('invalid date', () => {
    expect(RubyDate.parse('2026-13-05')).toBeNull()
    expect(RubyDate.parse('2026-08-32')).toBeNull()
    expect(RubyDate.parse('2026-08-310')).toBeNull()
    expect(RubyDate.parse('999999-01-01')).toBeNull()
    expect(RubyDate.parse('99-01-2026')).toBeNull()
    expect(RubyDate.parse('01-99-2026')).toBeNull()
    expect(RubyDate.parse('foo')).toBeNull()
    // @ts-expect-error
    expect(RubyDate.parse(123)).toBeNull()
    // @ts-expect-error
    expect(RubyDate.parse({})).toBeNull()
    // @ts-expect-error
    expect(RubyDate.parse([])).toBeNull()
    // @ts-ignore
    expect(RubyDate.parse(null)).toBeNull()
    // @ts-ignore
    expect(RubyDate.parse(undefined)).toBeNull()
  })

})

test('today', () => {
  const now = new Date()
  expect(RubyDate.today()).toBeDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
})

test('beginningOfMonth', () => {
  expect(new RubyDate(2017, 5, 1).beginningOfMonth()).toBeDate(2017, 5, 1)
  expect(new RubyDate(2017, 5, 15).beginningOfMonth()).toBeDate(2017, 5, 1)
  expect(new RubyDate(2017, 5, 31).beginningOfMonth()).toBeDate(2017, 5, 1)
})

test('beginningOfYear', () => {
  expect(new RubyDate(2017, 1, 1).beginningOfYear()).toBeDate(2017, 1, 1)
  expect(new RubyDate(2017, 5, 15).beginningOfYear()).toBeDate(2017, 1, 1)
  expect(new RubyDate(2017, 12, 31).beginningOfYear()).toBeDate(2017, 1, 1)
})

test('day', () => {
  const date = new RubyDate(2021, 5, 20)
  expect(date.day()).toEqual(20)
})


test('endOfMonth', () => {
  expect(new RubyDate(2016, 8, 1).endOfMonth()).toBeDate(2016, 8, 31)
  expect(new RubyDate(2016, 8, 15).endOfMonth()).toBeDate(2016, 8, 31)
  expect(new RubyDate(2016, 8, 31).endOfMonth()).toBeDate(2016, 8, 31)

  expect(new RubyDate(2016, 2, 25).endOfMonth()).toBeDate(2016, 2, 29)
  expect(new RubyDate(2017, 2, 25).endOfMonth()).toBeDate(2017, 2, 28)
})

test('endOfYear', () => {
  expect(new RubyDate(2017, 1, 1).endOfYear()).toBeDate(2017, 12, 31)
  expect(new RubyDate(2017, 5, 15).endOfYear()).toBeDate(2017, 12, 31)
  expect(new RubyDate(2017, 12, 1).endOfYear()).toBeDate(2017, 12, 31)
  expect(new RubyDate(2018, 1, 31).endOfYear()).toBeDate(2018, 12, 31)
})

test('month', () => {
  const date = new RubyDate(2021, 5, 20)
  expect(date.month()).toEqual(5)
})

describe('nextDay', () => {

  test('basic', () => {
    const date = new RubyDate(2017, 5, 15)
    expect(date.nextDay()).toBeDate(2017, 5, 16)
    expect(date.nextDay(-15)).toBeDate(2017, 4, 30)
    expect(date.nextDay(-1)).toBeDate(2017, 5, 14)
    expect(date.nextDay(0)).toBeDate(2017, 5, 15)
    expect(date.nextDay(1)).toBeDate(2017, 5, 16)
    expect(date.nextDay(17)).toBeDate(2017, 6, 1)
  })

  test('skip 1582-10-05 ... 1582-10-14', () => {
    expect(new RubyDate(1582, 10, 4).nextDay(1)).toBeDate(1582, 10, 15)
    expect(new RubyDate(1582, 10, 15).nextDay(-1)).toBeDate(1582, 10, 4)
  })

})

describe('nextMonth', () => {

  test('basic', () => {
    let date = new RubyDate(2016, 8, 1)
    expect(date.nextMonth()).toBeDate(2016, 9, 1)
    expect(date.nextMonth(1)).toBeDate(2016, 9, 1)
    expect(date.nextMonth(4)).toBeDate(2016, 12, 1)
    expect(date.nextMonth(5)).toBeDate(2017, 1, 1)

    date = new RubyDate(2016, 8, 15)
    expect(date.nextMonth(-1)).toBeDate(2016, 7, 15)
    expect(date.nextMonth(0)).toBeDate(2016, 8, 15)
    expect(date.nextMonth(1)).toBeDate(2016, 9, 15)

    date = new RubyDate(2016, 8, 31)
    expect(date.nextMonth(1)).toBeDate(2016, 9, 30)
    expect(date.nextMonth(6)).toBeDate(2017, 2, 28)
    expect(date.nextMonth(-2)).toBeDate(2016, 6, 30)
  })

  test('skip 1582-10-05 ... 1582-10-14', () => {
    expect(new RubyDate(1582, 9, 3).nextMonth(1)).toBeDate(1582, 10, 3)
    expect(new RubyDate(1582, 9, 4).nextMonth(1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1582, 9, 14).nextMonth(1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1582, 9, 15).nextMonth(1)).toBeDate(1582, 10, 15)

    expect(new RubyDate(1582, 11, 3).nextMonth(-1)).toBeDate(1582, 10, 3)
    expect(new RubyDate(1582, 11, 4).nextMonth(-1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1582, 11, 14).nextMonth(-1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1582, 11, 15).nextMonth(-1)).toBeDate(1582, 10, 15)
  })

})

describe('nextYear', () => {

  test('basic', () => {
    let date = new RubyDate(2016, 5, 15)
    expect(date.nextYear()).toBeDate(2017, 5, 15)
    expect(date.nextYear(-1)).toBeDate(2015, 5, 15)
    expect(date.nextYear(0)).toBeDate(2016, 5, 15)
    expect(date.nextYear(1)).toBeDate(2017, 5, 15)

    date = new RubyDate(2016, 2, 29)
    expect(date.nextYear(-1)).toBeDate(2015, 2, 28)
    expect(date.nextYear(1)).toBeDate(2017, 2, 28)
    expect(date.nextYear(4)).toBeDate(2020, 2, 29)
  })

  test('skip 1582-10-05 ... 1582-10-14', () => {
    expect(new RubyDate(1581, 10, 3).nextYear(1)).toBeDate(1582, 10, 3)
    expect(new RubyDate(1581, 10, 4).nextYear(1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1581, 10, 14).nextYear(1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1581, 10, 15).nextYear(1)).toBeDate(1582, 10, 15)

    expect(new RubyDate(1583, 10, 3).nextYear(-1)).toBeDate(1582, 10, 3)
    expect(new RubyDate(1583, 10, 4).nextYear(-1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1583, 10, 14).nextYear(-1)).toBeDate(1582, 10, 4)
    expect(new RubyDate(1583, 10, 15).nextYear(-1)).toBeDate(1582, 10, 15)
  })

})

describe('strftime', () => {

  test('basic', () => {
    expect(new RubyDate(1).strftime('%Y')).toEqual('0001')
    expect(new RubyDate(1).strftime('%-Y')).toEqual('1')
    expect(new RubyDate(-1).strftime('%Y')).toEqual('-0001')
    expect(new RubyDate(-1).strftime('%-Y')).toEqual('-1')
    expect(new RubyDate(2005).strftime('%y')).toEqual('05')
    expect(new RubyDate(2005).strftime('%-y')).toEqual('5')
    expect(new RubyDate(2021, 3).strftime('%m')).toEqual('03')
    expect(new RubyDate(2021, 3).strftime('%-m')).toEqual('3')
    expect(new RubyDate(2021, 3, 5).strftime('%d')).toEqual('05')
    expect(new RubyDate(2021, 3, 5).strftime('%-d')).toEqual('5')
    expect(new RubyDate(2021, 3, 5).strftime('%Y/%m/%d')).toEqual('2021/03/05')

    expect(new RubyDate(2021, 3, 5).strftime('%%')).toEqual('%')
    expect(new RubyDate(2021, 3, 5).strftime('foo')).toEqual('foo')
  })

  test('%y', () => {
    expect(new RubyDate(1).strftime('%y')).toEqual('01')
    expect(new RubyDate(0).strftime('%y')).toEqual('00')
    expect(new RubyDate(-1).strftime('%y')).toEqual('99')
    expect(new RubyDate(-95).strftime('%y')).toEqual('05')
    expect(new RubyDate(-187).strftime('%y')).toEqual('13')
    expect(new RubyDate(-4712).strftime('%y')).toEqual('88')
  })

  test('%-y', () => {
    expect(new RubyDate(1).strftime('%-y')).toEqual('1')
    expect(new RubyDate(0).strftime('%-y')).toEqual('0')
    expect(new RubyDate(-1).strftime('%-y')).toEqual('99')
    expect(new RubyDate(-95).strftime('%-y')).toEqual('5')
    expect(new RubyDate(-187).strftime('%-y')).toEqual('13')
    expect(new RubyDate(-4712).strftime('%y')).toEqual('88')
  })

  test('%a', () => {
    expect(new RubyDate(2026, 4, 5).strftime('%a')).toEqual('Sun')
    expect(new RubyDate(2026, 4, 6).strftime('%a')).toEqual('Mon')
    expect(new RubyDate(2026, 4, 7).strftime('%a')).toEqual('Tue')
    expect(new RubyDate(2026, 4, 8).strftime('%a')).toEqual('Wed')
    expect(new RubyDate(2026, 4, 9).strftime('%a')).toEqual('Thu')
    expect(new RubyDate(2026, 4, 10).strftime('%a')).toEqual('Fri')
    expect(new RubyDate(2026, 4, 11).strftime('%a')).toEqual('Sat')
  })

  test('%A', () => {
    expect(new RubyDate(2026, 4, 5).strftime('%A')).toEqual('Sunday')
    expect(new RubyDate(2026, 4, 6).strftime('%A')).toEqual('Monday')
    expect(new RubyDate(2026, 4, 7).strftime('%A')).toEqual('Tuesday')
    expect(new RubyDate(2026, 4, 8).strftime('%A')).toEqual('Wednesday')
    expect(new RubyDate(2026, 4, 9).strftime('%A')).toEqual('Thursday')
    expect(new RubyDate(2026, 4, 10).strftime('%A')).toEqual('Friday')
    expect(new RubyDate(2026, 4, 11).strftime('%A')).toEqual('Saturday')
  })

})

test('toDate', () => {
  const date = new RubyDate(2021, 5, 20)
  expect(date.toDate()).toBeInstanceOf(Date)
})

test('toString', () => {
  expect(new RubyDate(1, 2, 3).toString()).toEqual('0001-02-03')
  expect(new RubyDate(10, 2, 3).toString()).toEqual('0010-02-03')
  expect(new RubyDate(100, 2, 3).toString()).toEqual('0100-02-03')
  expect(new RubyDate(1000, 2, 3).toString()).toEqual('1000-02-03')
  expect(new RubyDate(10000, 2, 3).toString()).toEqual('10000-02-03')
  expect(new RubyDate(2021, 11, 22).toString()).toEqual('2021-11-22')
  expect(new RubyDate(-1, 2, 3).toString()).toEqual('-0001-02-03')
})

test('wday', () => {
  expect(new RubyDate(2025, 8, 17).wday()).toEqual(0)
  expect(new RubyDate(2025, 8, 18).wday()).toEqual(1)
  expect(new RubyDate(2025, 8, 19).wday()).toEqual(2)
  expect(new RubyDate(2025, 8, 20).wday()).toEqual(3)
  expect(new RubyDate(2025, 8, 21).wday()).toEqual(4)
  expect(new RubyDate(2025, 8, 22).wday()).toEqual(5)
  expect(new RubyDate(2025, 8, 23).wday()).toEqual(6)
  expect(new RubyDate(2025, 8, 24).wday()).toEqual(0)

  expect(new RubyDate(1582, 10, 15).wday()).toEqual(5)
  expect(new RubyDate(1582, 10, 4).wday()).toEqual(4)
  expect(new RubyDate(1, 1, 1).wday()).toEqual(6)
  expect(new RubyDate(-4712, 1, 1).wday()).toEqual(1)
  expect(new RubyDate(-4713, 12, 31).wday()).toEqual(0)
})

test('year', () => {
  const date = new RubyDate(2021, 5, 20)
  expect(date.year()).toEqual(2021)
})

test('jd', () => {
  expect(new RubyDate(2026, 8, 20).jd()).toEqual(2461273)
  expect(new RubyDate(2000, 1, 1).jd()).toEqual(2451545)
  expect(new RubyDate(1970, 1, 1).jd()).toEqual(2440588)
  expect(new RubyDate(1900, 1, 1).jd()).toEqual(2415021)
  expect(new RubyDate(1582, 10, 15).jd()).toEqual(2299161)
  expect(new RubyDate(1582, 10, 4).jd()).toEqual(2299160)
  expect(new RubyDate(1500, 3, 1).jd()).toEqual(2268993)
  expect(new RubyDate(0, 1, 1).jd()).toEqual(1721058)
  expect(new RubyDate(-1, 12, 31).jd()).toEqual(1721057)
  expect(new RubyDate(-4712, 1, 1).jd()).toEqual(0)
  expect(new RubyDate(-4713, 12, 31).jd()).toEqual(-1)
})

test('JSON.stringify', () => {
  expect(JSON.stringify(new RubyDate(2026, 9, 2))).toEqual(`"2026-09-02"`)
})
