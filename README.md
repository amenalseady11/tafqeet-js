<div align="center">

# ✍️ تفقيط المبالغ | tafqeet-js

**اكتب أي مبلغ بالحروف بالعربي والإنجليزي، للفواتير والشيكات والسندات.**

**Convert money amounts to Arabic and English words for invoices, cheques and receipts. Zero dependencies.**

### [🚀 جرّبها الآن | Try it live](https://amenalseady11.github.io/tafqeet-js/)

![License: MIT](https://img.shields.io/badge/license-MIT-green) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue) ![Tests](https://img.shields.io/badge/tests-node%20--test-0b6e4f) ![TypeScript types](https://img.shields.io/badge/types-included-3178c6)

</div>

```js
tafqeet(1235.5)
// فقط ألف ومائتان وخمسة وثلاثون ريالاً سعودياً وخمسون هللة لا غير

tafqeetEn(1235.5)
// One thousand two hundred thirty-five Saudi Riyals and fifty Halalas only
```

---

## ✨ المزايا

- **قواعد التمييز صحيحة:** ريال واحد، ريالان، ثلاثة ريالات، أحد عشر ريالاً، مائة ريال، مائتا ريال، ألفا ريال، أحد عشر ألف ريال.
- **تذكير وتأنيث الأعداد** حسب المعدود: خمسة ريالات لكن خمس هللات، وإحدى عشرة هللة.
- **11 عملة:** الريال السعودي، الدولار، اليورو، الدرهم الإماراتي، الريال القطري، الدينار الكويتي والبحريني والأردني، الريال العماني واليمني، والجنيه المصري، مع الكسور (هللة، فلس، بيسة، قرش...).
- **يقبل الأرقام العربية والفواصل:** `"١٢٥٠٫٧٥"` و `"1,250.75"`، والتقريب بدون أخطاء الكسور العشرية.
- **عربي وإنجليزي** في نفس المكتبة، مع إمكانية حذف «فقط ... لا غير» أو الجنسية، وكتابة «مئة» أو «مائة».
- **بدون أي مكتبات خارجية**، تعمل في المتصفح و Node.js، ومعها تعريفات TypeScript.

## ✨ Features

- Correct Arabic counted-noun grammar (tamyeez) for 1, 2, 3–10, 11–99 and hundreds/thousands, including dual idafa forms such as «مائتا ريال» and «ألفا ريال».
- Number gender agrees with the currency noun (masculine riyal, feminine halala).
- 11 currencies with their sub-units: SAR, USD, EUR, AED, QAR, KWD, BHD, OMR, EGP, YER, JOD. Three-decimal currencies (KWD, BHD, OMR, JOD) handled.
- Accepts numbers or strings with Arabic-Indic digits and thousands separators. Rounds half-up with integer math, so `0.1 + 0.2` gives exactly 30 halalas.
- English output for bilingual invoices and cheques.
- Zero dependencies, works in browsers and Node.js, TypeScript types included.

## 📦 Usage

**Browser**

```html
<script src="https://amenalseady11.github.io/tafqeet-js/tafqeet.js"></script>
<script>
  document.querySelector('#words').textContent = Tafqeet.tafqeet(invoiceTotal);
</script>
```

**Node.js**

```js
const { tafqeet, tafqeetEn } = require('./tafqeet.js');

tafqeet(2000);                                   // فقط ألفا ريال سعودي لا غير
tafqeet(5.125, { currency: 'KWD' });             // فقط خمسة دنانير كويتية ومائة وخمسة وعشرون فلساً لا غير
tafqeet(30, { currency: 'AED', prefix: '', suffix: '', showAdjective: false }); // ثلاثون درهماً
tafqeet(300, { hundred: 'مئة' });                // فقط ثلاثمئة ريال سعودي لا غير
tafqeetEn(2.5, { currency: 'USD' });             // Two US Dollars and fifty Cents only
```

### Options

| Option | Default | Description |
|---|---|---|
| `currency` | `'SAR'` | One of `SAR USD EUR AED QAR KWD BHD OMR EGP YER JOD`, or your own currency object (see `CURRENCIES` in the source). |
| `prefix` | `'فقط'` | Text before the amount. `''` removes it. |
| `suffix` | `'لا غير'` | Text after the amount. `''` removes it. |
| `showAdjective` | `true` | Adds the nationality (ريالاً **سعودياً**). |
| `hundred` | `'مائة'` | Use `'مئة'` for the modern spelling. |

Also exported: `numberToArabicWords(n, gender)`, `numberToEnglishWords(n)`, `currencies`, `CURRENCIES`.

Supported range: up to 999 trillion.

## ✅ Tests

```bash
node --test
```

The suite checks the grammar cases above, rounding and input parsing, every currency, and runs every amount from 0 to 100,000.

## 🛠️ Run the demo locally

```bash
git clone https://github.com/amenalseady11/tafqeet-js.git
cd tafqeet-js
python3 -m http.server 8000   # open http://localhost:8000
```

## 🤝 Contributing

Issues and pull requests are welcome, for example more currencies or a French output.

## 📄 License

[MIT](LICENSE). إذا أفادتك المكتبة، ⭐ النجمة تساعد غيرك يلقاها.
