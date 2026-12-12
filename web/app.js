const CATS = ["hygiene", "exercise", "home", "shopping", "work", "study", "other"];
const DAILY_DEFAULT = { hygiene: true, exercise: true, home: true, shopping: false, work: false, study: true, other: false };
const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];

const T = {
  fa: {
    brand: "کارهای من · باغ نیمه‌شب",
    greet: (h) => (h < 5 ? "شب بخیر" : h < 12 ? "صبح بخیر" : h < 16 ? "ظهر بخیر" : h < 20 ? "عصر بخیر" : "شب بخیر"),
    sub: "ببین امروز چه کارهایی منتظرت هستند",
    nav: { home: "خانه", tasks: "کارها", calendar: "تقویم", lists: "فهرست‌ها", stats: "آمار" },
    all: "همه", viewAll: "همه",
    cats: { hygiene: "بهداشت", exercise: "ورزش", home: "کارهای خانه", shopping: "خرید", work: "کار", study: "مطالعه", other: "سایر" },
    stats: {
      open: ["باقی‌مانده", () => "کار در انتظار"],
      done: ["انجام‌شده امروز", () => "آفرین!"],
      daily: ["کارهای روزانه", (t) => `از ${t} کار روزانه`],
      week: ["این هفته", () => "روز کامل از ۷"]
    },
    todayTitle: "امروز", next7: "۷ روز آینده", countdowns: "روزشمار",
    noneToday: "برای امروز کاری نیست.",
    none7: "در هفت روز آینده چیزی برنامه‌ریزی نشده.",
    weekTitle: "ماه‌نمای هفته",
    weekNote: "هر شب که کارهای روزانه‌ات کامل‌تر باشد، ماه آن شب پرتر است.",
    tasksTitle: "کارهای من",
    sec: { overdue: "عقب‌افتاده", today: "امروز", upcoming: "پیش رو", anytime: "بدون تاریخ", repeating: "تکراری، روزهای دیگر", done: "انجام‌شده" },
    placeholder: "کار جدیدی بنویس…",
    add: "افزودن", daily: "روزانه", dailyTag: "روزانه", tomorrow: "فردا",
    suggest: "پیشنهاد:",
    weekDays: ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"],
    weekShort: ["ش", "ی", "د", "س", "چ", "پ", "ج"],
    emptyAll: ["فهرستت خالی است", "اولین کار را پایین بنویس یا از پیشنهادها انتخاب کن."],
    emptyCat: (c) => [`در «${c}» کاری نیست`, "یک کار جدید اضافه کن."],
    clearDone: "پاک کردن کارهای یک‌باره‌ی انجام‌شده",
    deleted: "کار حذف شد", cleared: (n) => `${n} کار پاک شد`, undo: "برگرداندن", removed: "حذف شد",
    del: "حذف", toggle: "انجام شد", open: "باز کردن",
    d: {
      title: "جزئیات کار", back: "بازگشت", sub: "افزودن زیرکار", due: "تاریخ انجام", noDate: "بدون تاریخ", clear: "پاک کردن",
      time: "ساعت و یادآور", remind: "یادآوری کن", repeat: "تکرار", none: "بدون تکرار", custom: "روزهای خاص",
      repHint: "کار تکراری در روزهای انتخاب‌شده دوباره ظاهر می‌شود.",
      flag: "مهم", flagOn: "مهم است", flagOff: "علامت بزن",
      note: "یادداشت", notePh: "یادداشتی بنویس…", files: "پیوست‌ها", addFile: "افزودن عکس",
      filesOff: "افزودن عکس فقط در صفحه‌ی منتشرشده و برای صاحب آن کار می‌کند.", uploading: "در حال بارگذاری…", uploadErr: "عکس بارگذاری نشد",
      delete: "حذف این کار", missing: "این کار پیدا نشد؛ شاید حذف شده باشد."
    },
    cal: { add: "کار جدید برای این روز…", empty: "برای این روز کاری نیست.", prev: "ماه قبل", next: "ماه بعد" },
    lists: {
      title: "فهرست‌ها", newPh: "نام فهرست جدید… مثلاً «فهرست خرید»", create: "ساختن", itemPh: "مورد جدید…",
      empty: "هنوز فهرستی نساخته‌ای. مثلاً «خرید سوپرمارکت» یا «فیلم‌هایی که باید ببینم».", del: "حذف فهرست",
      count: (d, t) => `${d} از ${t}`, icons: { shopping: "خرید", study: "درس", movie: "فیلم", travel: "سفر", home: "خانه", other: "سایر" }
    },
    st: {
      title: "آمار", completed: "انجام‌شده‌ها", completedSm: "از ابتدا", perfect: "روزهای کامل", perfectSm: "همه‌ی کارهای روزانه",
      rate: "نرخ انجام", rateSm: "کارهای روزانه، ۳۰ روز", best: "پرکارترین روز", bestSm: "۸ هفته‌ی اخیر",
      heat: "نقشه‌ی سالانه", less: "کمتر", more: "بیشتر", byCat: "انجام‌شده‌ها بر اساس بخش", week: "۷ روز اخیر",
      noData: "هنوز کاری انجام نشده؛ با تیک زدن کارها این بخش پر می‌شود.", cats: "پیشرفت بخش‌ها",
      catDesc: (open, daily) => `${open} کار باز` + (daily ? ` · ${daily} روزانه` : ""), unit: "کار", total: "مجموع"
    },
    cd: { ph: "مثلاً تولد مامان", add: "افزودن", yearly: "هر سال", left: "روز مانده", today: "امروز!", passed: "گذشته", empty: "یک تاریخ مهم اضافه کن تا روزهای باقی‌مانده‌اش را ببینی.", icons: { cake: "تولد", star: "رویداد", heart: "سالگرد", gift: "هدیه" } },
    rem: { title: "یادآور کار", snooze: "۱۰ دقیقه بعد", resched: "تغییر زمان", complete: "انجام شد", close: "بستن" },
    quick: { title: "کار جدید", more: "جزئیات بیشتر", cancel: "انصراف", date: "تاریخ" },
    sync: { loading: "در حال بارگذاری…", saved: "ذخیره شد", saving: "در حال ذخیره…", local: "فقط در همین مرورگر ذخیره می‌شود", slow: "اتصال به حافظه برقرار نشد؛ دوباره امتحان می‌شود", error: "ذخیره نشد؛ تغییر بعدی دوباره امتحان می‌کند" },
    suggestions: {
      hygiene: ["مسواک زدن", "دوش گرفتن", "شستن صورت"],
      exercise: ["۳۰ دقیقه پیاده‌روی", "حرکات کششی", "۲۰ حرکت شنا"],
      home: ["شستن ظرف‌ها", "مرتب کردن تخت", "جارو کردن"],
      shopping: ["نان و شیر", "میوه و سبزی", "مواد شوینده"],
      work: ["جواب دادن ایمیل‌ها", "برنامه‌ریزی فردا", "تمام کردن گزارش"],
      study: ["خواندن ۲۰ صفحه کتاب", "یادگیری ۱۰ لغت انگلیسی"],
      other: ["نوشیدن ۸ لیوان آب", "تماس با خانواده"]
    },
    locale: "fa-IR-u-ca-persian", numLocale: "fa-IR", partsLocale: "en-US-u-ca-persian", pct: "٪", sep: "، "
  },
  en: {
    brand: "My Tasks · Midnight Garden",
    greet: (h) => (h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 21 ? "Good evening" : "Good night"),
    sub: "Here's what's waiting for you today",
    nav: { home: "Home", tasks: "Tasks", calendar: "Calendar", lists: "Lists", stats: "Stats" },
    all: "All", viewAll: "View all",
    cats: { hygiene: "Hygiene", exercise: "Exercise", home: "Housework", shopping: "Shopping", work: "Work", study: "Study", other: "Other" },
    stats: {
      open: ["To do", () => "tasks waiting"],
      done: ["Done today", () => "nicely done"],
      daily: ["Daily care", (t) => `of ${t} every-day tasks`],
      week: ["This week", () => "full days of 7"]
    },
    todayTitle: "Today", next7: "Next 7 days", countdowns: "Countdowns",
    noneToday: "Nothing for today.",
    none7: "Nothing planned for the next seven days.",
    weekTitle: "Moon Log",
    weekNote: "The more of your daily tasks you finish, the fuller that night's moon.",
    tasksTitle: "My Tasks",
    sec: { overdue: "Overdue", today: "Today", upcoming: "Upcoming", anytime: "No date", repeating: "Repeating, other days", done: "Done" },
    placeholder: "Add a new task…",
    add: "Add", daily: "Every day", dailyTag: "Daily", tomorrow: "Tomorrow",
    suggest: "Ideas:",
    weekDays: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    weekShort: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
    emptyAll: ["Your list is empty", "Type your first task below or pick an idea."],
    emptyCat: (c) => [`Nothing in ${c}`, "Add a new task to this category."],
    clearDone: "Clear finished one-time tasks",
    deleted: "Task deleted", cleared: (n) => `Cleared ${n} task${n == 1 ? "" : "s"}`, undo: "Undo", removed: "Removed",
    del: "Delete", toggle: "Mark done", open: "Open",
    d: {
      title: "Task details", back: "Back", sub: "Add sub-task", due: "Due date", noDate: "No date", clear: "Clear",
      time: "Time & reminder", remind: "Remind me", repeat: "Repeat", none: "Never", custom: "Some days",
      repHint: "A repeating task comes back on the days you pick.",
      flag: "Important", flagOn: "Flagged", flagOff: "Flag it",
      note: "Note", notePh: "Write a note…", files: "Attachments", addFile: "Add photo",
      filesOff: "Photos can only be added on the published page, by its owner.", uploading: "Uploading…", uploadErr: "Photo didn't upload",
      delete: "Delete this task", missing: "This task wasn't found; it may have been deleted."
    },
    cal: { add: "New task for this day…", empty: "Nothing on this day.", prev: "Previous month", next: "Next month" },
    lists: {
      title: "Lists", newPh: "New list name… e.g. Groceries", create: "Create", itemPh: "New item…",
      empty: "No lists yet. Try “Supermarket” or “Movies to watch”.", del: "Delete list",
      count: (d, t) => `${d} of ${t}`, icons: { shopping: "Shopping", study: "Study", movie: "Movies", travel: "Travel", home: "Home", other: "Other" }
    },
    st: {
      title: "Stats", completed: "Completed", completedSm: "all time", perfect: "Perfect days", perfectSm: "all daily tasks done",
      rate: "Completion", rateSm: "daily tasks, 30 days", best: "Best day", bestSm: "last 8 weeks",
      heat: "Year heatmap", less: "Less", more: "More", byCat: "Completed by category", week: "Last 7 days",
      noData: "Nothing completed yet; tick off tasks and this fills up.", cats: "Category progress",
      catDesc: (open, daily) => `${open} open` + (daily ? ` · ${daily} daily` : ""), unit: "tasks", total: "total"
    },
    cd: { ph: "e.g. Mom's birthday", add: "Add", yearly: "Every year", left: "days left", today: "Today!", passed: "passed", empty: "Add an important date to count down to it.", icons: { cake: "Birthday", star: "Event", heart: "Anniversary", gift: "Gift" } },
    rem: { title: "Task reminder", snooze: "Snooze 10 min", resched: "Reschedule", complete: "Complete", close: "Close" },
    quick: { title: "New task", more: "More details", cancel: "Cancel", date: "Date" },
    sync: { loading: "Loading…", saved: "Saved", saving: "Saving…", local: "Saved in this browser only", slow: "Can't reach storage yet; still trying", error: "Not saved; the next change will try again" },
    suggestions: {
      hygiene: ["Brush teeth", "Take a shower", "Wash face"],
      exercise: ["30-minute walk", "Stretching", "20 push-ups"],
      home: ["Wash the dishes", "Make the bed", "Vacuum the floor"],
      shopping: ["Bread and milk", "Fruit and vegetables", "Cleaning supplies"],
      work: ["Reply to emails", "Plan tomorrow", "Finish the report"],
      study: ["Read 20 pages", "Learn 10 new words"],
      other: ["Drink 8 glasses of water", "Call family"]
    },
    locale: "en-US", numLocale: "en-US", partsLocale: "en-US", pct: "%", sep: ", "
  }
};

/* ---------- more languages: each one overrides the English strings (anything left out falls back to English) ---------- */
const RTL = new Set(["fa", "ar", "ur"]);          // right-to-left scripts
const SAT_START = new Set(["fa", "ar"]);         // weeks start on Saturday
const TX = {
  ar: {
    brand: "مهامي · حديقة منتصف الليل",
    greet: (h) => (h < 5 ? "تصبح على خير" : h < 12 ? "صباح الخير" : h < 18 ? "مساء الخير" : "تصبح على خير"),
    sub: "إليك ما ينتظرك اليوم",
    nav: { home: "الرئيسية", tasks: "المهام", calendar: "التقويم", stats: "الإحصاءات" },
    all: "الكل", viewAll: "عرض الكل",
    cats: { hygiene: "النظافة", exercise: "الرياضة", home: "أعمال المنزل", shopping: "التسوق", work: "العمل", study: "الدراسة", other: "أخرى" },
    stats: { open: ["المتبقي", () => "مهام بانتظارك"], done: ["أُنجز اليوم", () => "أحسنت!"], daily: ["المهام اليومية", (t) => `من ${t} مهام يومية`], week: ["هذا الأسبوع", () => "أيام مكتملة من ٧"] },
    todayTitle: "اليوم", next7: "الأيام السبعة القادمة", countdowns: "العد التنازلي",
    noneToday: "لا شيء لليوم.", none7: "لا شيء مخطط للأيام السبعة القادمة.",
    weekTitle: "سجل القمر", weekNote: "كلما أنجزت مهامك اليومية أكثر، امتلأ قمر تلك الليلة.",
    tasksTitle: "مهامي",
    sec: { overdue: "متأخرة", today: "اليوم", upcoming: "القادمة", anytime: "بلا تاريخ", repeating: "متكررة، أيام أخرى", done: "منجزة" },
    placeholder: "أضف مهمة جديدة…", add: "إضافة", daily: "كل يوم", dailyTag: "يومية", tomorrow: "غدًا", suggest: "اقتراحات:",
    weekDays: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
    weekShort: ["سبت", "أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة"],
    emptyAll: ["قائمتك فارغة", "اكتب أول مهمة في الأسفل أو اختر اقتراحًا."],
    emptyCat: (c) => [`لا شيء في «${c}»`, "أضف مهمة جديدة لهذه الفئة."],
    clearDone: "مسح المهام المنجزة لمرة واحدة",
    deleted: "حُذفت المهمة", cleared: (n) => `مُسحت ${n} مهام`, undo: "تراجع", removed: "حُذف",
    del: "حذف", toggle: "تم الإنجاز", open: "فتح",
    d: { title: "تفاصيل المهمة", back: "رجوع", sub: "إضافة مهمة فرعية", due: "تاريخ الاستحقاق", noDate: "بلا تاريخ", clear: "مسح",
      time: "الوقت والتذكير", remind: "ذكّرني", repeat: "التكرار", none: "بلا تكرار", custom: "أيام محددة",
      repHint: "تعود المهمة المتكررة في الأيام التي تختارها.", flag: "مهمة", flagOn: "مُعلَّمة", flagOff: "علّمها",
      note: "ملاحظة", notePh: "اكتب ملاحظة…", files: "المرفقات", addFile: "إضافة صورة",
      filesOff: "يمكن إضافة الصور فقط في الصفحة المنشورة وبواسطة مالكها.", uploading: "جارٍ الرفع…", uploadErr: "لم تُرفع الصورة",
      delete: "حذف هذه المهمة", missing: "لم يُعثر على هذه المهمة؛ ربما حُذفت." },
    cal: { add: "مهمة جديدة لهذا اليوم…", empty: "لا شيء في هذا اليوم.", prev: "الشهر السابق", next: "الشهر التالي" },
    st: { title: "الإحصاءات", completed: "المنجزة", completedSm: "منذ البداية", perfect: "أيام مكتملة", perfectSm: "كل المهام اليومية",
      rate: "نسبة الإنجاز", rateSm: "المهام اليومية، ٣٠ يومًا", best: "أنشط يوم", bestSm: "آخر ٨ أسابيع",
      heat: "خريطة السنة", less: "أقل", more: "أكثر", byCat: "المنجز حسب الفئة", week: "آخر ٧ أيام",
      noData: "لم يُنجز شيء بعد؛ أنجز المهام وسيمتلئ هذا القسم.", cats: "تقدّم الفئات",
      catDesc: (open, daily) => `${open} مفتوحة` + (daily ? ` · ${daily} يومية` : ""), unit: "مهام", total: "المجموع" },
    cd: { ph: "مثلًا: عيد ميلاد أمي", add: "إضافة", yearly: "كل سنة", left: "يوم متبقٍ", today: "اليوم!", passed: "مضى", empty: "أضف تاريخًا مهمًا لترى الأيام المتبقية.", icons: { cake: "عيد ميلاد", star: "مناسبة", heart: "ذكرى", gift: "هدية" } },
    rem: { title: "تذكير بمهمة", snooze: "بعد ١٠ دقائق", resched: "تغيير الموعد", complete: "تم", close: "إغلاق" },
    quick: { title: "مهمة جديدة", more: "تفاصيل أكثر", cancel: "إلغاء", date: "التاريخ" },
    sync: { loading: "جارٍ التحميل…", saved: "تم الحفظ", saving: "جارٍ الحفظ…", local: "يُحفظ في هذا المتصفح فقط", slow: "تعذّر الوصول إلى التخزين؛ نحاول مجددًا", error: "لم يُحفظ؛ سيُعاد المحاولة مع التغيير التالي" },
    suggestions: { hygiene: ["تنظيف الأسنان", "الاستحمام", "غسل الوجه"], exercise: ["مشي ٣٠ دقيقة", "تمارين الإطالة", "٢٠ تمرين ضغط"], home: ["غسل الصحون", "ترتيب السرير", "كنس الأرض"],
      shopping: ["خبز وحليب", "فواكه وخضار", "مواد تنظيف"], work: ["الرد على الرسائل", "التخطيط للغد", "إنهاء التقرير"], study: ["قراءة ٢٠ صفحة", "تعلّم ١٠ كلمات جديدة"], other: ["شرب ٨ أكواب ماء", "الاتصال بالعائلة"] },
    locale: "ar-EG", numLocale: "ar-EG", partsLocale: "en-US", pct: "٪", sep: "، "
  },
  tr: {
    brand: "Görevlerim · Gece Yarısı Bahçesi",
    greet: (h) => (h < 5 ? "İyi geceler" : h < 12 ? "Günaydın" : h < 17 ? "Tünaydın" : h < 21 ? "İyi akşamlar" : "İyi geceler"),
    sub: "Bugün seni bekleyenler",
    nav: { home: "Ana sayfa", tasks: "Görevler", calendar: "Takvim", stats: "İstatistik" },
    all: "Tümü", viewAll: "Tümünü gör",
    cats: { hygiene: "Hijyen", exercise: "Egzersiz", home: "Ev işleri", shopping: "Alışveriş", work: "İş", study: "Ders", other: "Diğer" },
    stats: { open: ["Yapılacak", () => "bekleyen görev"], done: ["Bugün biten", () => "harika iş"], daily: ["Günlük bakım", (t) => `${t} günlük görevden`], week: ["Bu hafta", () => "7 günde tam gün"] },
    todayTitle: "Bugün", next7: "Sonraki 7 gün", countdowns: "Geri sayım",
    noneToday: "Bugün için bir şey yok.", none7: "Sonraki yedi gün için plan yok.",
    weekTitle: "Ay Günlüğü", weekNote: "Günlük görevlerini ne kadar bitirirsen o gecenin ayı o kadar dolar.",
    tasksTitle: "Görevlerim",
    sec: { overdue: "Gecikmiş", today: "Bugün", upcoming: "Yaklaşan", anytime: "Tarihsiz", repeating: "Tekrarlanan, diğer günler", done: "Bitti" },
    placeholder: "Yeni görev ekle…", add: "Ekle", daily: "Her gün", dailyTag: "Günlük", tomorrow: "Yarın", suggest: "Öneriler:",
    weekDays: ["Cumartesi", "Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"],
    weekShort: ["Cmt", "Paz", "Pzt", "Sal", "Çar", "Per", "Cum"],
    emptyAll: ["Listen boş", "İlk görevini aşağıya yaz ya da bir öneri seç."],
    emptyCat: (c) => [`${c} içinde görev yok`, "Bu kategoriye yeni bir görev ekle."],
    clearDone: "Biten tek seferlik görevleri temizle",
    deleted: "Görev silindi", cleared: (n) => `${n} görev temizlendi`, undo: "Geri al", removed: "Kaldırıldı",
    del: "Sil", toggle: "Bitti olarak işaretle", open: "Aç",
    d: { title: "Görev ayrıntıları", back: "Geri", sub: "Alt görev ekle", due: "Bitiş tarihi", noDate: "Tarih yok", clear: "Temizle",
      time: "Saat ve hatırlatıcı", remind: "Hatırlat", repeat: "Tekrar", none: "Asla", custom: "Bazı günler",
      repHint: "Tekrarlanan görev seçtiğin günlerde geri gelir.", flag: "Önemli", flagOn: "İşaretli", flagOff: "İşaretle",
      note: "Not", notePh: "Bir not yaz…", files: "Ekler", addFile: "Fotoğraf ekle",
      filesOff: "Fotoğraflar yalnızca yayınlanan sayfada, sahibi tarafından eklenebilir.", uploading: "Yükleniyor…", uploadErr: "Fotoğraf yüklenemedi",
      delete: "Bu görevi sil", missing: "Bu görev bulunamadı; silinmiş olabilir." },
    cal: { add: "Bu gün için yeni görev…", empty: "Bu gün için bir şey yok.", prev: "Önceki ay", next: "Sonraki ay" },
    st: { title: "İstatistik", completed: "Tamamlanan", completedSm: "tüm zamanlar", perfect: "Kusursuz günler", perfectSm: "tüm günlük görevler bitti",
      rate: "Tamamlama", rateSm: "günlük görevler, 30 gün", best: "En iyi gün", bestSm: "son 8 hafta",
      heat: "Yıllık ısı haritası", less: "Az", more: "Çok", byCat: "Kategoriye göre tamamlanan", week: "Son 7 gün",
      noData: "Henüz tamamlanan yok; görevleri işaretledikçe burası dolacak.", cats: "Kategori ilerlemesi",
      catDesc: (open, daily) => `${open} açık` + (daily ? ` · ${daily} günlük` : ""), unit: "görev", total: "toplam" },
    cd: { ph: "ör. Annemin doğum günü", add: "Ekle", yearly: "Her yıl", left: "gün kaldı", today: "Bugün!", passed: "geçti", empty: "Geri saymak için önemli bir tarih ekle.", icons: { cake: "Doğum günü", star: "Etkinlik", heart: "Yıl dönümü", gift: "Hediye" } },
    rem: { title: "Görev hatırlatıcı", snooze: "10 dk ertele", resched: "Yeniden planla", complete: "Tamamla", close: "Kapat" },
    quick: { title: "Yeni görev", more: "Daha fazla ayrıntı", cancel: "İptal", date: "Tarih" },
    sync: { loading: "Yükleniyor…", saved: "Kaydedildi", saving: "Kaydediliyor…", local: "Yalnızca bu tarayıcıya kaydedilir", slow: "Depolamaya ulaşılamıyor; deneniyor", error: "Kaydedilmedi; sonraki değişiklikte tekrar denenecek" },
    suggestions: { hygiene: ["Diş fırçala", "Duş al", "Yüzünü yıka"], exercise: ["30 dakika yürüyüş", "Esneme", "20 şınav"], home: ["Bulaşıkları yıka", "Yatağı topla", "Süpürge yap"],
      shopping: ["Ekmek ve süt", "Meyve ve sebze", "Temizlik malzemeleri"], work: ["E-postaları yanıtla", "Yarını planla", "Raporu bitir"], study: ["20 sayfa oku", "10 yeni kelime öğren"], other: ["8 bardak su iç", "Aileyi ara"] },
    locale: "tr-TR", numLocale: "tr-TR", partsLocale: "en-US", pct: "%", sep: ", "
  },
  es: {
    brand: "Mis tareas · Jardín de medianoche",
    greet: (h) => (h < 5 ? "Buenas noches" : h < 12 ? "Buenos días" : h < 20 ? "Buenas tardes" : "Buenas noches"),
    sub: "Esto es lo que te espera hoy",
    nav: { home: "Inicio", tasks: "Tareas", calendar: "Calendario", stats: "Estadísticas" },
    all: "Todas", viewAll: "Ver todo",
    cats: { hygiene: "Higiene", exercise: "Ejercicio", home: "Casa", shopping: "Compras", work: "Trabajo", study: "Estudio", other: "Otros" },
    stats: { open: ["Pendientes", () => "tareas en espera"], done: ["Hechas hoy", () => "¡bien hecho!"], daily: ["Cuidado diario", (t) => `de ${t} tareas diarias`], week: ["Esta semana", () => "días completos de 7"] },
    todayTitle: "Hoy", next7: "Próximos 7 días", countdowns: "Cuentas atrás",
    noneToday: "Nada para hoy.", none7: "Nada planeado para los próximos siete días.",
    weekTitle: "Diario lunar", weekNote: "Cuantas más tareas diarias termines, más llena estará la luna de esa noche.",
    tasksTitle: "Mis tareas",
    sec: { overdue: "Atrasadas", today: "Hoy", upcoming: "Próximas", anytime: "Sin fecha", repeating: "Repetidas, otros días", done: "Hechas" },
    placeholder: "Añade una tarea nueva…", add: "Añadir", daily: "Cada día", dailyTag: "Diaria", tomorrow: "Mañana", suggest: "Ideas:",
    weekDays: ["sábado", "domingo", "lunes", "martes", "miércoles", "jueves", "viernes"],
    weekShort: ["sáb", "dom", "lun", "mar", "mié", "jue", "vie"],
    emptyAll: ["Tu lista está vacía", "Escribe tu primera tarea abajo o elige una idea."],
    emptyCat: (c) => [`Nada en ${c}`, "Añade una tarea nueva a esta categoría."],
    clearDone: "Borrar tareas únicas terminadas",
    deleted: "Tarea eliminada", cleared: (n) => `${n} tareas borradas`, undo: "Deshacer", removed: "Eliminado",
    del: "Eliminar", toggle: "Marcar como hecha", open: "Abrir",
    d: { title: "Detalles de la tarea", back: "Atrás", sub: "Añadir subtarea", due: "Fecha límite", noDate: "Sin fecha", clear: "Borrar",
      time: "Hora y recordatorio", remind: "Recordarme", repeat: "Repetir", none: "Nunca", custom: "Algunos días",
      repHint: "Una tarea repetida vuelve los días que elijas.", flag: "Importante", flagOn: "Marcada", flagOff: "Marcar",
      note: "Nota", notePh: "Escribe una nota…", files: "Adjuntos", addFile: "Añadir foto",
      filesOff: "Las fotos solo se pueden añadir en la página publicada, por su dueño.", uploading: "Subiendo…", uploadErr: "La foto no se subió",
      delete: "Eliminar esta tarea", missing: "No se encontró la tarea; quizá se eliminó." },
    cal: { add: "Nueva tarea para este día…", empty: "Nada este día.", prev: "Mes anterior", next: "Mes siguiente" },
    st: { title: "Estadísticas", completed: "Completadas", completedSm: "en total", perfect: "Días perfectos", perfectSm: "todas las diarias hechas",
      rate: "Cumplimiento", rateSm: "tareas diarias, 30 días", best: "Mejor día", bestSm: "últimas 8 semanas",
      heat: "Mapa del año", less: "Menos", more: "Más", byCat: "Completadas por categoría", week: "Últimos 7 días",
      noData: "Aún no hay nada completado; marca tareas y esto se llenará.", cats: "Progreso por categoría",
      catDesc: (open, daily) => `${open} abiertas` + (daily ? ` · ${daily} diarias` : ""), unit: "tareas", total: "total" },
    cd: { ph: "p. ej. cumpleaños de mamá", add: "Añadir", yearly: "Cada año", left: "días", today: "¡Hoy!", passed: "pasó", empty: "Añade una fecha importante para contar los días.", icons: { cake: "Cumpleaños", star: "Evento", heart: "Aniversario", gift: "Regalo" } },
    rem: { title: "Recordatorio", snooze: "Posponer 10 min", resched: "Reprogramar", complete: "Completar", close: "Cerrar" },
    quick: { title: "Nueva tarea", more: "Más detalles", cancel: "Cancelar", date: "Fecha" },
    sync: { loading: "Cargando…", saved: "Guardado", saving: "Guardando…", local: "Guardado solo en este navegador", slow: "Sin acceso al almacenamiento; reintentando", error: "No se guardó; se reintentará con el próximo cambio" },
    suggestions: { hygiene: ["Cepillarse los dientes", "Ducharse", "Lavarse la cara"], exercise: ["Caminar 30 minutos", "Estiramientos", "20 flexiones"], home: ["Lavar los platos", "Hacer la cama", "Pasar la aspiradora"],
      shopping: ["Pan y leche", "Fruta y verdura", "Productos de limpieza"], work: ["Responder correos", "Planear mañana", "Terminar el informe"], study: ["Leer 20 páginas", "Aprender 10 palabras"], other: ["Beber 8 vasos de agua", "Llamar a la familia"] },
    locale: "es-ES", numLocale: "es-ES", partsLocale: "en-US", pct: " %", sep: ", "
  },
  fr: {
    brand: "Mes tâches · Jardin de minuit",
    greet: (h) => (h < 5 ? "Bonne nuit" : h < 18 ? "Bonjour" : h < 22 ? "Bonsoir" : "Bonne nuit"),
    sub: "Voici ce qui t'attend aujourd'hui",
    nav: { home: "Accueil", tasks: "Tâches", calendar: "Calendrier", stats: "Stats" },
    all: "Toutes", viewAll: "Tout voir",
    cats: { hygiene: "Hygiène", exercise: "Sport", home: "Ménage", shopping: "Courses", work: "Travail", study: "Études", other: "Autre" },
    stats: { open: ["À faire", () => "tâches en attente"], done: ["Faites aujourd'hui", () => "bien joué"], daily: ["Soin quotidien", (t) => `sur ${t} tâches quotidiennes`], week: ["Cette semaine", () => "jours complets sur 7"] },
    todayTitle: "Aujourd'hui", next7: "7 prochains jours", countdowns: "Comptes à rebours",
    noneToday: "Rien pour aujourd'hui.", none7: "Rien de prévu pour les sept prochains jours.",
    weekTitle: "Journal lunaire", weekNote: "Plus tu termines tes tâches quotidiennes, plus la lune de ce soir-là est pleine.",
    tasksTitle: "Mes tâches",
    sec: { overdue: "En retard", today: "Aujourd'hui", upcoming: "À venir", anytime: "Sans date", repeating: "Répétées, autres jours", done: "Faites" },
    placeholder: "Ajouter une tâche…", add: "Ajouter", daily: "Chaque jour", dailyTag: "Quotidienne", tomorrow: "Demain", suggest: "Idées :",
    weekDays: ["samedi", "dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi"],
    weekShort: ["sam", "dim", "lun", "mar", "mer", "jeu", "ven"],
    emptyAll: ["Ta liste est vide", "Écris ta première tâche ci-dessous ou choisis une idée."],
    emptyCat: (c) => [`Rien dans ${c}`, "Ajoute une tâche à cette catégorie."],
    clearDone: "Effacer les tâches ponctuelles terminées",
    deleted: "Tâche supprimée", cleared: (n) => `${n} tâches effacées`, undo: "Annuler", removed: "Supprimé",
    del: "Supprimer", toggle: "Marquer comme faite", open: "Ouvrir",
    d: { title: "Détails de la tâche", back: "Retour", sub: "Ajouter une sous-tâche", due: "Échéance", noDate: "Sans date", clear: "Effacer",
      time: "Heure et rappel", remind: "Me rappeler", repeat: "Répéter", none: "Jamais", custom: "Certains jours",
      repHint: "Une tâche répétée revient les jours choisis.", flag: "Important", flagOn: "Marquée", flagOff: "Marquer",
      note: "Note", notePh: "Écris une note…", files: "Pièces jointes", addFile: "Ajouter une photo",
      filesOff: "Les photos ne peuvent être ajoutées que sur la page publiée, par son propriétaire.", uploading: "Envoi…", uploadErr: "La photo n'a pas été envoyée",
      delete: "Supprimer cette tâche", missing: "Tâche introuvable ; elle a peut-être été supprimée." },
    cal: { add: "Nouvelle tâche pour ce jour…", empty: "Rien ce jour-là.", prev: "Mois précédent", next: "Mois suivant" },
    st: { title: "Stats", completed: "Terminées", completedSm: "depuis le début", perfect: "Jours parfaits", perfectSm: "toutes les quotidiennes faites",
      rate: "Réussite", rateSm: "tâches quotidiennes, 30 jours", best: "Meilleur jour", bestSm: "8 dernières semaines",
      heat: "Carte de l'année", less: "Moins", more: "Plus", byCat: "Terminées par catégorie", week: "7 derniers jours",
      noData: "Rien de terminé pour l'instant ; coche des tâches et ceci se remplira.", cats: "Progrès par catégorie",
      catDesc: (open, daily) => `${open} ouvertes` + (daily ? ` · ${daily} quotidiennes` : ""), unit: "tâches", total: "total" },
    cd: { ph: "ex. anniversaire de maman", add: "Ajouter", yearly: "Chaque année", left: "jours restants", today: "Aujourd'hui !", passed: "passé", empty: "Ajoute une date importante pour faire le compte à rebours.", icons: { cake: "Anniversaire", star: "Événement", heart: "Anniversaire de couple", gift: "Cadeau" } },
    rem: { title: "Rappel de tâche", snooze: "Dans 10 min", resched: "Replanifier", complete: "Terminer", close: "Fermer" },
    quick: { title: "Nouvelle tâche", more: "Plus de détails", cancel: "Annuler", date: "Date" },
    sync: { loading: "Chargement…", saved: "Enregistré", saving: "Enregistrement…", local: "Enregistré dans ce navigateur uniquement", slow: "Stockage injoignable ; nouvel essai", error: "Non enregistré ; nouvel essai au prochain changement" },
    suggestions: { hygiene: ["Se brosser les dents", "Prendre une douche", "Se laver le visage"], exercise: ["Marcher 30 minutes", "Étirements", "20 pompes"], home: ["Faire la vaisselle", "Faire le lit", "Passer l'aspirateur"],
      shopping: ["Pain et lait", "Fruits et légumes", "Produits ménagers"], work: ["Répondre aux e-mails", "Planifier demain", "Finir le rapport"], study: ["Lire 20 pages", "Apprendre 10 mots"], other: ["Boire 8 verres d'eau", "Appeler la famille"] },
    locale: "fr-FR", numLocale: "fr-FR", partsLocale: "en-US", pct: " %", sep: ", "
  },
  de: {
    brand: "Meine Aufgaben · Mitternachtsgarten",
    greet: (h) => (h < 5 ? "Gute Nacht" : h < 11 ? "Guten Morgen" : h < 18 ? "Guten Tag" : h < 22 ? "Guten Abend" : "Gute Nacht"),
    sub: "Das wartet heute auf dich",
    nav: { home: "Start", tasks: "Aufgaben", calendar: "Kalender", stats: "Statistik" },
    all: "Alle", viewAll: "Alle ansehen",
    cats: { hygiene: "Hygiene", exercise: "Sport", home: "Haushalt", shopping: "Einkaufen", work: "Arbeit", study: "Lernen", other: "Sonstiges" },
    stats: { open: ["Offen", () => "Aufgaben warten"], done: ["Heute erledigt", () => "gut gemacht"], daily: ["Tägliche Pflege", (t) => `von ${t} täglichen Aufgaben`], week: ["Diese Woche", () => "volle Tage von 7"] },
    todayTitle: "Heute", next7: "Nächste 7 Tage", countdowns: "Countdowns",
    noneToday: "Heute steht nichts an.", none7: "Für die nächsten sieben Tage ist nichts geplant.",
    weekTitle: "Mondtagebuch", weekNote: "Je mehr tägliche Aufgaben du erledigst, desto voller der Mond in dieser Nacht.",
    tasksTitle: "Meine Aufgaben",
    sec: { overdue: "Überfällig", today: "Heute", upcoming: "Demnächst", anytime: "Ohne Datum", repeating: "Wiederkehrend, andere Tage", done: "Erledigt" },
    placeholder: "Neue Aufgabe hinzufügen…", add: "Hinzufügen", daily: "Jeden Tag", dailyTag: "Täglich", tomorrow: "Morgen", suggest: "Ideen:",
    weekDays: ["Samstag", "Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag"],
    weekShort: ["Sa", "So", "Mo", "Di", "Mi", "Do", "Fr"],
    emptyAll: ["Deine Liste ist leer", "Schreib unten deine erste Aufgabe oder wähle eine Idee."],
    emptyCat: (c) => [`Nichts in ${c}`, "Füge dieser Kategorie eine Aufgabe hinzu."],
    clearDone: "Erledigte einmalige Aufgaben löschen",
    deleted: "Aufgabe gelöscht", cleared: (n) => `${n} Aufgaben gelöscht`, undo: "Rückgängig", removed: "Entfernt",
    del: "Löschen", toggle: "Als erledigt markieren", open: "Öffnen",
    d: { title: "Aufgabendetails", back: "Zurück", sub: "Unteraufgabe hinzufügen", due: "Fällig am", noDate: "Kein Datum", clear: "Leeren",
      time: "Uhrzeit und Erinnerung", remind: "Erinnern", repeat: "Wiederholen", none: "Nie", custom: "Bestimmte Tage",
      repHint: "Eine wiederkehrende Aufgabe kommt an den gewählten Tagen wieder.", flag: "Wichtig", flagOn: "Markiert", flagOff: "Markieren",
      note: "Notiz", notePh: "Schreib eine Notiz…", files: "Anhänge", addFile: "Foto hinzufügen",
      filesOff: "Fotos können nur auf der veröffentlichten Seite von ihrer Besitzerin oder ihrem Besitzer hinzugefügt werden.", uploading: "Wird hochgeladen…", uploadErr: "Foto wurde nicht hochgeladen",
      delete: "Diese Aufgabe löschen", missing: "Aufgabe nicht gefunden; vielleicht wurde sie gelöscht." },
    cal: { add: "Neue Aufgabe für diesen Tag…", empty: "An diesem Tag steht nichts an.", prev: "Vorheriger Monat", next: "Nächster Monat" },
    st: { title: "Statistik", completed: "Erledigt", completedSm: "insgesamt", perfect: "Perfekte Tage", perfectSm: "alle täglichen erledigt",
      rate: "Quote", rateSm: "tägliche Aufgaben, 30 Tage", best: "Bester Tag", bestSm: "letzte 8 Wochen",
      heat: "Jahresübersicht", less: "Weniger", more: "Mehr", byCat: "Erledigt nach Kategorie", week: "Letzte 7 Tage",
      noData: "Noch nichts erledigt; hake Aufgaben ab, dann füllt sich das hier.", cats: "Fortschritt je Kategorie",
      catDesc: (open, daily) => `${open} offen` + (daily ? ` · ${daily} täglich` : ""), unit: "Aufgaben", total: "gesamt" },
    cd: { ph: "z. B. Mamas Geburtstag", add: "Hinzufügen", yearly: "Jedes Jahr", left: "Tage", today: "Heute!", passed: "vorbei", empty: "Füge ein wichtiges Datum hinzu, um herunterzuzählen.", icons: { cake: "Geburtstag", star: "Ereignis", heart: "Jahrestag", gift: "Geschenk" } },
    rem: { title: "Erinnerung", snooze: "In 10 Min.", resched: "Verschieben", complete: "Erledigt", close: "Schließen" },
    quick: { title: "Neue Aufgabe", more: "Mehr Details", cancel: "Abbrechen", date: "Datum" },
    sync: { loading: "Wird geladen…", saved: "Gespeichert", saving: "Wird gespeichert…", local: "Nur in diesem Browser gespeichert", slow: "Speicher nicht erreichbar; neuer Versuch läuft", error: "Nicht gespeichert; bei der nächsten Änderung neuer Versuch" },
    suggestions: { hygiene: ["Zähne putzen", "Duschen", "Gesicht waschen"], exercise: ["30 Minuten spazieren", "Dehnen", "20 Liegestütze"], home: ["Abwaschen", "Bett machen", "Staubsaugen"],
      shopping: ["Brot und Milch", "Obst und Gemüse", "Putzmittel"], work: ["E-Mails beantworten", "Morgen planen", "Bericht fertigstellen"], study: ["20 Seiten lesen", "10 neue Wörter lernen"], other: ["8 Gläser Wasser trinken", "Familie anrufen"] },
    locale: "de-DE", numLocale: "de-DE", partsLocale: "en-US", pct: " %", sep: ", "
  },
  ru: {
    brand: "Мои задачи · Полуночный сад",
    greet: (h) => (h < 5 ? "Доброй ночи" : h < 12 ? "Доброе утро" : h < 17 ? "Добрый день" : h < 22 ? "Добрый вечер" : "Доброй ночи"),
    sub: "Вот что ждёт тебя сегодня",
    nav: { home: "Главная", tasks: "Задачи", calendar: "Календарь", stats: "Статистика" },
    all: "Все", viewAll: "Все",
    cats: { hygiene: "Гигиена", exercise: "Спорт", home: "Дом", shopping: "Покупки", work: "Работа", study: "Учёба", other: "Другое" },
    stats: { open: ["Осталось", () => "задач ждут"], done: ["Сделано сегодня", () => "отлично!"], daily: ["Ежедневные", (t) => `из ${t} ежедневных задач`], week: ["Эта неделя", () => "полных дней из 7"] },
    todayTitle: "Сегодня", next7: "Следующие 7 дней", countdowns: "Обратный отсчёт",
    noneToday: "На сегодня ничего.", none7: "На ближайшие семь дней ничего не запланировано.",
    weekTitle: "Лунный дневник", weekNote: "Чем больше ежедневных задач ты сделаешь, тем полнее луна в ту ночь.",
    tasksTitle: "Мои задачи",
    sec: { overdue: "Просрочено", today: "Сегодня", upcoming: "Предстоящие", anytime: "Без даты", repeating: "Повторяющиеся, другие дни", done: "Сделано" },
    placeholder: "Новая задача…", add: "Добавить", daily: "Каждый день", dailyTag: "Ежедневно", tomorrow: "Завтра", suggest: "Идеи:",
    weekDays: ["суббота", "воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница"],
    weekShort: ["Сб", "Вс", "Пн", "Вт", "Ср", "Чт", "Пт"],
    emptyAll: ["Список пуст", "Напиши первую задачу внизу или выбери идею."],
    emptyCat: (c) => [`В категории «${c}» пусто`, "Добавь новую задачу в эту категорию."],
    clearDone: "Удалить выполненные разовые задачи",
    deleted: "Задача удалена", cleared: (n) => `Удалено задач: ${n}`, undo: "Отменить", removed: "Удалено",
    del: "Удалить", toggle: "Отметить выполненной", open: "Открыть",
    d: { title: "Подробности задачи", back: "Назад", sub: "Добавить подзадачу", due: "Срок", noDate: "Без даты", clear: "Очистить",
      time: "Время и напоминание", remind: "Напомнить", repeat: "Повтор", none: "Никогда", custom: "Некоторые дни",
      repHint: "Повторяющаяся задача возвращается в выбранные дни.", flag: "Важно", flagOn: "Отмечено", flagOff: "Отметить",
      note: "Заметка", notePh: "Напиши заметку…", files: "Вложения", addFile: "Добавить фото",
      filesOff: "Фото можно добавлять только на опубликованной странице и только её владельцу.", uploading: "Загрузка…", uploadErr: "Фото не загрузилось",
      delete: "Удалить задачу", missing: "Задача не найдена; возможно, она удалена." },
    cal: { add: "Новая задача на этот день…", empty: "На этот день ничего.", prev: "Предыдущий месяц", next: "Следующий месяц" },
    st: { title: "Статистика", completed: "Выполнено", completedSm: "за всё время", perfect: "Идеальные дни", perfectSm: "все ежедневные сделаны",
      rate: "Выполнение", rateSm: "ежедневные, 30 дней", best: "Лучший день", bestSm: "последние 8 недель",
      heat: "Карта года", less: "Меньше", more: "Больше", byCat: "Выполнено по категориям", week: "Последние 7 дней",
      noData: "Пока ничего не выполнено; отмечай задачи, и здесь появятся данные.", cats: "Прогресс по категориям",
      catDesc: (open, daily) => `открыто: ${open}` + (daily ? ` · ежедневных: ${daily}` : ""), unit: "задач", total: "всего" },
    cd: { ph: "например, день рождения мамы", add: "Добавить", yearly: "Каждый год", left: "дн. осталось", today: "Сегодня!", passed: "прошло", empty: "Добавь важную дату, чтобы вести обратный отсчёт.", icons: { cake: "День рождения", star: "Событие", heart: "Годовщина", gift: "Подарок" } },
    rem: { title: "Напоминание", snooze: "Через 10 мин", resched: "Перенести", complete: "Готово", close: "Закрыть" },
    quick: { title: "Новая задача", more: "Подробнее", cancel: "Отмена", date: "Дата" },
    sync: { loading: "Загрузка…", saved: "Сохранено", saving: "Сохранение…", local: "Сохраняется только в этом браузере", slow: "Хранилище недоступно; пробуем снова", error: "Не сохранено; попробуем при следующем изменении" },
    suggestions: { hygiene: ["Почистить зубы", "Принять душ", "Умыться"], exercise: ["Прогулка 30 минут", "Растяжка", "20 отжиманий"], home: ["Помыть посуду", "Заправить кровать", "Пропылесосить"],
      shopping: ["Хлеб и молоко", "Фрукты и овощи", "Средства для уборки"], work: ["Ответить на письма", "Спланировать завтра", "Закончить отчёт"], study: ["Прочитать 20 страниц", "Выучить 10 слов"], other: ["Выпить 8 стаканов воды", "Позвонить семье"] },
    locale: "ru-RU", numLocale: "ru-RU", partsLocale: "en-US", pct: " %", sep: ", "
  },
  pt: {
    brand: "Minhas tarefas · Jardim da meia-noite",
    greet: (h) => (h < 5 ? "Boa noite" : h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite"),
    sub: "Veja o que espera por você hoje",
    nav: { home: "Início", tasks: "Tarefas", calendar: "Calendário", stats: "Estatísticas" },
    all: "Todas", viewAll: "Ver tudo",
    cats: { hygiene: "Higiene", exercise: "Exercício", home: "Casa", shopping: "Compras", work: "Trabalho", study: "Estudo", other: "Outros" },
    stats: { open: ["A fazer", () => "tarefas esperando"], done: ["Feitas hoje", () => "muito bem!"], daily: ["Cuidado diário", (t) => `de ${t} tarefas diárias`], week: ["Esta semana", () => "dias completos de 7"] },
    todayTitle: "Hoje", next7: "Próximos 7 dias", countdowns: "Contagens regressivas",
    noneToday: "Nada para hoje.", none7: "Nada planejado para os próximos sete dias.",
    weekTitle: "Diário da lua", weekNote: "Quanto mais tarefas diárias você concluir, mais cheia a lua daquela noite.",
    tasksTitle: "Minhas tarefas",
    sec: { overdue: "Atrasadas", today: "Hoje", upcoming: "Próximas", anytime: "Sem data", repeating: "Repetidas, outros dias", done: "Feitas" },
    placeholder: "Adicionar nova tarefa…", add: "Adicionar", daily: "Todo dia", dailyTag: "Diária", tomorrow: "Amanhã", suggest: "Ideias:",
    weekDays: ["sábado", "domingo", "segunda", "terça", "quarta", "quinta", "sexta"],
    weekShort: ["sáb", "dom", "seg", "ter", "qua", "qui", "sex"],
    emptyAll: ["Sua lista está vazia", "Escreva sua primeira tarefa abaixo ou escolha uma ideia."],
    emptyCat: (c) => [`Nada em ${c}`, "Adicione uma tarefa nesta categoria."],
    clearDone: "Limpar tarefas únicas concluídas",
    deleted: "Tarefa excluída", cleared: (n) => `${n} tarefas removidas`, undo: "Desfazer", removed: "Removido",
    del: "Excluir", toggle: "Marcar como feita", open: "Abrir",
    d: { title: "Detalhes da tarefa", back: "Voltar", sub: "Adicionar subtarefa", due: "Prazo", noDate: "Sem data", clear: "Limpar",
      time: "Horário e lembrete", remind: "Lembrar", repeat: "Repetir", none: "Nunca", custom: "Alguns dias",
      repHint: "Uma tarefa repetida volta nos dias escolhidos.", flag: "Importante", flagOn: "Marcada", flagOff: "Marcar",
      note: "Nota", notePh: "Escreva uma nota…", files: "Anexos", addFile: "Adicionar foto",
      filesOff: "Fotos só podem ser adicionadas na página publicada, pelo dono.", uploading: "Enviando…", uploadErr: "A foto não foi enviada",
      delete: "Excluir esta tarefa", missing: "Tarefa não encontrada; talvez tenha sido excluída." },
    cal: { add: "Nova tarefa para este dia…", empty: "Nada neste dia.", prev: "Mês anterior", next: "Próximo mês" },
    st: { title: "Estatísticas", completed: "Concluídas", completedSm: "no total", perfect: "Dias perfeitos", perfectSm: "todas as diárias feitas",
      rate: "Conclusão", rateSm: "tarefas diárias, 30 dias", best: "Melhor dia", bestSm: "últimas 8 semanas",
      heat: "Mapa do ano", less: "Menos", more: "Mais", byCat: "Concluídas por categoria", week: "Últimos 7 dias",
      noData: "Nada concluído ainda; marque tarefas e isto vai se encher.", cats: "Progresso por categoria",
      catDesc: (open, daily) => `${open} abertas` + (daily ? ` · ${daily} diárias` : ""), unit: "tarefas", total: "total" },
    cd: { ph: "ex.: aniversário da mãe", add: "Adicionar", yearly: "Todo ano", left: "dias", today: "Hoje!", passed: "passou", empty: "Adicione uma data importante para contar os dias.", icons: { cake: "Aniversário", star: "Evento", heart: "Bodas", gift: "Presente" } },
    rem: { title: "Lembrete", snooze: "Adiar 10 min", resched: "Reagendar", complete: "Concluir", close: "Fechar" },
    quick: { title: "Nova tarefa", more: "Mais detalhes", cancel: "Cancelar", date: "Data" },
    sync: { loading: "Carregando…", saved: "Salvo", saving: "Salvando…", local: "Salvo só neste navegador", slow: "Sem acesso ao armazenamento; tentando de novo", error: "Não salvo; nova tentativa na próxima alteração" },
    suggestions: { hygiene: ["Escovar os dentes", "Tomar banho", "Lavar o rosto"], exercise: ["Caminhada de 30 minutos", "Alongamento", "20 flexões"], home: ["Lavar a louça", "Arrumar a cama", "Aspirar o chão"],
      shopping: ["Pão e leite", "Frutas e verduras", "Produtos de limpeza"], work: ["Responder e-mails", "Planejar amanhã", "Terminar o relatório"], study: ["Ler 20 páginas", "Aprender 10 palavras"], other: ["Beber 8 copos de água", "Ligar para a família"] },
    locale: "pt-BR", numLocale: "pt-BR", partsLocale: "en-US", pct: "%", sep: ", "
  },
  it: {
    brand: "Le mie attività · Giardino di mezzanotte",
    greet: (h) => (h < 5 ? "Buonanotte" : h < 12 ? "Buongiorno" : h < 18 ? "Buon pomeriggio" : h < 22 ? "Buonasera" : "Buonanotte"),
    sub: "Ecco cosa ti aspetta oggi",
    nav: { home: "Home", tasks: "Attività", calendar: "Calendario", stats: "Statistiche" },
    all: "Tutte", viewAll: "Vedi tutto",
    cats: { hygiene: "Igiene", exercise: "Sport", home: "Casa", shopping: "Spesa", work: "Lavoro", study: "Studio", other: "Altro" },
    stats: { open: ["Da fare", () => "attività in attesa"], done: ["Fatte oggi", () => "ottimo lavoro"], daily: ["Cura quotidiana", (t) => `su ${t} attività quotidiane`], week: ["Questa settimana", () => "giorni completi su 7"] },
    todayTitle: "Oggi", next7: "Prossimi 7 giorni", countdowns: "Conti alla rovescia",
    noneToday: "Niente per oggi.", none7: "Niente in programma per i prossimi sette giorni.",
    weekTitle: "Diario lunare", weekNote: "Più attività quotidiane completi, più piena è la luna di quella notte.",
    tasksTitle: "Le mie attività",
    sec: { overdue: "In ritardo", today: "Oggi", upcoming: "In arrivo", anytime: "Senza data", repeating: "Ripetute, altri giorni", done: "Fatte" },
    placeholder: "Aggiungi un'attività…", add: "Aggiungi", daily: "Ogni giorno", dailyTag: "Quotidiana", tomorrow: "Domani", suggest: "Idee:",
    weekDays: ["sabato", "domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì"],
    weekShort: ["sab", "dom", "lun", "mar", "mer", "gio", "ven"],
    emptyAll: ["La tua lista è vuota", "Scrivi qui sotto la prima attività o scegli un'idea."],
    emptyCat: (c) => [`Niente in ${c}`, "Aggiungi un'attività a questa categoria."],
    clearDone: "Cancella le attività singole completate",
    deleted: "Attività eliminata", cleared: (n) => `${n} attività cancellate`, undo: "Annulla", removed: "Rimosso",
    del: "Elimina", toggle: "Segna come fatta", open: "Apri",
    d: { title: "Dettagli attività", back: "Indietro", sub: "Aggiungi sottoattività", due: "Scadenza", noDate: "Nessuna data", clear: "Cancella",
      time: "Ora e promemoria", remind: "Ricordamelo", repeat: "Ripeti", none: "Mai", custom: "Alcuni giorni",
      repHint: "Un'attività ripetuta torna nei giorni scelti.", flag: "Importante", flagOn: "Contrassegnata", flagOff: "Contrassegna",
      note: "Nota", notePh: "Scrivi una nota…", files: "Allegati", addFile: "Aggiungi foto",
      filesOff: "Le foto si possono aggiungere solo nella pagina pubblicata, dal proprietario.", uploading: "Caricamento…", uploadErr: "La foto non è stata caricata",
      delete: "Elimina questa attività", missing: "Attività non trovata; forse è stata eliminata." },
    cal: { add: "Nuova attività per questo giorno…", empty: "Niente in questo giorno.", prev: "Mese precedente", next: "Mese successivo" },
    st: { title: "Statistiche", completed: "Completate", completedSm: "in totale", perfect: "Giorni perfetti", perfectSm: "tutte le quotidiane fatte",
      rate: "Completamento", rateSm: "attività quotidiane, 30 giorni", best: "Giorno migliore", bestSm: "ultime 8 settimane",
      heat: "Mappa dell'anno", less: "Meno", more: "Più", byCat: "Completate per categoria", week: "Ultimi 7 giorni",
      noData: "Ancora niente di completato; spunta le attività e questa sezione si riempirà.", cats: "Avanzamento per categoria",
      catDesc: (open, daily) => `${open} aperte` + (daily ? ` · ${daily} quotidiane` : ""), unit: "attività", total: "totale" },
    cd: { ph: "es. compleanno della mamma", add: "Aggiungi", yearly: "Ogni anno", left: "giorni", today: "Oggi!", passed: "passato", empty: "Aggiungi una data importante per il conto alla rovescia.", icons: { cake: "Compleanno", star: "Evento", heart: "Anniversario", gift: "Regalo" } },
    rem: { title: "Promemoria", snooze: "Tra 10 min", resched: "Riprogramma", complete: "Completa", close: "Chiudi" },
    quick: { title: "Nuova attività", more: "Altri dettagli", cancel: "Annulla", date: "Data" },
    sync: { loading: "Caricamento…", saved: "Salvato", saving: "Salvataggio…", local: "Salvato solo in questo browser", slow: "Archivio non raggiungibile; riprovo", error: "Non salvato; riprovo alla prossima modifica" },
    suggestions: { hygiene: ["Lavarsi i denti", "Fare la doccia", "Lavarsi il viso"], exercise: ["Camminata di 30 minuti", "Stretching", "20 flessioni"], home: ["Lavare i piatti", "Rifare il letto", "Passare l'aspirapolvere"],
      shopping: ["Pane e latte", "Frutta e verdura", "Detersivi"], work: ["Rispondere alle email", "Pianificare domani", "Finire il report"], study: ["Leggere 20 pagine", "Imparare 10 parole"], other: ["Bere 8 bicchieri d'acqua", "Chiamare la famiglia"] },
    locale: "it-IT", numLocale: "it-IT", partsLocale: "en-US", pct: "%", sep: ", "
  },
  zh: {
    brand: "我的任务 · 午夜花园",
    greet: (h) => (h < 5 ? "晚安" : h < 12 ? "早上好" : h < 18 ? "下午好" : "晚上好"),
    sub: "看看今天有什么在等你",
    nav: { home: "首页", tasks: "任务", calendar: "日历", stats: "统计" },
    all: "全部", viewAll: "查看全部",
    cats: { hygiene: "个人卫生", exercise: "运动", home: "家务", shopping: "购物", work: "工作", study: "学习", other: "其他" },
    stats: { open: ["待办", () => "项任务等待中"], done: ["今日完成", () => "做得好！"], daily: ["每日任务", (t) => `共 ${t} 项每日任务`], week: ["本周", () => "完整的天数（共 7 天）"] },
    todayTitle: "今天", next7: "未来 7 天", countdowns: "倒数日",
    noneToday: "今天没有任务。", none7: "未来七天没有安排。",
    weekTitle: "月相记录", weekNote: "每日任务完成得越多，那晚的月亮就越圆。",
    tasksTitle: "我的任务",
    sec: { overdue: "已逾期", today: "今天", upcoming: "即将到来", anytime: "无日期", repeating: "重复任务（其他日子）", done: "已完成" },
    placeholder: "添加新任务…", add: "添加", daily: "每天", dailyTag: "每天", tomorrow: "明天", suggest: "建议：",
    weekDays: ["星期六", "星期日", "星期一", "星期二", "星期三", "星期四", "星期五"],
    weekShort: ["六", "日", "一", "二", "三", "四", "五"],
    emptyAll: ["列表是空的", "在下方写下第一项任务，或选择一个建议。"],
    emptyCat: (c) => [`「${c}」中没有任务`, "为这个分类添加一项新任务。"],
    clearDone: "清除已完成的一次性任务",
    deleted: "任务已删除", cleared: (n) => `已清除 ${n} 项任务`, undo: "撤销", removed: "已移除",
    del: "删除", toggle: "标记为完成", open: "打开",
    d: { title: "任务详情", back: "返回", sub: "添加子任务", due: "截止日期", noDate: "无日期", clear: "清除",
      time: "时间和提醒", remind: "提醒我", repeat: "重复", none: "不重复", custom: "指定日子",
      repHint: "重复任务会在你选的日子再次出现。", flag: "重要", flagOn: "已标记", flagOff: "标记",
      note: "备注", notePh: "写点备注…", files: "附件", addFile: "添加照片",
      filesOff: "只有页面所有者可以在已发布的页面上添加照片。", uploading: "正在上传…", uploadErr: "照片上传失败",
      delete: "删除此任务", missing: "找不到这项任务，可能已被删除。" },
    cal: { add: "为这一天添加任务…", empty: "这一天没有任务。", prev: "上个月", next: "下个月" },
    st: { title: "统计", completed: "已完成", completedSm: "全部时间", perfect: "完美的一天", perfectSm: "每日任务全部完成",
      rate: "完成率", rateSm: "每日任务，30 天", best: "最高效的一天", bestSm: "最近 8 周",
      heat: "年度热力图", less: "少", more: "多", byCat: "按分类统计完成情况", week: "最近 7 天",
      noData: "还没有完成任何任务；勾选任务后这里就会有数据。", cats: "分类进度",
      catDesc: (open, daily) => `${open} 项未完成` + (daily ? ` · ${daily} 项每日` : ""), unit: "项", total: "总计" },
    cd: { ph: "例如：妈妈的生日", add: "添加", yearly: "每年", left: "天后", today: "就是今天！", passed: "已过", empty: "添加一个重要日子来倒数。", icons: { cake: "生日", star: "活动", heart: "纪念日", gift: "礼物" } },
    rem: { title: "任务提醒", snooze: "10 分钟后", resched: "改时间", complete: "完成", close: "关闭" },
    quick: { title: "新任务", more: "更多详情", cancel: "取消", date: "日期" },
    sync: { loading: "正在加载…", saved: "已保存", saving: "正在保存…", local: "仅保存在此浏览器中", slow: "暂时无法连接存储，正在重试", error: "未保存；下次更改时会重试" },
    suggestions: { hygiene: ["刷牙", "洗澡", "洗脸"], exercise: ["散步 30 分钟", "拉伸", "20 个俯卧撑"], home: ["洗碗", "整理床铺", "吸尘"],
      shopping: ["面包和牛奶", "水果和蔬菜", "清洁用品"], work: ["回复邮件", "计划明天", "完成报告"], study: ["读 20 页书", "学 10 个新单词"], other: ["喝 8 杯水", "给家人打电话"] },
    locale: "zh-CN", numLocale: "zh-CN", partsLocale: "en-US", pct: "%", sep: "、"
  },
  ja: {
    brand: "マイタスク · 真夜中の庭",
    greet: (h) => (h < 5 ? "おやすみなさい" : h < 11 ? "おはようございます" : h < 18 ? "こんにちは" : "こんばんは"),
    sub: "今日あなたを待っていること",
    nav: { home: "ホーム", tasks: "タスク", calendar: "カレンダー", stats: "統計" },
    all: "すべて", viewAll: "すべて見る",
    cats: { hygiene: "身だしなみ", exercise: "運動", home: "家事", shopping: "買い物", work: "仕事", study: "勉強", other: "その他" },
    stats: { open: ["未完了", () => "件のタスク"], done: ["今日の完了", () => "よくできました"], daily: ["毎日のタスク", (t) => `${t}件の毎日タスク中`], week: ["今週", () => "7日中の完全達成日"] },
    todayTitle: "今日", next7: "これからの7日間", countdowns: "カウントダウン",
    noneToday: "今日のタスクはありません。", none7: "これからの7日間の予定はありません。",
    weekTitle: "月の記録", weekNote: "毎日のタスクを多くこなすほど、その夜の月が満ちていきます。",
    tasksTitle: "マイタスク",
    sec: { overdue: "期限切れ", today: "今日", upcoming: "今後", anytime: "日付なし", repeating: "繰り返し（ほかの日）", done: "完了" },
    placeholder: "新しいタスクを追加…", add: "追加", daily: "毎日", dailyTag: "毎日", tomorrow: "明日", suggest: "ヒント：",
    weekDays: ["土曜日", "日曜日", "月曜日", "火曜日", "水曜日", "木曜日", "金曜日"],
    weekShort: ["土", "日", "月", "火", "水", "木", "金"],
    emptyAll: ["リストは空です", "下に最初のタスクを書くか、ヒントから選んでください。"],
    emptyCat: (c) => [`「${c}」にタスクはありません`, "このカテゴリに新しいタスクを追加しましょう。"],
    clearDone: "完了した単発タスクを削除",
    deleted: "タスクを削除しました", cleared: (n) => `${n}件のタスクを削除しました`, undo: "元に戻す", removed: "削除しました",
    del: "削除", toggle: "完了にする", open: "開く",
    d: { title: "タスクの詳細", back: "戻る", sub: "サブタスクを追加", due: "期限", noDate: "日付なし", clear: "クリア",
      time: "時刻とリマインダー", remind: "知らせる", repeat: "繰り返し", none: "しない", custom: "特定の曜日",
      repHint: "繰り返しタスクは選んだ曜日にまた現れます。", flag: "重要", flagOn: "重要マーク済み", flagOff: "マークする",
      note: "メモ", notePh: "メモを書く…", files: "添付", addFile: "写真を追加",
      filesOff: "写真は公開ページで、所有者だけが追加できます。", uploading: "アップロード中…", uploadErr: "写真をアップロードできませんでした",
      delete: "このタスクを削除", missing: "タスクが見つかりません。削除された可能性があります。" },
    cal: { add: "この日のタスクを追加…", empty: "この日の予定はありません。", prev: "前の月", next: "次の月" },
    st: { title: "統計", completed: "完了数", completedSm: "これまで", perfect: "パーフェクトな日", perfectSm: "毎日タスクをすべて完了",
      rate: "達成率", rateSm: "毎日タスク・30日", best: "いちばん頑張った曜日", bestSm: "直近8週間",
      heat: "年間ヒートマップ", less: "少", more: "多", byCat: "カテゴリ別の完了数", week: "直近7日間",
      noData: "まだ完了したタスクはありません。タスクにチェックするとここに表示されます。", cats: "カテゴリの進み具合",
      catDesc: (open, daily) => `未完了 ${open}件` + (daily ? ` · 毎日 ${daily}件` : ""), unit: "件", total: "合計" },
    cd: { ph: "例：母の誕生日", add: "追加", yearly: "毎年", left: "日", today: "今日！", passed: "経過", empty: "大切な日を追加してカウントダウンしましょう。", icons: { cake: "誕生日", star: "イベント", heart: "記念日", gift: "プレゼント" } },
    rem: { title: "タスクのリマインダー", snooze: "10分後", resched: "日時を変更", complete: "完了", close: "閉じる" },
    quick: { title: "新しいタスク", more: "詳細を設定", cancel: "キャンセル", date: "日付" },
    sync: { loading: "読み込み中…", saved: "保存しました", saving: "保存中…", local: "このブラウザにのみ保存されます", slow: "保存先に接続できません。再試行中です", error: "保存できませんでした。次の変更時に再試行します" },
    suggestions: { hygiene: ["歯をみがく", "シャワーを浴びる", "顔を洗う"], exercise: ["30分ウォーキング", "ストレッチ", "腕立て伏せ20回"], home: ["皿洗い", "ベッドを整える", "掃除機をかける"],
      shopping: ["パンと牛乳", "果物と野菜", "掃除用品"], work: ["メールに返信", "明日の計画", "レポートを仕上げる"], study: ["本を20ページ読む", "新しい単語を10個覚える"], other: ["水を8杯飲む", "家族に電話する"] },
    locale: "ja-JP", numLocale: "ja-JP", partsLocale: "en-US", pct: "%", sep: "、"
  },
  ko: {
    brand: "내 할 일 · 한밤의 정원",
    greet: (h) => (h < 5 ? "좋은 밤 되세요" : h < 12 ? "좋은 아침이에요" : h < 18 ? "좋은 오후예요" : "좋은 저녁이에요"),
    sub: "오늘 기다리고 있는 일들이에요",
    nav: { home: "홈", tasks: "할 일", calendar: "캘린더", stats: "통계" },
    all: "전체", viewAll: "모두 보기",
    cats: { hygiene: "위생", exercise: "운동", home: "집안일", shopping: "쇼핑", work: "업무", study: "공부", other: "기타" },
    stats: { open: ["남은 일", () => "개 대기 중"], done: ["오늘 완료", () => "잘했어요!"], daily: ["매일 할 일", (t) => `매일 할 일 ${t}개 중`], week: ["이번 주", () => "7일 중 완벽한 날"] },
    todayTitle: "오늘", next7: "앞으로 7일", countdowns: "디데이",
    noneToday: "오늘 할 일이 없어요.", none7: "앞으로 7일 동안 계획된 일이 없어요.",
    weekTitle: "달 기록", weekNote: "매일 할 일을 많이 끝낼수록 그날 밤의 달이 더 차올라요.",
    tasksTitle: "내 할 일",
    sec: { overdue: "기한 지남", today: "오늘", upcoming: "예정", anytime: "날짜 없음", repeating: "반복, 다른 날", done: "완료" },
    placeholder: "새 할 일 추가…", add: "추가", daily: "매일", dailyTag: "매일", tomorrow: "내일", suggest: "추천:",
    weekDays: ["토요일", "일요일", "월요일", "화요일", "수요일", "목요일", "금요일"],
    weekShort: ["토", "일", "월", "화", "수", "목", "금"],
    emptyAll: ["목록이 비어 있어요", "아래에 첫 할 일을 적거나 추천에서 골라 보세요."],
    emptyCat: (c) => [`${c}에 할 일이 없어요`, "이 카테고리에 새 할 일을 추가하세요."],
    clearDone: "완료된 일회성 할 일 지우기",
    deleted: "할 일을 삭제했어요", cleared: (n) => `할 일 ${n}개를 지웠어요`, undo: "실행 취소", removed: "삭제했어요",
    del: "삭제", toggle: "완료로 표시", open: "열기",
    d: { title: "할 일 상세", back: "뒤로", sub: "하위 할 일 추가", due: "마감일", noDate: "날짜 없음", clear: "지우기",
      time: "시간 및 알림", remind: "알려 주기", repeat: "반복", none: "안 함", custom: "특정 요일",
      repHint: "반복 할 일은 고른 요일마다 다시 나타나요.", flag: "중요", flagOn: "중요 표시됨", flagOff: "표시하기",
      note: "메모", notePh: "메모를 적어 보세요…", files: "첨부", addFile: "사진 추가",
      filesOff: "사진은 게시된 페이지에서 소유자만 추가할 수 있어요.", uploading: "업로드 중…", uploadErr: "사진을 올리지 못했어요",
      delete: "이 할 일 삭제", missing: "할 일을 찾을 수 없어요. 삭제되었을 수 있어요." },
    cal: { add: "이날의 새 할 일…", empty: "이날은 할 일이 없어요.", prev: "이전 달", next: "다음 달" },
    st: { title: "통계", completed: "완료", completedSm: "전체 기간", perfect: "완벽한 날", perfectSm: "매일 할 일 모두 완료",
      rate: "달성률", rateSm: "매일 할 일, 30일", best: "가장 바쁜 요일", bestSm: "최근 8주",
      heat: "연간 히트맵", less: "적음", more: "많음", byCat: "카테고리별 완료", week: "최근 7일",
      noData: "아직 완료한 일이 없어요. 할 일을 체크하면 여기가 채워져요.", cats: "카테고리 진행률",
      catDesc: (open, daily) => `${open}개 남음` + (daily ? ` · 매일 ${daily}개` : ""), unit: "개", total: "합계" },
    cd: { ph: "예: 엄마 생신", add: "추가", yearly: "매년", left: "일 남음", today: "오늘!", passed: "지남", empty: "중요한 날짜를 추가해 디데이를 세어 보세요.", icons: { cake: "생일", star: "이벤트", heart: "기념일", gift: "선물" } },
    rem: { title: "할 일 알림", snooze: "10분 뒤", resched: "일정 변경", complete: "완료", close: "닫기" },
    quick: { title: "새 할 일", more: "자세히", cancel: "취소", date: "날짜" },
    sync: { loading: "불러오는 중…", saved: "저장됨", saving: "저장 중…", local: "이 브라우저에만 저장돼요", slow: "저장소에 연결할 수 없어 다시 시도하는 중", error: "저장되지 않았어요. 다음 변경 때 다시 시도해요" },
    suggestions: { hygiene: ["양치하기", "샤워하기", "세수하기"], exercise: ["30분 걷기", "스트레칭", "팔굽혀펴기 20회"], home: ["설거지", "침대 정리", "청소기 돌리기"],
      shopping: ["빵과 우유", "과일과 채소", "청소용품"], work: ["이메일 답장", "내일 계획", "보고서 마무리"], study: ["20쪽 읽기", "새 단어 10개 외우기"], other: ["물 8잔 마시기", "가족에게 전화하기"] },
    locale: "ko-KR", numLocale: "ko-KR", partsLocale: "en-US", pct: "%", sep: ", "
  },
  hi: {
    brand: "मेरे काम · आधी रात का बगीचा",
    greet: (h) => (h < 5 ? "शुभ रात्रि" : h < 12 ? "सुप्रभात" : h < 17 ? "नमस्कार" : h < 21 ? "शुभ संध्या" : "शुभ रात्रि"),
    sub: "देखो आज तुम्हारे लिए क्या है",
    nav: { home: "होम", tasks: "काम", calendar: "कैलेंडर", stats: "आँकड़े" },
    all: "सभी", viewAll: "सब देखें",
    cats: { hygiene: "स्वच्छता", exercise: "व्यायाम", home: "घर के काम", shopping: "खरीदारी", work: "ऑफिस", study: "पढ़ाई", other: "अन्य" },
    stats: { open: ["बाकी", () => "काम इंतज़ार में"], done: ["आज पूरे हुए", () => "बहुत बढ़िया!"], daily: ["रोज़ के काम", (t) => `${t} रोज़ के कामों में से`], week: ["इस हफ़्ते", () => "7 में से पूरे दिन"] },
    todayTitle: "आज", next7: "अगले 7 दिन", countdowns: "उलटी गिनती",
    noneToday: "आज के लिए कुछ नहीं।", none7: "अगले सात दिनों के लिए कुछ तय नहीं है।",
    weekTitle: "चाँद की डायरी", weekNote: "जितने ज़्यादा रोज़ के काम पूरे करोगे, उस रात का चाँद उतना ही पूरा होगा।",
    tasksTitle: "मेरे काम",
    sec: { overdue: "देर हो गई", today: "आज", upcoming: "आने वाले", anytime: "बिना तारीख", repeating: "दोहराए जाने वाले, बाकी दिन", done: "पूरे हुए" },
    placeholder: "नया काम जोड़ें…", add: "जोड़ें", daily: "हर दिन", dailyTag: "रोज़", tomorrow: "कल", suggest: "सुझाव:",
    weekDays: ["शनिवार", "रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार"],
    weekShort: ["शनि", "रवि", "सोम", "मंगल", "बुध", "गुरु", "शुक्र"],
    emptyAll: ["तुम्हारी सूची खाली है", "नीचे पहला काम लिखो या कोई सुझाव चुनो।"],
    emptyCat: (c) => [`${c} में कोई काम नहीं`, "इस श्रेणी में नया काम जोड़ें।"],
    clearDone: "पूरे हुए एक-बार के काम हटाएँ",
    deleted: "काम हटा दिया गया", cleared: (n) => `${n} काम हटाए गए`, undo: "वापस लें", removed: "हटाया गया",
    del: "हटाएँ", toggle: "पूरा हुआ", open: "खोलें",
    d: { title: "काम का विवरण", back: "वापस", sub: "उप-काम जोड़ें", due: "अंतिम तारीख", noDate: "कोई तारीख नहीं", clear: "साफ़ करें",
      time: "समय और रिमाइंडर", remind: "याद दिलाएँ", repeat: "दोहराएँ", none: "कभी नहीं", custom: "कुछ दिन",
      repHint: "दोहराया जाने वाला काम चुने हुए दिनों पर फिर आता है।", flag: "ज़रूरी", flagOn: "चिह्नित", flagOff: "चिह्नित करें",
      note: "नोट", notePh: "नोट लिखें…", files: "अटैचमेंट", addFile: "फ़ोटो जोड़ें",
      filesOff: "फ़ोटो सिर्फ़ प्रकाशित पेज पर उसके मालिक द्वारा जोड़ी जा सकती हैं।", uploading: "अपलोड हो रहा है…", uploadErr: "फ़ोटो अपलोड नहीं हुई",
      delete: "यह काम हटाएँ", missing: "यह काम नहीं मिला; शायद हटा दिया गया है।" },
    cal: { add: "इस दिन के लिए नया काम…", empty: "इस दिन कुछ नहीं।", prev: "पिछला महीना", next: "अगला महीना" },
    st: { title: "आँकड़े", completed: "पूरे हुए", completedSm: "अब तक", perfect: "परफ़ेक्ट दिन", perfectSm: "सारे रोज़ के काम पूरे",
      rate: "पूरा होने की दर", rateSm: "रोज़ के काम, 30 दिन", best: "सबसे अच्छा दिन", bestSm: "पिछले 8 हफ़्ते",
      heat: "साल का नक्शा", less: "कम", more: "ज़्यादा", byCat: "श्रेणी के हिसाब से पूरे हुए", week: "पिछले 7 दिन",
      noData: "अभी तक कुछ पूरा नहीं हुआ; काम पूरे करोगे तो यह भरता जाएगा।", cats: "श्रेणी की प्रगति",
      catDesc: (open, daily) => `${open} बाकी` + (daily ? ` · ${daily} रोज़` : ""), unit: "काम", total: "कुल" },
    cd: { ph: "जैसे: माँ का जन्मदिन", add: "जोड़ें", yearly: "हर साल", left: "दिन बाकी", today: "आज!", passed: "बीत गया", empty: "उलटी गिनती के लिए कोई ख़ास तारीख जोड़ें।", icons: { cake: "जन्मदिन", star: "कार्यक्रम", heart: "सालगिरह", gift: "उपहार" } },
    rem: { title: "काम का रिमाइंडर", snooze: "10 मिनट बाद", resched: "समय बदलें", complete: "पूरा हुआ", close: "बंद करें" },
    quick: { title: "नया काम", more: "और विवरण", cancel: "रद्द करें", date: "तारीख" },
    sync: { loading: "लोड हो रहा है…", saved: "सेव हो गया", saving: "सेव हो रहा है…", local: "सिर्फ़ इसी ब्राउज़र में सेव होता है", slow: "स्टोरेज तक पहुँच नहीं; फिर से कोशिश हो रही है", error: "सेव नहीं हुआ; अगले बदलाव पर फिर कोशिश होगी" },
    suggestions: { hygiene: ["दाँत साफ़ करना", "नहाना", "मुँह धोना"], exercise: ["30 मिनट टहलना", "स्ट्रेचिंग", "20 पुश-अप"], home: ["बर्तन धोना", "बिस्तर ठीक करना", "झाड़ू लगाना"],
      shopping: ["ब्रेड और दूध", "फल और सब्ज़ियाँ", "सफ़ाई का सामान"], work: ["ईमेल का जवाब देना", "कल की योजना", "रिपोर्ट पूरी करना"], study: ["20 पन्ने पढ़ना", "10 नए शब्द सीखना"], other: ["8 गिलास पानी पीना", "परिवार को फ़ोन करना"] },
    locale: "hi-IN", numLocale: "hi-IN", partsLocale: "en-US", pct: "%", sep: ", "
  },
  ur: {
    brand: "میرے کام · آدھی رات کا باغ",
    greet: (h) => (h < 5 ? "شب بخیر" : h < 12 ? "صبح بخیر" : h < 17 ? "سہ پہر بخیر" : h < 21 ? "شام بخیر" : "شب بخیر"),
    sub: "دیکھیں آج آپ کے لیے کیا ہے",
    nav: { home: "ہوم", tasks: "کام", calendar: "کیلنڈر", stats: "اعداد و شمار" },
    all: "سب", viewAll: "سب دیکھیں",
    cats: { hygiene: "صفائی", exercise: "ورزش", home: "گھر کے کام", shopping: "خریداری", work: "دفتر", study: "پڑھائی", other: "دیگر" },
    stats: { open: ["باقی", () => "کام انتظار میں"], done: ["آج مکمل", () => "شاباش!"], daily: ["روزانہ کے کام", (t) => `${t} روزانہ کاموں میں سے`], week: ["اس ہفتے", () => "۷ میں سے مکمل دن"] },
    todayTitle: "آج", next7: "اگلے ۷ دن", countdowns: "الٹی گنتی",
    noneToday: "آج کے لیے کچھ نہیں۔", none7: "اگلے سات دنوں کے لیے کچھ طے نہیں۔",
    weekTitle: "چاند کی ڈائری", weekNote: "جتنے زیادہ روزانہ کام مکمل کریں گے، اس رات کا چاند اتنا ہی پورا ہوگا۔",
    tasksTitle: "میرے کام",
    sec: { overdue: "تاخیر شدہ", today: "آج", upcoming: "آنے والے", anytime: "بغیر تاریخ", repeating: "دہرائے جانے والے، دوسرے دن", done: "مکمل" },
    placeholder: "نیا کام لکھیں…", add: "شامل کریں", daily: "ہر روز", dailyTag: "روزانہ", tomorrow: "کل", suggest: "تجاویز:",
    weekDays: ["ہفتہ", "اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ"],
    weekShort: ["ہفتہ", "اتوار", "پیر", "منگل", "بدھ", "جمعرات", "جمعہ"],
    emptyAll: ["آپ کی فہرست خالی ہے", "نیچے پہلا کام لکھیں یا کوئی تجویز چنیں۔"],
    emptyCat: (c) => [`«${c}» میں کوئی کام نہیں`, "اس زمرے میں نیا کام شامل کریں۔"],
    clearDone: "مکمل شدہ ایک بار کے کام صاف کریں",
    deleted: "کام حذف ہو گیا", cleared: (n) => `${n} کام صاف ہو گئے`, undo: "واپس کریں", removed: "ہٹا دیا گیا",
    del: "حذف", toggle: "مکمل", open: "کھولیں",
    d: { title: "کام کی تفصیل", back: "واپس", sub: "ذیلی کام شامل کریں", due: "آخری تاریخ", noDate: "کوئی تاریخ نہیں", clear: "صاف کریں",
      time: "وقت اور یاددہانی", remind: "یاد دلائیں", repeat: "دہرائیں", none: "کبھی نہیں", custom: "کچھ دن",
      repHint: "دہرایا جانے والا کام چنے ہوئے دنوں میں دوبارہ آتا ہے۔", flag: "اہم", flagOn: "نشان زد", flagOff: "نشان لگائیں",
      note: "نوٹ", notePh: "نوٹ لکھیں…", files: "منسلکات", addFile: "تصویر شامل کریں",
      filesOff: "تصویریں صرف شائع شدہ صفحے پر اس کے مالک ہی شامل کر سکتے ہیں۔", uploading: "اپ لوڈ ہو رہا ہے…", uploadErr: "تصویر اپ لوڈ نہیں ہوئی",
      delete: "یہ کام حذف کریں", missing: "یہ کام نہیں ملا؛ شاید حذف ہو گیا ہے۔" },
    cal: { add: "اس دن کے لیے نیا کام…", empty: "اس دن کچھ نہیں۔", prev: "پچھلا مہینہ", next: "اگلا مہینہ" },
    st: { title: "اعداد و شمار", completed: "مکمل شدہ", completedSm: "اب تک", perfect: "مکمل دن", perfectSm: "تمام روزانہ کام مکمل",
      rate: "تکمیل کی شرح", rateSm: "روزانہ کام، ۳۰ دن", best: "سب سے اچھا دن", bestSm: "پچھلے ۸ ہفتے",
      heat: "سال کا نقشہ", less: "کم", more: "زیادہ", byCat: "زمرے کے لحاظ سے مکمل", week: "پچھلے ۷ دن",
      noData: "ابھی کچھ مکمل نہیں ہوا؛ کام مکمل کریں تو یہ بھرنے لگے گا۔", cats: "زمروں کی پیش رفت",
      catDesc: (open, daily) => `${open} باقی` + (daily ? ` · ${daily} روزانہ` : ""), unit: "کام", total: "کل" },
    cd: { ph: "مثلاً امی کی سالگرہ", add: "شامل کریں", yearly: "ہر سال", left: "دن باقی", today: "آج!", passed: "گزر گیا", empty: "الٹی گنتی کے لیے کوئی اہم تاریخ شامل کریں۔", icons: { cake: "سالگرہ", star: "تقریب", heart: "برسی", gift: "تحفہ" } },
    rem: { title: "کام کی یاددہانی", snooze: "۱۰ منٹ بعد", resched: "وقت بدلیں", complete: "مکمل", close: "بند کریں" },
    quick: { title: "نیا کام", more: "مزید تفصیل", cancel: "منسوخ", date: "تاریخ" },
    sync: { loading: "لوڈ ہو رہا ہے…", saved: "محفوظ ہو گیا", saving: "محفوظ ہو رہا ہے…", local: "صرف اسی براؤزر میں محفوظ ہوتا ہے", slow: "اسٹوریج تک رسائی نہیں؛ دوبارہ کوشش جاری", error: "محفوظ نہیں ہوا؛ اگلی تبدیلی پر دوبارہ کوشش ہوگی" },
    suggestions: { hygiene: ["دانت صاف کرنا", "نہانا", "منہ دھونا"], exercise: ["۳۰ منٹ واک", "اسٹریچنگ", "۲۰ ڈنڈ"], home: ["برتن دھونا", "بستر ٹھیک کرنا", "جھاڑو لگانا"],
      shopping: ["ڈبل روٹی اور دودھ", "پھل اور سبزیاں", "صفائی کا سامان"], work: ["ای میلز کا جواب", "کل کی منصوبہ بندی", "رپورٹ مکمل کرنا"], study: ["۲۰ صفحے پڑھنا", "۱۰ نئے الفاظ سیکھنا"], other: ["۸ گلاس پانی پینا", "گھر والوں کو فون کرنا"] },
    locale: "ur-PK", numLocale: "ur-PK", partsLocale: "en-US", pct: "%", sep: "، "
  },
  id: {
    brand: "Tugasku · Taman Tengah Malam",
    greet: (h) => (h < 4 ? "Selamat malam" : h < 11 ? "Selamat pagi" : h < 15 ? "Selamat siang" : h < 18 ? "Selamat sore" : "Selamat malam"),
    sub: "Ini yang menunggumu hari ini",
    nav: { home: "Beranda", tasks: "Tugas", calendar: "Kalender", stats: "Statistik" },
    all: "Semua", viewAll: "Lihat semua",
    cats: { hygiene: "Kebersihan", exercise: "Olahraga", home: "Pekerjaan rumah", shopping: "Belanja", work: "Kerja", study: "Belajar", other: "Lainnya" },
    stats: { open: ["Belum", () => "tugas menunggu"], done: ["Selesai hari ini", () => "kerja bagus!"], daily: ["Tugas harian", (t) => `dari ${t} tugas harian`], week: ["Minggu ini", () => "hari penuh dari 7"] },
    todayTitle: "Hari ini", next7: "7 hari ke depan", countdowns: "Hitung mundur",
    noneToday: "Tidak ada tugas hari ini.", none7: "Tidak ada rencana untuk tujuh hari ke depan.",
    weekTitle: "Catatan Bulan", weekNote: "Makin banyak tugas harian yang kamu selesaikan, makin penuh bulan malam itu.",
    tasksTitle: "Tugasku",
    sec: { overdue: "Terlambat", today: "Hari ini", upcoming: "Mendatang", anytime: "Tanpa tanggal", repeating: "Berulang, hari lain", done: "Selesai" },
    placeholder: "Tambah tugas baru…", add: "Tambah", daily: "Setiap hari", dailyTag: "Harian", tomorrow: "Besok", suggest: "Ide:",
    weekDays: ["Sabtu", "Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
    weekShort: ["Sab", "Min", "Sen", "Sel", "Rab", "Kam", "Jum"],
    emptyAll: ["Daftarmu kosong", "Tulis tugas pertamamu di bawah atau pilih sebuah ide."],
    emptyCat: (c) => [`Tidak ada tugas di ${c}`, "Tambahkan tugas baru ke kategori ini."],
    clearDone: "Hapus tugas sekali yang sudah selesai",
    deleted: "Tugas dihapus", cleared: (n) => `${n} tugas dihapus`, undo: "Urungkan", removed: "Dihapus",
    del: "Hapus", toggle: "Tandai selesai", open: "Buka",
    d: { title: "Detail tugas", back: "Kembali", sub: "Tambah subtugas", due: "Tenggat", noDate: "Tanpa tanggal", clear: "Hapus",
      time: "Waktu dan pengingat", remind: "Ingatkan", repeat: "Ulangi", none: "Tidak pernah", custom: "Hari tertentu",
      repHint: "Tugas berulang muncul lagi di hari yang kamu pilih.", flag: "Penting", flagOn: "Ditandai", flagOff: "Tandai",
      note: "Catatan", notePh: "Tulis catatan…", files: "Lampiran", addFile: "Tambah foto",
      filesOff: "Foto hanya bisa ditambahkan di halaman yang diterbitkan, oleh pemiliknya.", uploading: "Mengunggah…", uploadErr: "Foto gagal diunggah",
      delete: "Hapus tugas ini", missing: "Tugas tidak ditemukan; mungkin sudah dihapus." },
    cal: { add: "Tugas baru untuk hari ini…", empty: "Tidak ada apa-apa di hari ini.", prev: "Bulan sebelumnya", next: "Bulan berikutnya" },
    st: { title: "Statistik", completed: "Selesai", completedSm: "sepanjang waktu", perfect: "Hari sempurna", perfectSm: "semua tugas harian selesai",
      rate: "Tingkat selesai", rateSm: "tugas harian, 30 hari", best: "Hari terbaik", bestSm: "8 minggu terakhir",
      heat: "Peta tahunan", less: "Sedikit", more: "Banyak", byCat: "Selesai per kategori", week: "7 hari terakhir",
      noData: "Belum ada yang selesai; centang tugas dan bagian ini akan terisi.", cats: "Kemajuan kategori",
      catDesc: (open, daily) => `${open} belum` + (daily ? ` · ${daily} harian` : ""), unit: "tugas", total: "total" },
    cd: { ph: "mis. ulang tahun ibu", add: "Tambah", yearly: "Setiap tahun", left: "hari lagi", today: "Hari ini!", passed: "lewat", empty: "Tambahkan tanggal penting untuk dihitung mundur.", icons: { cake: "Ulang tahun", star: "Acara", heart: "Peringatan", gift: "Hadiah" } },
    rem: { title: "Pengingat tugas", snooze: "Tunda 10 mnt", resched: "Jadwalkan ulang", complete: "Selesai", close: "Tutup" },
    quick: { title: "Tugas baru", more: "Detail lainnya", cancel: "Batal", date: "Tanggal" },
    sync: { loading: "Memuat…", saved: "Tersimpan", saving: "Menyimpan…", local: "Hanya tersimpan di browser ini", slow: "Penyimpanan belum terjangkau; mencoba lagi", error: "Tidak tersimpan; akan dicoba lagi saat perubahan berikutnya" },
    suggestions: { hygiene: ["Sikat gigi", "Mandi", "Cuci muka"], exercise: ["Jalan kaki 30 menit", "Peregangan", "20 push-up"], home: ["Cuci piring", "Rapikan tempat tidur", "Menyapu lantai"],
      shopping: ["Roti dan susu", "Buah dan sayur", "Alat kebersihan"], work: ["Balas email", "Rencanakan besok", "Selesaikan laporan"], study: ["Baca 20 halaman", "Hafalkan 10 kata baru"], other: ["Minum 8 gelas air", "Telepon keluarga"] },
    locale: "id-ID", numLocale: "id-ID", partsLocale: "en-US", pct: "%", sep: ", "
  }
};
// overlay a translation on the English strings: plain objects merge, everything else (text, lists, functions) replaces
function overlay(base, over) {
  const out = { ...base };
  for (const k in over) {
    const b = base[k], o = over[k];
    out[k] = (b && o && typeof b === "object" && typeof o === "object" && !Array.isArray(b) && !Array.isArray(o)) ? overlay(b, o) : o;
  }
  return out;
}
Object.keys(TX).forEach(code => { T[code] = overlay(T.en, TX[code]); });

/* ---------- icons ---------- */
const sv = (p, w = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const P = {
  hygiene: '<path d="M12 3c3 4.5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6.5 6-11z"/><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5"/>',
  exercise: '<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12"/>',
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
  shopping: '<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  work: '<rect x="3.5" y="7.5" width="17" height="12" rx="1.5"/><path d="M9 7.5V5h6v2.5M3.5 12.5h17"/>',
  study: '<path d="M12 6c-2-1.6-5-2-8-1.6V19c3-.4 6 0 8 1.6 2-1.6 5-2 8-1.6V4.4C17 4 14 4.4 12 6z"/><path d="M12 6v14.6"/>',
  other: '<path d="M12 3l2.3 5.6 6 .5-4.6 3.9 1.4 5.9L12 15.8 6.9 18.9l1.4-5.9L3.7 9.1l6-.5z"/>',
  movie: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 9h17M8 5l2 4M13 5l2 4"/>',
  travel: '<path d="M3 13l18-6-6 14-3-6z"/><path d="M12 15l9-8"/>',
  cake: '<path d="M4 20h16v-7H4z"/><path d="M4 15.5c2 1.4 4 1.4 5.3 0 1.4 1.4 4 1.4 5.4 0 1.3 1.4 3.3 1.4 5.3 0"/><path d="M8 13v-3M12 13v-3M16 13v-3"/><path d="M8 7.5c-.6-.8 0-1.8 0-2.5.8.7 1 1.7 0 2.5zM12 7.5c-.6-.8 0-1.8 0-2.5.8.7 1 1.7 0 2.5zM16 7.5c-.6-.8 0-1.8 0-2.5.8.7 1 1.7 0 2.5z"/>',
  star: '<path d="M12 3l2.3 5.6 6 .5-4.6 3.9 1.4 5.9L12 15.8 6.9 18.9l1.4-5.9L3.7 9.1l6-.5z"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18v-3H3zM12 6v14"/><path d="M12 6c-2-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3-2-5 1z"/>',
  navHome: '<path d="M3.5 11.5L12 4l8.5 7.5"/><path d="M6 10v10h12V10"/><path d="M15 4.5V3h2.5v3.8"/>',
  navTasks: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 9l1.5 1.5L12 8M8 15l1.5 1.5L12 14M14.5 9.5H17M14.5 15.5H17"/>',
  navCal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M14.5 13.2a3 3 0 1 0 1.8 4.6 2.4 2.4 0 0 1-1.8-4.6z"/>',
  navLists: '<path d="M7 4h12a1 1 0 0 1 1 1v12"/><rect x="4" y="7" width="13" height="14" rx="1.5"/><path d="M7.5 11.5h6M7.5 15h6M7.5 18h3.5"/>',
  navStats: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="7"/><rect x="10.5" y="6" width="3" height="12"/><rect x="15.5" y="9" width="3" height="9"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  repeat: '<path d="M4 10V9a3 3 0 0 1 3-3h12l-3-3M20 14v1a3 3 0 0 1-3 3H5l3 3"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  note: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>',
  clip: '<path d="M16.5 7.5l-7 7a2 2 0 0 0 2.8 2.8l7.4-7.4a4 4 0 0 0-5.7-5.7L6.6 11.6a6 6 0 0 0 8.5 8.5L20 15"/>',
  subs: '<path d="M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>', chevR: '<path d="M9 6l6 6-6 6"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>'
};
// the user's own nav icons (transparent PNGs), drawn through a mask so they take the bar's colors
const NAV_IMG = { home: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAABR0lEQVR4nO2WS0oDQRBAny6SVYJxpbhX8AJuvIEuIsErGE9hTqGnMDlEXHgBBdcKLpWsxIWUCBUY2nEynWHoLqkHBUN3UVNvhv6A4zgxiLH4k9SNiYsEpG5MXCQgdWPiIgGpG5OcRe40TIt8AofAAfBhWeSqUHtiVeQR6AKbGl0dMyXyBRxrzUtgrM9HOmdG5Frr7QLvwALY07EbKyKvwJbWmxXGpzrWB14siAy11mnJ3JnOneQucrviqxf/1jRXkUXNdbBcPzvAW44iFzV3puKONs5N5F7Pig7wUCP/Sc+VDWDehkhTJmue+lmxH3mfWt7DWkcyjWhSNywuEpC6YXGRgJgiZbnPwAjoaQz1/GhaN5omL/yR2C7JG+icGZFRRe65JZFeRW7fksgqXIQ1+NciUjNS1v6Fi+AiuEgVLoKL0IqI4zjwDXFOhbfOWsvZAAAAAElFTkSuQmCC", tasks: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAyUlEQVR4nO2WUQ6CMBQE56ecTT0X4C0xUeAaNU34MlJaKfYZd5L9eoS8hTQdEEK8owGuwAT4lYRZDzgM0kcWf02HQeaMAuFZc/jMmMNvLBibX4DbBx/BRxLed/5WgXvh5f2SUQUS5+FXD4WXH4AT/3SIp4zlHxikyyjQYhC3lBg3DlVrVSVEbRrZaGXmjAKy0SPYoxKyUdbvHRVImctGSyAbrY2TjYp9yEZrM2cUkI0ewR6VkI2yfu+oQMpcNloC2WhtnGxUCH6CJ/lwbJiN9BeNAAAAAElFTkSuQmCC", calendar: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAxUlEQVR4nO2SQQqDQAxF3/G6q73/zjq9RkpBRUxKLShmxv/gL0aHJI8MbOcGPAEb04/f9uLo+jP9osmyWS31Z6bi387Z69cn8gBewXrXWTfaOxO/7n1m7QjYIpFJxIASiViFIiYR8sVx9kAS0UbIFZEeqzSOsweSiDZCrjguJxJx5D+TCBIJkQgHi2SL43IizTytCIkgESRiSeO4nEgzTytCIkgEiVjSOM4eSCLaCLniaEakJBjK/swQiXSVyRTgHokIEvAGT95ql64X/AoAAAAASUVORK5CYII=", lists: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAACYElEQVR4nO2ZQUhUQRjHf4EY2UlM8mJEJ8UgrQRBAqEOdgkMhIIOJWTq1UOHLkGXUHENLNoMyTqpBHotCInAix08diitQ6BICkWgBhMD38IwvKfy3pvZfev7wx+WYfb7vh87882+eZDp8KgKuAu8BCaAHuAYKVMTsAIoy1+BRlKi48BqAETB3+TXKnn1G0XvAs+BF8A/Y/weKdBro+BxY/yZMT5FiekUcMHwJWtZ5Yy5T4zxVZlrflfHKorqrOUS5G1gCBiRz3vN1bF0TOe6DowBeelKDfsUFsUNEjsvuXTORJW3EnY6BOm0xnSzSETNAQl9gijgXBIgd0JAaoHHCbs2BETXEFt9AYEHcKeBgHy6Bicg2r8cWfkG8em+DKRIIGtAF7CQNpBNYN2AOAtUAh99gPwEhmO02PdGrFvACeCdnOiVwJyvpTUZM167EWtZQNgDQrlcWlsx2uuOFWtZ4ObLabOrDKTEQDaAm8CntIH8lhZcgGgGKoAPPkB0vx+N0X4XrPZ7Us6NAsS0r6WlL9viqM2I9RmolvEwCKdL64dctkXxXyvWEnARmC2nza4ykAMoA2F/DwbkOwq89QGyIa8K8hG9aMTqAGqAXvFtyfnQB4guJo5aLRDzumnTJ4iSdx9R2+8fC0T/fT8jPu0bJCm/Aa5YvioHZapAyqZrqXIB2Q7YQytpBOkOyfnUB8gXuZ/tjegpq2vVG2dMzmfXmpXTN6quldI5ohLy5ZCcj1yA9DgE0c/m9y0/AL5b83QNsXXeIchB3UJCelVEiEkS1BHghjyvz3jyhOTUuTORNv0H4TlEgI7TLdsAAAAASUVORK5CYII=", stats: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAACGUlEQVR4nO2au0oDQRSGP1sbFS+FWHm/vIWlEUTtBQUtRfHeKmppKb6EDxDRR7CSeCm8FFbeW41GBo9wGBN3Yza7szI/DGxxMvt/mZ2Z7PwBr/RqABgGpoCZKrcpuVd/VOYbgE3gGigk1K7FQ/1fIcaBhwQBClYzXsbKhVgAPqyO8sAJcAgcVLkdyr3ylgfjab6ckdAQj8Ai0Ej8agSWgScLZjTMnNCP0xnQTvLqAM6Vr/ugObNpjYQLEN/qBJ6Vvw1KqAa4UYXmcXJNK8rf1W/7xHfRW0JzIkjN1gLQV6woowrMiuGqcsrnULGCSVVglj9XdaR8Gs8/NK0KshHdtBs4ldXPXEehrPJpPMcCsq36NNepBdlRfZrrKJT1IBXIg6QZZALYBwbTDNKkduzbNIN0qbrXgD49SCXyIHGBtAKz8tM/1SDH6i2yNs0gr6rWmPAgIg+CB/mSBykhD4IH+dKLqm0j3OHD1i91baruhRhBluQgeTegrkcO1HIBI2e0J32aSKMikH9zQJf5L0emA6ogL6+frqklzCF2jRV6mqTINa0pf5dhg54nSYpcUZe1WpYMepA4S0dv55IUuQBxoXzdAXVBHxqzwlATd61KyBK3muVx0iPxDoyE7WC+RDydk+Wv2vH0kdzLjqcNxFy538aobFAFR9pdOSNRbM5sSPCYFMAlsB5mToRVn2yacf2pJgP0RmXei5j1CUOUeCaTi2zmAAAAAElFTkSuQmCC" };
// settings has no uploaded icon: a bold outlined gear in the same weight, used through the same mask
NAV_IMG.settings = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.3" stroke-linejoin="round"><path d="M10.3 4.3c.4-1.8 3-1.8 3.4 0a1.7 1.7 0 0 0 2.6 1.1c1.5-.9 3.3.8 2.4 2.4a1.7 1.7 0 0 0 1 2.5c1.8.4 1.8 3 0 3.4a1.7 1.7 0 0 0-1 2.6c.9 1.5-.9 3.3-2.4 2.4a1.7 1.7 0 0 0-2.6 1c-.4 1.8-3 1.8-3.4 0a1.7 1.7 0 0 0-2.6-1c-1.5.9-3.3-.9-2.4-2.4a1.7 1.7 0 0 0-1-2.6c-1.8-.4-1.8-3 0-3.4a1.7 1.7 0 0 0 1-2.5c-.9-1.6.9-3.3 2.4-2.4 1 .6 2.3.1 2.6-1.1z"/><circle cx="12" cy="12" r="3"/></svg>');
const ICON = (k, w) => sv(P[k] || P.other, w);
// the user's own category icons (transparent PNGs), drawn through a mask in the stats' category progress
const CAT_IMG = { other: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAAA5UlEQVR4nO3UMW7CQBSE4b+BVOC0gUORcAxMuCXESBClAcM1IH2ijYaVI7IRnddiPulVnnnF2mswMzMzMzMzuwsPwCtQAZ+aN2AO9DvQ/zEGPoCvxLwDI/Ltx5O4LNkBE2CgeQZqPdsmTqbtfrRQcA8UXCsay8oM+9FaoXASKS/KhG82t350Vii8ypShMqcM+9HphkXFP4va7keVQuFipUyVWWXYj+YK1YnL9ggclZll2I/6+k+H4EEXa6iZNpZsgF6G/V9GjWV/TVjylHH/6mRKfYdnzVKvs9eBvpmZmZmZmRkd9w1Ms7n+qE9GlAAAAABJRU5ErkJggg==", study: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAPoSURBVGhD7ZlLqBxFFIavQY0bEQnE18IHUYQoxoUSSVAQQReuBN2I7nQhCOJGjVnEZKFG0EgERcGFoIJPNLpy4SO+lqIivoWgLowaF+ILUb9vcs/QOdUzXbfnziUj88MHt05X/6eqp093dd2Fueaaq1Vvw1/wM3wNH8H7sAd2wU2wEY6BSaWHXnrqbQ5zmdPcjsGx7IVq/QP/VvA3ONnb4Gyo1WlwIzjYP6DNu41qxQS8OifDOXAxXAV3wDPwJeSJfgwePxGyjHnMPs1z9PgC9PS4OcxlTnOvhuhbrRjYEYPWaB0H18BT8AtEIn/y5+EKuByeW4zF8QPwJFwNenQpzhupdyA6NemaQFNHgwN+FpqDDYx5zD5HwVKUveSQmmjrIDGBR+Fd8KrtgItgnOJ2CZ8ti7EabQOL+LFB66CaY2oyVA7kW8inQfQR79kaRf8sf60r4RHYB82r+RV4jjlD2afwzYE8gWNhM1wPXqHLIMv4Q2DxhbLvetgNP0IcE2/h0FrwFzZnKPvkdhGoLeKm9oPnOLhQ9o0+8gFshfOhK0/2ye0i0GcC6+BeuHnQOqjs67GdcN6gVa/sk9tFIE/AIn4Pnoa7wUfnqdClIlGFxhVxqPDNga4iDl6HcYp+WT5GfZxuGLQO1dSKeBNcC16hV+AHeBVCtUX8IHiu8W8ga2aK2MWaF6RG2Se3i8A0i/g+aLt1xin75HYRyBOwoHxWPw63gwuuE6BLRaIKrVgRfwJdir5Zq+BSeBhuMdDQ1Ir4ErgBvAVegpy4togfgO8gjn0OTc1MEbue2g5+3HQp++R2EZh2EV8waNUr++R2EcgTWMk3cZuyT+GbAzVFLH3fxEtV9il8c6CtiJfjTdxX2afwzYFpFXFfZZ/CNwemVcR9lX0K3xzoM4E2FYl6KvsUvjnwv5nAn/A9uBn1JrwIvkn9Nj4XjoRxKhK1SA8L/zq4H14Ac7laNbdjyD6Fbw68BREbx+9gslvhDMiKfln29Zw34Ddoeo7CMYUiNlQRQH41HQ+ng2uYC8GdtLvAnbbPwL3ROFc+hDvBLUHV9D0JPGaf5jl6fAp6+ig2h29qc5rbMeSNsKbvQEWgUpqb8AlwuzB8HNRrjbb7ns3dul/BjV03eGuW5VnhM1QR6KH4znVPdNTWYuyXdtVOl8JzqCIwoWJr0RoRtxa9hZZLIyfg7tvhLrfeR05guXCtvwZC/u3/E9r6TsJQPm/bOkzCy+DT6BRw8dfWZxL8qhvKNX5bp77Ei7ArNgmOeSi3uw18C22dDye88veAY56KzoSfICd2me2xmdBZ4JrG/5uJb9mZGfxcc82OFhb+AwZm2mcaY86eAAAAAElFTkSuQmCC", work: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAABXklEQVR4nO2XQUrDYBBG30IDegAVdNE76Mb2Iq5EELyAXqG26mHqQi+g6NYD6EIxtTcQBGEkMJEUNI2ayBedBx+kJdPMy5+UfyD4+ywDB8A58Ag8e7LjM2AfWEKYReAEeAFsRrJzjr1GihXgxpt8BUbAFtABFjwd/+7UzzGvyVZQgnng2hu7BdYr1GwAd15zBcwhwJ43dA+sfqFuDXjw2l0EuPRmtr9Ru+O1F3U0kgBHwFOFl1QtY2DgDgwFGvppDnGr7MMm7aNbWJl3q7Zief8hIoKFiBgWImJYiIhhISKGhYgYFiL/RSQpmTinJjp1kWHVia4pkW5NP1w2cU5NdDXQ+0ik7nxGY9czz6SFIpMm35FxyaOaPwppjdezpkQGFe5kvw0iicvkK1NM6hKt+Pv9bSxExLAQEcNCRAwLETEsRMSwvP+y3ao6veJuuspuVT39WbtV9aQN7KYD6uAN9AzvdVhKsYsAAAAASUVORK5CYII=", shopping: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFBUlEQVR4nO2bW4hVVRjHfylNSD7YPbUeaqSIIDMp6GKXByuaSnvMwoJ6CrILpVYiNPMSZD1EF8oMMqhsqKB0xIdByrILPnWnqIcYFCOrOZldtJn44L9jszvnzNlr9pn1bVs/WDBn77XX+a//rG+v64FEIpFIJBKJROK/nAIMAg1gHPgTGAHeAdYA82IL9G7ePhnXKh0CXgXm4osTlaIyKJPelkGWNuva58B64IA+/whcgw/MuE+VopqYhW2+dZ2qaz/r82zgjVx4L4ncijLzsgiJauKoRFgoFw38pZB3QNd/A86M1Iry5mXPRjXxdQnYLBMtbdE1C+8iz+veB0yOkFZUNC9rvVFNPEPvtmLHsa9F7ztTPbTluSrwO0NaUTujopto779NCudRtbx2Q5d7JPbNgO8KaUWdGBTdxDKcBIzJ7CNLPBfSisoYUysTv5DQ8zrMH9KKzg4wpDYmviKRt3SQN7QV/R1oRC1MfEgC13WhMkUTrSWWxcr4zLOJ10vctjZ5TgA+Ub4vgZNLlF981gbzZamijK5xWm6e/D2wCxgCNgKPAw/kWpENky4Bjin5HVWEotuWeERuFlM2/aR59nuag5vpjwB3AcuB64CFwBylw7Yl7pSom4HztdBgBtwrQzYAbynf14GG23Bpf+7zN8AzQD+wAlgGLAbmy+yeOrXEZyXIKtIpParofFV8mZ7vlzG2aPGuhkk/yMCypo/qH7ZT/8AX9A+1dDBn4lnA0UTkTol5LnftfWBHhd8xTa3FeuLLgN1qkWuBJ4CXgWGFqN37K8BwW647nQhc3mRhYYdaULfopPxZmuNfpNHCbcCD6tw2qrPbJcNN/x4icawE7FdLqRu3S/9rMUWMSERvk3tVh/Nkyy/mfzHgHV45WyViaZN7HsK5Xf7vpP1cIvKoRNjuXZ2Ym1t1nx5TyHIJsfXEdsQK51bXb5RuW32PygIJsXFbO2KFc6vrT0v3aiJzlAanNieeQX3IZiU21HGzuLpgkmFVFROVf5xmOAfaTP2mlE0y0N6Hkwmrqpio/CXSux0nrJEg65HrwGPS+zBOWCpBWysY3FZNs/I/ll5bzHBBrwSNVDC4rZpi+TPV6R3U324WVxsy0V7QnlksnR/hjA8lzFZoMmKFc7ty+jvcDJty1kuYrRFmxArnduVsl84qT5hVwgoJs1Vqr/ToZNmYx1fNFTLQltGb0e1w7iT/xdJosxB3HC9xDXUqRbodzp3kXy2NNg92yR4JtD1jjwxJn63EuGSbBNo+xFSEZ5lyZmnrYczhYfl/WScD7dzMVIRnmXJWTvCOdsGtEmkntzxxpQ7Hm7ZrcczCgF6ubHh2GrY2TbtAw6psM/0pnDNDC6vjztIhnUqoxdbrVw4MG1fIfqtTE+dQIwZVgZtiC6kra2WghUwigBu8bBfWlXky0E6tJgKYljsQWfZIb6Kw57Aou5AoxwYZeEfJ5xLi7hosrrrmQhm4O/bJp7oyXafpx7WJkwjgav1My9bfXtJCgx1ESpTAzsr87mBeXEy1ohd4Ur/bCPnNx//ewIxFEv8HcJ9+bmXpfl0LGTde2oUy3TKkCllFWy23bwk84F5lmW7ZqwrNbrKyPEf39joo0y2NQmXzG0JZZRsOynTLsCpk76ciq3Rv2EGZbunLvfBX5n4LvCq3Y9bnoEzXDLQZWgw4KtM1fQqrX5WGK2gl3SgzkUgkEolEgsOAfwC+fM+5ir9kDAAAAABJRU5ErkJggg==", home: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAACXBIWXMAAAsTAAALEwEAmpwYAAAEd0lEQVR4nNWaa4hVVRTHf9f0apROJhQZFUUR9in7kDYDlQVh9jKLTKJIJYh8FBgkkRXaOEUvwqwQigr6UPT6In1QiiAfWT4rHVPCyIlKpBwzLWfmxJL/htXlnNu5c8+558wfNnP3Pvv1P3utvR5noHGMBBYAG4E/VTYA84EqQwRnA9uAKKFsAcZTcox0JL4DbgFGq0wHdunZ5rKfzEJtdCfQFvO8zZGZR4nxpTZpJ5GEW9XHdKa0OKxNmiglYYz69FJi9KYg0jYUiGzUJk2xkzBDfdZTYszXJnclKPtpwG71eYASoyo7YRvtlmKPUZnhSHwNjChig8OBLmA/8BvwXB07MN6RiStG4iwKwiMxG3q7Tv+q7MR63WRW1kmcCjmJgO1OiSfKd7L6dfwXFwErgR+AfxJO5BfgA+BKCsAObcIW/8JtqtuJ2N3AkToiVVsGgGeASiuJPK7FNznrHcpi4AagT5tbBVySIEIn6dSWAkc1/qFWEjkV+EkLPwp85oiYmB1wpNJiusb88T8GNHPcpoV/B84F3q05mU8HISbrNNbmbik+cTfWMOBFR2TZIOZ7WGNX0GJc6GT7GrU9CPSr7SURTIvJGreVAvCkFt+tQAqJRiD4PjAq5VwjdNP1J7g0uWIUsDdGud9wYrZWbkkafK4xUykAU7W4vc3LgKuB4zXKvy0hNp8tF/4K1Zc3oWOZ4K06xi6Es/uACQk2yS4KZIMiXemF4GQp90E5k485Iqc7D8Ced7hxU1w2xTBWOnKkTAmJSAVdBMHWHAPucC/gmDZv8YnhG/WbRAmJBJfkZbX1uWAqnNaNqr+m+iJKSgRnawacrQkK/qxzOK3+ISUnYrjHufbd+vvViSdwvuq/ttobHgwRw7XAIdevzxnC4JRezBAgguyOv6qnnWiF91SfS/OoKtb5GehRmF7NmojvF2nBoEeRPIRm8XSMbTO9zJWI5cIM7RmmUns0V7tsWKS23IgclWtzKXCf2taQHZEOR8SMdm5EXo0RAYtNzpE/l+YGW64otdO1dcXM29kskXpt5km/Ijcm5I0HFP7a79XAmSkT572urSoyPTqJziyUPW0bygeEZ/3OttxcZ81OkXmKDNEskZXOYF6gEwl9V+nqbgmaJXKTROu4jOf9MbL+LbBEN9LwshJBIhJJT/r0+3WF2HtqSB1WWvZN4AklM+Yp5jGf7mPFRh1FEBlWI1IfyYtGt1i7bqoNMVFpUrmzCCIoTgl5gZl1+o0GLpdDukTe9AqRDGvY7UVRRAzPO1vTCG53JzUoElkTuUp9DiiqRG96E3BGniSyJlLR93r/TT4k0H9U7riSB4msiRhmuVMZJ91Z68bbf1e8oOx+ZiTyIFJxmf/VutEqwBwXZfqSCQnD35ow+DVVt0htm2VS0uA899ninRqfqSsPEkgRIxmmU1y2Pa7N5D0tprivYTuBu4B7sxYnj2kxxz3gMii+7foG556s749RXuJUCyNjb/svfXu0uMI2bW3mUlhE2CiJADOAptjfKyhrKF/8L+dFIAVKA4DuAAAAAElFTkSuQmCC", exercise: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAADzElEQVR4nO2ZWYhOYRjHf2MbewYXZiRZUiIp+5I1olFcIULi0oWEkSQaGUSSiAtSFCIXCBeWmAvK0qCIcmFfLzAj+xw99T/1djrfmW87Zz7Mv07f973Pu/yf9zzvs7wfNKEJ/xxmAJeAOqBW38vjXrQFMBKoAM4DH4H3wDagQwbzbAK8FE9lnIRrIxZ+AoxNc+c94BuwEijVs1JtXj7ehBHfAnwKIfoQ2AfMBboBg4Bbkv0CtgLFEXNfVl8jHMRqycyccsKWCMJhaKlX/1Nj7kqxMHxWH9v1IMoksz454Y0mMvMJolTKmFI39N3HCOCRYyK2o80aQ4HXmmh0gPDDEJOyXZ/pjG0L7AHqJb8G9HLkl9S+KmTdinyZUFXEYa3VgV4D7FTbV2BiYI5pwEtnRxervTzwhsr0rM7nIW4ObAZeAO9EuEImZQfcxW6H5NCArDNw3FF+h9ork3Kj6cBs/IgWt5jQP6TPfMcFL1dbuUylNslARoQXOiOCz4GeIX0mAb+B70AfChBtgKtS4mSKPgckP0GBoqO81awU8jLlPuahxuSyUHXEIYp6bFwQg4EPKSJrGDZorutAkdNerAD6So95wlb5VsB8etBb3ZRsY5oKtBNBGzPbIX8uZD1TIlYs00LPgPYZjFviJIAdHfJvgSEyL09xJDaUKp32Imzex2TFCyPrv7l7jtfyyQ+UfKjaLA7FhqNa5HQD/booPngKiH4gnOqYipEfoPaB+u0pmMaCKVqgLoXPd3EwYNf2Jnwck/mFkT8XlZZX5+B1WgOPJbf0Igrj5TK/Aov06ensBJE2+UwUCHod5G1Mdl8ROBXMBT5Q3/VOSlGvDHZatuRzQT9ljPVplI/rnIKoOGQDrNobpgObCHnDRS1kKUEU+spcTNEJAVmRbD/4tmMnP8/JOM2zROGs+h5KIW+hIPVKvr4qbvKdnCrNL0yiUKO+a+MiVJ2B1zHsdQ61m7805Ga/AL1JUIEwrzNcefwPx1+ng8Oa8wKNCAv5t7NMrLo6EXgujYTlIvBUWWSmWKrxb4ASEkZ352bOrgOzQZFTpe0iYZzQwqdynMdu6DwVPYlhunMH1CPHuey+yI8fiRXnT7ToioCsUh4pm2puR1IK+Hf3NSGXWNkoYKazPaq+jSNZM5Kj+MtQBFzRru0PHMKncaYF+cJCp7wrce42/fNgfyMVLEqcnHyBc+fp3xbc0eEuWOwU0ctOsrbViaK5utLY4f8j4ydrc1SMWAI3jr8Ar6XAWBGuiyi+CxJVIf67obKxoNBcNv9BIX9zSBBrwn+NPymtqBdLlKy+AAAAAElFTkSuQmCC", hygiene: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAACXBIWXMAAAsTAAALEwEAmpwYAAAGDUlEQVR4nO2bC4gWVRTH/67t6pZs2649xEqUsog0lLKSKDJKMiSEouhdFBSYJQRFhWVPqaAnvbHMJcztQS0lSJK1hoWaGdGL1FLXHtJqfbvparsbB/4XLsM3M3f2O3e+md35wcB35t45535n5t6599wzQEFBQUFBQUFBQU4ZBqAmTYOfA+jPyNHu0N5WAG0R8kbq+g9AJ4AOAC0AjoAn+jN2xNFGp4XJX4boXQFPuDbcN1rtGEM9XQAOA3Ai5R52b3UGmwPL6eqhPBIeyJsDW2PGwNYyuvZQlicSQ92BbTFjYFsZXb9Rlu6tzgEqb0t4l7XlfrZFg6ADt1KeAA8Y5e8mvMvasrThF/hx4M+Uj4cHVlP5DFSPc9mGTz2NgV4d+DqV34DqcR3b8IanMXAz5ePggYVUvhDV43624YE8joHXU/kSVI/FbMONeXTgDCpfjeqxim0439MYuJ3yOHhggvIbcCCYQX6ipzHwd5/zwFpGLg4AOAjpU8OlVh+AeiWdQQd2Um6CJ7w+4jGMpW1ZLcCTA7soj4In2mngHKTPdNqWMBQ8jYEmmDACnmihgWuRPpfT9nLH+q5joAwJYAirj4eXcJbwEI0uSHhdA7v9CB7jeC4Jd9L249BhlBUPFA6m3A2P3EQjix3q1vNP/xARVf6RdVxeCs/zmrnQ4ejAmHoU5T/gkQtoZFVMvdEAvrIcJXd5G9/ivfzdbZWvB9Aco/ND1p2t9F/OoL4NlE+nvA4emUgjm2PqrWA9efrOAzCc500XBs/JDfmpTJisHN+y3mTocA31vUX5SsrL4JGRHGR7LKcEMXfyL8cJ6Xhr+nBqRL0S6xwKHZ6hvnspP0f5bnhmJw3JGFKOBSx/IYHOF3nNPSHlzSzfDT02BaZk31OWru2VtTR0Vkj5Syy/NYHOeTFOn8py+dMajGdPKrFXmWXqnjRWWctoTMaMcjzGcpnyuPIor1kUUj6H5R9Ah7uoryVE9sqimO42i+VbuX6Oow7Ar7xmZkid21n+LCpnGKdPou+iMrJ3bqGxlyMW/d+EzNmkK04J6b6bIlYAT7LOHYrbAtv4IjTy9ogXoyoX0uDKiDqXWdMd2ylLAwFZcfYW1r00Qt87DnWSbk1IdFt4LSB75yRrFRGG3MkdrHeydX5DYKJ6iuPdX8960ypsex3f5GbjqJbTLZFPQEocQoN7YxbdJvAgXd6wK7BUus1xk2gX6x2pFFX/mvI0a8KfKn86RG7NDpp0P9NdTUDWOP591pH9lrgb9q9ClMS8bZ+mPJ/yK0iZdQ6TzrFc9+5l5tNka+07iV1GnLkPwOEVDhmuLKeuqwNTMrnZqdJKwxKjg0M33scnyDiw2womvKrw0nLF5ASeSfmLgJwaT9CwhKKikHXr23wSe/kEtPK3mRjHxQVvVuxmHdR1DOUdATk15iZc7zZwLLODmU0JVylm0V8JpcCeh0mYcpnwqzKbhj9KwdabtHWVgi7jMLPeDe6JpMYkGv4uBVtraOtsBV1Bh1XNgQ3Wy8DbBkxgnDp2MDnQ3oSOmoJAYeXQq7iZnykHbqTx0zza0E4nyZQD36PxSzKSUJk7Bz6lGGLSSKjMnQPnKwY5w7iPNh4cjA6coxxmr0ZCZVUdOJXGJfqchYTK3DmwicZLVmqG5nchjVYc0CWhMncOhLX3IZvU2t+FLKHutYqT9cw5cIqVNSq7cdpr7W7lbzYy50A7yrvTIUHIhWbrm7Ukm/O5dWANgE/YEJlcV4qJEq/x8El+Jh0I5sl0KmSvXkwdXZ6+FsqsA+10sdIA//xo6zMDiUJjqDkw2P2GD3Cf5WOPIbLMO7CRKRP9fLm4cgWv+Vsp7pdbB4KrBpnW7HcMdY2xsgN8fwmaCweCG9f9CY+VKUS3c+PAem6ouzpvPzfifRN0WB9l3zdOZQsx6luNf5AOuXkChcKBFVIqHFgZu9k4mdqE0cg6sopJg1yNge3WdxflUidqmWctdT5LqU0mN2a69fWnnMskM607HHX0RSSXa2PybOzjEWSYWUwpM9/h2kcPyyR9LS3q6MQOZjw8zHMFBQUFBQUFBRgi/A+D+hfk962qXgAAAABJRU5ErkJggg==" };
const catIcon = (k) => CAT_IMG[k] ? `<i class="cimg" style="--m:url('${CAT_IMG[k]}')" aria-hidden="true"></i>` : ICON(k);

const PAW = '<svg class="paw" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><ellipse cx="12" cy="16" rx="5" ry="4.2"/><ellipse cx="5.4" cy="10.2" rx="2.1" ry="2.7"/><ellipse cx="9.4" cy="5.9" rx="2.1" ry="2.8"/><ellipse cx="14.6" cy="5.9" rx="2.1" ry="2.8"/><ellipse cx="18.6" cy="10.2" rx="2.1" ry="2.7"/></svg>';
const CRESCENT = '<svg class="crescent" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3a9 9 0 1 0 6 15A7.5 7.5 0 0 1 15 3z" fill="currentColor"/></svg>';
const CRESCENT_BADGE = '<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M34 3 A24 24 0 1 0 49 37 A20 20 0 0 1 34 3z" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
const CHECK_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="#f3eef5" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3 3 7-7"/></svg>';
const X_SVG = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
const MOON_SM = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3a9 9 0 1 0 6 15A7.5 7.5 0 0 1 15 3z" fill="currentColor"/></svg>';
const CHEV = sv('<path d="M6 3l5 5-5 5"/>', 2).replace('viewBox="0 0 24 24"', 'viewBox="0 0 16 16"');
// divider under the page title: a little cat face — nose, whiskers, mouth and two fangs (replaced the bat)
const BATS = '<div class="bats" aria-hidden="true"><svg viewBox="0 0 70 22" style="width:44px;height:14px;opacity:.65"><path d="M31 1.2 Q35 0 39 1.2 Q37.4 5 35 6.2 Q32.6 5 31 1.2 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/><path d="M35 6 V7.6 M22 7.6 Q28.5 14 35 7.6 Q41.5 14 48 7.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 6.5 Q14 4.6 9.5 5 M19 9.5 Q14 9.2 9 10 M19.5 12.4 Q15 13.6 10.5 15.4 M51 6.5 Q56 4.6 60.5 5 M51 9.5 Q56 9.2 61 10 M50.5 12.4 Q55 13.6 59.5 15.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M26.2 11 L28.6 19 L31.2 11.8 Z M38.8 11.8 L41.4 19 L43.8 11 Z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg></div>';
const MOONBIG = '<svg class="moonbig" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2d8"/><stop offset=".6" stop-color="#e9b2aa"/><stop offset="1" stop-color="#c98a90"/></linearGradient></defs><path d="M62 8 A44 44 0 1 0 92 70 A36 36 0 0 1 62 8z" fill="url(#mg)"/><circle cx="30" cy="62" r="4" fill="rgba(160,90,100,.18)"/><circle cx="42" cy="80" r="2.5" fill="rgba(160,90,100,.18)"/><circle cx="22" cy="40" r="3" fill="rgba(160,90,100,.14)"/></svg>';
const PERCH = '<svg class="perch" viewBox="0 0 30 24" aria-hidden="true" fill="currentColor"><path d="M6 24 C5 16 7 11 9 9 L8 2 L12 6 C14 5.4 16 5.4 18 6 L22 2 L21 9 C23 11 25 16 24 24 Z"/><path d="M24 22 C28 22 29 18 27 15" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* ---------- state ---------- */
const $ = (id) => document.getElementById(id);
const state = {
  lang: "fa", mode: "loading", sync: "loading",
  route: { name: "home" }, prev: [{ name: "home" }], filter: "all",
  tasks: [], log: {}, lists: [], events: [], hist: {}, keep: {}, settings: {}, water: {}, steps: {},
  calMonth: null, calSel: null, modal: false, uploading: false, remindId: null
};
let toastTimer = null, toastUndo = null, toastExpire = null, moonSeq = 0, assetsNs = null, refocus = null;
const snooze = {};

function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
// English is the default; a saved choice wins
state.lang = T[lsGet("todo.lang")] ? lsGet("todo.lang") : "en";

const L = () => T[state.lang];
const num = (n) => Number(n).toLocaleString(L().numLocale);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const pad = (n) => String(n).padStart(2, "0");
const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dayKey(new Date());
const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dayKey(d); };
const diffDays = (a, b) => Math.round((parseKey(b) - parseKey(a)) / 86400000);
const wdOf = (k) => (parseKey(k).getDay() + 1) % 7; // Saturday = 0
const pctOf = (a, b) => b ? Math.round(a / b * 100) : 0;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* the calendar is the user's choice, independent of the language: Solar Hijri, Lunar Hijri or Gregorian */
const CALS = ["persian", "islamic-umalqura", "gregory"];
function calId() { const c = state.settings && state.settings.cal; return CALS.includes(c) ? c : (state.lang === "fa" ? "persian" : "gregory"); }
const calLocale = (cal = calId()) => `${L().locale.split("-u-")[0]}-u-ca-${cal}`;
const fmt = (k, o, cal) => new Intl.DateTimeFormat(calLocale(cal), o).format(parseKey(k));
const fmtTime = (t) => { const [h, m] = t.split(":").map(Number); return new Intl.DateTimeFormat(L().numLocale, { hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, h, m)); };
const nowHM = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

/* ---------- task rules ---------- */
const isRep = (x) => x.repeat && x.repeat.length > 0;
const created = (x) => dayKey(new Date(x.created || Date.now()));
function dueOn(x, k) { return isRep(x) ? x.repeat.includes(wdOf(k)) && k >= created(x) : x.due === k; }
function doneOn(x, k) { return isRep(x) ? !!(x.doneOn && x.doneOn[k]) : !!x.done; }
const isDone = (x) => doneOn(x, today());
const curTask = () => state.tasks.find(x => x.id === state.route.id);

function todayCounts() {
  const t = today(), rep = state.tasks.filter(x => isRep(x) && dueOn(x, t));
  return { done: rep.filter(x => doneOn(x, t)).length, total: rep.length };
}
function logToday() {
  const t = today();
  state.log[t] = todayCounts();
  const cut = addDays(t, -400), cut60 = addDays(t, -60);
  Object.keys(state.log).forEach(k => { if (k < cut) delete state.log[k]; });
  Object.keys(state.hist).forEach(k => { if (k < cut) delete state.hist[k]; });
  Object.keys(state.water).forEach(k => { if (k < cut60) delete state.water[k]; });
  Object.keys(state.steps).forEach(k => { if (k < cut) delete state.steps[k]; });
  state.tasks.forEach(x => { if (x.doneOn) Object.keys(x.doneOn).forEach(k => { if (k < cut60) delete x.doneOn[k]; }); });
}
function histAdd(k, cat, n) {
  const h = state.hist[k] || (state.hist[k] = {});
  h[cat] = Math.max(0, (h[cat] || 0) + n);
  if (!h[cat]) delete h[cat];
  if (!Object.keys(h).length) delete state.hist[k];
}
function normTask(x) {
  const y = { ...x };
  if (!Array.isArray(y.repeat)) y.repeat = y.daily ? ALL_DAYS.slice() : [];
  if (!y.doneOn) y.doneOn = y.lastDone ? { [y.lastDone]: true } : {};
  delete y.daily; delete y.lastDone; delete y.prevDone;
  y.sub = Array.isArray(y.sub) ? y.sub.map(s => ({ ...s })) : [];
  y.files = Array.isArray(y.files) ? y.files.map(f => ({ ...f })) : [];
  y.note = y.note || ""; y.flag = !!y.flag; y.remind = y.remind !== false;
  y.due = y.due || null; y.time = y.time || null; y.done = !!y.done;
  y.doneOn = { ...y.doneOn };
  return y;
}

/* ---------- small builders ---------- */
function bar(p) { return `<div class="bar"><div class="tr"><i style="width:${p}%"></i></div>${PAW}<span class="pct">${num(p)}${L().pct}</span></div>`; }
function band(title, extra = "", icon = CRESCENT, perch = false) {
  // .xcap / .xlights: snow and fairy lights, shown only in the Christmas season
  return `<div class="band"><span class="xcap" aria-hidden="true"></span><span class="xlights" aria-hidden="true"></span>${icon}<h2>${title}</h2>${extra}${perch ? PERCH : ""}</div>`;
}
function bandAct(act, label, data = "") { return `<button type="button" class="act" data-act="${act}" ${data}><span>${esc(label)}</span>${CHEV}</button>`; }
function tile(lb, big, sm, p) { return `<div class="tile parch"><div class="lb">${esc(lb)}</div><div class="big">${esc(big)}</div><div class="sm">${esc(sm)}</div>${bar(p)}</div>`; }
function moon(r, known) {
  const id = "mk" + (++moonSeq), R = 12, sx = 17 - r * 2 * R;
  return `<svg viewBox="0 0 34 34" aria-hidden="true"><defs><mask id="${id}"><circle cx="17" cy="17" r="${R}" fill="#fff"/><circle cx="${sx.toFixed(1)}" cy="17" r="${R}" fill="#000"/></mask></defs>
    <circle cx="17" cy="17" r="${R}" fill="${known ? "#1f5f63" : "rgba(31,95,99,.2)"}"/>
    <circle cx="17" cy="17" r="${R}" fill="#f3d9d0" mask="url(#${id})"/>
    <circle cx="17" cy="17" r="${R}" fill="none" stroke="rgba(13,43,54,.55)" stroke-width="1.2"/></svg>`;
}
function repLabel(x) {
  const l = L();
  return x.repeat.length === 7 ? l.dailyTag : x.repeat.slice().sort().map(i => l.weekShort[i]).join(l.sep);
}
function dateLabel(k) {
  const t = today();
  if (k === addDays(t, 1)) return L().tomorrow;
  if (k === t) return L().todayTitle;
  return fmt(k, { day: "numeric", month: "short" });
}
// one task row: check, colored dot, title with a details line, category, flag, delete
function rowHtml(x, o = {}) {
  const l = L(), k = o.k || today(), done = doneOn(x, k), t = today();
  const meta = [];
  if (o.showDate && x.due && !isRep(x)) meta.push(`<span class="${!done && x.due < t ? "late" : ""}">${ICON("cal")}${esc(dateLabel(x.due))}</span>`);
  if (x.time) meta.push(`<span>${ICON("clock")}${esc(fmtTime(x.time))}</span>`);
  if (isRep(x)) meta.push(`<span>${ICON("repeat")}${esc(repLabel(x))}</span>`);
  if (x.sub.length) meta.push(`<span>${ICON("subs")}${num(x.sub.filter(s => s.done).length)}/${num(x.sub.length)}</span>`);
  if (x.files.length) meta.push(`<span>${ICON("clip")}${num(x.files.length)}</span>`);
  if (x.note) meta.push(`<span>${ICON("note")}</span>`);
  const canCheck = !(isRep(x) && k !== t);
  return `<li class="${done ? "done" : ""}${state.justDone === x.id ? " arrived" : ""}" data-row="${x.id}" style="--c:var(--c-${x.cat})">
    ${o.noCheck ? "" : `<button type="button" class="check" data-act="toggle" data-id="${x.id}" aria-pressed="${done}" aria-label="${esc(l.toggle + ": " + x.text)}" ${canCheck ? "" : "disabled"}>${CHECK_SVG}</button>`}
    <span class="dot"></span>
    <button type="button" class="trow" data-act="open" data-id="${x.id}" aria-label="${esc(l.open + ": " + x.text)}"><span class="text"><span class="tx">${esc(x.text)}</span></span>${meta.length ? `<span class="meta">${meta.join("")}</span>` : ""}</button>
    ${o.noCat ? "" : `<span class="catname">${esc(l.cats[x.cat])}</span>`}
    ${x.flag ? `<span class="flag">${ICON("flag", 2)}</span>` : ""}
    ${o.noDel ? "" : `<button type="button" class="del" data-act="delTask" data-id="${x.id}" aria-label="${esc(l.del + ": " + x.text)}">${X_SVG}</button>`}
  </li>`;
}
const byTime = (a, b) => (isDone(a) - isDone(b)) || ((a.time || "99") < (b.time || "99") ? -1 : (a.time || "99") > (b.time || "99") ? 1 : 0) || (b.flag - a.flag) || (a.created - b.created);

/* ---------- page header ---------- */
function header(title, home) {
  const l = L();
  return `<header>
    <div>
      <div class="brand">${MOON_SM.replace("<svg", '<svg width="14" height="14"')}<span class="logo" dir="ltr">todo<b>moon</b></span></div>
      <h1 class="${home ? "" : "ptitle"}">${esc(title)}<span class="spark" aria-hidden="true">✦</span></h1>
      ${home ? `<div class="sub">${esc(l.sub)}</div>` : ""}
    </div>
    ${MOONBIG}
  </header>${BATS}`;
}
// page footer: no save-status line any more; only shows something if a page passes extra content
const foot = (extra = "") => extra ? `<div class="foot">${extra}</div>` : "";

/* ---------- pages ---------- */
const VIEWS = {};

VIEWS.home = () => {
  const l = L(), t = today(), c = todayCounts();
  const open = state.tasks.filter(x => !isDone(x)).length;
  const doneToday = Object.values(state.hist[t] || {}).reduce((a, b) => a + b, 0);
  let full = 0;
  for (let i = 0; i < 7; i++) { const k = addDays(t, -i), e = i === 0 ? c : state.log[k]; if (e && e.total && e.done >= e.total) full++; }
  let h = header(l.greet(new Date().getHours()), true);
  h += `<section class="stats nopct">${[
    tile(l.stats.open[0], num(open), l.stats.open[1](), pctOf(state.tasks.length - open, state.tasks.length)),
    tile(l.stats.done[0], num(doneToday), l.stats.done[1](), pctOf(doneToday, doneToday + open)),
    tile(l.stats.daily[0], num(c.done), l.stats.daily[1](num(c.total)), pctOf(c.done, c.total)),
    tile(l.stats.week[0], num(full), l.stats.week[1](), pctOf(full, 7))].join("")}</section>`;

  // today
  const todays = state.tasks.filter(x => dueOn(x, t) || (!isRep(x) && !x.done && x.due && x.due < t)).sort(byTime);
  h += `<section class="sec">${band(l.todayTitle, bandAct("go", l.viewAll, 'data-to="tasks"'), CRESCENT, true)}<div class="sheet parch">`;
  h += todays.length ? `<ul class="tasks">${todays.map(x => rowHtml(x, { showDate: true, noDel: true })).join("")}</ul>` : `<div class="empty">${esc(state.mode === "loading" ? l.sync.loading : l.noneToday)}</div>`;
  h += `</div></section>`;

  // daily water: 8 glasses, tap one to fill up to it (tap the last full one to empty it)
  const wt = WATER_T[state.lang] || WATER_T.en, wn = state.water[t] || 0;
  h += `<div class="divider">${BATS}<div class="seclabel">${esc(wt.sec)}</div></div>`;
  h += `<section class="sec">${band(esc(wt.title))}<div class="sheet parch"><div class="glasses" id="glasses">` +
    Array.from({ length: WATER_GOAL }, (_, i) => `<button type="button" class="glass${i < wn ? " full" : ""}" data-act="water" data-n="${i + 1}" aria-label="${esc(wt.glass(num(i + 1)))}" aria-pressed="${i < wn}">${GLASS_SVG(i)}</button>`).join("") +
    `</div><div class="wcount" id="wcount">${esc(wt.of(num(wn), num(WATER_GOAL)))}</div></div></section>`;

  // step counter: a ring with today's steps. A web page can't read the phone's step sensor, so the number
  // comes from state.steps (filled in by the Android app later); here it shows the design with today's value.
  const sp = STEP_T[state.lang] || STEP_T.en, steps = state.steps[t] || 0, goal = state.settings.stepGoal || STEP_GOAL;
  const R = 52, C = 2 * Math.PI * R, fr = Math.min(1, steps / goal);
  h += `<section class="sec">${band(esc(sp.title))}<div class="sheet parch"><div class="steps">
    <svg class="sring" viewBox="0 0 130 130" role="img" aria-label="${esc(sp.title + ": " + num(steps))}">
      <circle cx="65" cy="65" r="${R}" fill="none" stroke="var(--track)" stroke-width="11"/>
      <circle cx="65" cy="65" r="${R}" fill="none" stroke="var(--bar-1)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${(fr * C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 65 65)"/>
      <g transform="translate(55 30) scale(.85)" fill="var(--ink-soft)" opacity=".7"><ellipse cx="12" cy="16" rx="5" ry="4.2"/><ellipse cx="5.4" cy="10.2" rx="2.1" ry="2.7"/><ellipse cx="9.4" cy="5.9" rx="2.1" ry="2.8"/><ellipse cx="14.6" cy="5.9" rx="2.1" ry="2.8"/><ellipse cx="18.6" cy="10.2" rx="2.1" ry="2.7"/></g>
      <text x="65" y="76" text-anchor="middle" class="snum">${esc(num(steps))}</text>
      <text x="65" y="95" text-anchor="middle" class="sgoal">${esc(sp.of(num(goal)))}</text>
    </svg>
    <div class="sstats">
      <div><b>${esc(num(Math.round(steps * 0.75 / 100) / 10))}</b><span>${esc(sp.km)}</span></div>
      <div><b>${esc(num(Math.round(steps * 0.04)))}</b><span>${esc(sp.kcal)}</span></div>
      <div><b>${esc(num(Math.round(fr * 100)))}${esc(L().pct)}</b><span>${esc(sp.goal)}</span></div>
    </div></div></div></section>`;
  return h + foot();
};

/* step counter (UI now; counting comes from the Android app's step sensor) */
const STEP_GOAL = 8000;
const STEP_T = {
  fa: { title: "قدم‌شمار", of: (g) => `از ${g} قدم`, km: "کیلومتر", kcal: "کالری", goal: "از هدف", note: "در اپ اندروید با راه رفتن خودبه‌خود شمرده می‌شود." },
  en: { title: "Steps", of: (g) => `of ${g} steps`, km: "km", kcal: "kcal", goal: "of goal", note: "Counted automatically as you walk, in the Android app." },
  ar: { title: "عدّاد الخطوات", of: (g) => `من ${g} خطوة`, km: "كم", kcal: "سعرة", goal: "من الهدف", note: "تُحسب تلقائيًا أثناء المشي في تطبيق أندرويد." },
  tr: { title: "Adımlar", of: (g) => `${g} adımdan`, km: "km", kcal: "kcal", goal: "hedef", note: "Android uygulamasında yürüdükçe otomatik sayılır." },
  es: { title: "Pasos", of: (g) => `de ${g} pasos`, km: "km", kcal: "kcal", goal: "del objetivo", note: "Se cuentan solos al caminar, en la app de Android." },
  fr: { title: "Pas", of: (g) => `sur ${g} pas`, km: "km", kcal: "kcal", goal: "de l'objectif", note: "Comptés automatiquement quand tu marches, dans l'app Android." },
  de: { title: "Schritte", of: (g) => `von ${g} Schritten`, km: "km", kcal: "kcal", goal: "vom Ziel", note: "Werden in der Android-App beim Gehen automatisch gezählt." },
  ru: { title: "Шаги", of: (g) => `из ${g} шагов`, km: "км", kcal: "ккал", goal: "от цели", note: "В приложении для Android считаются автоматически при ходьбе." },
  pt: { title: "Passos", of: (g) => `de ${g} passos`, km: "km", kcal: "kcal", goal: "da meta", note: "Contados automaticamente ao caminhar, no app Android." },
  it: { title: "Passi", of: (g) => `su ${g} passi`, km: "km", kcal: "kcal", goal: "dell'obiettivo", note: "Contati da soli mentre cammini, nell'app Android." },
  zh: { title: "步数", of: (g) => `目标 ${g} 步`, km: "公里", kcal: "千卡", goal: "完成度", note: "在 Android 应用中走路时自动计数。" },
  ja: { title: "歩数", of: (g) => `目標 ${g} 歩`, km: "km", kcal: "kcal", goal: "達成率", note: "Android アプリでは歩くと自動で数えます。" },
  ko: { title: "걸음 수", of: (g) => `목표 ${g}보`, km: "km", kcal: "kcal", goal: "달성률", note: "안드로이드 앱에서 걸으면 자동으로 세요." },
  hi: { title: "कदम", of: (g) => `${g} कदमों में से`, km: "किमी", kcal: "कैलोरी", goal: "लक्ष्य का", note: "Android ऐप में चलते समय अपने आप गिने जाएँगे।" },
  ur: { title: "قدم شمار", of: (g) => `${g} قدموں میں سے`, km: "کلومیٹر", kcal: "کیلوری", goal: "ہدف کا", note: "اینڈرائیڈ ایپ میں چلنے پر خود بخود گنے جائیں گے۔" },
  id: { title: "Langkah", of: (g) => `dari ${g} langkah`, km: "km", kcal: "kkal", goal: "dari target", note: "Dihitung otomatis saat berjalan, di aplikasi Android." }
};

/* add-task sheet strings */
const WIZ_T = {
  fa: { addNew: "افزودن کار جدید", next: "بعدی", name: "اسم کار چیه؟", cat: "بخش کار رو انتخاب کن", more: "تاریخ، ساعت، تکرار و یادداشت" },
  en: { addNew: "Add a new task", next: "Next", name: "What's the task?", cat: "Pick a section", more: "Date, time, repeat and note" },
  ar: { addNew: "إضافة مهمة جديدة", next: "التالي", name: "ما المهمة؟", cat: "اختر القسم", more: "التاريخ والوقت والتكرار والملاحظة" },
  tr: { addNew: "Yeni görev ekle", next: "İleri", name: "Görev ne?", cat: "Bir bölüm seç", more: "Tarih, saat, tekrar ve not" },
  es: { addNew: "Añadir una tarea", next: "Siguiente", name: "¿Cuál es la tarea?", cat: "Elige una sección", more: "Fecha, hora, repetición y nota" },
  fr: { addNew: "Ajouter une tâche", next: "Suivant", name: "Quelle est la tâche ?", cat: "Choisis une section", more: "Date, heure, répétition et note" },
  de: { addNew: "Neue Aufgabe hinzufügen", next: "Weiter", name: "Was ist die Aufgabe?", cat: "Wähle einen Bereich", more: "Datum, Uhrzeit, Wiederholung und Notiz" },
  ru: { addNew: "Добавить задачу", next: "Далее", name: "Что за задача?", cat: "Выбери раздел", more: "Дата, время, повтор и заметка" },
  pt: { addNew: "Adicionar tarefa", next: "Próximo", name: "Qual é a tarefa?", cat: "Escolha uma seção", more: "Data, horário, repetição e nota" },
  it: { addNew: "Aggiungi un'attività", next: "Avanti", name: "Qual è l'attività?", cat: "Scegli una sezione", more: "Data, ora, ripetizione e nota" },
  zh: { addNew: "添加新任务", next: "下一步", name: "要做什么？", cat: "选择分类", more: "日期、时间、重复和备注" },
  ja: { addNew: "新しいタスクを追加", next: "次へ", name: "タスクは何ですか？", cat: "カテゴリを選ぶ", more: "日付・時刻・繰り返し・メモ" },
  ko: { addNew: "새 할 일 추가", next: "다음", name: "어떤 할 일인가요?", cat: "분류를 고르세요", more: "날짜, 시간, 반복, 메모" },
  hi: { addNew: "नया काम जोड़ें", next: "आगे", name: "काम क्या है?", cat: "श्रेणी चुनें", more: "तारीख, समय, दोहराव और नोट" },
  ur: { addNew: "نیا کام شامل کریں", next: "اگلا", name: "کام کیا ہے؟", cat: "زمرہ چنیں", more: "تاریخ، وقت، تکرار اور نوٹ" },
  id: { addNew: "Tambah tugas baru", next: "Lanjut", name: "Apa tugasnya?", cat: "Pilih bagian", more: "Tanggal, waktu, ulangi, dan catatan" }
};

/* water tracker */
const WATER_GOAL = 8;
const WATER_T = {
  fa: { sec: "سلامتی", title: "لیوان‌های آب امروز", of: (n, g) => `${n} از ${g} لیوان`, glass: (n) => `لیوان ${n}` },
  en: { sec: "Health", title: "Water today", of: (n, g) => `${n} of ${g} glasses`, glass: (n) => `Glass ${n}` },
  ar: { sec: "الصحة", title: "أكواب الماء اليوم", of: (n, g) => `${n} من ${g} أكواب`, glass: (n) => `كوب ${n}` },
  tr: { sec: "Sağlık", title: "Bugünkü su", of: (n, g) => `${g} bardaktan ${n}`, glass: (n) => `Bardak ${n}` },
  es: { sec: "Salud", title: "Agua de hoy", of: (n, g) => `${n} de ${g} vasos`, glass: (n) => `Vaso ${n}` },
  fr: { sec: "Santé", title: "Eau du jour", of: (n, g) => `${n} verres sur ${g}`, glass: (n) => `Verre ${n}` },
  de: { sec: "Gesundheit", title: "Wasser heute", of: (n, g) => `${n} von ${g} Gläsern`, glass: (n) => `Glas ${n}` },
  ru: { sec: "Здоровье", title: "Вода сегодня", of: (n, g) => `${n} из ${g} стаканов`, glass: (n) => `Стакан ${n}` },
  pt: { sec: "Saúde", title: "Água de hoje", of: (n, g) => `${n} de ${g} copos`, glass: (n) => `Copo ${n}` },
  it: { sec: "Salute", title: "Acqua di oggi", of: (n, g) => `${n} bicchieri su ${g}`, glass: (n) => `Bicchiere ${n}` },
  zh: { sec: "健康", title: "今日饮水", of: (n, g) => `${n} / ${g} 杯`, glass: (n) => `第 ${n} 杯` },
  ja: { sec: "健康", title: "今日の水分", of: (n, g) => `${g}杯中 ${n}杯`, glass: (n) => `${n}杯目` },
  ko: { sec: "건강", title: "오늘의 물", of: (n, g) => `${g}잔 중 ${n}잔`, glass: (n) => `${n}번째 잔` },
  hi: { sec: "स्वास्थ्य", title: "आज का पानी", of: (n, g) => `${g} में से ${n} गिलास`, glass: (n) => `गिलास ${n}` },
  ur: { sec: "صحت", title: "آج کا پانی", of: (n, g) => `${g} میں سے ${n} گلاس`, glass: (n) => `گلاس ${n}` },
  id: { sec: "Kesehatan", title: "Air hari ini", of: (n, g) => `${n} dari ${g} gelas`, glass: (n) => `Gelas ${n}` }
};
// a tapered glass; the water is a wavy shape that rises (CSS transition) and keeps sloshing (CSS animation)
const GLASS_SVG = (i) => `<svg viewBox="0 0 40 56" aria-hidden="true"><defs><clipPath id="gc${i}"><path d="M7.5 5 L32.5 5 L29 51 Q28.8 52.5 27.3 52.5 L12.7 52.5 Q11.2 52.5 11 51 Z"/></clipPath></defs>
  <g clip-path="url(#gc${i})"><g class="wfill"><path class="wave" d="M-40 12 Q-35 8 -30 12 T-20 12 T-10 12 T0 12 T10 12 T20 12 T30 12 T40 12 T50 12 T60 12 T70 12 T80 12 V70 H-40 Z"/>
  <circle class="bub" cx="16" cy="40" r="1.4"/><circle class="bub b2" cx="24" cy="46" r="1"/></g></g>
  <path d="M6 3.5 L34 3.5 L30.4 51.2 Q30 54 27.4 54 L12.6 54 Q10 54 9.6 51.2 Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M10.5 9 L12.5 44" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".35"/></svg>`;

function nextOccur(e) {
  if (!e.yearly) return e.date;
  const t = today(), [, m, d] = e.date.split("-");
  let y = new Date().getFullYear(), k = `${y}-${m}-${d}`;
  if (k < t) k = `${y + 1}-${m}-${d}`;
  return k;
}

// countdowns (shown on the Tasks page, under the task list)
function countdownSection() {
  const l = L(), t = today();
  let h = '';
  h += `<section class="sec">${band(l.countdowns)}<div class="sheet parch">`;
  if (state.events.length) {
    h += `<div class="cdgrid">${state.events.map(e => {
      const k = nextOccur(e), d = diffDays(t, k);
      const big = d === 0 ? l.cd.today : d < 0 ? l.cd.passed : num(d);
      return `<div class="cdt"><span class="thumb">${evIcon(e)}</span><div><div class="nm">${esc(e.title)}</div><div class="ds">${esc(fmt(k, { day: "numeric", month: "long", year: "numeric" }))}${e.yearly ? " · " + esc(l.cd.yearly) : ""}</div></div>
        <div class="left"><b>${esc(big)}</b>${d > 0 ? `<small>${esc(l.cd.left)}</small>` : ""}</div>
        <button type="button" class="del" data-act="delEvent" data-id="${e.id}" aria-label="${esc(l.del + ": " + e.title)}">${X_SVG}</button></div>`;
    }).join("")}</div>`;
  } else h += `<div class="empty" style="padding:12px">${esc(l.cd.empty)}</div>`;
  // same pattern as tasks: one "+" row that opens the 3-step sheet (name → kind → date)
  h += `<button type="button" class="addrow" data-act="quickCount"><span class="addplus">${sv('<path d="M12 5v14M5 12h14"/>', 2.4)}</span><span>${esc((CDW_T[state.lang] || CDW_T.en).addNew)}</span></button>`;
  h += `</div></section>`;
  return h;
}

/* countdown kinds: the four originals plus "other" (drawn with the user's three-dots icon) */
const CD_KINDS = ["cake", "star", "heart", "gift", "other"];
const cdKindName = (k) => k === "other" ? (CDW_T[state.lang] || CDW_T.en).other : (L().cd.icons[k] || k);
const evIcon = (e) => e.icon === "other" ? catIcon("other") : ICON(e.icon || "star");
const CDW_T = {
  fa: { addNew: "افزودن روزشمار", name: "برای چه روزی؟", kind: "نوعش رو انتخاب کن", when: "تاریخ", other: "سایر" },
  en: { addNew: "Add a countdown", name: "What's the day?", kind: "Pick a kind", when: "Date", other: "Other" },
  ar: { addNew: "إضافة عدّ تنازلي", name: "ما المناسبة؟", kind: "اختر النوع", when: "التاريخ", other: "أخرى" },
  tr: { addNew: "Geri sayım ekle", name: "Hangi gün?", kind: "Türünü seç", when: "Tarih", other: "Diğer" },
  es: { addNew: "Añadir cuenta atrás", name: "¿Qué día es?", kind: "Elige el tipo", when: "Fecha", other: "Otro" },
  fr: { addNew: "Ajouter un compte à rebours", name: "Quel jour ?", kind: "Choisis le type", when: "Date", other: "Autre" },
  de: { addNew: "Countdown hinzufügen", name: "Welcher Tag?", kind: "Art wählen", when: "Datum", other: "Sonstiges" },
  ru: { addNew: "Добавить отсчёт", name: "Какой день?", kind: "Выбери тип", when: "Дата", other: "Другое" },
  pt: { addNew: "Adicionar contagem", name: "Qual é o dia?", kind: "Escolha o tipo", when: "Data", other: "Outro" },
  it: { addNew: "Aggiungi conto alla rovescia", name: "Quale giorno?", kind: "Scegli il tipo", when: "Data", other: "Altro" },
  zh: { addNew: "添加倒数日", name: "是什么日子？", kind: "选择类型", when: "日期", other: "其他" },
  ja: { addNew: "カウントダウンを追加", name: "何の日？", kind: "種類を選ぶ", when: "日付", other: "その他" },
  ko: { addNew: "디데이 추가", name: "어떤 날인가요?", kind: "종류를 고르세요", when: "날짜", other: "기타" },
  hi: { addNew: "उलटी गिनती जोड़ें", name: "कौन-सा दिन?", kind: "प्रकार चुनें", when: "तारीख", other: "अन्य" },
  ur: { addNew: "الٹی گنتی شامل کریں", name: "کون سا دن؟", kind: "قسم چنیں", when: "تاریخ", other: "دیگر" },
  id: { addNew: "Tambah hitung mundur", name: "Hari apa?", kind: "Pilih jenis", when: "Tanggal", other: "Lainnya" }
};

VIEWS.tasks = () => {
  const l = L(), t = today(), f = state.filter;
  let h = header(l.tasksTitle + (f !== "all" ? " · " + l.cats[f] : ""), false);
  h += `<section class="sec">${band(l.tasksTitle, "", CRESCENT, true)}<div class="sheet parch">`;
  h += `<nav class="rail">` + [["all", l.all], ...CATS.map(c => [c, l.cats[c]])].map(([k, lab]) => {
    const n = state.tasks.filter(x => (k === "all" || x.cat === k) && !isDone(x)).length;
    return `<button type="button" class="chip" data-act="filter" data-k="${k}" aria-pressed="${f === k}" ${k !== "all" ? `style="--c:var(--c-${k})"` : ""}>${k !== "all" ? '<span class="dot"></span>' : ""}<span>${esc(lab)}</span><span class="n">${num(n)}</span></button>`;
  }).join("") + `</nav>`;
  const mine = state.tasks.filter(x => f === "all" || x.cat === f);
  const groups = { overdue: [], today: [], upcoming: [], anytime: [], repeating: [], done: [] };
  mine.forEach(x => {
    if (isRep(x)) (dueOn(x, t) ? groups.today : groups.repeating).push(x);
    else if (x.done) groups.done.push(x);
    else if (!x.due) groups.anytime.push(x);
    else if (x.due < t) groups.overdue.push(x);
    else if (x.due === t) groups.today.push(x);
    else groups.upcoming.push(x);
  });
  groups.upcoming.sort((a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : byTime(a, b));
  ["overdue", "today", "anytime", "repeating", "done"].forEach(g => groups[g].sort(byTime));
  let any = false;
  Object.keys(groups).forEach(g => {
    if (!groups[g].length) return; any = true;
    h += `<div class="grp${g === "overdue" ? " late" : ""}">${esc(l.sec[g])}<small>${num(groups[g].length)}</small></div><ul class="tasks">${groups[g].map(x => rowHtml(x, { showDate: g !== "today" })).join("")}</ul>`;
  });
  if (state.mode === "loading") h += `<div class="empty">${esc(l.sync.loading)}</div>`;
  // empty list: just the headline; the "+ Add a new task" row right below says what to do
  else if (!any) { const [a] = f === "all" ? l.emptyAll : l.emptyCat(l.cats[f]); h += `<div class="empty"><strong>${esc(a)}</strong></div>`; }
  // adding a task: one "+ Add a new task" row that opens the 3-step sheet (name → section → details)
  h += `<button type="button" class="addrow" data-act="quick"><span class="addplus">${sv('<path d="M12 5v14M5 12h14"/>', 2.4)}</span><span>${esc((WIZ_T[state.lang] || WIZ_T.en).addNew)}</span></button>`;
  h += `</div></section>`;
  h += countdownSection();
  return h + foot();
};

VIEWS.task = () => {
  const l = L(), d = l.d, x = curTask();
  let h = header(d.title, false);
  if (!x) return h + `<section class="sec">${band(`<span class="backrow"><button type="button" class="iconbtn" data-act="back" aria-label="${esc(d.back)}"><span class="flip">${ICON("back", 2)}</span></button>${esc(d.title)}</span>`, "", "")}<div class="sheet parch"><div class="empty">${esc(d.missing)}</div></div></section>`;
  const done = isDone(x);
  h += `<section class="sec">${band(`<span class="backrow"><button type="button" class="iconbtn" data-act="back" aria-label="${esc(d.back)}"><span class="flip">${ICON("back", 2)}</span></button>${esc(d.title)}</span>`,
      `<button type="button" class="iconbtn" data-act="delTask" data-id="${x.id}" aria-label="${esc(d.delete)}">${ICON("trash")}</button>`, "", true)}<div class="sheet parch">`;
  h += `<div class="dtop"><select class="catsel" data-chg="cat" aria-label="Category">${CATS.map(c => `<option value="${c}" ${c === x.cat ? "selected" : ""}>${esc(l.cats[c])}</option>`).join("")}</select></div>`;
  h += `<div class="titlerow${done ? " done" : ""}"><button type="button" class="check" data-act="toggle" data-id="${x.id}" aria-pressed="${done}" aria-label="${esc(l.toggle)}">${CHECK_SVG}</button>
        <input class="tin" data-chg="title" value="${esc(x.text)}" maxlength="200" aria-label="Title"></div>`;
  // sub-tasks
  h += `<ul class="subs">${x.sub.map(s => `<li class="${s.done ? "done" : ""}"><button type="button" class="check" data-act="subToggle" data-sid="${s.id}" aria-pressed="${s.done}" aria-label="${esc(l.toggle + ": " + s.text)}">${CHECK_SVG}</button><span class="text">${esc(s.text)}</span><button type="button" class="del" data-act="subDel" data-sid="${s.id}" aria-label="${esc(l.del + ": " + s.text)}">${X_SVG}</button></li>`).join("")}</ul>`;
  h += `<form class="add subadd" data-form="addSub"><svg class="plus" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg><input type="text" name="text" id="sub-input" maxlength="150" placeholder="${esc(d.sub)}"></form>`;
  // due date (not for repeating tasks)
  if (!isRep(x)) h += `<div class="field">${ICON("cal")}<div class="fl">${esc(d.due)}<small>${esc(x.due ? fmt(x.due, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : d.noDate)}</small></div>
      <input type="date" class="pill" data-chg="due" value="${x.due || ""}" aria-label="${esc(d.due)}">${x.due ? `<button type="button" class="iconbtn" data-act="clearDue" aria-label="${esc(d.clear)}">${X_SVG}</button>` : ""}</div>`;
  h += `<div class="field">${ICON("clock")}<div class="fl">${esc(d.time)}${x.time ? `<small>${esc(fmtTime(x.time))}</small>` : ""}</div>
      <input type="time" class="pill" data-chg="time" value="${x.time || ""}" aria-label="${esc(d.time)}">
      ${x.time ? `<label class="repeat"><input type="checkbox" data-chg="remind" ${x.remind ? "checked" : ""}><span>${esc(d.remind)}</span></label><button type="button" class="iconbtn" data-act="clearTime" aria-label="${esc(d.clear)}">${X_SVG}</button>` : ""}</div>`;
  const mode = !isRep(x) ? "none" : x.repeat.length === 7 ? "daily" : "custom";
  h += `<div class="field">${ICON("repeat")}<div class="fl">${esc(d.repeat)}${isRep(x) ? `<small>${esc(d.repHint)}</small>` : ""}</div>
      <select class="pill" data-chg="repeatMode" aria-label="${esc(d.repeat)}">${[["none", d.none], ["daily", l.daily], ["custom", d.custom]].map(([v, t]) => `<option value="${v}" ${v === mode ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
      ${mode === "custom" ? `<div class="daychips">${ALL_DAYS.map(i => `<button type="button" class="daychip" data-act="repDay" data-d="${i}" aria-pressed="${x.repeat.includes(i)}">${esc(l.weekDays[i])}</button>`).join("")}</div>` : ""}</div>`;
  h += `<div class="field">${ICON("flag")}<div class="fl">${esc(d.flag)}</div><button type="button" class="pill" data-act="flag" aria-pressed="${x.flag}">${esc(x.flag ? d.flagOn : d.flagOff)}</button></div>`;
  h += `<div class="field">${ICON("note")}<div class="fl">${esc(d.note)}</div><textarea class="note" data-chg="note" placeholder="${esc(d.notePh)}" maxlength="4000">${esc(x.note)}</textarea></div>`;
  // attachments need the web artifact's file storage; the phone app hides the section instead of showing a dead one
  if (!window.AndroidBridge || assetsNs) {
  h += `<div class="field">${ICON("clip")}<div class="fl">${esc(d.files)}</div>`;
  if (assetsNs) h += `<button type="button" class="pill" data-act="addFile" ${state.uploading ? "disabled" : ""}>${esc(state.uploading ? d.uploading : "+ " + d.addFile)}</button>`;
  if (x.files.length) h += `<div class="thumbs">${x.files.map(fl => `<div class="th"><img src="/_blob/${esc(fl.id)}" alt="${esc(fl.name || "")}" loading="lazy" onerror="this.style.opacity=0"><button type="button" class="x" data-act="delFile" data-fid="${esc(fl.id)}" aria-label="${esc(l.del)}">${X_SVG}</button></div>`).join("")}</div>`;
  if (!assetsNs) h += `<div class="hintline">${esc(d.filesOff)}</div>`;
  h += `</div>`;
  }
  h += `<div class="dangerrow"><button type="button" class="linkbtn" data-act="delTask" data-id="${x.id}">${esc(d.delete)}</button></div>`;
  h += `</div></section>`;
  return h + foot();
};

/* calendar months follow the chosen calendar (Settings › Calendar); by default Solar Hijri in Persian, Gregorian otherwise */
function calParts(d) {
  const o = {};
  new Intl.DateTimeFormat(`en-US-u-ca-${calId()}-nu-latn`, { year: "numeric", month: "numeric", day: "numeric" }).formatToParts(d).forEach(p => { if (p.type !== "literal") o[p.type] = parseInt(p.value, 10); });
  return o;
}
function monthStart(k) { let d = parseKey(k); while (calParts(d).day > 1) d.setDate(d.getDate() - 1); return dayKey(d); }
// the calendar's colored dots leave out every-day tasks: only dated tasks, tasks on chosen weekdays, and countdowns
const onCal = (x) => !(x.repeat && x.repeat.length === 7);
const colOf = (k) => SAT_START.has(state.lang) ? wdOf(k) : parseKey(k).getDay();

VIEWS.calendar = () => {
  const l = L(), t = today();
  if (!state.calMonth) state.calMonth = monthStart(t);
 const start = state.calMonth, sm = calParts(parseKey(start)).month;
  const title = fmt(start, { month: "long", year: "numeric" });
  let h = header(l.nav.calendar, false);
  h += `<section class="sec">${band(esc(title), `<button type="button" class="iconbtn" data-act="calPrev" aria-label="${esc(l.cal.prev)}"><span class="flip">${ICON("chevL", 2)}</span></button><button type="button" class="iconbtn" data-act="calNext" aria-label="${esc(l.cal.next)}"><span class="flip">${ICON("chevR", 2)}</span></button>`, CRESCENT, true)}<div class="sheet parch">`;
  const heads = SAT_START.has(state.lang) ? l.weekShort : [1, 2, 3, 4, 5, 6, 0].map(i => l.weekShort[i]);
  h += `<div class="calhead">${heads.map(s => `<span>${esc(s)}</span>`).join("")}</div><div class="calgrid">`;
  let k = addDays(start, -colOf(start));
  const dn = new Intl.DateTimeFormat(l.numLocale, {});
  for (let i = 0; i < 42; i++, k = addDays(k, 1)) {
    const p = calParts(parseKey(k)), out = p.month !== sm;
    if (i === 35 && out) break;
    const tasks = state.tasks.filter(x => onCal(x) && dueOn(x, k));
    const cats = [...new Set(tasks.map(x => x.cat))].slice(0, 3);
    const ev = state.events.some(e => nextOccur(e) === k || e.date === k);
    h += `<button type="button" class="cday${out ? " out" : ""}${k === t ? " today" : ""}" data-act="calDay" data-k="${k}" aria-pressed="${k === state.calSel}" aria-label="${esc(fmt(k, { weekday: "long", day: "numeric", month: "long" }))}">
      <span class="n">${num(p.day)}</span><span class="dots">${cats.map(c => `<i style="--c:var(--c-${c})"></i>`).join("")}${ev ? '<i class="ev"></i>' : ""}</span></button>`;
  }
  h += `</div>`;
  // the day's tasks only appear after a date is tapped; it's a read-only list (no checkboxes, no delete)
  const sel = state.calSel;
  if (sel) {
    const list = state.tasks.filter(x => dueOn(x, sel)).sort(byTime);   // the tapped day's list shows everything, every-day tasks included
    const evs = state.events.filter(e => nextOccur(e) === sel || e.date === sel);
    h += `<div class="dayhead">${esc(fmt(sel, { weekday: "long", day: "numeric", month: "long" }))}</div>`;
    if (evs.length) h += `<ul class="tasks edge">${evs.map(e => `<li style="--c:var(--today)"><span class="flag">${evIcon(e)}</span><span class="text">${esc(e.title)}</span></li>`).join("")}</ul>`;
    h += list.length ? `<ul class="tasks edge">${list.map(x => rowHtml(x, { k: sel, noCat: true, noCheck: true, noDel: true })).join("")}</ul>` : (evs.length ? "" : `<div class="empty" style="padding:14px">${esc(l.cal.empty)}</div>`);
  }
  h += `</div></section>`;

  // a quote under the calendar: picked at random once each time the app opens
  const qs = QUOTES[state.lang] || QUOTES.en, q = qs[QUOTE_PICK % qs.length];
  h += `<figure class="quote parch"><svg class="qmark" viewBox="0 0 40 32" aria-hidden="true"><path d="M2 30V18C2 9 7 3 16 1l2 4C12 7 9 11 9 16h7v14zm22 0V18c0-9 5-15 14-17l2 4c-6 2-9 6-9 11h7v14z" fill="currentColor"/></svg>
    <blockquote>${esc(q[0])}</blockquote><figcaption>— ${esc(q[1])}</figcaption></figure>`;
  return h + foot();
};

/* quotes: famous lines with their authors. Persian shows Persian poets in the original; every other language shows
   the English lines (well-known translations / originals). One is picked per app open. */
const QUOTE_PICK = Math.floor(Math.random() * 1000);
const QUOTES = {
  fa: [
    ["توانا بود هر که دانا بود / ز دانش دل پیر برنا بود", "فردوسی"],
    ["نابرده رنج گنج میسر نمی‌شود / مزد آن گرفت جان برادر که کار کرد", "سعدی"],
    ["به عمل کار برآید، به سخندانی نیست", "سعدی"],
    ["تو مگو ما را بدان شه بار نیست / با کریمان کارها دشوار نیست", "مولوی"],
    ["این جهان کوه است و فعل ما ندا / سوی ما آید نداها را صدا", "مولوی"],
    ["این قافله‌ی عمر عجب می‌گذرد / دریاب دمی که با طرب می‌گذرد", "خیام"],
    ["چشم‌ها را باید شست، جور دیگر باید دید", "سهراب سپهری"],
    ["عاشق شو ار نه روزی کار جهان سر آید", "حافظ"]
  ],
  en: [
    ["The journey of a thousand miles begins with a single step.", "Lao Tzu"],
    ["Well begun is half done.", "Aristotle"],
    ["Waste no more time arguing what a good man should be. Be one.", "Marcus Aurelius"],
    ["Dwell on the beauty of life. Watch the stars, and see yourself running with them.", "Marcus Aurelius"],
    ["Begin at once to live, and count each separate day as a separate life.", "Seneca"],
    ["Well done is better than well said.", "Benjamin Franklin"],
    ["Energy and persistence conquer all things.", "Benjamin Franklin"],
    ["We are what we repeatedly do. Excellence, then, is not an act, but a habit.", "Will Durant"]
  ]
};

/* settings (replaces the old lists page; any saved lists stay in storage untouched) */
const SET_T = {
  fa: {
    title: "تنظیمات", lang: "زبان", langSm: "زبان و تقویم برنامه؛ فارسی با تقویم شمسی", soon: "به‌زودی",
    rem: "یادآورها", remLb: "پیام یادآور سر ساعت هر کار", remSm: "سر ساعت هر کار یادآوری می‌کند، حتی وقتی برنامه بسته است.", on: "روشن", off: "خاموش",
    daily: "کارهای روزانه‌ی پیش‌فرض", dailySm: "کار جدید در این بخش‌ها خودبه‌خود «روزانه» تیک می‌خورد.",
    data: "داده‌ها", sync: "وضعیت ذخیره", clear: "پاک کردن کارهای یک‌باره‌ی انجام‌شده", clearSm: (n) => `${n} کار انجام‌شده`,
    about: "درباره", ver: "کارهای من · باغ نیمه‌شب", verSm: "نسخه‌ی طراحی"
  },
  en: {
    title: "Settings", lang: "Language", langSm: "App language and calendar; Persian uses the Persian calendar", soon: "Coming soon",
    rem: "Reminders", remLb: "Reminder at each task's time", remSm: "Reminds you at each task's time, even when the app is closed.", on: "On", off: "Off",
    daily: "Default daily tasks", dailySm: "New tasks in these categories start as “Every day”.",
    data: "Data", sync: "Save status", clear: "Clear finished one-time tasks", clearSm: (n) => `${n} finished`,
    about: "About", ver: "My Tasks · Midnight Garden", verSm: "Design preview"
  }
};
const SETX = {
  ar: { title: "الإعدادات", lang: "اللغة", langSm: "لغة التطبيق وتقويمه", soon: "قريبًا", rem: "التذكيرات", remLb: "تذكير في موعد كل مهمة", remSm: "يذكّرك في موعد كل مهمة، حتى عندما يكون التطبيق مغلقًا.", on: "تشغيل", off: "إيقاف",
    daily: "المهام اليومية الافتراضية", dailySm: "المهام الجديدة في هذه الفئات تبدأ «كل يوم».", data: "البيانات", sync: "حالة الحفظ", clear: "مسح المهام المنجزة لمرة واحدة", clearSm: (n) => `${n} منجزة`, about: "حول", ver: T.ar.brand, verSm: "نسخة تصميم" },
  tr: { title: "Ayarlar", lang: "Dil", langSm: "Uygulama dili ve takvimi", soon: "Yakında", rem: "Hatırlatıcılar", remLb: "Her görevin saatinde hatırlatma", remSm: "Uygulama kapalıyken bile her görevin saatinde hatırlatır.", on: "Açık", off: "Kapalı",
    daily: "Varsayılan günlük görevler", dailySm: "Bu kategorilerdeki yeni görevler “Her gün” olarak başlar.", data: "Veriler", sync: "Kayıt durumu", clear: "Biten tek seferlik görevleri temizle", clearSm: (n) => `${n} bitti`, about: "Hakkında", ver: T.tr.brand, verSm: "Tasarım önizlemesi" },
  es: { title: "Ajustes", lang: "Idioma", langSm: "Idioma y calendario de la app", soon: "Próximamente", rem: "Recordatorios", remLb: "Aviso a la hora de cada tarea", remSm: "Te avisa a la hora de cada tarea, aunque la app esté cerrada.", on: "Sí", off: "No",
    daily: "Tareas diarias por defecto", dailySm: "Las tareas nuevas de estas categorías empiezan como “Cada día”.", data: "Datos", sync: "Estado de guardado", clear: "Borrar tareas únicas terminadas", clearSm: (n) => `${n} terminadas`, about: "Acerca de", ver: T.es.brand, verSm: "Versión de diseño" },
  fr: { title: "Réglages", lang: "Langue", langSm: "Langue et calendrier de l'app", soon: "Bientôt", rem: "Rappels", remLb: "Rappel à l'heure de chaque tâche", remSm: "Te rappelle chaque tâche à son heure, même quand l'app est fermée.", on: "Activé", off: "Désactivé",
    daily: "Tâches quotidiennes par défaut", dailySm: "Les nouvelles tâches de ces catégories sont « Chaque jour ».", data: "Données", sync: "État de l'enregistrement", clear: "Effacer les tâches ponctuelles terminées", clearSm: (n) => `${n} terminées`, about: "À propos", ver: T.fr.brand, verSm: "Version de design" },
  de: { title: "Einstellungen", lang: "Sprache", langSm: "Sprache und Kalender der App", soon: "Bald", rem: "Erinnerungen", remLb: "Erinnerung zur Uhrzeit jeder Aufgabe", remSm: "Erinnert dich zur Uhrzeit jeder Aufgabe, auch wenn die App geschlossen ist.", on: "An", off: "Aus",
    daily: "Standardmäßig tägliche Aufgaben", dailySm: "Neue Aufgaben in diesen Kategorien starten als „Jeden Tag“.", data: "Daten", sync: "Speicherstatus", clear: "Erledigte einmalige Aufgaben löschen", clearSm: (n) => `${n} erledigt`, about: "Über", ver: T.de.brand, verSm: "Design-Vorschau" },
  ru: { title: "Настройки", lang: "Язык", langSm: "Язык и календарь приложения", soon: "Скоро", rem: "Напоминания", remLb: "Напоминание во время задачи", remSm: "Напоминает о каждой задаче в её время, даже когда приложение закрыто.", on: "Вкл.", off: "Выкл.",
    daily: "Ежедневные по умолчанию", dailySm: "Новые задачи в этих категориях сразу «Каждый день».", data: "Данные", sync: "Состояние сохранения", clear: "Удалить выполненные разовые задачи", clearSm: (n) => `выполнено: ${n}`, about: "О приложении", ver: T.ru.brand, verSm: "Дизайн-версия" },
  pt: { title: "Configurações", lang: "Idioma", langSm: "Idioma e calendário do app", soon: "Em breve", rem: "Lembretes", remLb: "Aviso no horário de cada tarefa", remSm: "Avisa na hora de cada tarefa, mesmo com o app fechado.", on: "Ligado", off: "Desligado",
    daily: "Tarefas diárias padrão", dailySm: "Novas tarefas nestas categorias começam como “Todo dia”.", data: "Dados", sync: "Status de salvamento", clear: "Limpar tarefas únicas concluídas", clearSm: (n) => `${n} concluídas`, about: "Sobre", ver: T.pt.brand, verSm: "Versão de design" },
  it: { title: "Impostazioni", lang: "Lingua", langSm: "Lingua e calendario dell'app", soon: "In arrivo", rem: "Promemoria", remLb: "Avviso all'ora di ogni attività", remSm: "Ti avvisa all'ora di ogni attività, anche ad app chiusa.", on: "Attivo", off: "Spento",
    daily: "Attività quotidiane predefinite", dailySm: "Le nuove attività in queste categorie partono come “Ogni giorno”.", data: "Dati", sync: "Stato salvataggio", clear: "Cancella le attività singole completate", clearSm: (n) => `${n} completate`, about: "Informazioni", ver: T.it.brand, verSm: "Anteprima di design" },
  zh: { title: "设置", lang: "语言", langSm: "应用的语言和日历", soon: "即将推出", rem: "提醒", remLb: "在每项任务的时间提醒", remSm: "即使应用已关闭，也会在每项任务的时间提醒你。", on: "开", off: "关",
    daily: "默认每日任务", dailySm: "这些分类中的新任务默认设为“每天”。", data: "数据", sync: "保存状态", clear: "清除已完成的一次性任务", clearSm: (n) => `已完成 ${n} 项`, about: "关于", ver: T.zh.brand, verSm: "设计预览版" },
  ja: { title: "設定", lang: "言語", langSm: "アプリの言語とカレンダー", soon: "近日公開", rem: "リマインダー", remLb: "各タスクの時刻にお知らせ", remSm: "アプリを閉じていても、各タスクの時刻にお知らせします。", on: "オン", off: "オフ",
    daily: "毎日タスクの初期設定", dailySm: "これらのカテゴリの新しいタスクは「毎日」になります。", data: "データ", sync: "保存の状態", clear: "完了した単発タスクを削除", clearSm: (n) => `${n}件完了`, about: "このアプリについて", ver: T.ja.brand, verSm: "デザインプレビュー" },
  ko: { title: "설정", lang: "언어", langSm: "앱 언어와 달력", soon: "곧 제공", rem: "알림", remLb: "할 일 시간마다 알림", remSm: "앱이 닫혀 있어도 할 일 시간마다 알려 줘요.", on: "켜기", off: "끄기",
    daily: "기본 매일 할 일", dailySm: "이 카테고리의 새 할 일은 ‘매일’로 시작해요.", data: "데이터", sync: "저장 상태", clear: "완료된 일회성 할 일 지우기", clearSm: (n) => `${n}개 완료`, about: "정보", ver: T.ko.brand, verSm: "디자인 미리보기" },
  hi: { title: "सेटिंग्स", lang: "भाषा", langSm: "ऐप की भाषा और कैलेंडर", soon: "जल्द आ रहा है", rem: "रिमाइंडर", remLb: "हर काम के समय पर रिमाइंडर", remSm: "ऐप बंद होने पर भी हर काम के समय याद दिलाता है।", on: "चालू", off: "बंद",
    daily: "डिफ़ॉल्ट रोज़ के काम", dailySm: "इन श्रेणियों के नए काम अपने आप “हर दिन” होंगे।", data: "डेटा", sync: "सेव की स्थिति", clear: "पूरे हुए एक-बार के काम हटाएँ", clearSm: (n) => `${n} पूरे हुए`, about: "ऐप के बारे में", ver: T.hi.brand, verSm: "डिज़ाइन प्रीव्यू" },
  ur: { title: "ترتیبات", lang: "زبان", langSm: "ایپ کی زبان اور کیلنڈر", soon: "جلد آ رہا ہے", rem: "یاددہانیاں", remLb: "ہر کام کے وقت یاددہانی", remSm: "ایپ بند ہونے پر بھی ہر کام کے وقت یاد دلاتا ہے۔", on: "آن", off: "آف",
    daily: "طے شدہ روزانہ کام", dailySm: "ان زمروں کے نئے کام خود بخود «ہر روز» ہوں گے۔", data: "ڈیٹا", sync: "محفوظ کرنے کی صورتحال", clear: "مکمل شدہ ایک بار کے کام صاف کریں", clearSm: (n) => `${n} مکمل`, about: "تعارف", ver: T.ur.brand, verSm: "ڈیزائن پیش نظارہ" },
  id: { title: "Pengaturan", lang: "Bahasa", langSm: "Bahasa dan kalender aplikasi", soon: "Segera", rem: "Pengingat", remLb: "Pengingat di jam setiap tugas", remSm: "Mengingatkan di jam setiap tugas, bahkan saat aplikasi tertutup.", on: "Aktif", off: "Mati",
    daily: "Tugas harian bawaan", dailySm: "Tugas baru di kategori ini otomatis “Setiap hari”.", data: "Data", sync: "Status penyimpanan", clear: "Hapus tugas sekali yang selesai", clearSm: (n) => `${n} selesai`, about: "Tentang", ver: T.id.brand, verSm: "Pratinjau desain" }
};
Object.keys(SETX).forEach(code => { SET_T[code] = { ...SET_T.en, ...SETX[code] }; });
// language picker: Persian always first, then the most widely used languages. Only languages with a full T[...] translation can be picked.
const LANGS = [["fa", "فارسی", "Persian"], ["en", "English", "English"], ["ar", "العربية", "Arabic"], ["tr", "Türkçe", "Turkish"], ["es", "Español", "Spanish"],
  ["fr", "Français", "French"], ["de", "Deutsch", "German"], ["ru", "Русский", "Russian"], ["pt", "Português", "Portuguese"], ["it", "Italiano", "Italian"],
  ["zh", "中文", "Chinese"], ["ja", "日本語", "Japanese"], ["ko", "한국어", "Korean"], ["hi", "हिन्दी", "Hindi"], ["ur", "اردو", "Urdu"], ["id", "Bahasa Indonesia", "Indonesian"]];
const dailyDef = (c) => (state.settings.dailyDef && c in state.settings.dailyDef) ? state.settings.dailyDef[c] : DAILY_DEFAULT[c];

/* strings for Settings › Customize (widget, notifications, reminder, theme) */
const CUST_T = {
  fa: { cust: "شخصی‌سازی", widget: "ویجت", widgetSm: "چیزی که ویجت صفحه‌ی اصلی گوشی نشان می‌دهد", wToday: "کارهای امروز", wCount: "روزشمار بعدی", wMoon: "ماه‌نمای هفته",
    notif: "نوتیفیکیشن", notifSm: "اعلان‌های اپ گوشی", nTasks: "اعلان کارها", nMorning: "خلاصه‌ی صبحگاهی", nSound: "صدا",
    remind: "یادآور", lead: "زمان یادآوری", l0: "سر وقت", lMin: (n) => `${n} دقیقه قبل`,
    theme: "تم", themeSm: "رنگ‌های برنامه", tLagoon: "مرداب", tTwilight: "گرگ‌ومیش", tBlossom: "شکوفه", android: "در اپ اندروید فعال می‌شود." },
  en: { cust: "Customize", widget: "Widget", widgetSm: "What your phone's home-screen widget shows", wToday: "Today's tasks", wCount: "Next countdown", wMoon: "Moon log",
    notif: "Notifications", notifSm: "Alerts from the phone app", nTasks: "Task alerts", nMorning: "Morning summary", nSound: "Sound",
    remind: "Reminder", lead: "When to remind", l0: "On time", lMin: (n) => `${n} min before`,
    theme: "Theme", themeSm: "The app's colors", tLagoon: "Lagoon", tTwilight: "Twilight", tBlossom: "Blossom", android: "Takes effect in the Android app." },
  ar: { cust: "التخصيص", widget: "الأداة", widgetSm: "ما تعرضه أداة الشاشة الرئيسية في هاتفك", wToday: "مهام اليوم", wCount: "العد التنازلي التالي", wMoon: "سجل القمر",
    notif: "الإشعارات", notifSm: "تنبيهات تطبيق الهاتف", nTasks: "تنبيهات المهام", nMorning: "ملخص الصباح", nSound: "الصوت",
    remind: "التذكير", lead: "وقت التذكير", l0: "في الموعد", lMin: (n) => `قبل ${n} دقيقة`,
    theme: "السمة", themeSm: "ألوان التطبيق", tLagoon: "البحيرة", tTwilight: "الشفق", tBlossom: "الزهر", android: "يعمل في تطبيق أندرويد." },
  tr: { cust: "Özelleştir", widget: "Widget", widgetSm: "Telefonunun ana ekran widget'ında görünen", wToday: "Bugünün görevleri", wCount: "Sıradaki geri sayım", wMoon: "Ay günlüğü",
    notif: "Bildirimler", notifSm: "Telefon uygulamasından uyarılar", nTasks: "Görev bildirimleri", nMorning: "Sabah özeti", nSound: "Ses",
    remind: "Hatırlatıcı", lead: "Ne zaman hatırlatsın", l0: "Tam zamanında", lMin: (n) => `${n} dk önce`,
    theme: "Tema", themeSm: "Uygulamanın renkleri", tLagoon: "Lagün", tTwilight: "Alacakaranlık", tBlossom: "Çiçek", android: "Android uygulamasında çalışır." },
  es: { cust: "Personalizar", widget: "Widget", widgetSm: "Lo que muestra el widget de tu pantalla de inicio", wToday: "Tareas de hoy", wCount: "Próxima cuenta atrás", wMoon: "Diario lunar",
    notif: "Notificaciones", notifSm: "Avisos de la app del móvil", nTasks: "Avisos de tareas", nMorning: "Resumen matinal", nSound: "Sonido",
    remind: "Recordatorio", lead: "Cuándo avisar", l0: "A la hora", lMin: (n) => `${n} min antes`,
    theme: "Tema", themeSm: "Los colores de la app", tLagoon: "Laguna", tTwilight: "Crepúsculo", tBlossom: "Flor", android: "Funciona en la app de Android." },
  fr: { cust: "Personnaliser", widget: "Widget", widgetSm: "Ce qu'affiche le widget de ton écran d'accueil", wToday: "Tâches du jour", wCount: "Prochain compte à rebours", wMoon: "Journal lunaire",
    notif: "Notifications", notifSm: "Alertes de l'app mobile", nTasks: "Alertes de tâches", nMorning: "Résumé du matin", nSound: "Son",
    remind: "Rappel", lead: "Quand rappeler", l0: "À l'heure", lMin: (n) => `${n} min avant`,
    theme: "Thème", themeSm: "Les couleurs de l'app", tLagoon: "Lagon", tTwilight: "Crépuscule", tBlossom: "Fleur", android: "Actif dans l'app Android." },
  de: { cust: "Anpassen", widget: "Widget", widgetSm: "Was das Startbildschirm-Widget zeigt", wToday: "Heutige Aufgaben", wCount: "Nächster Countdown", wMoon: "Mondtagebuch",
    notif: "Benachrichtigungen", notifSm: "Hinweise der Handy-App", nTasks: "Aufgaben-Hinweise", nMorning: "Morgen-Übersicht", nSound: "Ton",
    remind: "Erinnerung", lead: "Wann erinnern", l0: "Pünktlich", lMin: (n) => `${n} Min. vorher`,
    theme: "Design", themeSm: "Die Farben der App", tLagoon: "Lagune", tTwilight: "Dämmerung", tBlossom: "Blüte", android: "Wirkt in der Android-App." },
  ru: { cust: "Настройка вида", widget: "Виджет", widgetSm: "Что показывает виджет на главном экране", wToday: "Задачи на сегодня", wCount: "Ближайший отсчёт", wMoon: "Лунный дневник",
    notif: "Уведомления", notifSm: "Оповещения мобильного приложения", nTasks: "Уведомления о задачах", nMorning: "Утренняя сводка", nSound: "Звук",
    remind: "Напоминание", lead: "Когда напоминать", l0: "Вовремя", lMin: (n) => `за ${n} мин`,
    theme: "Тема", themeSm: "Цвета приложения", tLagoon: "Лагуна", tTwilight: "Сумерки", tBlossom: "Цветение", android: "Работает в приложении для Android." },
  pt: { cust: "Personalizar", widget: "Widget", widgetSm: "O que o widget da tela inicial mostra", wToday: "Tarefas de hoje", wCount: "Próxima contagem", wMoon: "Diário da lua",
    notif: "Notificações", notifSm: "Alertas do app no celular", nTasks: "Alertas de tarefas", nMorning: "Resumo da manhã", nSound: "Som",
    remind: "Lembrete", lead: "Quando lembrar", l0: "Na hora", lMin: (n) => `${n} min antes`,
    theme: "Tema", themeSm: "As cores do app", tLagoon: "Lagoa", tTwilight: "Crepúsculo", tBlossom: "Flor", android: "Funciona no app Android." },
  it: { cust: "Personalizza", widget: "Widget", widgetSm: "Cosa mostra il widget della schermata home", wToday: "Attività di oggi", wCount: "Prossimo conto alla rovescia", wMoon: "Diario lunare",
    notif: "Notifiche", notifSm: "Avvisi dell'app per telefono", nTasks: "Avvisi attività", nMorning: "Riepilogo del mattino", nSound: "Suono",
    remind: "Promemoria", lead: "Quando ricordare", l0: "In orario", lMin: (n) => `${n} min prima`,
    theme: "Tema", themeSm: "I colori dell'app", tLagoon: "Laguna", tTwilight: "Crepuscolo", tBlossom: "Fiore", android: "Attivo nell'app Android." },
  zh: { cust: "个性化", widget: "小组件", widgetSm: "手机主屏幕小组件显示的内容", wToday: "今日任务", wCount: "下一个倒数日", wMoon: "月相记录",
    notif: "通知", notifSm: "手机应用的提醒", nTasks: "任务通知", nMorning: "早间摘要", nSound: "声音",
    remind: "提醒", lead: "提醒时间", l0: "准时", lMin: (n) => `提前 ${n} 分钟`,
    theme: "主题", themeSm: "应用的配色", tLagoon: "泻湖", tTwilight: "暮光", tBlossom: "花开", android: "在 Android 应用中生效。" },
  ja: { cust: "カスタマイズ", widget: "ウィジェット", widgetSm: "ホーム画面のウィジェットに表示する内容", wToday: "今日のタスク", wCount: "次のカウントダウン", wMoon: "月の記録",
    notif: "通知", notifSm: "スマホアプリからのお知らせ", nTasks: "タスクの通知", nMorning: "朝のまとめ", nSound: "サウンド",
    remind: "リマインダー", lead: "お知らせのタイミング", l0: "時間ちょうど", lMin: (n) => `${n}分前`,
    theme: "テーマ", themeSm: "アプリの色", tLagoon: "ラグーン", tTwilight: "たそがれ", tBlossom: "花", android: "Android アプリで有効になります。" },
  ko: { cust: "맞춤 설정", widget: "위젯", widgetSm: "홈 화면 위젯에 보여 줄 내용", wToday: "오늘 할 일", wCount: "다음 디데이", wMoon: "달 기록",
    notif: "알림", notifSm: "휴대폰 앱의 알림", nTasks: "할 일 알림", nMorning: "아침 요약", nSound: "소리",
    remind: "리마인더", lead: "알림 시점", l0: "제시간", lMin: (n) => `${n}분 전`,
    theme: "테마", themeSm: "앱 색상", tLagoon: "라군", tTwilight: "황혼", tBlossom: "꽃", android: "안드로이드 앱에서 적용돼요." },
  hi: { cust: "अपने हिसाब से", widget: "विजेट", widgetSm: "फ़ोन की होम स्क्रीन के विजेट में क्या दिखे", wToday: "आज के काम", wCount: "अगली उलटी गिनती", wMoon: "चाँद की डायरी",
    notif: "सूचनाएँ", notifSm: "फ़ोन ऐप से अलर्ट", nTasks: "काम के अलर्ट", nMorning: "सुबह का सार", nSound: "आवाज़",
    remind: "रिमाइंडर", lead: "कब याद दिलाएँ", l0: "समय पर", lMin: (n) => `${n} मिनट पहले`,
    theme: "थीम", themeSm: "ऐप के रंग", tLagoon: "लैगून", tTwilight: "गोधूलि", tBlossom: "फूल", android: "Android ऐप में काम करेगा।" },
  ur: { cust: "حسب منشا", widget: "ویجٹ", widgetSm: "فون کی ہوم اسکرین کے ویجٹ پر کیا دکھے", wToday: "آج کے کام", wCount: "اگلی الٹی گنتی", wMoon: "چاند کی ڈائری",
    notif: "اطلاعات", notifSm: "فون ایپ کی اطلاعات", nTasks: "کاموں کی اطلاع", nMorning: "صبح کا خلاصہ", nSound: "آواز",
    remind: "یاددہانی", lead: "کب یاد دلائیں", l0: "وقت پر", lMin: (n) => `${n} منٹ پہلے`,
    theme: "تھیم", themeSm: "ایپ کے رنگ", tLagoon: "جھیل", tTwilight: "شفق", tBlossom: "پھول", android: "اینڈرائیڈ ایپ میں فعال ہوگا۔" },
  id: { cust: "Kustomisasi", widget: "Widget", widgetSm: "Yang ditampilkan widget layar utama ponselmu", wToday: "Tugas hari ini", wCount: "Hitung mundur berikutnya", wMoon: "Catatan bulan",
    notif: "Notifikasi", notifSm: "Peringatan dari aplikasi ponsel", nTasks: "Notifikasi tugas", nMorning: "Ringkasan pagi", nSound: "Suara",
    remind: "Pengingat", lead: "Kapan mengingatkan", l0: "Tepat waktu", lMin: (n) => `${n} menit sebelumnya`,
    theme: "Tema", themeSm: "Warna aplikasi", tLagoon: "Laguna", tTwilight: "Senja", tBlossom: "Bunga", android: "Berlaku di aplikasi Android." }
};

/* themes: the eight palettes from the user's reference, darkest to lightest. Astral Lagoon is the default and keeps the
   hand-tuned colors in :root; every other palette is spread over the same roles by applyTheme(). */
const THEMES = {
  nocturne: ["#1a1026", "#4b2a46", "#7e496b", "#b79ab4", "#ede6ee"],
  dune: ["#6b705c", "#b69f7b", "#c49a8a", "#e7cdb8", "#f4efe6"],
  lagoon: ["#0d2b36", "#1f5f63", "#4ca7a1", "#a6d6c9", "#e6d6ea"],
  crimson: ["#2b0a12", "#6e1d2f", "#9e3f57", "#c77d8b", "#e7d7d9"],
  jade: ["#1b2e28", "#336b5c", "#71a897", "#b6d8c7", "#ecf3e9"],
  velvet: ["#1a1331", "#3a2257", "#6b3f7c", "#9a78a6", "#d8c8e6"],
  amber: ["#4a2c1a", "#a35c1e", "#d99a4e", "#ebcb9c", "#fff3e0"],
  sakura: ["#0b0e1a", "#2c1b2f", "#5e3a5c", "#b47a9a", "#f3e6ec"]
};
const THEME_NAMES = {
  en: { nocturne: "Nocturne Bloom", dune: "Ethereal Dune", lagoon: "Astral Lagoon", crimson: "Crimson Haze", jade: "Jade Whisper", velvet: "Velvet Twilight", amber: "Amber Mirage", sakura: "Midnight Sakura" },
  fa: { nocturne: "شکوفه‌ی شب", dune: "تپه‌ی رویایی", lagoon: "مرداب ستاره‌ای", crimson: "مه زرشکی", jade: "زمزمه‌ی یشم", velvet: "گرگ‌ومیش مخملی", amber: "سراب کهربایی", sakura: "ساکورای نیمه‌شب" }
};
const themeNames = () => THEME_NAMES[state.lang] || THEME_NAMES.en;
const hexRgb = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mixHex = (a, b, t) => { const x = hexRgb(a), y = hexRgb(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const THEME_VARS = ["--sky-1", "--sky-2", "--sky-3", "--on-dark", "--muted-dark", "--lav", "--parch", "--parch-2", "--parch-edge", "--ink", "--ink-soft", "--roof", "--roof-2", "--roof-line", "--bar-1", "--bar-2", "--track", "--band", "--band-2", "--fab-1", "--fab-2", "--fab-3", "--glow"];
function applyTheme(key) {
  const st = document.documentElement.style;
  THEME_VARS.forEach(v => st.removeProperty(v));
  const p = THEMES[key];
  if (!p || key === "lagoon") return;            // default: the original Astral Lagoon colors
  const [c0, c1, c2, c3, c4] = p, black = "#000000", white = "#ffffff";
  // a light first color (Ethereal Dune) still needs a dark night sky, so the sky is always pulled toward black
  const deep = mixHex(c0, black, .62), mid = mixHex(c0, black, .35);
  const g = hexRgb(c2);
  const vars = {
    "--sky-1": deep, "--sky-2": mid, "--sky-3": mixHex(c1, black, .25),
    "--on-dark": c4, "--muted-dark": c3, "--lav": c3,
    "--parch": mixHex(c4, white, .25), "--parch-2": c4, "--parch-edge": mixHex(c3, c4, .3),
    "--ink": mixHex(c0, black, .3), "--ink-soft": mixHex(c1, black, .15),
    "--roof": deep, "--roof-2": c1, "--roof-line": c2, "--bar-1": c2, "--bar-2": c1, "--track": mixHex(c3, c4, .55),
    "--band": mixHex(c0, black, .7), "--band-2": mixHex(c1, black, .45),
    "--fab-1": c3, "--fab-2": c2, "--fab-3": c1, "--glow": `rgba(${g[0]},${g[1]},${g[2]},.45)`
  };
  Object.entries(vars).forEach(([k, v]) => st.setProperty(k, v));
}

/* one-line description of the app for Settings › About */
const ABOUT_T = {
  fa: "کارهای روزانه‌ات را مرتب کن، آب و قدم‌هایت را دنبال کن و سر وقت یادآوری دریافت کن.",
  en: "Organize your daily tasks, track your water and steps, and get reminded right on time.",
  ar: "نظّم مهامك اليومية، وتابع شرب الماء وخطواتك، واحصل على تذكير في الوقت المناسب.",
  tr: "Günlük görevlerini düzenle, suyunu ve adımlarını takip et, tam zamanında hatırlatma al.",
  es: "Organiza tus tareas diarias, sigue tu agua y tus pasos, y recibe avisos a tiempo.",
  fr: "Organise tes tâches du quotidien, suis ton eau et tes pas, et reçois des rappels à l'heure.",
  de: "Ordne deine täglichen Aufgaben, behalte Wasser und Schritte im Blick und werde pünktlich erinnert.",
  ru: "Упорядочивай ежедневные дела, следи за водой и шагами и получай напоминания вовремя.",
  pt: "Organize suas tarefas diárias, acompanhe água e passos e receba lembretes na hora certa.",
  it: "Organizza le attività quotidiane, tieni traccia di acqua e passi e ricevi promemoria puntuali.",
  zh: "整理每日任务，记录饮水和步数，并准时收到提醒。",
  ja: "毎日のタスクを整理し、水分と歩数を記録して、ちょうどいい時間にお知らせを受け取れます。",
  ko: "매일 할 일을 정리하고, 물과 걸음 수를 기록하고, 제때 알림을 받아요.",
  hi: "रोज़ के काम व्यवस्थित करें, पानी और कदमों पर नज़र रखें और समय पर याद दिलाया जाए।",
  ur: "روزانہ کے کام ترتیب دیں، پانی اور قدموں کا حساب رکھیں اور وقت پر یاددہانی پائیں۔",
  id: "Atur tugas harianmu, pantau minum air dan langkah, dan dapatkan pengingat tepat waktu."
};

/* snooze (Settings › Customize › Reminder) */
const SNOOZE_T = {
  fa: { snooze: "تعویق یادآور", snoozeSm: "دکمه‌ی «بعداً یادم بنداز» روی یادآور", snoozeFor: "مدت تعویق", later: (n) => `${n} دقیقه بعد` },
  en: { snooze: "Snooze", snoozeSm: "A “remind me later” button on reminders", snoozeFor: "Snooze for", later: (n) => `In ${n} min` },
  ar: { snooze: "الغفوة", snoozeSm: "زر «ذكّرني لاحقًا» في التذكير", snoozeFor: "مدة الغفوة", later: (n) => `بعد ${n} دقيقة` },
  tr: { snooze: "Ertele", snoozeSm: "Hatırlatmada “sonra hatırlat” düğmesi", snoozeFor: "Erteleme süresi", later: (n) => `${n} dk sonra` },
  es: { snooze: "Posponer", snoozeSm: "Botón “recordar más tarde” en los avisos", snoozeFor: "Posponer durante", later: (n) => `En ${n} min` },
  fr: { snooze: "Report", snoozeSm: "Un bouton « rappeler plus tard » sur les rappels", snoozeFor: "Reporter de", later: (n) => `Dans ${n} min` },
  de: { snooze: "Schlummern", snoozeSm: "Eine „Später erinnern“-Taste an Erinnerungen", snoozeFor: "Schlummern für", later: (n) => `In ${n} Min.` },
  ru: { snooze: "Отложить", snoozeSm: "Кнопка «напомнить позже» в напоминании", snoozeFor: "Отложить на", later: (n) => `Через ${n} мин` },
  pt: { snooze: "Adiar", snoozeSm: "Botão “lembrar mais tarde” nos lembretes", snoozeFor: "Adiar por", later: (n) => `Em ${n} min` },
  it: { snooze: "Posticipa", snoozeSm: "Un pulsante “ricordamelo dopo” nei promemoria", snoozeFor: "Posticipa di", later: (n) => `Tra ${n} min` },
  zh: { snooze: "稍后提醒", snoozeSm: "提醒上的“稍后提醒”按钮", snoozeFor: "推迟时长", later: (n) => `${n} 分钟后` },
  ja: { snooze: "スヌーズ", snoozeSm: "リマインダーに「あとで知らせる」ボタン", snoozeFor: "スヌーズの長さ", later: (n) => `${n}分後` },
  ko: { snooze: "다시 알림", snoozeSm: "알림에 ‘나중에 알림’ 버튼", snoozeFor: "미루는 시간", later: (n) => `${n}분 뒤` },
  hi: { snooze: "स्नूज़", snoozeSm: "रिमाइंडर पर “बाद में याद दिलाएँ” बटन", snoozeFor: "कितनी देर बाद", later: (n) => `${n} मिनट बाद` },
  ur: { snooze: "اسنوز", snoozeSm: "یاددہانی پر «بعد میں یاد دلائیں» بٹن", snoozeFor: "کتنی دیر بعد", later: (n) => `${n} منٹ بعد` },
  id: { snooze: "Tunda", snoozeSm: "Tombol “ingatkan nanti” pada pengingat", snoozeFor: "Tunda selama", later: (n) => `${n} menit lagi` }
};
/* Christmas look switch (Settings, only shown Dec 1 – Jan 15) */
const XMAS_T = {
  fa: { lb: "حال‌وهوای کریسمس", sm: "برف، کلاه و شال گربه، ریسه‌ی چراغ" },
  en: { lb: "Christmas look", sm: "Snow, the cat's hat and scarf, fairy lights" },
  ar: { lb: "أجواء عيد الميلاد", sm: "الثلج، قبعة القط ووشاحه، أضواء الزينة" },
  tr: { lb: "Yılbaşı görünümü", sm: "Kar, kedinin şapkası ve atkısı, süs ışıkları" },
  es: { lb: "Ambiente navideño", sm: "Nieve, gorro y bufanda del gato, lucecitas" },
  fr: { lb: "Ambiance de Noël", sm: "Neige, bonnet et écharpe du chat, guirlande lumineuse" },
  de: { lb: "Weihnachtslook", sm: "Schnee, Mütze und Schal der Katze, Lichterkette" },
  ru: { lb: "Новогоднее оформление", sm: "Снег, шапка и шарф кота, гирлянда" },
  pt: { lb: "Clima de Natal", sm: "Neve, gorro e cachecol do gato, pisca-pisca" },
  it: { lb: "Atmosfera natalizia", sm: "Neve, cappello e sciarpa del gatto, lucine" },
  zh: { lb: "圣诞装扮", sm: "雪花、猫咪的帽子和围巾、彩灯" },
  ja: { lb: "クリスマス気分", sm: "雪、ネコの帽子とマフラー、イルミネーション" },
  ko: { lb: "크리스마스 분위기", sm: "눈, 고양이 모자와 목도리, 꼬마전구" },
  hi: { lb: "क्रिसमस का रूप", sm: "बर्फ़, बिल्ली की टोपी और मफ़लर, झालर की रोशनी" },
  ur: { lb: "کرسمس کا انداز", sm: "برف، بلی کی ٹوپی اور مفلر، رنگین روشنیاں" },
  id: { lb: "Suasana Natal", sm: "Salju, topi dan syal kucing, lampu hias" }
};

/* calendar choice (Settings › Calendar): works in every language */
const CAL_T = {
  fa: { title: "تقویم", sm: "نوع تاریخ در کل برنامه و صفحه‌ی تقویم", auto: "مثل زبان برنامه", persian: "شمسی (هجری خورشیدی)", islamic: "قمری (هجری قمری)", gregory: "میلادی" },
  en: { title: "Calendar", sm: "Which dates the app and the calendar page use", auto: "Match the language", persian: "Solar Hijri (Persian)", islamic: "Lunar Hijri (Islamic)", gregory: "Gregorian" },
  ar: { title: "التقويم", sm: "نوع التاريخ في التطبيق وصفحة التقويم", auto: "حسب اللغة", persian: "هجري شمسي", islamic: "هجري قمري", gregory: "ميلادي" },
  tr: { title: "Takvim", sm: "Uygulamada ve takvim sayfasında kullanılan tarih", auto: "Dile göre", persian: "Hicri Şemsi (İran)", islamic: "Hicri Kamerî", gregory: "Miladi" },
  es: { title: "Calendario", sm: "Qué fechas usan la app y la página del calendario", auto: "Según el idioma", persian: "Hégira solar (persa)", islamic: "Hégira lunar (islámico)", gregory: "Gregoriano" },
  fr: { title: "Calendrier", sm: "Les dates utilisées dans l'app et la page calendrier", auto: "Selon la langue", persian: "Hégire solaire (persan)", islamic: "Hégire lunaire (islamique)", gregory: "Grégorien" },
  de: { title: "Kalender", sm: "Welche Daten die App und die Kalenderseite zeigen", auto: "Wie die Sprache", persian: "Solare Hidschra (persisch)", islamic: "Lunare Hidschra (islamisch)", gregory: "Gregorianisch" },
  ru: { title: "Календарь", sm: "Какие даты показывают приложение и календарь", auto: "Как язык", persian: "Солнечная хиджра (иранский)", islamic: "Лунная хиджра (исламский)", gregory: "Григорианский" },
  pt: { title: "Calendário", sm: "Quais datas o app e a página do calendário usam", auto: "Igual ao idioma", persian: "Hégira solar (persa)", islamic: "Hégira lunar (islâmico)", gregory: "Gregoriano" },
  it: { title: "Calendario", sm: "Quali date usano l'app e la pagina del calendario", auto: "Come la lingua", persian: "Egira solare (persiano)", islamic: "Egira lunare (islamico)", gregory: "Gregoriano" },
  zh: { title: "日历", sm: "应用和日历页面使用的日期", auto: "跟随语言", persian: "波斯太阳历", islamic: "伊斯兰阴历", gregory: "公历" },
  ja: { title: "暦", sm: "アプリとカレンダーで使う日付", auto: "言語に合わせる", persian: "ペルシャ太陽暦", islamic: "イスラム太陰暦", gregory: "西暦（グレゴリオ暦）" },
  ko: { title: "달력", sm: "앱과 달력 페이지에서 쓰는 날짜", auto: "언어에 맞춤", persian: "페르시아 태양력", islamic: "이슬람 태음력", gregory: "양력(그레고리력)" },
  hi: { title: "कैलेंडर", sm: "ऐप और कैलेंडर पेज में कौन-सी तारीखें दिखें", auto: "भाषा के अनुसार", persian: "सौर हिजरी (फ़ारसी)", islamic: "चंद्र हिजरी (इस्लामी)", gregory: "ग्रेगोरियन" },
  ur: { title: "کیلنڈر", sm: "ایپ اور کیلنڈر صفحے میں تاریخ کی قسم", auto: "زبان کے مطابق", persian: "شمسی ہجری", islamic: "قمری ہجری", gregory: "عیسوی" },
  id: { title: "Kalender", sm: "Tanggal yang dipakai aplikasi dan halaman kalender", auto: "Ikuti bahasa", persian: "Hijriah Syamsiah (Persia)", islamic: "Hijriah Qamariah (Islam)", gregory: "Masehi" }
};

/* home-screen widgets (Settings › Widget): three separate widgets, each can be put on the home screen */
const WADD_T = {
  fa: { sm: "یک ویجت انتخاب کن و روی صفحه‌ی گوشی بگذار؛ هر چندتا که بخواهی.", add: "افزودن به صفحه‌ی گوشی", tick: "روی هر کار در ویجت بزن تا تیک بخورد.", hint: "یا روی یک جای خالی صفحه‌ی گوشی انگشتت را نگه دار، «ویجت‌ها» را بزن و todomoon را پیدا کن." },
  en: { sm: "Pick a widget and put it on your home screen. Add as many as you like.", add: "Add to home screen", tick: "Tap a task on the widget to tick it.", hint: "Or long-press an empty spot on your home screen, tap Widgets and find todomoon." },
  ar: { sm: "اختر أداة وضعها على شاشتك الرئيسية، وأضف منها ما تشاء.", add: "إضافة إلى الشاشة الرئيسية", tick: "اضغط على مهمة في الأداة لتحديدها كمنجزة.", hint: "أو اضغط مطولًا على مكان فارغ في الشاشة الرئيسية، ثم «الأدوات» وابحث عن todomoon." },
  tr: { sm: "Bir widget seç ve ana ekranına koy. İstediğin kadar ekleyebilirsin.", add: "Ana ekrana ekle", tick: "Widget'taki bir göreve dokunarak işaretle.", hint: "Ya da ana ekranda boş bir yere uzun bas, Widget'lar'a dokun ve todomoon'u bul." },
  es: { sm: "Elige un widget y ponlo en tu pantalla de inicio. Añade los que quieras.", add: "Añadir a la pantalla de inicio", tick: "Toca una tarea en el widget para marcarla.", hint: "O mantén pulsado un espacio vacío de la pantalla de inicio, toca Widgets y busca todomoon." },
  fr: { sm: "Choisis un widget et place-le sur ton écran d'accueil. Ajoutes-en autant que tu veux.", add: "Ajouter à l'écran d'accueil", tick: "Touche une tâche sur le widget pour la cocher.", hint: "Ou appuie longuement sur un espace vide de l'écran d'accueil, touche Widgets et cherche todomoon." },
  de: { sm: "Wähle ein Widget und leg es auf deinen Startbildschirm. So viele du willst.", add: "Zum Startbildschirm hinzufügen", tick: "Tippe auf eine Aufgabe im Widget, um sie abzuhaken.", hint: "Oder halte eine freie Stelle auf dem Startbildschirm gedrückt, tippe auf Widgets und suche todomoon." },
  ru: { sm: "Выбери виджет и поставь его на главный экран. Сколько угодно.", add: "Добавить на главный экран", tick: "Нажми на задачу в виджете, чтобы отметить её.", hint: "Или удерживай пустое место на главном экране, нажми «Виджеты» и найди todomoon." },
  pt: { sm: "Escolha um widget e coloque na tela inicial. Adicione quantos quiser.", add: "Adicionar à tela inicial", tick: "Toque numa tarefa no widget para marcá-la.", hint: "Ou toque e segure um espaço vazio da tela inicial, toque em Widgets e procure todomoon." },
  it: { sm: "Scegli un widget e mettilo nella schermata Home. Aggiungine quanti vuoi.", add: "Aggiungi alla schermata Home", tick: "Tocca un'attività nel widget per spuntarla.", hint: "Oppure tieni premuto uno spazio vuoto della Home, tocca Widget e cerca todomoon." },
  zh: { sm: "选择一个小组件放到主屏幕上，想放几个都行。", add: "添加到主屏幕", tick: "点按小组件上的任务即可打勾。", hint: "也可以长按主屏幕空白处，点按“小组件”，找到 todomoon。" },
  ja: { sm: "ウィジェットを選んでホーム画面に置けます。いくつでも追加できます。", add: "ホーム画面に追加", tick: "ウィジェットのタスクをタップするとチェックできます。", hint: "ホーム画面の空いた所を長押しして「ウィジェット」から todomoon を探すこともできます。" },
  ko: { sm: "위젯을 골라 홈 화면에 놓으세요. 원하는 만큼 추가할 수 있어요.", add: "홈 화면에 추가", tick: "위젯의 할 일을 누르면 체크돼요.", hint: "또는 홈 화면 빈 곳을 길게 누르고 ‘위젯’에서 todomoon을 찾으세요." },
  hi: { sm: "कोई विजेट चुनें और होम स्क्रीन पर लगाएँ। जितने चाहें उतने।", add: "होम स्क्रीन पर जोड़ें", tick: "विजेट पर किसी काम को टैप करके टिक करें।", hint: "या होम स्क्रीन की खाली जगह को देर तक दबाएँ, विजेट टैप करें और todomoon ढूँढें।" },
  ur: { sm: "کوئی ویجیٹ چنیں اور ہوم اسکرین پر لگائیں، جتنے چاہیں۔", add: "ہوم اسکرین پر شامل کریں", tick: "ویجیٹ پر کسی کام کو چھو کر ٹک کریں۔", hint: "یا ہوم اسکرین کی خالی جگہ دبائے رکھیں، ویجیٹس چھوئیں اور todomoon تلاش کریں۔" },
  id: { sm: "Pilih widget dan taruh di layar utama. Tambahkan sebanyak yang kamu mau.", add: "Tambah ke layar utama", tick: "Ketuk tugas di widget untuk mencentangnya.", hint: "Atau tekan lama tempat kosong di layar utama, ketuk Widget, lalu cari todomoon." }
};
const pinApi = () => { try { return window.AndroidBridge && typeof AndroidBridge.canPinWidget === "function" && AndroidBridge.canPinWidget(); } catch (e) { return false; } };

/* tasks ticked on the phone's widget: Android queues them, the page applies them with the right day and stats */
function setDoneOn(x, k, want, at) {
  if (doneOn(x, k) === want) return;
  if (isRep(x)) {
    x.doneOn = x.doneOn || {};
    if (want) { x.doneOn[k] = true; histAdd(k, x.cat, 1); x.reminded = k; } else { delete x.doneOn[k]; histAdd(k, x.cat, -1); }
  } else if (want) { x.done = true; x.doneAt = at || Date.now(); histAdd(k, x.cat, 1); x.reminded = k; }
  else { histAdd(x.doneAt ? dayKey(new Date(x.doneAt)) : k, x.cat, -1); x.done = false; x.doneAt = null; }
  if (state.remindId === x.id) state.remindId = null;
}
function pullWidget(quiet) {
  try {
    if (!window.AndroidBridge || typeof AndroidBridge.takeWidgetToggles !== "function") return false;
    const list = JSON.parse(AndroidBridge.takeWidgetToggles() || "[]");
    if (!Array.isArray(list) || !list.length) return false;
    list.forEach(o => { const x = state.tasks.find(y => String(y.id) === String(o.id)); if (x && o.day) setDoneOn(x, o.day, !!o.done, o.at); });
    logToday();
    if (!quiet) changed();
    return true;
  } catch (e) { return false; }
}
window.__widgetSync = () => pullWidget(false);

/* reminder sound from the user's own files (Settings › Notifications; Android app only) */
const TONE_T = {
  fa: { tone: "صدای یادآور", sm: "یک بار پخش می‌شود و با بستن اعلان قطع می‌شود", def: "صدای پیش‌فرض گوشی", mine: "از فایل‌های من", pick: "انتخاب فایل", change: "تغییر", test: "پخش آزمایشی", set: "صدای یادآور عوض شد", big: "این فایل خیلی بزرگ است (حداکثر ۳۰ مگابایت)", fail: "این فایل قابل استفاده نیست" },
  en: { tone: "Reminder sound", sm: "Plays once and stops when you dismiss the notification", def: "Phone's default sound", mine: "From my files", pick: "Choose a file", change: "Change", test: "Play a test", set: "Reminder sound changed", big: "This file is too big (30 MB max)", fail: "Couldn't use this file" },
  ar: { tone: "صوت التذكير", sm: "يُشغَّل مرة واحدة ويتوقف عند إغلاق الإشعار", def: "صوت الهاتف الافتراضي", mine: "من ملفاتي", pick: "اختر ملفًا", change: "تغيير", test: "تشغيل تجريبي", set: "تم تغيير صوت التذكير", big: "الملف كبير جدًا (الحد ٣٠ ميغابايت)", fail: "تعذّر استخدام هذا الملف" },
  tr: { tone: "Hatırlatma sesi", sm: "Bir kez çalar, bildirimi kapatınca durur", def: "Telefonun varsayılan sesi", mine: "Dosyalarımdan", pick: "Dosya seç", change: "Değiştir", test: "Deneme çal", set: "Hatırlatma sesi değişti", big: "Dosya çok büyük (en fazla 30 MB)", fail: "Bu dosya kullanılamadı" },
  es: { tone: "Sonido del recordatorio", sm: "Suena una vez y se detiene al cerrar el aviso", def: "Sonido predeterminado del móvil", mine: "De mis archivos", pick: "Elegir archivo", change: "Cambiar", test: "Probar", set: "Sonido del recordatorio cambiado", big: "El archivo es demasiado grande (máx. 30 MB)", fail: "No se pudo usar este archivo" },
  fr: { tone: "Son du rappel", sm: "Joué une fois, s'arrête quand tu fermes la notification", def: "Son par défaut du téléphone", mine: "Depuis mes fichiers", pick: "Choisir un fichier", change: "Changer", test: "Écouter un essai", set: "Son du rappel modifié", big: "Fichier trop volumineux (30 Mo max)", fail: "Impossible d'utiliser ce fichier" },
  de: { tone: "Erinnerungston", sm: "Spielt einmal und stoppt, wenn du die Mitteilung schließt", def: "Standardton des Handys", mine: "Aus meinen Dateien", pick: "Datei wählen", change: "Ändern", test: "Probe abspielen", set: "Erinnerungston geändert", big: "Die Datei ist zu groß (max. 30 MB)", fail: "Diese Datei kann nicht verwendet werden" },
  ru: { tone: "Звук напоминания", sm: "Играет один раз и замолкает, когда закрываешь уведомление", def: "Стандартный звук телефона", mine: "Из моих файлов", pick: "Выбрать файл", change: "Изменить", test: "Прослушать", set: "Звук напоминания изменён", big: "Файл слишком большой (до 30 МБ)", fail: "Не удалось использовать этот файл" },
  pt: { tone: "Som do lembrete", sm: "Toca uma vez e para quando você fecha a notificação", def: "Som padrão do celular", mine: "Dos meus arquivos", pick: "Escolher arquivo", change: "Trocar", test: "Tocar teste", set: "Som do lembrete alterado", big: "Arquivo grande demais (máx. 30 MB)", fail: "Não foi possível usar este arquivo" },
  it: { tone: "Suono del promemoria", sm: "Suona una volta e si ferma quando chiudi la notifica", def: "Suono predefinito del telefono", mine: "Dai miei file", pick: "Scegli un file", change: "Cambia", test: "Ascolta una prova", set: "Suono del promemoria cambiato", big: "File troppo grande (max 30 MB)", fail: "Impossibile usare questo file" },
  zh: { tone: "提醒铃声", sm: "播放一次，关闭通知即停止", def: "手机默认铃声", mine: "来自我的文件", pick: "选择文件", change: "更换", test: "试听", set: "提醒铃声已更换", big: "文件太大（最多 30 MB）", fail: "无法使用此文件" },
  ja: { tone: "リマインダーの音", sm: "1回だけ鳴り、通知を閉じると止まります", def: "スマホの標準の音", mine: "自分のファイルから", pick: "ファイルを選ぶ", change: "変更", test: "試しに鳴らす", set: "リマインダーの音を変更しました", big: "ファイルが大きすぎます（最大30MB）", fail: "このファイルは使えません" },
  ko: { tone: "알림 소리", sm: "한 번 울리고 알림을 닫으면 멈춰요", def: "휴대폰 기본 소리", mine: "내 파일에서", pick: "파일 선택", change: "변경", test: "미리 듣기", set: "알림 소리를 바꿨어요", big: "파일이 너무 커요 (최대 30MB)", fail: "이 파일은 사용할 수 없어요" },
  hi: { tone: "रिमाइंडर की आवाज़", sm: "एक बार बजती है, सूचना हटाने पर रुक जाती है", def: "फ़ोन की डिफ़ॉल्ट आवाज़", mine: "मेरी फ़ाइलों से", pick: "फ़ाइल चुनें", change: "बदलें", test: "सुनकर देखें", set: "रिमाइंडर की आवाज़ बदल गई", big: "फ़ाइल बहुत बड़ी है (अधिकतम 30 MB)", fail: "यह फ़ाइल इस्तेमाल नहीं हो सकी" },
  ur: { tone: "یاددہانی کی آواز", sm: "ایک بار بجتی ہے، اطلاع ہٹانے پر رک جاتی ہے", def: "فون کی ڈیفالٹ آواز", mine: "میری فائلوں سے", pick: "فائل چنیں", change: "بدلیں", test: "سن کر دیکھیں", set: "یاددہانی کی آواز بدل گئی", big: "فائل بہت بڑی ہے (زیادہ سے زیادہ 30 MB)", fail: "یہ فائل استعمال نہیں ہو سکی" },
  id: { tone: "Suara pengingat", sm: "Diputar sekali dan berhenti saat notifikasi ditutup", def: "Suara bawaan ponsel", mine: "Dari file saya", pick: "Pilih file", change: "Ganti", test: "Putar uji", set: "Suara pengingat diganti", big: "File terlalu besar (maks. 30 MB)", fail: "File ini tidak bisa dipakai" }
};
// the phone app keeps the chosen file itself; the page only shows its name
const toneApi = () => window.AndroidBridge && typeof AndroidBridge.pickSound === "function";
const toneName = () => { try { return toneApi() ? (AndroidBridge.getSoundName() || "") : ""; } catch (e) { return ""; } };
window.__soundPicked = (res) => {
  const t = TONE_T[state.lang] || TONE_T.en;
  if (res === "ok") toast(t.set); else if (res === "big") toast(t.big); else if (res === "fail") toast(t.fail);
  if (state.route.name === "setsub" && state.route.id === "notif") render();
};

const snoozeOn = () => state.settings.snooze !== false;
const snoozeMin = () => state.settings.snoozeMin || 10;

// a small picture of what the phone's home-screen widget will show
function widgetPreview(kind) {
  const l = L(), t = today();
  let inner = "";
  if (kind === "today") {
    // like the phone widget: open tasks first, then the ticked ones, with a done/total count
    const all = state.tasks.filter(x => dueOn(x, t)).sort(byTime);
    const open = all.filter(x => !doneOn(x, t)), fin = all.filter(x => doneOn(x, t)), items = open.concat(fin).slice(0, 4);
    inner = `<div class="wg-head"><span class="wg-t">${esc(l.todayTitle)}</span>${all.length ? `<span class="wg-n">${esc(num(fin.length))}/${esc(num(all.length))}</span>` : ""}</div>` +
      (items.length ? items.map(x => `<div class="wg-r${doneOn(x, t) ? " done" : ""}"><i></i><span>${esc(x.text)}</span></div>`).join("") : `<div class="wg-r"><span>${esc(l.noneToday)}</span></div>`);
  } else if (kind === "count") {
    const e = state.events.map(e => ({ e, k: nextOccur(e) })).filter(o => o.k >= t).sort((a, b) => a.k < b.k ? -1 : 1)[0];
    inner = e ? `<div class="wg-t">${esc(e.e.title)}</div><div class="wg-big">${num(diffDays(t, e.k))}</div><div class="wg-r"><span>${esc(l.cd.left)}</span></div>` : `<div class="wg-t">${esc(l.countdowns)}</div><div class="wg-r"><span>${esc(l.cd.empty)}</span></div>`;
  } else {
    // steps: today's count and a progress bar, like the phone widget
    const sp = STEP_T[state.lang] || STEP_T.en, steps = state.steps[t] || 0, goal = state.settings.stepGoal || STEP_GOAL;
    const fr = Math.min(1, steps / goal);
    inner = `<div class="wg-t">${esc(sp.title)}</div><div class="wg-steps"><span class="wg-big">${esc(num(steps))}</span><span class="wg-of">${esc(sp.of(num(goal)))}</span></div><div class="wg-bar"><i style="width:${(fr * 100).toFixed(1)}%"></i></div>`;
  }
  // the mint notepad: spiral rings on top and a sparkle in the corner
  const rings = `<svg class="wg-rings" viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true">${[22, 50, 78].map(x => `<path d="M${x} 13 V4 Q${x} -1 ${x + 4} 0" fill="none" stroke="#071612" stroke-width="2.2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join("")}</svg>`;
  const spark = `<svg class="wg-spark" viewBox="-10 -10 20 20" aria-hidden="true"><path d="M0-10Q1.2-1.2 10 0Q1.2 1.2 0 10Q-1.2 1.2-10 0Q-1.2-1.2 0-10Z" fill="#071612"/></svg>`;
  return `<div class="wg"><div class="wg-card">${rings}${spark}${inner}</div></div>`;
}

/* settings: a bone-white list. Language, widget, notifications, reminder and theme each open their own page (route "setsub")
   in the same list style, with a back arrow. */
function setCtx() {
  const s = SET_T[state.lang], c = CUST_T[state.lang] || CUST_T.en, st = state.settings;
  return {
    l: L(), s, c, st, remOn: st.remind !== false, wid: ["today", "count", "steps"].includes(st.widget) ? st.widget : "today", lead: st.lead || 0,
    theme: THEMES[st.theme] ? st.theme : "lagoon", nf: st.notif || {},
    wNames: { today: c.wToday, count: c.wCount, steps: (STEP_T[state.lang] || STEP_T.en).title }, thNames: themeNames()
  };
}
const sRow = (lb, sm, ctrl = "") => `<div class="srow"><div class="stx"><div class="slb">${esc(lb)}</div>${sm ? `<div class="ssm">${esc(sm)}</div>` : ""}</div>${ctrl}</div>`;
const sLink = (key, lb, sm, cur) => `<button type="button" class="srow sbtn" data-act="setPage" data-k="${key}"><div class="stx"><div class="slb">${esc(lb)}</div>${sm ? `<div class="ssm">${esc(sm)}</div>` : ""}</div><span class="scur">${esc(cur)}</span><span class="schev flip">${ICON("chevR", 2)}</span></button>`;
// one choice in a sub-page list: label (+ small note) and a check mark on the chosen one
const sPick = (act, val, on, lb, sm = "", extra = "") => `<button type="button" class="lrow${on ? " on" : ""}" data-act="${act}" data-v="${val}" aria-pressed="${on}">${extra}<span class="stx"><span class="ln">${esc(lb)}</span>${sm ? `<span class="le">${esc(sm)}</span>` : ""}</span>${on ? `<span class="lck">${CHECK_SVG}</span>` : ""}</button>`;

VIEWS.settings = () => {
  const x = setCtx(), { l, s, c } = x;
  const doneN = state.tasks.filter(t => !isRep(t) && t.done).length;
  let h = `<header class="shead"><h1 class="ptitle">${esc(s.title)}</h1></header><div class="slist">`;
  h += `<div class="sgrp">${esc(s.lang)}</div>` + sLink("lang", s.lang, s.langSm, LANGS.find(z => z[0] === state.lang)[1]);
  h += `<div class="sgrp">${esc(c.cust)}</div>`;
  h += sLink("widget", c.widget, (WADD_T[state.lang] || WADD_T.en).sm, num(Object.keys(x.wNames).length));
  h += sLink("notif", c.notif, c.notifSm, x.nf.tasks === false ? s.off : s.on);
  h += sLink("remind", c.remind, s.remSm, x.remOn ? (x.lead ? c.lMin(num(x.lead)) : c.l0) : s.off);
  h += sLink("theme", c.theme, c.themeSm, x.thNames[x.theme]);
  { const ct = CAL_T[state.lang] || CAL_T.en, cur = state.settings.cal;
    h += sLink("cal", ct.title, ct.sm, CALS.includes(cur) ? ct[cur.split("-")[0]] : ct.auto); }
  h += `<div class="sgrp">${esc(s.daily)}</div>` + sRow(s.daily, s.dailySm) +
    `<div class="srow sub"><div class="daychips" style="padding:0">${CATS.map(k => `<button type="button" class="daychip" data-act="setDaily" data-c="${k}" aria-pressed="${!!dailyDef(k)}">${esc(l.cats[k])}</button>`).join("")}</div></div>`;
  // the maker's name, the same English text in every language
  h += `<div class="sgrp">${esc(s.about)}</div>` + sRow(ABOUT_T[state.lang] || ABOUT_T.en, "") +
    `<div class="maker" dir="ltr">-fatemekavoosi(luna)</div>`;
  return h + `</div>`;
};

VIEWS.setsub = () => {
  const x = setCtx(), { s, c, nf } = x, k = state.route.id;
  const titles = { lang: s.lang, widget: c.widget, notif: c.notif, remind: c.remind, theme: c.theme, cal: (CAL_T[state.lang] || CAL_T.en).title };
  let h = `<header class="shead"><div class="backrow"><button type="button" class="iconbtn" data-act="back" aria-label="${esc(L().d.back)}"><span class="flip">${ICON("back", 2)}</span></button><h1 class="ptitle">${esc(titles[k] || s.title)}</h1></div></header><div class="slist">`;
  const tog = (key, on) => `<button type="button" class="pill" data-act="custToggle" data-k="${key}" aria-pressed="${on}">${esc(on ? s.on : s.off)}</button>`;
  if (k === "lang") {
    h += `<div class="ssm spad">${esc(s.langSm)}</div><div class="langlist">` + LANGS.map(([code, name, en]) => {
      const on = code === state.lang;
      return `<button type="button" class="lrow${on ? " on" : ""}" data-act="lang" data-lang="${code}" aria-pressed="${on}" lang="${code}"><span class="ln">${esc(name)}</span><span class="le">${esc(en)}</span>${on ? `<span class="lck">${CHECK_SVG}</span>` : ""}</button>`;
    }).join("") + `</div>`;
  } else if (k === "widget") {
    // three widgets, each with a preview and (in the phone app) a button that places it on the home screen
    const wa = WADD_T[state.lang] || WADD_T.en, canPin = pinApi();
    h += `<div class="ssm spad">${esc(wa.sm)}</div>`;
    Object.keys(x.wNames).forEach(w => {
      h += `<div class="sgrp">${esc(x.wNames[w])}</div>${widgetPreview(w)}`;
      if (w === "today") h += `<div class="ssm spad">${esc(wa.tick)}</div>`;
      if (canPin) h += `<div class="spad"><button type="button" class="pill wadd" data-act="pinWidget" data-v="${w}">${esc(wa.add)}</button></div>`;
    });
    h += `<div class="ssm spad">${esc(wa.hint)}</div>`;
  } else if (k === "notif") {
    h += sRow(c.nTasks, "", tog("tasks", nf.tasks !== false)) +
      sRow(c.nMorning, "", (nf.morning ? `<input type="time" class="pill" data-chg="morningAt" value="${esc(nf.morningAt || "08:00")}">` : "") + tog("morning", !!nf.morning)) +
      sRow(c.nSound, "", tog("sound", nf.sound !== false));
    if (nf.sound !== false && toneApi()) {
      const t = TONE_T[state.lang] || TONE_T.en, nm = toneName();
      h += `<div class="sgrp">${esc(t.tone)}</div><div class="ssm spad">${esc(t.sm)}</div><div class="langlist">` +
        sPick("toneDefault", "d", !nm, t.def) +
        sPick("tonePick", "m", !!nm, t.mine, nm || t.pick) + `</div>` +
        sRow(t.test, nm || t.def, `<button type="button" class="pill" data-act="toneTest" aria-label="${esc(t.test)}">▶</button>`);
    }
  } else if (k === "remind") {
    h += sRow(s.remLb, s.remSm, `<button type="button" class="pill" data-act="setRemind" aria-pressed="${x.remOn}">${esc(x.remOn ? s.on : s.off)}</button>`);
    h += `<div class="sgrp">${esc(c.lead)}</div><div class="langlist">` + [0, 5, 15, 30].map(m => sPick("setLead", m, x.lead === m, m ? c.lMin(num(m)) : c.l0)).join("") + `</div>`;
    const sn = SNOOZE_T[state.lang] || SNOOZE_T.en, snOn = snoozeOn();
    h += `<div class="sgrp">${esc(sn.snooze)}</div>` + sRow(sn.snooze, sn.snoozeSm, `<button type="button" class="pill" data-act="setSnooze" aria-pressed="${snOn}">${esc(snOn ? s.on : s.off)}</button>`);
    if (snOn) h += `<div class="sgrp">${esc(sn.snoozeFor)}</div><div class="langlist">` + [5, 10, 15, 30].map(m => sPick("setSnoozeMin", m, snoozeMin() === m, sn.later(num(m)))).join("") + `</div>`;
  } else if (k === "cal") {
    // each choice shows today's date in that calendar
    const ct = CAL_T[state.lang] || CAL_T.en, cur = CALS.includes(state.settings.cal) ? state.settings.cal : "auto", t = today();
    const sample = (cal) => fmt(t, { day: "numeric", month: "long", year: "numeric" }, cal);
    h += `<div class="ssm spad">${esc(ct.sm)}</div><div class="langlist">` +
      sPick("setCal", "auto", cur === "auto", ct.auto, sample(state.lang === "fa" ? "persian" : "gregory")) +
      CALS.map(cal => sPick("setCal", cal, cur === cal, ct[cal.split("-")[0]], sample(cal))).join("") + `</div>`;
  } else if (k === "theme") {
    h += `<div class="ssm spad">${esc(c.themeSm)}</div><div class="langlist">` + Object.keys(x.thNames).map(t =>
      sPick("setTheme", t, x.theme === t, x.thNames[t], "", `<span class="sw">${THEMES[t].map(col => `<i style="background:${col}"></i>`).join("")}</span>`)).join("") + `</div>`;
    // the Christmas look sits with the themes (only Dec 1 – Jan 15)
    if (xmasSeason()) {
      const xt = XMAS_T[state.lang] || XMAS_T.en, on = !state.settings.xmasOff;
      h += sRow(xt.lb, "", `<button type="button" class="pill" data-act="xmasToggle" aria-pressed="${on}">${esc(on ? s.on : s.off)}</button>`);
    }
  }
  return h + `</div>`;
};
VIEWS.stats = () => {
  const l = L(), s = l.st, t = today();
  const dayTotal = (k) => Object.values(state.hist[k] || {}).reduce((a, b) => a + b, 0);
  const total = Object.keys(state.hist).reduce((a, k) => a + dayTotal(k), 0);
  const perfect = Object.values(state.log).filter(e => e && e.total && e.done >= e.total).length;
  let rd = 0, rt = 0;
  for (let i = 0; i < 30; i++) { const e = i === 0 ? todayCounts() : state.log[addDays(t, -i)]; if (e) { rd += e.done; rt += e.total; } }
  const byWd = [0, 0, 0, 0, 0, 0, 0];
  for (let i = 0; i < 56; i++) { const k = addDays(t, -i); byWd[wdOf(k)] += dayTotal(k); }
  const bestN = Math.max(...byWd), best = bestN ? l.weekDays[byWd.indexOf(bestN)] : "–";
  let h = header(s.title, false);
  h += `<section class="stats">${[
    tile(s.completed, num(total), s.completedSm, pctOf(total, total + state.tasks.filter(x => !isDone(x)).length)),
    tile(s.perfect, num(perfect), s.perfectSm, pctOf(perfect, Object.keys(state.log).length)),
    tile(s.rate, num(pctOf(rd, rt)) + l.pct, s.rateSm, pctOf(rd, rt)),
    `<div class="tile parch"><div class="lb">${esc(s.best)}</div><div class="big" style="font-size:30px;margin:8px 0 6px">${esc(best)}</div><div class="sm">${esc(s.bestSm)}</div></div>`].join("")}</section>`;

  // year heatmap: one column per week, newest at the end
  const startCol = state.lang === "fa" ? 0 : 1; // first row = Saturday (fa) or Sunday (en)
  let first = addDays(t, -364);
  while (colOf(first) !== 0) first = addDays(first, -1);
  void startCol;
  let cells = "";
  for (let k = first; k <= addDays(t, 6 - colOf(t)); k = addDays(k, 1)) {
    const n = dayTotal(k), lv = k > t ? "fut" : n === 0 ? "" : n < 2 ? "l1" : n < 4 ? "l2" : n < 7 ? "l3" : "l4";
    cells += `<span class="hc ${lv}" title="${esc(fmt(k, { day: "numeric", month: "short" }))}: ${num(n)}"></span>`;
  }
  h += `<section class="sec">${band(s.heat, "", CRESCENT, true)}<div class="sheet parch"><div class="heat" id="heat"><div class="hgrid">${cells}</div></div>
    <div class="legend">${esc(s.less)}<span class="hc"></span><span class="hc l1"></span><span class="hc l2"></span><span class="hc l3"></span><span class="hc l4"></span>${esc(s.more)}</div></div></section>`;

  // donut by category
  const byCat = {};
  Object.values(state.hist).forEach(h2 => Object.entries(h2).forEach(([c, n]) => byCat[c] = (byCat[c] || 0) + n));
  const cats = CATS.filter(c => byCat[c]);
  h += `<section class="sec">${band(s.byCat)}<div class="sheet parch">`;
  if (total) {
    const R = 52, C = 2 * Math.PI * R; let off = 0;
    const segs = cats.map(c => { const len = byCat[c] / total * C; const seg = `<circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--c-${c})" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 80 80)"/>`; off += len; return seg; }).join("");
    h += `<div class="donutwrap"><svg viewBox="0 0 160 160" role="img" aria-label="${esc(s.byCat)}"><circle cx="80" cy="80" r="${R}" fill="none" stroke="var(--track)" stroke-width="22"/>${segs}
        <text x="80" y="82" text-anchor="middle" style="font:600 30px var(--f-disp);fill:var(--ink)">${num(total)}</text><text x="80" y="102" text-anchor="middle" style="font:400 12px var(--f-body);fill:var(--ink-soft)">${esc(s.total)}</text></svg>
      <ul class="lgd">${cats.map(c => `<li style="--c:var(--c-${c})"><i></i>${esc(l.cats[c])}<b>${num(byCat[c])}</b></li>`).join("")}</ul></div>`;
  } else h += `<div class="empty" style="padding:16px">${esc(s.noData)}</div>`;
  h += `</div></section>`;

  // last 7 days bars
  const days = []; for (let i = 6; i >= 0; i--) days.push(addDays(t, -i));
  const max = Math.max(1, ...days.map(dayTotal));
  h += `<section class="sec">${band(s.week)}<div class="sheet parch"><div class="bars">${days.map(k => `<div class="bcol${k === t ? " today" : ""}"><span class="bn">${num(dayTotal(k))}</span><span class="bv" style="height:${Math.round(dayTotal(k) / max * 100)}%"></span></div>`).join("")}</div>
    <div class="blabels">${days.map(k => `<span>${esc(l.weekShort[wdOf(k)])}</span>`).join("")}</div></div></section>`;

  // category progress (the old categories card)
  const used = CATS.filter(k => state.tasks.some(x => x.cat === k));
  h += `<section class="sec">${band(s.cats)}<div class="sheet parch cats">${(used.length ? used : CATS.slice(0, 4)).map(k => {
    const items = state.tasks.filter(x => x.cat === k), dn = items.filter(isDone).length, dl = items.filter(isRep).length;
    return `<button type="button" class="cat" data-act="filterGo" data-k="${k}" style="--c:var(--c-${k})"><span class="thumb">${catIcon(k)}</span><span><div class="nm">${esc(l.cats[k])}</div><div class="ds">${esc(s.catDesc(num(items.length - dn), dl ? num(dl) : 0))}</div>${bar(pctOf(dn, items.length))}</span></button>`;
  }).join("")}</div></section>`;
  return h + foot();
};

/* ---------- render ---------- */
function render() {
  const l = L();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = RTL.has(state.lang) ? "rtl" : "ltr"; document.documentElement.classList.toggle("arab", RTL.has(state.lang));
  moonSeq = 0;
  const r = state.route.name;
  $("view").innerHTML = (VIEWS[r] || VIEWS.home)();
  // settings always sits at the physical right end of the bar: last in English, first in right-to-left Persian
  const navKeys = RTL.has(state.lang) ? ["settings", "home", "tasks", "calendar", "stats"] : ["home", "tasks", "calendar", "stats", "settings"];
  $("nav").innerHTML = navKeys.map(k => `<button type="button" data-act="go" data-to="${k}" aria-label="${esc(k === "settings" ? SET_T[state.lang].title : l.nav[k])}" ${r === k || (r === "task" && k === "tasks") || (r === "setsub" && k === "settings") ? 'aria-current="page"' : ""}><i class="nicon" style="--m:url('${NAV_IMG[k]}')" aria-hidden="true"></i></button>`).join("");
  $("fab").setAttribute("aria-label", l.quick.title);
  $("fab").hidden = true;   // no floating + any more; tasks are added from the Tasks page
  document.body.classList.toggle("light", r === "settings" || r === "setsub");
  applyTheme(state.settings.theme);
  $("toast-undo").textContent = l.undo;
  renderModal(); renderReminder();
  const heat = $("heat"); if (heat) heat.scrollLeft = RTL.has(state.lang) ? -heat.scrollWidth : heat.scrollWidth;
  if (refocus) { const el = $(refocus); refocus = null; if (el) el.focus(); }
}

/* the add-task sheet: slides up from the bottom, three steps — 1 name, 2 section, 3 date/time/repeat/note — then Add */
function renderModal() {
  const l = L(), q = l.quick, wz = WIZ_T[state.lang] || WIZ_T.en, box = $("overlay"), w = state.wiz;
  if (!state.modal || !w) { box.innerHTML = ""; return; }
  const dots = [1, 2, 3].map(i => `<i class="${i === w.step ? "on" : i < w.step ? "past" : ""}"></i>`).join("");
  let body = "", foot = "";
  const cw = CDW_T[state.lang] || CDW_T.en, isCount = w.kind === "count", title = isCount ? l.countdowns : q.title;
  if (isCount && w.step === 1) {
    body = `<div class="wz-q">${esc(cw.name)}</div>
      <form data-form="wizName"><input type="text" class="wz-in" id="wiz-name" maxlength="80" autocomplete="off" placeholder="${esc(l.cd.ph)}" value="${esc(w.text)}"></form>`;
    foot = `<button type="button" class="btn ghost" data-act="closeModal">${esc(q.cancel)}</button><button type="button" class="btn" id="wiz-next" data-act="wizNext" ${w.text.trim() ? "" : "disabled"}>${esc(wz.next)}</button>`;
  } else if (isCount && w.step === 2) {
    body = `<div class="wz-q">${esc(cw.kind)}</div><div class="wz-cats">${CD_KINDS.map(k => `<button type="button" class="wz-cat" data-act="wizKind" data-k="${k}" aria-pressed="${w.icon === k}"><span class="thumb">${evIcon({ icon: k })}</span><span>${esc(cdKindName(k))}</span></button>`).join("")}</div>`;
    foot = `<button type="button" class="btn ghost" data-act="wizBack">${esc(l.d.back)}</button><button type="button" class="btn" data-act="wizNext">${esc(wz.next)}</button>`;
  } else if (isCount) {
    body = `<div class="wz-q">${esc(cw.when)}</div>
      <div class="wz-f"><label for="wiz-date">${esc(cw.when)}</label><input type="date" class="pill" id="wiz-date" value="${esc(w.due)}"></div>
      <div class="wz-f"><label for="wiz-yearly">${esc(l.cd.yearly)}</label><input type="checkbox" id="wiz-yearly" class="wz-check" ${w.yearly ? "checked" : ""}></div>`;
    foot = `<button type="button" class="btn ghost" data-act="wizBack">${esc(l.d.back)}</button><button type="button" class="btn" id="wiz-add" data-act="wizAddCount" ${w.due ? "" : "disabled"}>${esc(l.cd.add)}</button>`;
  } else if (w.step === 1) {
    body = `<div class="wz-q">${esc(wz.name)}</div>
      <form data-form="wizName"><input type="text" class="wz-in" id="wiz-name" maxlength="200" autocomplete="off" placeholder="${esc(l.placeholder)}" value="${esc(w.text)}"></form>`;
    foot = `<button type="button" class="btn ghost" data-act="closeModal">${esc(q.cancel)}</button><button type="button" class="btn" id="wiz-next" data-act="wizNext" ${w.text.trim() ? "" : "disabled"}>${esc(wz.next)}</button>`;
  } else if (w.step === 2) {
    body = `<div class="wz-q">${esc(wz.cat)}</div><div class="wz-cats">${CATS.map(c => `<button type="button" class="wz-cat" data-act="wizCat" data-c="${c}" aria-pressed="${w.cat === c}" style="--c:var(--c-${c})"><span class="thumb">${catIcon(c)}</span><span>${esc(l.cats[c])}</span></button>`).join("")}</div>`;
    foot = `<button type="button" class="btn ghost" data-act="wizBack">${esc(l.d.back)}</button><button type="button" class="btn" data-act="wizNext">${esc(wz.next)}</button>`;
  } else {
    body = `<div class="wz-q">${esc(wz.more)}</div>
      <div class="wz-f"><label for="wiz-date">${esc(q.date)}</label><input type="date" class="pill" id="wiz-date" value="${esc(w.due)}"></div>
      <div class="wz-f"><label for="wiz-time">${esc(l.d.time)}</label><input type="time" class="pill" id="wiz-time" value="${esc(w.time)}"></div>
      <div class="wz-f col"><label>${esc(l.d.repeat)}</label>${dayChips(w.days)}</div>
      <div class="wz-f col"><label for="wiz-note">${esc(l.d.note)}</label><textarea class="note" id="wiz-note" maxlength="4000" placeholder="${esc(l.d.notePh)}">${esc(w.note)}</textarea></div>`;
    foot = `<button type="button" class="btn ghost" data-act="wizBack">${esc(l.d.back)}</button><button type="button" class="btn" data-act="wizAdd">${esc(l.add)}</button>`;
  }
  box.innerHTML = `<div class="modal sheetup" data-act="closeModal"><div class="box" role="dialog" aria-modal="true" aria-label="${esc(title)}">${band(esc(title), `<span class="wz-dots" aria-label="${w.step}/3">${dots}</span>`)}<div class="sheet parch">
    ${body}<div class="mrow wz-foot">${foot}</div></div></div></div>`;
  if (w.step === 1) {
    const inp = $("wiz-name");
    inp.addEventListener("input", () => { w.text = inp.value; $("wiz-next").disabled = !inp.value.trim(); });
    setTimeout(() => inp.focus(), 40);
  }
  if (isCount && w.step === 3) {   // Add turns on once a date is picked
    const d = $("wiz-date");
    d.addEventListener("input", () => { w.due = d.value; $("wiz-add").disabled = !d.value; });
    d.addEventListener("change", () => { w.due = d.value; $("wiz-add").disabled = !d.value; });
  }
}
// keep what's typed on step 3 when moving back and forth
function readWizDetails() {
  const w = state.wiz; if (!w || w.step !== 3) return;
  if (w.kind === "count") { w.due = $("wiz-date")?.value || ""; w.yearly = !!$("wiz-yearly")?.checked; return; }
  w.due = $("wiz-date")?.value || ""; w.time = $("wiz-time")?.value || ""; w.note = $("wiz-note")?.value || "";
  const box = document.querySelector("#overlay .adddays"); if (box) w.days = readDays(box);
}

function renderReminder() {
  const l = L(), box = $("remind"), x = state.tasks.find(y => y.id === state.remindId);
  if (!x) { state.remindId = null; box.innerHTML = ""; return; }
  box.innerHTML = `<div class="rem" role="alertdialog" aria-label="${esc(l.rem.title)}">${band(esc(l.rem.title), `<button type="button" class="iconbtn" data-act="remClose" aria-label="${esc(l.rem.close)}">${X_SVG}</button>`, `<span class="lico" style="width:24px;height:24px;color:var(--moonglow)">${ICON("bell")}</span>`)}
    <div class="sheet parch"><div class="rtext"><span>${esc(x.text)}</span><time>${esc(fmtTime(x.time))}</time></div>
    <div class="ract">${snoozeOn() ? `<button type="button" data-act="remSnooze">${esc((SNOOZE_T[state.lang] || SNOOZE_T.en).later(num(snoozeMin())))}</button>` : ""}<button type="button" data-act="remResched">${esc(l.rem.resched)}</button><button type="button" data-act="remDone">${esc(l.rem.complete)}</button></div></div></div>`;
}

// in-page reminders: fire while the page is open, once per task per day
function checkReminders() {
  if (state.remindId || state.mode === "loading" || state.settings.remind === false) return;
  const t = today(), hm = nowHM();
  // remind "lead" minutes before the task's time (set in Settings › Customize › Reminder)
  const lead = state.settings.lead || 0, early = (tm) => { const [hh, mm] = tm.split(":").map(Number), v = Math.max(0, hh * 60 + mm - lead); return `${pad(Math.floor(v / 60))}:${pad(v % 60)}`; };
  const x = state.tasks.find(y => y.time && y.remind && dueOn(y, t) && !doneOn(y, t) && y.reminded !== t && early(y.time) <= hm && !(snooze[y.id] > Date.now()));
  if (x) { state.remindId = x.id; renderReminder(); }
}

/* ---------- navigation ---------- */
function go(name, id) {
  if (name === "calendar" && state.route.name !== "calendar") state.calSel = null;   // calendar opens with no day picked
  if (state.route.name !== name || state.route.id !== id) state.prev.push(state.route);
  if (state.prev.length > 20) state.prev.shift();
  state.route = { name, id };
  render(); window.scrollTo(0, 0);
}
function back() { state.route = state.prev.pop() || { name: "home" }; if (state.route.name === "task" && !curTask()) state.route = { name: "tasks" }; render(); }

/* ---------- sparkle burst when a task is ticked ---------- */
// little stars and dots pop out of the checkbox, fly outwards and fade, with a soft ring and a bounce of the box
function sparkBurst(from) {
  const r = from.getBoundingClientRect(); if (!r.width || !from.animate) return;
  const layer = document.createElement("div");
  layer.className = "burst";
  layer.style.left = (r.left + r.width / 2) + "px"; layer.style.top = (r.top + r.height / 2) + "px";
  document.body.appendChild(layer);
  const cols = ["#FFD86B", "#F6C25A", "#E8A93A", "#FFE9A8", "#F2B84B"];   // gold only
  const ring = document.createElement("b"); layer.appendChild(ring);
  ring.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: .9 }, { transform: "translate(-50%,-50%) scale(2.4)", opacity: 0 }], { duration: 520, easing: "cubic-bezier(.2,.8,.3,1)" });
  const N = 14;
  for (let i = 0; i < N; i++) {
    const p = document.createElement("i"), star = i % 2 === 0, size = star ? 9 + Math.random() * 6 : 4 + Math.random() * 3;
    if (star) p.className = "st";
    p.style.width = p.style.height = size + "px";
    p.style.background = cols[i % cols.length];
    layer.appendChild(p);
    const ang = (i / N) * Math.PI * 2 + Math.random() * 0.45, dist = 24 + Math.random() * 30;
    const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist, rot = (Math.random() - .5) * 240;
    p.animate([
      { transform: "translate(-50%,-50%) scale(.2)", opacity: 1, easing: "cubic-bezier(.15,.85,.3,1)" },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${rot * .6}deg)`, opacity: 1, offset: .45, easing: "ease-in" },
      { transform: `translate(calc(-50% + ${dx * 1.2}px), calc(-50% + ${dy * 1.2 + 12}px)) scale(.3) rotate(${rot}deg)`, opacity: 0 }
    ], { duration: 900 + Math.random() * 300, fill: "forwards" });
  }
  from.animate([{ transform: "scale(1)" }, { transform: "scale(1.3)", offset: .35 }, { transform: "scale(.92)", offset: .7 }, { transform: "scale(1)" }], { duration: 420, easing: "ease-out" });
  setTimeout(() => layer.remove(), 1400);
}

/* ---------- toasts with undo ---------- */
function toast(msg, undoFn, onExpire) {
  if (toastExpire) { const f = toastExpire; toastExpire = null; f(); }
  toastUndo = undoFn; toastExpire = onExpire || null;
  $("toast-text").textContent = msg; $("toast").hidden = false; $("toast-undo").hidden = !undoFn;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $("toast").hidden = true; toastUndo = null; if (toastExpire) { const f = toastExpire; toastExpire = null; f(); } }, 5000);
}
$("toast-undo").onclick = () => { clearTimeout(toastTimer); toastExpire = null; if (toastUndo) toastUndo(); toastUndo = null; $("toast").hidden = true; };

/* ---------- actions ---------- */
function toggleTask(x) {
  const t = today();
  if (isRep(x)) {
    if (x.doneOn[t]) { delete x.doneOn[t]; histAdd(t, x.cat, -1); }
    else { x.doneOn[t] = true; histAdd(t, x.cat, 1); x.reminded = t; }
  } else if (x.done) {
    histAdd(x.doneAt ? dayKey(new Date(x.doneAt)) : t, x.cat, -1); x.done = false; x.doneAt = null;
  } else { x.done = true; x.doneAt = Date.now(); histAdd(t, x.cat, 1); x.reminded = t; }
  if (state.remindId === x.id) state.remindId = null;
  logToday(); changed();
}
// "Every day" plus Saturday…Friday as toggle chips; reading them back gives the repeat days (Sat = 0)
function dayChips(sel) {
  const l = L(), all = sel.length === 7;
  return `<div class="adddays"><button type="button" class="daychip" data-act="addDay" data-d="all" data-d-all aria-pressed="${all}">${esc(l.daily)}</button>` +
    ALL_DAYS.map(i => `<button type="button" class="daychip" data-act="addDay" data-d="${i}" aria-pressed="${sel.includes(i)}" title="${esc(l.weekDays[i])}">${esc(l.weekShort[i])}</button>`).join("") + `</div>`;
}
const readDays = (box) => box ? [...box.querySelectorAll(".daychip[data-d]:not([data-d-all])")].filter(b => b.getAttribute("aria-pressed") === "true").map(b => Number(b.dataset.d)) : [];
function newTask(text, cat, opts = {}) {
  text = String(text || "").trim(); if (!text) return null;
  const x = normTask({ id: uid(), text, cat, repeat: opts.repeat ? opts.repeat.slice() : opts.daily ? ALL_DAYS.slice() : [], due: opts.due || null, created: Date.now() });
  state.tasks.push(x); logToday(); return x;
}
function removeTasks(ids, msg) {
  const gone = state.tasks.filter(x => ids.includes(x.id));
  state.tasks = state.tasks.filter(x => !ids.includes(x.id));
  if (state.route.name === "task" && ids.includes(state.route.id)) { state.route = state.prev.pop() || { name: "tasks" }; if (state.route.name === "task") state.route = { name: "tasks" }; }
  logToday(); changed();
  toast(msg, () => { state.tasks.push(...gone); logToday(); changed(); },
    // photos are deleted for good only once undo is no longer possible
    () => gone.forEach(x => x.files.forEach(f => { if (assetsNs) assetsNs.delete(f.id).catch(() => {}); })));
}
function findList(id) { return state.lists.find(l => l.id === id); }

const ACT = {
  xmasToggle: () => { if (state.settings.xmasOff) delete state.settings.xmasOff; else state.settings.xmasOff = true; applyXmas(); changed(); },
  setCal: (el) => { const v = el.dataset.v; if (v === "auto") delete state.settings.cal; else state.settings.cal = v; state.calMonth = null; changed(); },
  pinWidget: (el) => { try { AndroidBridge.pinWidget(el.dataset.v); } catch (e) {} },
  tonePick: () => { try { AndroidBridge.pickSound(); } catch (e) {} },
  toneDefault: () => { try { AndroidBridge.resetSound(); } catch (e) {} render(); },
  toneTest: () => { try { AndroidBridge.testSound((TONE_T[state.lang] || TONE_T.en).tone); } catch (e) {} },
  go: (el) => go(el.dataset.to),
  back: () => back(),
  lang: (el) => { if (!T[el.dataset.lang]) return; state.lang = el.dataset.lang; lsSet("todo.lang", state.lang); state.calMonth = null; render(); },
  langPick: () => { state.langOpen = !state.langOpen; render(); },
  open: (el) => go("task", el.dataset.id),
  // ticking a task: the line slowly strikes through it, then the row folds away and the task reappears at the end of the list
  toggle: (el) => {
    const x = state.tasks.find(y => y.id === el.dataset.id); if (!x) return;
    const li = el.closest("li[data-row]");
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isDone(x) && !reduce) sparkBurst(el);
    if (isDone(x) || !li || reduce || li.classList.contains("striking")) { toggleTask(x); return; }
    li.classList.add("striking");
    setTimeout(() => {
      // FLIP: remember where every row is, re-sort, then glide each row from its old spot to its new one,
      // so the finished task rolls down past the tasks below it while they slide up to fill the gap
      const before = {};
      document.querySelectorAll("#view li[data-row]").forEach(r => { before[r.dataset.row] = r.getBoundingClientRect().top; });
      toggleTask(x);
      document.querySelectorAll("#view li[data-row]").forEach(r => {
        const was = before[r.dataset.row]; if (was === undefined) return;
        const dy = was - r.getBoundingClientRect().top; if (Math.abs(dy) < 1) return;
        const mover = r.dataset.row === x.id;
        if (mover) r.classList.add("rolling");
        const a = r.animate(mover
          ? [{ transform: `translateY(${dy}px) rotate(0deg)` }, { transform: `translateY(${dy * 0.5}px) rotate(${dy > 0 ? -1.2 : 1.2}deg)`, offset: .5 }, { transform: "translateY(0) rotate(0deg)" }]
          : [{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }],
          { duration: mover ? Math.min(1100, 650 + Math.abs(dy) * 0.6) : 520, easing: "cubic-bezier(.33,.8,.25,1)" });
        if (mover) a.onfinish = () => r.classList.remove("rolling");
      });
    }, 700);
  },
  delTask: (el) => removeTasks([el.dataset.id], L().deleted),
  filter: (el) => { state.filter = el.dataset.k; render(); },
  filterGo: (el) => { state.filter = el.dataset.k; go("tasks"); },
  suggest: (el) => { const box = document.querySelector('form[data-form="addTask"] .adddays'); newTask(el.dataset.text, el.dataset.cat, { repeat: box ? readDays(box) : (dailyDef(el.dataset.cat) ? ALL_DAYS : []) }); changed(); },
  // repeat-day chips in the add forms: toggled in place (no re-render) so a half-typed task isn't lost
  addDay: (el) => {
    const box = el.closest(".adddays"), days = [...box.querySelectorAll(".daychip[data-d]:not([data-d-all])")];
    if (el.dataset.d === "all") { const on = el.getAttribute("aria-pressed") !== "true"; days.forEach(d => d.setAttribute("aria-pressed", on)); }
    else el.setAttribute("aria-pressed", el.getAttribute("aria-pressed") !== "true");
    box.querySelector('[data-d-all]').setAttribute("aria-pressed", days.every(d => d.getAttribute("aria-pressed") === "true"));
    if (box.closest('form[data-form="addTask"]')) state.addDays = readDays(box);
  },
  setRemind: () => { state.settings.remind = state.settings.remind === false; if (!state.settings.remind) { state.remindId = null; } changed(); },
  setDaily: (el) => { const c = el.dataset.c; state.settings.dailyDef = { ...(state.settings.dailyDef || {}), [c]: !dailyDef(c) }; state.addDaily = undefined; changed(); },
  clearDone: () => { const ids = state.tasks.filter(x => !isRep(x) && x.done).map(x => x.id); if (ids.length) removeTasks(ids, L().cleared(num(ids.length))); },
  subToggle: (el) => { const s = curTask().sub.find(s => s.id === el.dataset.sid); if (s) { s.done = !s.done; changed(); } },
  subDel: (el) => { const x = curTask(); x.sub = x.sub.filter(s => s.id !== el.dataset.sid); changed(); },
  clearDue: () => { curTask().due = null; changed(); },
  clearTime: () => { const x = curTask(); x.time = null; changed(); },
  repDay: (el) => {
    const x = curTask(), d = Number(el.dataset.d);
    x.repeat = x.repeat.includes(d) ? x.repeat.filter(i => i !== d) : [...x.repeat, d].sort();
    if (!x.repeat.length) x.repeat = [d];
    logToday(); changed();
  },
  flag: () => { const x = curTask(); x.flag = !x.flag; changed(); },
  addFile: () => $("file-in").click(),
  delFile: (el) => {
    const x = curTask(), id = el.dataset.fid, f = x.files.find(f => f.id === id);
    x.files = x.files.filter(f => f.id !== id); changed();
    toast(L().removed, () => { x.files.push(f); changed(); }, () => { if (assetsNs) assetsNs.delete(id).catch(() => {}); });
  },
  calPrev: () => { state.calMonth = monthStart(addDays(state.calMonth, -1)); render(); },
  calNext: () => { state.calMonth = monthStart(addDays(state.calMonth, 32)); render(); },
  calDay: (el) => {
    state.calSel = state.calSel === el.dataset.k ? null : el.dataset.k;   // tap the same day again to hide its list
    if (!state.calSel) { render(); return; }
    if (monthStart(state.calSel) !== state.calMonth) state.calMonth = monthStart(state.calSel);
    render();
  },
  delEvent: (el) => {
    const i = state.events.findIndex(e => e.id === el.dataset.id); if (i < 0) return;
    const [e] = state.events.splice(i, 1); changed();
    toast(L().removed, () => { state.events.splice(i, 0, e); changed(); });
  },
  delList: (el) => {
    const i = state.lists.findIndex(l => l.id === el.dataset.id); if (i < 0) return;
    const [li] = state.lists.splice(i, 1); changed();
    toast(L().removed, () => { state.lists.splice(i, 0, li); changed(); });
  },
  itemToggle: (el) => { const it = findList(el.dataset.list)?.items.find(i => i.id === el.dataset.iid); if (it) { it.done = !it.done; changed(); } },
  itemDel: (el) => { const li = findList(el.dataset.list); if (li) { li.items = li.items.filter(i => i.id !== el.dataset.iid); changed(); } },
  quick: () => {
    const cat = state.filter !== "all" ? state.filter : "hygiene";
    state.wiz = { step: 1, text: "", cat, due: state.route.name === "calendar" && state.calSel ? state.calSel : "", time: "", days: dailyDef(cat) ? ALL_DAYS.slice() : [], note: "" };
    state.modal = true; refocus = null; renderModal();
  },
  wizNext: () => {
    const w = state.wiz; if (!w) return;
    if (w.step === 1) { w.text = ($("wiz-name")?.value || w.text).trim(); if (!w.text) return; }
    readWizDetails();
    w.step = Math.min(3, w.step + 1); renderModal();
  },
  quickCount: () => {
    state.wiz = { kind: "count", step: 1, text: "", icon: "cake", due: "", yearly: true };
    state.modal = true; refocus = null; renderModal();
  },
  wizKind: (el) => {
    state.wiz.icon = el.dataset.k;
    document.querySelectorAll("#overlay .wz-cat").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === el.dataset.k));
  },
  wizAddCount: () => {
    const w = state.wiz; if (!w) return;
    readWizDetails();
    if (!w.text.trim() || !w.due) return;
    state.events.push({ id: uid(), title: w.text.trim(), date: w.due, icon: w.icon, yearly: w.yearly });
    state.modal = false; state.wiz = null; renderModal(); changed();
  },
  wizBack: () => { const w = state.wiz; if (!w) return; readWizDetails(); w.step = Math.max(1, w.step - 1); renderModal(); },
  wizCat: (el) => {
    const w = state.wiz, c = el.dataset.c;
    if (w.cat !== c) { w.cat = c; w.days = dailyDef(c) ? ALL_DAYS.slice() : []; }   // the section's default repeat follows the pick
    document.querySelectorAll("#overlay .wz-cat").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c));
  },
  wizAdd: () => {
    const w = state.wiz; if (!w) return;
    readWizDetails();
    const x = newTask(w.text, w.cat, { repeat: w.days, due: w.days.length ? null : (w.due || null) });
    if (!x) return;
    x.time = w.time || null; x.note = w.note || "";
    state.modal = false; state.wiz = null; renderModal(); changed();
  },
  closeModal: (el, e) => { if (e.target !== el) return; state.modal = false; renderModal(); },
  remClose: () => { const x = state.tasks.find(y => y.id === state.remindId); if (x) { x.reminded = today(); changed(); } state.remindId = null; renderReminder(); },
  setPage: (el) => go("setsub", el.dataset.k),
  // water: update the glasses in place (no re-render) so the fill animation can play, then save
  water: (el) => {
    const t = today(), n = Number(el.dataset.n), cur = state.water[t] || 0;
    const next = n === cur ? n - 1 : n;
    state.water[t] = next; if (!next) delete state.water[t];
    document.querySelectorAll("#glasses .glass").forEach((g, i) => { g.classList.toggle("full", i < next); g.setAttribute("aria-pressed", i < next); });
    const wt = WATER_T[state.lang] || WATER_T.en, wc = $("wcount"); if (wc) wc.textContent = wt.of(num(next), num(WATER_GOAL));
    clearTimeout(saveTimer); saveTimer = setTimeout(() => { saveTimer = null; persist(); }, 400);
  },
  custToggle: (el) => { const n = { ...(state.settings.notif || {}) }, k = el.dataset.k; n[k] = k === "morning" ? !n.morning : n[k] === false; state.settings.notif = n; changed(); },
  setWidget: (el) => { state.settings.widget = el.dataset.v; changed(); },
  setLead: (el) => { state.settings.lead = Number(el.dataset.v); changed(); },
  setTheme: (el) => { state.settings.theme = el.dataset.v; changed(); },
  remSnooze: () => { snooze[state.remindId] = Date.now() + snoozeMin() * 60000; state.remindId = null; renderReminder(); },
  setSnooze: () => { state.settings.snooze = !snoozeOn(); changed(); },
  setSnoozeMin: (el) => { state.settings.snoozeMin = Number(el.dataset.v); changed(); },
  remResched: () => { const x = state.tasks.find(y => y.id === state.remindId); state.remindId = null; if (x) { x.reminded = today(); go("task", x.id); changed(); } },
  remDone: () => { const x = state.tasks.find(y => y.id === state.remindId); if (x) toggleTask(x); }
};

const CHG = {
  title: (el) => { const v = el.value.trim(); if (v) curTask().text = v; changed(); },
  cat: (el) => { curTask().cat = el.value; changed(); },
  due: (el) => { curTask().due = el.value || null; changed(); },
  time: (el) => { const x = curTask(); x.time = el.value || null; x.reminded = null; changed(); },
  remind: (el) => { curTask().remind = el.checked; changed(); },
  repeatMode: (el) => {
    const x = curTask();
    x.repeat = el.value === "none" ? [] : el.value === "daily" ? ALL_DAYS.slice() : (x.repeat.length && x.repeat.length < 7 ? x.repeat : [wdOf(today())]);
    logToday(); changed();
  },
  note: (el) => { curTask().note = el.value; changed(); },
  addCat: (el) => { state.addCat = el.value; state.addDays = undefined; render(); },
  addDaily: (el) => { state.addDaily = el.checked; },
  morningAt: (el) => { state.settings.notif = { ...(state.settings.notif || {}), morningAt: el.value || "08:00" }; changed(); }
};

const FORMS = {
  addTask: (f) => { const x = newTask(f.text.value, f.cat.value, { repeat: readDays(f.querySelector(".adddays")) }); if (x) { refocus = "task-input"; changed(); } },
  addSub: (f) => { const v = f.text.value.trim(); if (!v) return; curTask().sub.push({ id: uid(), text: v, done: false }); refocus = "sub-input"; changed(); },
  calAdd: (f) => { const x = newTask(f.text.value, f.cat.value, { due: state.calSel }); if (x) { refocus = "cal-input"; changed(); } },
  addList: (f) => { const v = f.name.value.trim(); if (!v) return; const id = uid(); state.lists.unshift({ id, name: v, icon: f.icon.value, items: [] }); refocus = "item-" + id; changed(); },
  addItem: (f) => { const li = findList(f.dataset.list), v = f.text.value.trim(); if (!li || !v) return; li.items.push({ id: uid(), text: v, done: false }); refocus = "item-" + li.id; changed(); },
  addEvent: (f) => { const v = f.title.value.trim(); if (!v || !f.date.value) return; state.events.push({ id: uid(), title: v, date: f.date.value, icon: f.icon.value, yearly: f.yearly.checked }); changed(); },
  wizName: () => ACT.wizNext(),   // Enter on the name moves to step 2
  quickAdd: (f, e) => {
    const x = newTask(f.text.value, f.cat.value, { repeat: f.date.value ? [] : readDays(f.querySelector(".adddays")), due: f.date.value || null });
    if (!x) return;
    state.modal = false;
    if (e.submitter && e.submitter.name === "more") { changed(); go("task", x.id); } else changed();
  }
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled) return;
  const f = ACT[el.dataset.act]; if (f) f(el, e);
});
document.addEventListener("change", (e) => {
  const el = e.target.closest("[data-chg]");
  if (el && CHG[el.dataset.chg] && (el.dataset.chg.startsWith("add") || el.dataset.chg === "morningAt" || curTask())) CHG[el.dataset.chg](el);
});
document.addEventListener("submit", (e) => {
  const f = e.target.closest("[data-form]"); if (!f) return;
  e.preventDefault();
  if (FORMS[f.dataset.form]) FORMS[f.dataset.form](f, e);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.modal) { state.modal = false; renderModal(); } });
$("file-in").addEventListener("change", async (e) => {
  const files = [...e.target.files]; e.target.value = "";
  const x = curTask(); if (!x || !assetsNs || !files.length) return;
  state.uploading = true; render();
  for (const file of files) {
    try { const r = await assetsNs.upload(file); x.files.push({ id: r.id, name: file.name }); }
    catch (err) { toast(L().d.uploadErr + (err && err.code === "too_large" ? " (20MB)" : "")); }
  }
  state.uploading = false; changed();
});

// new day, reminders
let shownDay = today();
setInterval(() => {
  if (today() !== shownDay) { shownDay = today(); logToday(); if (!isTyping()) render(); }
  checkReminders();
  pullSteps();
}, 20000);

/* ---------- swipe between the main sections ---------- */
// The page follows the finger while it drags; let go past ~22% of the width (or flick) and it slides out while the
// neighbouring section slides in, otherwise it springs back. Neighbours follow the bottom bar's on-screen order
// (mirrored in right-to-left languages). Settings is left out: it opens only from its button.
// Inner pages, open sheets and sideways-scrolling strips (filter chips, the year heatmap) keep their own gestures.
(function swipeNav() {
  const SWIPE = ["home", "tasks", "calendar", "stats"];
  let sx = 0, sy = 0, lastX = 0, lastT = 0, vx = 0, armed = false, dragging = false, busy = false;
  const view = () => $("view");
  const neighbour = (dir) => {   // dir -1: the section to the left on screen, +1: to the right
    const btns = [...document.querySelectorAll("#nav button[data-to]")]
      .filter(b => SWIPE.includes(b.dataset.to))
      .sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
    const i = btns.findIndex(b => b.dataset.to === state.route.name);
    return i < 0 ? null : (btns[i + dir] || null);
  };
  const setX = (x, o) => { const v = view(); v.style.transform = `translate3d(${x}px,0,0)`; v.style.opacity = o; };
  const clear = () => { const v = view(); v.style.transform = ""; v.style.opacity = ""; v.style.transition = ""; };

  document.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    armed = !!t && e.touches.length === 1 && !busy && SWIPE.includes(state.route.name) && !state.modal && !state.remindId &&
            !e.target.closest(".rail, .heat, input, textarea, select, .modal, .rem, #intro");
    dragging = false;
    if (!armed) return;
    sx = lastX = t.clientX; sy = t.clientY; lastT = performance.now(); vx = 0;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!armed) return;
    const t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (!dragging) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { armed = false; return; }   // it's a vertical scroll
      if (Math.abs(dx) < 10) return;
      dragging = true; view().style.transition = "none";
    }
    e.preventDefault();   // keep the page from scrolling while dragging sideways
    const now = performance.now();
    vx = (t.clientX - lastX) / Math.max(1, now - lastT); lastX = t.clientX; lastT = now;
    const has = neighbour(dx < 0 ? 1 : -1);
    const x = has ? dx : dx * 0.25;   // rubber band at the ends
    setX(x, 1 - Math.min(0.2, Math.abs(x) / innerWidth * 0.3));
  }, { passive: false });

  const finish = (e) => {
    if (!armed) return; armed = false;
    if (!dragging) return; dragging = false;
    const t = e.changedTouches[0], dx = (t ? t.clientX : lastX) - sx, W = innerWidth;
    const dir = dx < 0 ? 1 : -1, next = neighbour(dir);
    const go_ = next && (Math.abs(dx) > W * 0.15 || Math.abs(vx) > 0.3);
    const v = view();
    if (!go_) {   // spring back
      v.style.transition = "transform .2s cubic-bezier(.2,.8,.3,1), opacity .2s ease";
      setX(0, 1); setTimeout(clear, 210); return;
    }
    busy = true;
    v.style.transition = "transform .11s cubic-bezier(.4,0,1,1), opacity .11s ease";
    setX(-dir * W * 0.45, 0.2);
    setTimeout(() => {
      v.style.transition = "none";
      go(next.dataset.to);
      setX(dir * W * 0.25, 0.3);
      void v.offsetWidth;
      v.style.transition = "transform .18s cubic-bezier(.15,.85,.25,1), opacity .15s ease";
      setX(0, 1);
      setTimeout(() => { clear(); busy = false; }, 190);
    }, 110);
  };
  document.addEventListener("touchend", finish, { passive: true });
  document.addEventListener("touchcancel", finish, { passive: true });
})();

/* ---------- Christmas season: Dec 1 – Jan 15 ---------- */
// adds html.xmas (Santa hats on the cats) and lets soft snow fall from the top of the screen
// Settings has a switch to turn it off (settings.xmasOff); applyXmas() starts or stops everything to match
const xmasSeason = (d = new Date()) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 15);
let stopSnow = null, garlandDone = false;
// the pine garland for the card headers: a 96×26 tile of needles in several greens, plus two tiles of warm bulbs that
// take turns glowing. Drawn once with a fixed seed so every header looks the same.
// Drawn once with fixed seeds so every header and card looks the same each time:
//  --garland: a seamless 128×28 strip of pine, built from small twigs with needles on both sides (dark ones behind,
//             light ones in front); --gCapL / --gCapR: the two ends, where the twigs get shorter and thinner to a tip;
//  --xglow: warm bulbs scattered among the needles; --snowcap: a 200×16 strip of settled snow with an uneven top,
//             soft drops hanging off the edge and a cool shadow underneath.
function garlandArt() {
  if (garlandDone) return; garlandDone = true;
  const H = 28, W = 128, CAP = 48;
  const svgUrl = (w, h, inner) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${inner}</svg>`)}")`;
  const back = ["#173d23", "#1d4a2a", "#245c33"], front = ["#2f6f3d", "#3a824a", "#4c9a58", "#5aa863"];
  // pine between x0 and x1; taper(x) 0…1 scales twig length (0 = bare tip); wrap repeats twigs across the tile edges
  function pine(x0, x1, taper, seed, wrap) {
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const paths = {};
    const add = (col, d) => { paths[col] = (paths[col] || "") + d; };
    const stemY = (x) => H / 2 + Math.sin(x / W * Math.PI * 2) * 1.4;
    for (const layer of [0, 1]) {
      const pal = layer ? front : back, n = Math.round((x1 - x0) * (layer ? .5 : .4));
      for (let i = 0; i < n; i++) {
        const x = x0 + rnd() * (x1 - x0), s = taper(x); if (s < .08) continue;
        const up = rnd() < .5, side = rnd() < .5 ? -1 : 1;
        const ang = (up ? -1 : 1) * (15 + rnd() * 55) * Math.PI / 180;
        const dx = Math.cos(ang) * side, dy = Math.sin(ang), len = (layer ? 6 : 8.5 + rnd() * 3) * (.35 + .65 * s) + rnd() * 3 * s;
        const bx = x, by = stemY(x) + (rnd() - .5) * 3;
        for (const off of (wrap ? [-W, 0, W] : [0])) {
          const ox = bx + off; if (ox < x0 - 16 || ox > x1 + 16) continue;
          add("#3d4a26", `M${ox.toFixed(1)} ${by.toFixed(1)}l${(dx * len).toFixed(1)} ${(dy * len).toFixed(1)}`);
          for (let d = 1; d < len; d += 1.25) {
            const px = ox + dx * d, py = by + dy * d, nl = (2.6 + rnd() * 1.6) * (.6 + .4 * s) * (1 - d / len * .3);
            for (const sgn of [-1, 1]) {
              const a2 = Math.atan2(dy, dx) + sgn * (0.9 + rnd() * .3);
              add(pal[Math.floor(rnd() * pal.length)], `M${px.toFixed(1)} ${py.toFixed(1)}l${(Math.cos(a2) * nl).toFixed(1)} ${(Math.sin(a2) * nl).toFixed(1)}`);
            }
          }
        }
      }
    }
    // twig stems first, then back needles, then front needles
    const order = ["#3d4a26", ...back, ...front];
    return order.filter(c => paths[c]).map(c => `<path d="${paths[c]}" stroke="${c}" stroke-width="${c === "#3d4a26" ? .9 : 1.05}" stroke-linecap="round" fill="none"/>`).join("");
  }
  const glowDefs = `<defs><radialGradient id="g"><stop offset="0" stop-color="#fffbe6"/><stop offset=".28" stop-color="#ffe07a" stop-opacity=".95"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>`;
  const bulb = (x, y, r = 7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#g)"/><circle cx="${x}" cy="${y}" r="1.7" fill="#fffbe0"/>`;
  const capArt = pine(0, CAP, (x) => Math.min(1, Math.max(0, (x - 3) / 36)), 99, false) + glowDefs + bulb(32, 12, 6);
  const root = document.documentElement.style;
  root.setProperty("--garland", svgUrl(W, H, pine(0, W, () => 1, 7, true)));
  root.setProperty("--gCapL", svgUrl(CAP, H, capArt));
  root.setProperty("--gCapR", svgUrl(CAP, H, `<g transform="translate(${CAP} 0) scale(-1 1)">${capArt}</g>`));
  root.setProperty("--xglow", svgUrl(W, H, glowDefs + bulb(14, 11) + bulb(47, 17) + bulb(82, 10) + bulb(112, 16)));

  // settled snow: periodic bumps so the strip repeats without a seam
  const SW = 200, SH = 16;
  const drops = [[18, 3, 3.2], [52, 4.5, 2.2], [77, 2.6, 4], [118, 5, 2.6], [151, 3.2, 3.4], [183, 4, 1.8]];
  const per = (x, c) => { const d = Math.abs(x - c) % SW; return Math.min(d, SW - d); };
  const topY = (x) => { const t = x / SW * Math.PI * 2; return 3.2 - 1.1 * Math.sin(t * 3 + 1) - .6 * Math.sin(t * 7 + .4); };
  const botY = (x) => { const t = x / SW * Math.PI * 2; let y = 8.6 + .9 * Math.sin(t * 2 + .5) + .5 * Math.sin(t * 5 + 2); for (const [c, w, h] of drops) y += h * Math.exp(-((per(x, c) / w) ** 2)); return y; };
  let top = "", bot = "";
  for (let x = 0; x <= SW; x += 2) top += `${x ? "L" : "M"}${x} ${topY(x).toFixed(2)}`;
  for (let x = SW; x >= 0; x -= 2) bot += `L${x} ${botY(x).toFixed(2)}`;
  let under = ""; for (let x = 0; x <= SW; x += 2) under += `${x ? "L" : "M"}${x} ${(botY(x) - .8).toFixed(2)}`;
  const snow = `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f3f8fb"/><stop offset="1" stop-color="#d7e5ee"/></linearGradient></defs>` +
    `<path d="${top}${bot}Z" fill="url(#s)"/><path d="${under}" fill="none" stroke="#b7cad6" stroke-width="1.1" opacity=".7"/>` +
    `<path d="${top}" fill="none" stroke="#fff" stroke-width="1" opacity=".9"/>` +
    [[30, 5], [96, 4.4], [140, 5.6], [170, 4.2]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".7" fill="#fff"/>`).join("");
  root.setProperty("--snowcap", svgUrl(SW, SH, snow));
}
function applyXmas() {
  const on = xmasSeason() && !(state.settings && state.settings.xmasOff);
  if (on) garlandArt();
  document.documentElement.classList.toggle("xmas", on);
  if (!on) { if (stopSnow) { stopSnow(); stopSnow = null; } return; }
  if (stopSnow || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
  stopSnow = startSnow();
}
function startSnow() {
  const cv = document.createElement("canvas");
  cv.id = "snow"; cv.setAttribute("aria-hidden", "true");
  document.body.appendChild(cv);
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, dpr = 1, flakes = [], last = 0, raf = 0, stopped = false;
  // six-armed snow crystals, drawn once into small canvases: plain arms, arms with side branches, and feathery ones
  const crystal = (style) => {
    const S = 64, c = document.createElement("canvas"); c.width = c.height = S;
    const g = c.getContext("2d"); g.translate(S / 2, S / 2); g.strokeStyle = "#fff"; g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.save(); g.rotate(i * Math.PI / 3);
      g.lineWidth = 3.2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -28); g.stroke();
      g.lineWidth = 2.4;
      const branches = style === 0 ? [[-12, 7]] : style === 1 ? [[-10, 8], [-19, 6]] : [[-7, 5], [-13, 7], [-19, 6], [-24, 4]];
      for (const [y, l] of branches) { g.beginPath(); g.moveTo(0, y); g.lineTo(-l, y - l); g.moveTo(0, y); g.lineTo(l, y - l); g.stroke(); }
      g.restore();
    }
    g.fillStyle = "#fff"; g.beginPath(); g.arc(0, 0, 4, 0, 6.283); g.fill();
    return c;
  };
  const sprites = [crystal(0), crystal(1), crystal(2)];
  // most are small dots; some are crystals; a few are big, faint and slow, like the ones close to the eye
  const make = (top) => {
    const k = Math.random(), big = k > .93, cr = big || k > .6;
    const s = big ? 24 + Math.random() * 16 : cr ? 7 + Math.random() * 9 : 0;
    return { x: Math.random() * W, y: top ? -40 - Math.random() * 40 : Math.random() * H,
      r: 1 + Math.random() * 1.8, s, img: cr ? sprites[Math.floor(Math.random() * 3)] : null,
      rot: Math.random() * 6.28, spin: (Math.random() - .5) * (big ? .3 : .9),
      vy: big ? 12 + Math.random() * 10 : 18 + Math.random() * 32, sway: 8 + Math.random() * 16, ph: Math.random() * 6.28,
      a: big ? .16 + Math.random() * .14 : .5 + Math.random() * .45 };
  };
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, Math.max(28, W * H / 9000)));
    while (flakes.length < n) flakes.push(make(false));
    flakes.length = n;
  }
  function tick(t) {
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.vy * dt; f.ph += dt * 0.9; f.rot += f.spin * dt;
      const x = f.x + Math.sin(f.ph) * f.sway;
      if (f.y > H + 40) Object.assign(f, make(true));
      ctx.globalAlpha = f.a;
      if (f.img) {
        ctx.save(); ctx.translate(x, f.y); ctx.rotate(f.rot); ctx.drawImage(f.img, -f.s / 2, -f.s / 2, f.s, f.s); ctx.restore();
      } else {
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283); ctx.fill();
      }
    }
    raf = requestAnimationFrame(tick);
  }
  // pause while the app is in the background, so it costs no battery
  const vis = () => { if (stopped) return; if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
  size(); addEventListener("resize", size); document.addEventListener("visibilitychange", vis);
  raf = requestAnimationFrame(tick);
  return () => { stopped = true; cancelAnimationFrame(raf); removeEventListener("resize", size); document.removeEventListener("visibilitychange", vis); cv.remove(); };
}
applyXmas();

// the winter cat blinks every few seconds at a slightly random, natural pace (now and then twice in a row):
// the closed-eye picture is already loaded on top of the open one and is just made visible for ~150 ms
(function catBlink() {
  const cat = document.querySelector(".winter-cat"); if (!cat) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const blinkOnce = (then) => { cat.classList.add("blink"); setTimeout(() => { cat.classList.remove("blink"); if (then) setTimeout(then, 160); }, 150); };
  const next = () => setTimeout(() => {
    if (!document.hidden && document.documentElement.classList.contains("xmas")) {
      if (Math.random() < .2) blinkOnce(() => blinkOnce()); else blinkOnce();
    }
    next();
  }, 2800 + Math.random() * 3800);
  next();
})();

/* ---------- Android app bridge (only present inside the todomoon APK) ---------- */
// hand the saved state to Android so reminders, the morning summary and the widget work while the app is closed
function syncNative(body) { try { if (window.AndroidBridge) AndroidBridge.saveState(body || snapshotBody(), state.lang); } catch (e) {} }
// today's steps from the phone's step-counter sensor
function pullSteps() {
  try {
    if (!window.AndroidBridge) return;
    const n = AndroidBridge.getStepsToday();
    if (n >= 0 && state.steps[today()] !== n) { state.steps[today()] = n; if (state.route.name === "home" && !isTyping() && !state.modal) render(); }
  } catch (e) {}
}
// the phone's back button: close the add window, go back a page, or (on Home) let Android leave the app
window.__androidBack = () => {
  if (state.modal) { state.modal = false; renderModal(); return true; }
  if (state.route.name !== "home") { if (state.route.name === "setsub" || state.route.name === "task") back(); else go("home"); return true; }
  return false;
};
function isTyping() { const a = document.activeElement; return a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && /text|date|time/.test(a.type))); }

/* ---------- persistence: private per-viewer db doc, browser fallback ---------- */
let docRef = null, saving = false, pending = false, saveTimer = null, lastWritten = null;

function bodyOf(o) {
  o = o || {};
  const b = {};
  if (o.plant) b.plant = o.plant;   // kept untouched from the plant version
  b.tasks = o.tasks || []; b.log = o.log || {}; b.lists = o.lists || []; b.events = o.events || []; b.hist = o.hist || {}; b.settings = o.settings || {}; b.water = o.water || {}; b.steps = o.steps || {};
  return JSON.stringify(b);
}
const snapshotBody = () => bodyOf({ plant: state.keep.plant, tasks: state.tasks, log: state.log, lists: state.lists, events: state.events, hist: state.hist, settings: state.settings, water: state.water, steps: state.steps });
function applyBody(data) {
  data = data || {};
  state.tasks = Array.isArray(data.tasks) ? data.tasks.map(normTask) : [];
  state.log = { ...((data.plant && data.plant.log) || {}), ...(data.log || {}) };
  state.lists = Array.isArray(data.lists) ? data.lists.map(l => ({ ...l, items: (l.items || []).map(i => ({ ...i })) })) : [];
  state.events = Array.isArray(data.events) ? data.events.map(e => ({ ...e })) : [];
  state.hist = JSON.parse(JSON.stringify(data.hist || {}));
  state.settings = JSON.parse(JSON.stringify(data.settings || {}));
  state.water = { ...(data.water || {}) };
  state.steps = { ...(data.steps || {}) };
  state.keep = data.plant ? { plant: data.plant } : {};
}

function changed() {
  render();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveTimer = null; persist(); }, 400);
}
async function persist() {
  const body = snapshotBody();
  if (state.mode !== "db") { lsSet("todo.state", body); syncNative(body); return; }
  if (saving) { pending = true; return; }
  saving = true; state.sync = "saving";
  try { lastWritten = body; await docRef.set({ ...JSON.parse(body), updated: Date.now() }); state.sync = "saved"; }
  catch (e) { state.sync = "error"; }
  finally {
    saving = false;
    document.querySelectorAll(".foot > span:first-child").forEach(s => s.textContent = L().sync[state.sync]);
    if (pending) { pending = false; persist(); }
  }
}
function useLocal() {
  state.mode = "local"; state.sync = "local";
  try {
    const raw = lsGet("todo.state");
    if (raw) applyBody(JSON.parse(raw));
    else { const old = lsGet("todo.tasks"); applyBody(old ? { tasks: JSON.parse(old) } : null); }
  } catch (e) { applyBody(null); }
  if (pullWidget(true)) lsSet("todo.state", snapshotBody());
  applyXmas();   // the saved settings may turn the Christmas look off
  logToday(); pullSteps(); render(); checkReminders(); syncNative();
}
async function init() {
  render();
  useLocal();
}
// intro: plays once per app open, fades out after ~2.8s (shorter with reduced motion); a tap skips it
(function playIntro() {
  const el = $("intro"); if (!el) return;
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let gone = false;
  const end = () => { if (gone) return; gone = true; el.classList.add("done"); setTimeout(() => el.remove(), 600); };
  el.addEventListener("click", end);
  setTimeout(end, reduce ? 800 : 3200);
})();
init();
