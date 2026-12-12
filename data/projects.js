// لیست پروژه‌ها — برای اضافه کردن پروژه جدید، یک آبجکت به این آرایه اضافه کنید
const PROJECTS = [
  {
    id: "historical-timeline",
    title: "مدیریت رویدادها | خط زمان",
    summary: "ابزار وب برای ثبت، مدیریت و نمایش رویدادهای تاریخی روی خط زمان تعاملی.",
    description: [
      "این پروژه یک ابزار تحت وب برای ثبت، دسته‌بندی و نمایش رویدادهای تاریخی به صورت خط زمان (Timeline) تعاملی است.",
      "کاربران می‌توانند رویدادهای جدید اضافه کنند، تاریخ و توضیحات هر رویداد را مدیریت کنند و روند اتفاقات را به شکل منظم و بصری مرور نمایند."
    ],
    tags: ["HTML", "Timeline", "Web App", "GitHub Pages"],
    screenshots: [],
    links: [
      {
        label: "مشاهده دمو آنلاین",
        url: "https://ashrafim2006.github.io/histoircal-timeline/?view=manage-events",
        primary: true
      },
      {
        label: "مخزن گیت‌هاب",
        url: "https://github.com/ashrafim2006/histoircal-timeline",
        primary: false
      }
    ]
  },
  {
    id: "mashrace-ir",
    title: "وب‌سایت شخصی MASHRACE.IR",
    summary: "اولین پروژه وب من با ساختار چندصفحه‌ای، طراحی واکنش‌گرا، بخش مقالات و شبیه‌ساز بازی‌های فلش.",
    description: [
      "وب‌سایت شخصی من با هدف معرفی پروژه‌ها، انتشار مقالات فنی و ارائه آرشیو بازی‌های کلاسیک فلش طراحی و پیاده‌سازی شده است.",
      "ساختار سایت به صورت ماژولار و بدون وابستگی به فریم‌ورک‌های سنگین نوشته شده تا سریع، سبک و قابل توسعه باشد."
    ],
    tags: ["HTML", "CSS", "JS", "GitHub Pages"],
    screenshots: [],
    links: [
      {
        label: "صفحه اصلی سایت",
        url: "index.html",
        primary: true
      }
    ]
  },
  {
    id: "swf-runner",
    title: "اجراکننده بازی‌های فلش (SWF)",
    summary: "صفحه‌ای برای زنده کردن بازی‌های قدیمی با فرمت .swf به کمک موتور WebAssembly به نام Ruffle.",
    description: [
      "پس از توقف پشتیبانی مرورگرها از Adobe Flash Player، بسیاری از بازی‌ها و انیمیشن‌های قدیمی غیرقابل اجرا شدند.",
      "در این بخش با استفاده از موتور متن‌باز Ruffle (مبتنی بر WebAssembly)، امکان اجرای مستقیم و امن فایل‌های .swf داخل مرورگرهای مدرن فراهم شده است."
    ],
    tags: ["Ruffle", "WebAssembly", "SWF"],
    screenshots: [],
    links: [
      {
        label: "ورود به بخش بازی‌ها",
        url: "games.html",
        primary: true
      }
    ]
  }
];
