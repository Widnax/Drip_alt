import {
  getOrdinalSuffix,
  formatWithOrdinalSuffix,
} from '../components/helpers/home'

describe('Home helper: getOrdinalSuffix', () => {
  describe('English (default)', () => {
    test("For 1, it returns suffix 'st'", () => {
      expect(getOrdinalSuffix(1, 'en')).toEqual('st')
    })

    test("For 2, it returns suffix 'nd'", () => {
      expect(getOrdinalSuffix(2, 'en')).toEqual('nd')
    })

    test("For 3, it returns suffix 'rd'", () => {
      expect(getOrdinalSuffix(3, 'en')).toEqual('rd')
    })

    test("For 11, it returns suffix 'th'", () => {
      expect(getOrdinalSuffix(11, 'en')).toEqual('th')
    })

    test("For 23, it returns suffix 'rd'", () => {
      expect(getOrdinalSuffix(23, 'en')).toEqual('rd')
    })
  })

  describe('French', () => {
    test("For 1, it returns suffix 'er'", () => {
      expect(getOrdinalSuffix(1, 'fr')).toEqual('er')
      expect(formatWithOrdinalSuffix(1, 'fr')).toEqual('1er')
    })

    test("For 24, it returns suffix 'e'", () => {
      expect(getOrdinalSuffix(24, 'fr')).toEqual('e')
      expect(formatWithOrdinalSuffix(24, 'fr')).toEqual('24e')
    })
  })

  describe('German', () => {
    test("For any number, it returns suffix '.'", () => {
      expect(getOrdinalSuffix(1, 'de')).toEqual('.')
      expect(formatWithOrdinalSuffix(1, 'de')).toEqual('1.')
      expect(getOrdinalSuffix(24, 'de')).toEqual('.')
      expect(formatWithOrdinalSuffix(24, 'de')).toEqual('24.')
    })
  })
})
