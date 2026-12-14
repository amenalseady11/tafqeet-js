// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { tafqeet, tafqeetEn, numberToArabicWords, numberToEnglishWords } = require('../tafqeet.js');

const bare = (a, o) => tafqeet(a, Object.assign({ prefix: '', suffix: '' }, o));

test('counted noun forms (1, 2, 3-10, 11-99, 100+)', () => {
  assert.strictEqual(bare(1), 'ريال سعودي واحد');
  assert.strictEqual(bare(2), 'ريالان سعوديان');
  assert.strictEqual(bare(3), 'ثلاثة ريالات سعودية');
  assert.strictEqual(bare(10), 'عشرة ريالات سعودية');
  assert.strictEqual(bare(11), 'أحد عشر ريالاً سعودياً');
  assert.strictEqual(bare(21), 'واحد وعشرون ريالاً سعودياً');
  assert.strictEqual(bare(100), 'مائة ريال سعودي');
  assert.strictEqual(bare(103), 'مائة وثلاثة ريالات سعودية');
  assert.strictEqual(bare(111), 'مائة وأحد عشر ريالاً سعودياً');
});

test('hundreds and idafa', () => {
  assert.strictEqual(bare(200), 'مائتا ريال سعودي');
  assert.strictEqual(bare(250), 'مائتان وخمسون ريالاً سعودياً');
  assert.strictEqual(bare(800), 'ثمانمائة ريال سعودي');
  assert.strictEqual(bare(300, { hundred: 'مئة' }), 'ثلاثمئة ريال سعودي');
  assert.strictEqual(bare(200, { hundred: 'مئة' }), 'مئتا ريال سعودي');
});

test('thousands, millions, billions', () => {
  assert.strictEqual(bare(1000), 'ألف ريال سعودي');
  assert.strictEqual(bare(2000), 'ألفا ريال سعودي');
  assert.strictEqual(bare(2500), 'ألفان وخمسمائة ريال سعودي');
  assert.strictEqual(bare(3000), 'ثلاثة آلاف ريال سعودي');
  assert.strictEqual(bare(11000), 'أحد عشر ألف ريال سعودي');
  assert.strictEqual(bare(11500), 'أحد عشر ألفاً وخمسمائة ريال سعودي');
  assert.strictEqual(bare(200000), 'مائتا ألف ريال سعودي');
  assert.strictEqual(bare(1000000), 'مليون ريال سعودي');
  assert.strictEqual(bare(2000000), 'مليونا ريال سعودي');
  assert.strictEqual(bare(5000000000), 'خمسة مليارات ريال سعودي');
});

test('halalas agree with a feminine noun', () => {
  assert.strictEqual(bare(0.01), 'هللة واحدة');
  assert.strictEqual(bare(0.02), 'هللتان');
  assert.strictEqual(bare(0.05), 'خمس هللات');
  assert.strictEqual(bare(0.11), 'إحدى عشرة هللة');
  assert.strictEqual(bare(0.21), 'إحدى وعشرون هللة');
  assert.strictEqual(bare(1235.5), 'ألف ومائتان وخمسة وثلاثون ريالاً سعودياً وخمسون هللة');
});

test('prefix, suffix and zero', () => {
  assert.strictEqual(tafqeet(15), 'فقط خمسة عشر ريالاً سعودياً لا غير');
  assert.strictEqual(tafqeet(0), 'فقط صفر ريال سعودي لا غير');
});

test('input parsing and rounding', () => {
  assert.strictEqual(bare('1,250.75'), bare(1250.75));
  assert.strictEqual(bare('١٢٥٠٫٧٥'), bare(1250.75));
  assert.strictEqual(bare('0.005'), 'هللة واحدة');           // rounds half up
  assert.strictEqual(bare(0.1 + 0.2), 'ثلاثون هللة');        // no float noise
  assert.strictEqual(bare('9.999'), 'عشرة ريالات سعودية');
  assert.throws(() => tafqeet('-5'), TypeError);
  assert.throws(() => tafqeet('abc'), TypeError);
  assert.throws(() => tafqeet(1, { currency: 'XXX' }), /Unknown currency/);
});

test('other currencies', () => {
  assert.strictEqual(bare(5.125, { currency: 'KWD' }), 'خمسة دنانير كويتية ومائة وخمسة وعشرون فلساً');
  assert.strictEqual(bare(7.002, { currency: 'OMR' }), 'سبعة ريالات عمانية وبيستان');
  assert.strictEqual(bare(12, { currency: 'USD' }), 'اثنا عشر دولاراً أمريكياً');
  assert.strictEqual(bare(30, { currency: 'AED', showAdjective: false }), 'ثلاثون درهماً');
});

test('plain numbers', () => {
  assert.strictEqual(numberToArabicWords(1985), 'ألف وتسعمائة وخمسة وثمانون');
  assert.strictEqual(numberToArabicWords(12, 'f'), 'اثنتا عشرة');
  assert.strictEqual(numberToEnglishWords(1985), 'one thousand nine hundred eighty-five');
});

test('English', () => {
  assert.strictEqual(tafqeetEn(1235.5), 'One thousand two hundred thirty-five Saudi Riyals and fifty Halalas only');
  assert.strictEqual(tafqeetEn(1), 'One Saudi Riyal only');
  assert.strictEqual(tafqeetEn(0), 'Zero Saudi Riyals only');
  assert.strictEqual(tafqeetEn(2.5, { currency: 'USD', suffix: '' }), 'Two US Dollars and fifty Cents');
});

test('every amount up to 100,000 gives words', () => {
  for (let i = 0; i <= 100000; i++) {
    const w = tafqeet(i);
    assert.ok(w.length > 10 && !/undefined|  /.test(w), i + ': ' + w);
  }
});
