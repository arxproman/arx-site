/* ARX site i18n contract: English is canonical HTML ([data-i18n]); Persian is the override map. */
(function () {
  "use strict";
  window.ArxI18N = Object.freeze({
    static: Object.freeze({ fa: Object.freeze({
    docTitle:"ARX — فضای مهندسی آزاد",
    ogDesc:"ARX یک فضای مهندسی متن‌باز است توسط دو برنامه‌نویس ناشناس، arx و arxproman. منبع، قرارداد، تست و ممیزی همگی عمومی‌اند.",
    metaDesc:"ARX یک فضای مهندسی متن‌باز است توسط دو برنامه‌نویس ناشناس، arx و arxproman. منبع، قرارداد، تست و ممیزی همگی عمومی‌اند.",
    ogTitle:"ARX — فضای مهندسی آزاد",
    navVision:"چشم‌انداز",navCore:"هسته",navProducts:"محصولات",navLab:"آزمایشگاه",navTeam:"تیم",navJoin:"پیوستن",
    heroEarthTag:"ARX · زمین · متن‌باز، قابلِ ممیزی",
    heroEarthTitle:'کد را بخوان.<br><span class="grad">اثبات را بسنج.</span>',
    heroEarthLead:"یک فضای مهندسی آزاد. هر ادعای این صفحه به منبع، قرارداد، تست یا اندازه‌گیری متصل است؛ نقد پذیرفته است.",
    heroSkyTag:"ARXProman · آسمان · فراتر از نقشه",
    heroSkyTitle:'خیال را فراتر ببر.<br><span class="grad">همیشه بساز.</span>',
    heroSkyLead:"یک اقیانوس. رودخانه‌های فراوان. دنیایی که هر ایده یک عامل می‌گیرد و هر عامل با مدرک بازمی‌گردد.",
    joinCrew:"اثبات را ببین ↓",scroll:"پیمایش ↓",
    visionEyebrow:"۰۱ — چشم‌انداز",
    man1:"محصولِ تمام‌شده نیست.",man2:"وعده نیست.",man3:"<em>جعبهٔ سیاه</em> نیست.",
    man4:"یک <em>پروندهٔ مهندسی باز</em> است.",man5:"منبع. تست. <em>اندازه‌گیری‌شده.</em>",
    coreEyebrow:"۰۲ — آنچه اکنون هست",coreTitle:'شانزده ماژول.<br><span class="grad">یک قرارداد.</span>',coreLead:"همهٔ ماژول‌ها در این مخزن‌اند؛ بخشی پنهان نیست.",
    prodsEyebrow:"۰۳ — ویژگی‌های تأییدشده",prodsTitle:'دوازده بررسی.<br><span class="grad">نه دوازده وعده.</span>',
    labEyebrow:"۰۴ — روش",labTitle:'بساز.<br><span class="grad">بیازما، منتشر کن.</span>',
    labLead:"این سایت خود نمونهٔ کار است: منبع، قرارداد، تست و دیاگنوستیک در مخزن عمومی‌اند.",
    fieldAi:"منبع",fieldCs:"بررسی",fieldBio:"اثبات",labAlt:"نمودار رصدخانه‌ای با سه نشانگر",
    halvesEyebrow:"۰۵ — دو سویه",halvesTitle:'منبع.<br><span class="grad">شاهد.</span>',
    halvesLead:"یک سو کد است، سوی دیگر شاهدی که آن را می‌سنجد.",
    brainAlt:"شبکه‌ای مداری در برخورد با رشته‌های زنده",
    worldsEyebrow:"۰۶ — دو جهان",worldsTitle:'زمین می‌سازد.<br><span class="grad">آسمان رؤیا می‌بیند.</span>',
    worldsLead:"ARX منبع، تست و اندازه‌گیری است. ARXProman فیلم و تمثیل است.",
    switchWorlds:"تغییر جهان ↗",realmAlt:"آب، خط‌الرأس دوردست و ستارگان بالا با حبابی بالارونده",
    teamEyebrow:"۰۸ — تیم",teamTitle:'دو برنامه‌نویس.<br><span class="grad">بی‌نام.</span>',posterAlt:"دو چهرهٔ بی‌نام روبه‌روی کهکشانی نورانی",
    whoArx:"دنیای زمین.",whoArxproman:"دنیای آسمان.",
    motto:'یک اقیانوس. <span class="grad">رودخانه‌های فراوان.</span>',
    joinEyebrow:"۰۹ — متن‌باز",joinTitle:"مخزن را بخوان.",
    joinLead:"منبع، قرارداد، تست و فهرست ممیزی عمومی‌اند؛ بخوان، نقد کن یا به کار بگیر.",
    joinGithub:"github.com/arxproman ←",joinRepos:"مشاهده مخزن‌ها",
    lensesEyebrow:"۰۷ — لنز خود را برگزین",
    lensesTitle:'یک دید نیست.<br><span class="grad">هیچ پاسخی تحمیل نشد.</span>',
    lensesLead:"زاویه\u200cای برگیر، نقضش را هم ببین، پاسخت از آنِ توست.",
    lensEarth:"زمین",
    lensSky:"آسمان",
    lensAir:"هوا",
    lensParableLabel:"تمثیل",
    lensCounter:"نقض را ببین ↗",
    lensNote:"فقط تنظیمات نمایش در مرورگر تو ذخیره می‌شود؛ دادهٔ شخصی نه.",
    footerRight:"یک اقیانوس. رودخانه‌های فراوان."
  }) }),
    dynamic: Object.freeze({ en: Object.freeze({
    boot:"ARXPROMAN · OPEN ENGINEERING",lookEarth:"ARXProman · Sky →",lookSky:"← ARX · Earth",
    firstWave:"SOURCE",soon:"MEASURED",langBtn:"فا",langLabel:"Switch to Persian",langOn:"Persian enabled",langOff:"English enabled",worldSky:"Sky world",worldEarth:"Earth world",liteBtn:"Lite",fullBtn:"Full",liteOn:"Lite mode",liteOff:"Full mode",
    typedEarth:["> contract validate → PASS","> 66 i18n keys · 28 assets 200","> 0 console errors · MIT source"],
    typedSky:["> open a door to another world","> every idea gets an agent","> one ocean, many rivers"]
  }), fa: Object.freeze({
    boot:"ARXPROMAN · مهندسی آزاد",lookEarth:"آسمان · ARXProman",lookSky:"زمین · ARX",
    firstWave:"منبع",soon:"اندازه‌گیری",langBtn:"EN",langLabel:"Switch to English",langOn:"زبان فارسی فعال شد",langOff:"زبان انگلیسی فعال شد",worldSky:"جهان آسمان",worldEarth:"جهان زمین",liteBtn:"سبک",fullBtn:"کامل",liteOn:"حالت سبک",liteOff:"حالت کامل",
    typedEarth:["> contract validate → PASS","> ۶۶ کلید i18n · ۲۸ دارایی ۲۰۰","> ۰ خطای کنسول · منبع MIT"],
    typedSky:["> دریچه‌ای به دنیایی دیگر باز کن","> هر ایده یک عامل می‌گیرد","> یک اقیانوس، رودخانه‌های فراوان"]
  }) })
  });
})();
