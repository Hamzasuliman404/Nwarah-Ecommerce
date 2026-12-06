    /* ============================================================
    ⚙️ الإعدادات — عدّل كل شيء من هنا فقط
    ============================================================ */
    const CONFIG = {
    // الشعار: ضع رابط صورة الشعار الحقيقي (أو Base64). إذا تُرك فارغاً يظهر الاسم فقط
    logo: "",
    // لو الصور الخارجية لا تظهر عندك: ضع الصور في مجلد images بجانب الملف واكتب المسار مثل "images/hero.jpg"
    // صورة خلفية القسم الأول (صورة جماعية للمنتجات) — صورة تجريبية، استبدلها بصورة العميل
    heroImage: "https://images.pexels.com/photos/8101134/pexels-photo-8101134.jpeg?auto=compress&cs=tinysrgb&w=1600",

    // رقم الواتساب بالصيغة الدولية بدون + أو أصفار
    phone: "201515117385",

    // اسم المتجر
    brand: { ar: "نوّاره", en: "Nawwara" },

    // الدول والعملات (الأسعار ثابتة لكل دولة، لا يوجد أي تحويل تلقائي)
    defaultCountry: "SA",
    countries: {
        SA: { name:{ar:"السعودية",en:"Saudi Arabia"}, flag:"🇸🇦", cur:{ar:"ر.س",en:"SAR"}, curName:{ar:"ريال سعودي",en:"Saudi Riyal"} },
        EG: { name:{ar:"مصر",en:"Egypt"},             flag:"🇪🇬", cur:{ar:"ج.م",en:"EGP"}, curName:{ar:"جنيه مصري",en:"Egyptian Pound"} },
        SD: { name:{ar:"السودان",en:"Sudan"},         flag:"🇸🇩", cur:{ar:"ج.س",en:"SDG"}, curName:{ar:"جنيه سوداني",en:"Sudanese Pound"} }
    },

    // الأصناف (أزرار الفلترة). كل منتج يشير إلى id الصنف
    categories: [
        { id:"serum",      ar:"سيروم",   en:"Serums" },
        { id:"cleanser",   ar:"غسول",    en:"Cleansers" },
        { id:"moisturizer",ar:"مرطب",    en:"Moisturizers" },
        { id:"sun",        ar:"واقي شمس",en:"Sun care" },
        { id:"eye",        ar:"العين",   en:"Eye care" }
    ],

    // المنتجات — (بيانات وصور تجريبية من Pexels). image: ضع رابط صورة المنتج الحقيقية أو Base64. benefits: فوائد تظهر في صفحة المنتج
    // prices: السعر الثابت لكل دولة. badge: اتركه null إن لم يلزم. color: لون الزجاجة البديلة
    products: [
        { id:"vitc", category:"serum", color:"#8a4b12", image:"https://images.pexels.com/photos/6167869/pexels-photo-6167869.jpeg?auto=compress&cs=tinysrgb&w=900",
        name:{ar:"سيروم فيتامين C",en:"Vitamin C Serum"},
        desc:{ar:"يفتّح البشرة ويمنحها إشراقة طبيعية",en:"Brightens skin for a natural glow"},
        size:"30 ml", rating:4.8, reviews:128, badge:{ar:"الأكثر مبيعاً",en:"Best seller"},
        ingredients:{ar:["فيتامين C","حمض الهيالورونيك","حمض المندليك","ألفا أربوتين","بانثينول"],en:["Vitamin C","Hyaluronic acid","Mandelic acid","Alpha arbutin","Panthenol"]},
        usage:{ar:"مرة يومياً صباحاً على بشرة نظيفة، ثم الترطيب وواقي الشمس.",en:"Once daily in the morning on clean skin, then moisturizer and sunscreen."},
        benefits:{ar:["يفتّح البشرة","حماية مضادة للأكسدة","ترطيب ونعومة"],en:["Brightens skin","Antioxidant protection","Hydrates & smooths"]},
        prices:{SA:95,EG:650,SD:28000} },
        { id:"ha", category:"serum", color:"#3d6b5a", image:"https://images.pexels.com/photos/2566853/pexels-photo-2566853.jpeg?auto=compress&cs=tinysrgb&w=900",
        name:{ar:"سيروم الهيالورونيك",en:"Hyaluronic Serum"},
        desc:{ar:"ترطيب عميق يدوم طوال اليوم",en:"Deep all-day hydration"},
        size:"30 ml", rating:4.7, reviews:96, badge:null,
        ingredients:{ar:["حمض الهيالورونيك","فيتامين B5","جلسرين"],en:["Hyaluronic acid","Vitamin B5","Glycerin"]},
        usage:{ar:"صباحاً ومساءً على بشرة رطبة.",en:"Morning and night on damp skin."},
        benefits:{ar:["ترطيب عميق","يملأ الخطوط الدقيقة","ملمس خفيف"],en:["Deep hydration","Plumps fine lines","Lightweight feel"]},
        prices:{SA:85,EG:580,SD:25000} },
        { id:"wash", category:"cleanser", color:"#2f5d8a", image:"https://images.pexels.com/photos/15569182/pexels-photo-15569182/free-photo-of-bottle-with-a-cosmetic-product.jpeg?cs=tinysrgb&dpr=1&w=900",
        name:{ar:"غسول الوجه اللطيف",en:"Gentle Face Wash"},
        desc:{ar:"ينظّف بعمق دون جفاف",en:"Cleans deeply without dryness"},
        size:"150 ml", rating:4.6, reviews:74, badge:null,
        ingredients:{ar:["النياسيناميد","الصبار","جلسرين"],en:["Niacinamide","Aloe vera","Glycerin"]},
        usage:{ar:"دلّكيه على الوجه المبلل ثم اشطفيه بالماء.",en:"Massage on wet face, then rinse."},
        benefits:{ar:["تنظيف لطيف","لا يسبب الجفاف","مناسب للاستخدام اليومي"],en:["Gentle cleansing","Won't dry skin","Suits daily use"]},
        prices:{SA:60,EG:420,SD:18000} },
        { id:"moist", category:"moisturizer", color:"#a8742a", image:"https://images.pexels.com/photos/7815016/pexels-photo-7815016.jpeg?auto=compress&cs=tinysrgb&w=900",
        name:{ar:"مرطب الترميم اليومي",en:"Daily Repair Moisturizer"},
        desc:{ar:"يرمّم حاجز البشرة ويهدّئها",en:"Repairs and calms the skin barrier"},
        size:"50 ml", rating:4.9, reviews:152, badge:{ar:"جديد",en:"New"},
        ingredients:{ar:["السيراميد","الباندينول","زبدة الشيا"],en:["Ceramides","Panthenol","Shea butter"]},
        usage:{ar:"صباحاً ومساءً بعد السيروم.",en:"Morning and night after serum."},
        benefits:{ar:["يرمّم حاجز البشرة","يهدّئ الاحمرار","ترطيب يدوم"],en:["Repairs skin barrier","Calms redness","Long-lasting moisture"]},
        prices:{SA:90,EG:620,SD:27000} },
        { id:"spf", category:"sun", color:"#c9892b", image:"https://images.pexels.com/photos/27544685/pexels-photo-27544685/free-photo-of-a-white-bottle-of-lotion-and-a-green-leaf-on-a-white-surface.jpeg?cs=tinysrgb&dpr=1&w=900",
        name:{ar:"واقي الشمس SPF50",en:"Sunscreen SPF50"},
        desc:{ar:"حماية عالية بملمس خفيف",en:"High protection, lightweight feel"},
        size:"50 ml", rating:4.7, reviews:110, badge:null,
        ingredients:{ar:["فلاتر UVA/UVB","فيتامين E","الصبار"],en:["UVA/UVB filters","Vitamin E","Aloe vera"]},
        usage:{ar:"آخر خطوة صباحاً، وجدّديه كل ساعتين عند التعرض للشمس.",en:"Last morning step; reapply every 2 hours in the sun."},
        benefits:{ar:["حماية UVA/UVB","ملمس خفيف","لا يترك أثراً أبيض"],en:["UVA/UVB protection","Lightweight","No white cast"]},
        prices:{SA:75,EG:520,SD:22000} },
        { id:"eye", category:"eye", color:"#6b4a8a", image:"https://images.pexels.com/photos/16378447/pexels-photo-16378447/free-photo-of-bottle-of-cosmetic-on-tray.jpeg?cs=tinysrgb&dpr=1&w=900",
        name:{ar:"كريم العين المنعش",en:"Refreshing Eye Cream"},
        desc:{ar:"يخفّف الهالات والانتفاخ",en:"Softens dark circles and puffiness"},
        size:"15 ml", rating:4.5, reviews:58, badge:null,
        ingredients:{ar:["الكافيين","الببتيدات","فيتامين K"],en:["Caffeine","Peptides","Vitamin K"]},
        usage:{ar:"كمية صغيرة حول العين مساءً بالتربيت.",en:"Dab a small amount around the eyes at night."},
        benefits:{ar:["يخفّف الهالات","يقلل الانتفاخ","ينعّم المنطقة"],en:["Softens dark circles","Reduces puffiness","Smooths the area"]},
        prices:{SA:80,EG:550,SD:24000} }
    ],

    // 🎁 باقات الروتين (أمثلة تجريبية). items: أرقام المنتجات داخل الباقة. prices: سعر الباقة الثابت لكل دولة (لا تحويل).
    // الخصم يُحسب تلقائياً بمقارنة سعر الباقة بمجموع أسعار منتجاتها. id الباقة يجب أن يكون فريداً ومختلفاً عن أرقام المنتجات.
    bundles: [
        { id:"bn-glow", items:["vitc","wash","spf"],
        name:{ar:"روتين الإشراقة",en:"Glow Routine"},
        desc:{ar:"للبشرة الباهتة: تنظيف وإشراقة وحماية.",en:"For dull skin: cleanse, brighten, protect."},
        prices:{SA:199,EG:1390,SD:59000} },
        { id:"bn-hydra", items:["ha","wash","moist"],
        name:{ar:"روتين الترطيب",en:"Hydration Routine"},
        desc:{ar:"للبشرة الجافة: ترطيب عميق وحاجز قوي.",en:"For dry skin: deep hydration and a strong barrier."},
        prices:{SA:205,EG:1420,SD:61000} },
        { id:"bn-full", items:["vitc","wash","moist","spf"],
        name:{ar:"الروتين الكامل",en:"Complete Routine"},
        desc:{ar:"كل ما تحتاجينه صباحاً ومساءً في باقة واحدة.",en:"Everything you need, morning and night, in one set."},
        prices:{SA:270,EG:1890,SD:81000} }
    ],

    // 📝 المدونة: كل موضوع فيه عنوان ومقتطف وصورة وتاريخ ومحتوى. العناوين الفرعية تبدأ بـ "## ". product: رقم منتج مرتبط (أو null)
    posts: [
    {
        "id": "vitc-guide",
        "tag": {
        "ar": "نصائح الاستخدام",
        "en": "Usage tips"
        },
        "date": "2026-12-01",
        "read": 3,
        "image": "https://images.pexels.com/photos/6167869/pexels-photo-6167869.jpeg?auto=compress&cs=tinysrgb&w=900",
        "product": "vitc",
        "title": {
        "ar": "كيف تستخدمين سيروم فيتامين C بالطريقة الصحيحة؟",
        "en": "How to use Vitamin C serum the right way"
        },
        "excerpt": {
        "ar": "متى تضعينه، وكم تحتاجين، وكيف تحفظينه ليبقى فعّالاً.",
        "en": "When to apply it, how much to use and how to store it."
        },
        "body": {
        "ar": [
            "سيروم فيتامين C من أشهر المنتجات لإشراقة البشرة، لكن فائدته تعتمد كثيراً على طريقة استخدامه.",
            "## متى أستخدمه؟",
            "الأفضل صباحاً بعد غسل الوجه وقبل المرطب وواقي الشمس، فهو مضاد أكسدة يساعد على حماية البشرة من أضرار الأشعة والتلوث.",
            "## كيف أبدأ؟",
            "ابدئي ببضع قطرات على الوجه، وجرّبيه أولاً على منطقة صغيرة خلف الأذن قبل الاستخدام الكامل. وإن كانت بشرتك حساسة فابدئي بمرات قليلة في الأسبوع ثم زيدي تدريجياً.",
            "## كيف أحفظه؟",
            "احفظيه بعيداً عن الضوء والحرارة وأغلقي العبوة جيداً، فالتعرض للهواء والضوء قد يقلل فعاليته. وتحوّل لونه إلى البني الداكن علامة على أنه تأكسد.",
            "## تنبيه",
            "لا تستغني عن واقي الشمس بعده. وإن شعرتِ بحرقة أو احمرار مستمر فأوقفي الاستخدام واستشيري الطبيب."
        ],
        "en": [
            "Vitamin C serum is a favorite for glowing skin, but results depend on how you use it.",
            "## When should I use it?",
            "Best in the morning after cleansing and before moisturizer and sunscreen. As an antioxidant it helps protect skin from sun and pollution damage.",
            "## How do I start?",
            "Begin with a few drops, and patch-test behind the ear first. If your skin is sensitive, start a few times a week and build up slowly.",
            "## How do I store it?",
            "Keep it away from light and heat and close the cap tightly, since air and light can reduce its potency. A dark brown color means it has oxidized.",
            "## A note",
            "Never skip sunscreen after it. If you feel burning or lasting redness, stop and ask a doctor."
        ]
        }
    },
    {
        "id": "routine",
        "tag": {
        "ar": "الروتين",
        "en": "Routine"
        },
        "date": "2026-11-20",
        "read": 3,
        "image": "https://images.pexels.com/photos/8101134/pexels-photo-8101134.jpeg?auto=compress&cs=tinysrgb&w=900",
        "product": null,
        "title": {
        "ar": "ترتيب روتين العناية بالبشرة خطوة بخطوة",
        "en": "Your skincare routine, step by step"
        },
        "excerpt": {
        "ar": "روتين صباحي ومسائي بسيط يناسب البداية.",
        "en": "A simple morning and evening routine to start with."
        },
        "body": {
        "ar": [
            "القاعدة العامة: ابدئي بالأخف قواماً وانتهي بالأثقل.",
            "## روتين الصباح",
            "غسول لطيف، ثم السيروم، ثم المرطب، وأخيراً واقي الشمس.",
            "## روتين المساء",
            "أزيلي واقي الشمس والمكياج أولاً، ثم الغسول، فالسيروم، فكريم العين، وأخيراً المرطب.",
            "## نصائح",
            "أدخلي منتجاً جديداً واحداً في كل مرة وانتظري أسبوعين تقريباً لتعرفي هل يناسب بشرتك. والثبات على الروتين عدة أسابيع أهم من كثرة المنتجات."
        ],
        "en": [
            "Rule of thumb: go from the lightest texture to the heaviest.",
            "## Morning",
            "Gentle cleanser, then serum, then moisturizer, and finally sunscreen.",
            "## Evening",
            "Remove sunscreen and makeup first, then cleanse, apply serum, eye cream and finish with moisturizer.",
            "## Tips",
            "Introduce one new product at a time and wait about two weeks to see if it suits you. Consistency over several weeks matters more than having many products."
        ]
        }
    },
    {
        "id": "sunscreen",
        "tag": {
        "ar": "الحماية",
        "en": "Protection"
        },
        "date": "2026-11-08",
        "read": 2,
        "image": "https://images.pexels.com/photos/27544685/pexels-photo-27544685/free-photo-of-a-white-bottle-of-lotion-and-a-green-leaf-on-a-white-surface.jpeg?cs=tinysrgb&dpr=1&w=900",
        "product": "spf",
        "title": {
        "ar": "لماذا واقي الشمس هو أهم خطوة؟",
        "en": "Why sunscreen is your most important step"
        },
        "excerpt": {
        "ar": "الكمية المناسبة ومتى تجدّدينه.",
        "en": "How much to use and when to reapply."
        },
        "body": {
        "ar": [
            "الشمس قوية في منطقتنا معظم أيام السنة، والتعرض المتكرر لها من أسباب البقع الداكنة وظهور علامات التقدم في السن مبكراً.",
            "## كم أضع؟",
            "كمية تعادل إصبعين تقريباً للوجه والرقبة.",
            "## متى أجدّده؟",
            "كل ساعتين تقريباً عند التعرض المباشر للشمس، وبعد التعرق أو السباحة.",
            "## هل أحتاجه في الأيام الغائمة؟",
            "نعم، فالأشعة تصل حتى مع الغيوم، وتصل كذلك عبر زجاج السيارة والنوافذ."
        ],
        "en": [
            "The sun is strong in our region most of the year, and repeated exposure contributes to dark spots and early signs of aging.",
            "## How much?",
            "About two fingers' length for face and neck.",
            "## When to reapply?",
            "Roughly every two hours in direct sun, and after sweating or swimming.",
            "## Cloudy days?",
            "Yes. UV reaches you through clouds, and through car and window glass."
        ]
        }
    },
    {
        "id": "hydration",
        "tag": {
        "ar": "الترطيب",
        "en": "Hydration"
        },
        "date": "2026-10-25",
        "read": 2,
        "image": "https://images.pexels.com/photos/2566853/pexels-photo-2566853.jpeg?auto=compress&cs=tinysrgb&w=900",
        "product": "ha",
        "title": {
        "ar": "ترطيب البشرة في الأجواء الحارة والجافة",
        "en": "Keeping skin hydrated in hot, dry weather"
        },
        "excerpt": {
        "ar": "عادات بسيطة وطريقة صحيحة لاستخدام الهيالورونيك.",
        "en": "Simple habits and the right way to use hyaluronic acid."
        },
        "body": {
        "ar": [
            "الجو الجاف والمكيفات قد يفقدان البشرة رطوبتها بسرعة.",
            "## الهيالورونيك بالطريقة الصحيحة",
            "ضعي السيروم على بشرة رطبة قليلاً، ثم ثبّتيه بمرطب حتى لا تتبخر الرطوبة.",
            "## حتى البشرة الدهنية تحتاج مرطباً",
            "اختاري قواماً خفيفاً بدل ترك الترطيب.",
            "## عادات صغيرة",
            "اغسلي وجهك بماء فاتر بدل الساخن جداً، وتجنبي فرك البشرة بقوة."
        ],
        "en": [
            "Dry air and air conditioning can quickly strip moisture from your skin.",
            "## Use hyaluronic acid properly",
            "Apply the serum on slightly damp skin, then seal it with a moisturizer so the moisture doesn't evaporate.",
            "## Even oily skin needs moisturizer",
            "Choose a light texture instead of skipping it.",
            "## Small habits",
            "Wash with lukewarm rather than very hot water, and avoid scrubbing hard."
        ]
        }
    }
    ],

    // رسالة الواتساب (القوالب)
    wa: {
        ar:{ greet:"السلام عليكم، أرغب بطلب التالي من نوّاره:", country:"الدولة", ship:"الشحن", free:"مجاني", total:"المجموع", ask:"الرجاء تأكيد الطلب، وسأرسل الاسم والعنوان:" },
        en:{ greet:"Hello, I'd like to order the following from Nawwara:", country:"Country", ship:"Shipping", free:"Free", total:"Total", ask:"Please confirm my order; I'll send my name and address:" }
    },

    // 🚚 الشحن والتوصيل — مخفي حالياً.
    // لتفعيله: غيّر enabled إلى true وعبّئ الرسوم. سيظهر تلقائياً في السلة والمجموع ورسالة الواتساب.
    // freeFrom: حد الشحن المجاني لكل دولة (null = غير مفعّل)
    shipping: {
        enabled: false,
        fee:      { SA:0, EG:0, SD:0 },
        freeFrom: { SA:null, EG:null, SD:null },
        note: {
        SA:{ar:"مدة التوصيل: يتم تأكيدها عبر واتساب.",en:"Delivery time confirmed via WhatsApp."},
        EG:{ar:"مدة التوصيل: يتم تأكيدها عبر واتساب.",en:"Delivery time confirmed via WhatsApp."},
        SD:{ar:"مدة التوصيل: يتم تأكيدها عبر واتساب.",en:"Delivery time confirmed via WhatsApp."}
        }
    }
    };

    /* ============================================================
    نصوص الواجهة
    ============================================================ */
    const T = {
    ar:{brand:"نوّاره",heroT:"إشراقة بشرتك تبدأ من هنا",heroP:"عناية بالبشرة بتركيبات نقيّة وفعّالة، بإشراف Dr. Tsabeeh Elzaky.",shop:"تسوّق الآن",f1:"منتجات أصلية",f2:"متوفر في السعودية ومصر والسودان",f3:"طلب سريع عبر واتساب",search:"ابحثي عن منتج...",all:"الكل",ing:"المكونات",use:"طريقة الاستخدام",cartT:"سلة التسوق",empty:"سلتك فارغة. أضيفي منتجاً للبدء.",sub:"المنتجات",ship:"الشحن",free:"مجاني",total:"المجموع",order:"اطلب عبر واتساب",clear:"تفريغ السلة",items:"قطع",view:"عرض السلة",none:"لا توجد منتجات مطابقة.",aboutT:"عن نوّاره",aboutP:"نوّاره علامة للعناية بالبشرة والشعر بإشراف Dr. Tsabeeh Elzaky. نؤمن أن العناية الجيدة تبدأ بمكوّنات نظيفة وروتين بسيط.",aboutS:"عناية بالبشرة والشعر بإشراف Dr. Tsabeeh Elzaky",ctT:"اختاري دولتك",ctP:"لتظهر الأسعار بعملتها.",contact:"تواصل عبر واتساب",rights:"جميع الحقوق محفوظة",add:"إضافة",addc:"أضف إلى السلة",mine:"سلتك",nvP:"المنتجات",nvA:"عن نوّاره",nvR:"الباقات",buT:"باقات الروتين",buP:"وفّري أكثر بشراء روتين كامل بسعر خاص.",save:"وفّري",nvB:"المدونة",blogT:"المدونة",blogP:"نصائح وأفكار للعناية ببشرتك واستخدام منتجاتك.",min:"دقائق قراءة",relP:"المنتج المذكور",viewP:"عرض المنتج",disc:"معلومات عامة وليست نصيحة طبية. استشيري طبيب الجلدية عند وجود حساسية أو مشكلة مستمرة."},
    en:{brand:"Nawwara",heroT:"Your glow starts here",heroP:"Clean, effective skincare, supervised by Dr. Tsabeeh Elzaky.",shop:"Shop now",f1:"Authentic products",f2:"Available in Saudi Arabia, Egypt & Sudan",f3:"Quick ordering on WhatsApp",search:"Search products...",all:"All",ing:"Ingredients",use:"How to use",cartT:"Your cart",empty:"Your cart is empty. Add a product to start.",sub:"Subtotal",ship:"Shipping",free:"Free",total:"Total",order:"Order via WhatsApp",clear:"Clear cart",items:"items",view:"View cart",none:"No matching products.",aboutT:"About Nawwara",aboutP:"Nawwara is a skin & hair care brand supervised by Dr. Tsabeeh Elzaky. We believe good care starts with clean ingredients and a simple routine.",aboutS:"Skin & hair care by Dr. Tsabeeh Elzaky",ctT:"Choose your country",ctP:"to see prices in your currency.",contact:"Chat on WhatsApp",rights:"All rights reserved",add:"Add",addc:"Add to cart",mine:"Your cart",nvP:"Products",nvA:"About",nvR:"Bundles",buT:"Routine bundles",buP:"Save more with a complete routine at a special price.",save:"Save",nvB:"Blog",blogT:"The Blog",blogP:"Tips and ideas for your skin and your products.",min:"min read",relP:"Featured product",viewP:"View product",disc:"General information, not medical advice. See a dermatologist for allergies or persistent concerns."}
    };

    /* ============================================================
    المنطق
    ============================================================ */
    const C=CONFIG, P=C.products, $=s=>document.querySelector(s);
    const ic={plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',minus:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',heart:'<svg viewBox="0 0 24 24"><path d="M20.8 5.6a5 5 0 0 0-7.100 0L12 7.300l-1.700-1.700a5 5 0 0 0-7.100 7.100l8.800 8.800 8.800-8.800a5 5 0 0 0 0-7.100z"/></svg>',wa:$('#fab').innerHTML,trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>'};

    let S={lang:"ar",country:C.defaultCountry,cart:{},fav:{}};
    let UI={cat:"all",q:"",detail:null,post:null};
    try{Object.assign(S,JSON.parse(localStorage.getItem("nw")||"{}"))}catch(e){}
    if(!C.countries[S.country])S.country=C.defaultCountry;
    if(!T[S.lang])S.lang="ar";
    S.cart=Object.fromEntries(Object.entries(S.cart||{}).filter(([id,q])=>[...P,...(C.bundles||[])].some(p=>p.id===id)&&q>0)); // تجاهل المنتجات المحذوفة
    const save=()=>{try{localStorage.setItem("nw",JSON.stringify(S))}catch(e){}};
    const tr=o=>o[S.lang], tx=k=>T[S.lang][k], cty=()=>C.countries[S.country];
    const money=n=>n.toLocaleString("en-US")+" "+tr(cty().cur);
    const find=id=>P.find(p=>p.id===id)||(C.bundles||[]).find(b=>b.id===id);

    function totals(){
    let sub=0,n=0;const lines=[];
    for(const id in S.cart){const p=find(id),q=S.cart[id];sub+=p.prices[S.country]*q;n+=q;lines.push({p,q})}
    let ship=0;const sh=C.shipping;
    if(sh.enabled&&n){const fr=sh.freeFrom[S.country];ship=(fr!=null&&sub>=fr)?0:sh.fee[S.country]}
    return{sub,n,lines,ship,total:sub+ship};
    }

    function waLink(){
    const w=C.wa[S.lang],t=totals(),c=cty();
    let m=w.greet+"\n\n";
    t.lines.forEach((l,i)=>m+=`${i+1}. ${tr(l.p.name)}${l.p.items?" ("+l.p.items.map(find).filter(Boolean).map(x=>tr(x.name)).join(" + ")+")":""} × ${l.q} = ${money(l.p.prices[S.country]*l.q)}\n`);
    m+=`\n${w.country}: ${c.flag} ${tr(c.name)}\n`;
    if(C.shipping.enabled)m+=`${w.ship}: ${t.ship?money(t.ship):w.free}\n`;
    m+=`${w.total}: ${money(t.total)}\n\n${w.ask}`;
    return "https://wa.me/"+C.phone+"?text="+encodeURIComponent(m);
    }

    const opts=(full)=>Object.entries(C.countries).map(([k,c])=>`<option value="${k}"${k===S.country?" selected":""}>${c.flag} ${full?tr(c.name):tr(c.cur)}</option>`).join("");

    function stars(p){return `<span class="stars" style="--p:${p.rating/5*100}%" aria-hidden="true">★★★★★</span><span>${p.rating} (${p.reviews})</span><span>• ${p.size}</span>`}
    const pic=p=>p.image?`<img src="${p.image}" alt="${tr(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=ph>'+this.alt+'</div>'">`:"";
    function card(p){
    const q=S.cart[p.id]||0;
    return `<article class="card"><div class="img" data-a="detail" data-id="${p.id}" role="button" tabindex="0" aria-label="${tr(p.name)}">${p.badge?`<span class="bdg">${tr(p.badge)}</span>`:""}
    <button class="fav${S.fav[p.id]?" on":""}" data-a="fav" data-id="${p.id}" aria-label="Favorite">${ic.heart}</button>${pic(p)}</div>
    <div class="bd"><h3 data-a="detail" data-id="${p.id}">${tr(p.name)}</h3><p class="ds">${tr(p.desc)}</p>
    <div class="meta">${stars(p)}</div>
    <div class="pr"><b>${money(p.prices[S.country])}</b><select class="csel" data-a="ctry" aria-label="Country">${opts(false)}</select></div>
    <div class="act">${q?`<div class="qty"><button data-a="dec" data-id="${p.id}" aria-label="-">${ic.minus}</button><b>${q}</b><button data-a="inc" data-id="${p.id}" aria-label="+">${ic.plus}</button></div>`:`<button class="add" data-a="inc" data-id="${p.id}" aria-label="${tx("add")}">${ic.plus}</button>`}</div>
    </div></article>`;
    }
    function lock(){document.body.style.overflow=(UI.detail||UI.post)?"hidden":""}
    const dt=d=>new Date(d).toLocaleDateString(S.lang==="ar"?"ar-EG-u-nu-latn":"en-GB",{day:"numeric",month:"long",year:"numeric"});
    const pimg=p=>p.image?`<img src="${p.image}" alt="${tr(p.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=ph>'+this.alt+'</div>'">`:"";
    function renderPosts(){$("#posts").innerHTML=(C.posts||[]).map(p=>`<article class="pc" data-a="post" data-id="${p.id}" role="button" tabindex="0" aria-label="${tr(p.title)}"><div class="pi">${pimg(p)}</div><div class="pb"><span class="tag">${tr(p.tag)}</span><h3>${tr(p.title)}</h3><p>${tr(p.excerpt)}</p><small>${dt(p.date)} · ${p.read} ${tx("min")}</small></div></article>`).join("")}
    function renderPost(){
    const el=$("#bp"),p=(C.posts||[]).find(x=>x.id===UI.post);
    if(!p){el.classList.remove("open");lock();return}
    const rel=p.product&&find(p.product);
    el.innerHTML=`<div class="pdin art"><button class="pill xb" data-a="postx" aria-label="Close">✕</button><div class="cover">${pimg(p)}</div><div class="abody"><span class="tag">${tr(p.tag)}</span><h1>${tr(p.title)}</h1><small class="ameta">${dt(p.date)} · ${p.read} ${tx("min")}</small>
    ${tr(p.body).map(x=>x.startsWith("## ")?`<h3>${x.slice(3)}</h3>`:`<p class="t">${x}</p>`).join("")}
    ${rel?`<div class="rel"><div><small class="ameta">${tx("relP")}</small><br><b>${tr(rel.name)}</b></div><button class="btn" data-a="relp" data-id="${rel.id}">${tx("viewP")}</button></div>`:""}
    <p class="disc">${tx("disc")}</p></div></div>`;
    el.classList.add("open");lock();
    }
    function renderDetail(){
    const el=$("#pd"),p=find(UI.detail);
    if(!p){el.classList.remove("open");lock();return}
    const q=S.cart[p.id]||0,t=totals(),sh=C.shipping;
    const mini=t.n?`<div class="mc"><h4>${tx("mine")}</h4>${t.lines.map(l=>`<div class="row"><span>${tr(l.p.name)} × ${l.q}</span><span>${money(l.p.prices[S.country]*l.q)}</span></div>`).join("")}
    <div class="row"><span>${tx("sub")}</span><span>${money(t.sub)}</span></div>${sh.enabled?`<div class="row"><span>${tx("ship")}</span><span>${t.ship?money(t.ship):tx("free")}</span></div><p class="note">${tr(sh.note[S.country])}</p>`:""}
    <div class="row tot"><span>${tx("total")}</span><span>${money(t.total)}</span></div><a class="wab" target="_blank" rel="noopener" href="${waLink()}">${ic.wa}${tx("order")}</a></div>`:"";
    el.innerHTML=`<div class="pdin"><button class="pill xb" data-a="closed" aria-label="Close">✕</button>
    <div class="pimg">${p.badge?`<span class="bdg">${tr(p.badge)}</span>`:""}${pic(p)}</div>
    <div class="pinfo"><h2>${tr(p.name)}</h2><div class="meta">${stars(p)}</div><p class="ds">${tr(p.desc)}</p>
    <ul class="bn">${tr(p.benefits).map(b=>`<li><i>✓</i>${b}</li>`).join("")}</ul>
    <h4>${tx("ing")}</h4><div class="ing">${tr(p.ingredients).map(i=>`<span>${i}</span>`).join("")}</div>
    <h4>${tx("use")}</h4><p class="ds">${tr(p.usage)}</p>
    <div class="pr"><b class="big">${money(p.prices[S.country])}</b><select class="csel" data-a="ctry" aria-label="Country">${opts(false)}</select></div>
    <div class="act2">${q?`<div class="qty"><button data-a="dec" data-id="${p.id}" aria-label="-">${ic.minus}</button><b>${q}</b><button data-a="inc" data-id="${p.id}" aria-label="+">${ic.plus}</button></div>`:`<button class="btn" data-a="inc" data-id="${p.id}">${tx("addc")}</button>`}</div>
    ${mini}<div class="trust"><span>✦ ${tx("f1")}</span><span>✦ ${tx("f2")}</span><span>✦ ${tx("f3")}</span></div></div></div>`;
    el.classList.add("open");lock();
    }

    function renderGrid(anim){
    renderBundles();
    const q=UI.q.trim().toLowerCase();
    const list=P.filter(p=>(UI.cat==="all"||p.category===UI.cat)&&(!q||(p.name.ar+p.name.en).toLowerCase().includes(q)));
    const g=$("#grid");g.classList.toggle("anim",!!anim);
    g.innerHTML=list.length?list.map(card).join(""):`<p class="empty" style="grid-column:1/-1">${tx("none")}</p>`;
    }
    function renderBundles(){
    const el=$("#bgrid");if(!el)return;
    el.innerHTML=(C.bundles||[]).map(b=>{
        const its=b.items.map(find).filter(Boolean),sum=its.reduce((a,p)=>a+p.prices[S.country],0),pr=b.prices[S.country],save=sum-pr,q=S.cart[b.id]||0;
        return `<article class="card bu"><div class="pics">${save>0?`<span class="bdg">${tx("save")} ${Math.round(save/sum*100)}%</span>`:""}${its.map(p=>`<div>${p.image?`<img src="${p.image}" alt="${tr(p.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">`:""}</div>`).join("")}</div>
        <div class="bd"><h3>${tr(b.name)}</h3><p class="ds">${tr(b.desc)}</p>
        <div class="pls">${its.map(p=>`<button data-a="detail" data-id="${p.id}">${tr(p.name)}</button>`).join("")}</div>
        <div class="pr"><div>${save>0?`<span class="old">${money(sum)}</span><br>`:""}<b>${money(pr)}</b></div></div>
        <div class="act">${q?`<div class="qty"><button data-a="dec" data-id="${b.id}" aria-label="-">${ic.minus}</button><b>${q}</b><button data-a="inc" data-id="${b.id}" aria-label="+">${ic.plus}</button></div>`:`<button class="add" data-a="inc" data-id="${b.id}" aria-label="${tx("add")}">${ic.plus}</button>`}</div></div></article>`}).join("");
    }
    function renderChips(){
    $("#chips").innerHTML=[{id:"all",ar:T.ar.all,en:T.en.all},...C.categories].map(c=>`<button class="chip${UI.cat===c.id?" on":""}" data-a="cat" data-id="${c.id}">${tr(c)}</button>`).join("");
    }
    function renderCountries(){
    $("#cs").innerHTML=Object.entries(C.countries).map(([k,c])=>`<button class="cc${k===S.country?" on":""}" data-a="pick" data-id="${k}"><em>${c.flag}</em><span><b>${tr(c.name)}</b><br><small>${tr(c.curName)}</small></span></button>`).join("");
    }
    function renderCart(bump){
    if(UI.detail)renderDetail();
    const t=totals(),sh=C.shipping;
    $("#hn").textContent=t.n;
    const bar=$("#bar");bar.classList.toggle("show",t.n>0);
    $("#bn").textContent=`${t.n} ${tx("items")} · ${tx("view")}`;$("#bt").textContent=money(t.total);
    if(bump){bar.classList.remove("bump");void bar.offsetWidth;bar.classList.add("bump")}
    if(!t.n){$("#dl").innerHTML=`<p class="empty">${tx("empty")}</p>`;$("#df").innerHTML="";if(!bump)return;closeCart();return}
    $("#dl").innerHTML=t.lines.map(({p,q})=>`<div class="it"><div class="t">${tr(p.name)}<small>${money(p.prices[S.country])}</small></div><div class="qty"><button data-a="dec" data-id="${p.id}" aria-label="-">${ic.minus}</button><b>${q}</b><button data-a="inc" data-id="${p.id}" aria-label="+">${ic.plus}</button></div><button class="pill" style="background:none;color:#a33;border:0;padding:0;width:40px;justify-content:center" data-a="del" data-id="${p.id}" aria-label="Remove">${ic.trash}</button></div>`).join("");
    $("#df").innerHTML=`<div class="row"><span>${tx("sub")}</span><span>${money(t.sub)}</span></div>`+
    (sh.enabled?`<div class="row"><span>${tx("ship")}</span><span>${t.ship?money(t.ship):tx("free")}</span></div><p class="note">${tr(sh.note[S.country])}</p>`:"")+
    `<div class="row tot"><span>${tx("total")}</span><span>${money(t.total)}</span></div>
    <a class="wab" target="_blank" rel="noopener" href="${waLink()}">${ic.wa}${tx("order")}</a>
    <button class="clr" data-a="clear">${tx("clear")}</button>`;
    }
    function renderAll(anim){renderGrid(anim);renderChips();renderCountries();renderCart();renderPosts();if(UI.post)renderPost();$("#hc").innerHTML=opts(true)}

    function applyLang(){
    const h=document.documentElement;h.lang=S.lang;h.dir=S.lang==="ar"?"rtl":"ltr";
    document.title=tr(C.brand)+" | "+(S.lang==="ar"?"Nawwara":"نوّاره");
    document.querySelectorAll("[data-i]").forEach(e=>e.textContent=tx(e.dataset.i));
    document.querySelectorAll("[data-ip]").forEach(e=>e.placeholder=tx(e.dataset.ip));
    $("#lb").textContent=S.lang==="ar"?"EN":"عربي";
    }
    const openCart=()=>{$("#dr").classList.add("open");$("#ov").classList.add("open")};
    const closeCart=()=>{$("#dr").classList.remove("open");$("#ov").classList.remove("open")};
    function setCountry(k){S.country=k;save();renderAll(false)}

    document.addEventListener("click",e=>{
    if(e.target.id==="pd"){UI.detail=null;renderDetail();return}
    if(e.target.id==="bp"){UI.post=null;renderPost();return}
    const b=e.target.closest("[data-a]");if(!b||b.tagName==="SELECT")return;
    const a=b.dataset.a,id=b.dataset.id;
    if(a==="inc"){S.cart[id]=(S.cart[id]||0)+1;save();renderGrid(false);renderCart(true);return}
    if(a==="dec"){S.cart[id]=(S.cart[id]||0)-1;if(S.cart[id]<=0)delete S.cart[id];save();renderGrid(false);renderCart(true);return}
    if(a==="del"){delete S.cart[id];save();renderGrid(false);renderCart(true);return}
    if(a==="clear"){S.cart={};save();renderGrid(false);renderCart(true);return}
    if(a==="fav"){S.fav[id]=!S.fav[id];save();renderGrid(false);return}
    if(a==="post"){UI.post=id;renderPost();return}
    if(a==="postx"){UI.post=null;renderPost();return}
    if(a==="relp"){UI.post=null;renderPost();UI.detail=id;renderDetail();return}
    if(a==="detail"){UI.detail=id;renderDetail();return}
    if(a==="closed"){UI.detail=null;renderDetail();return}
    if(a==="cat"){UI.cat=id;renderChips();renderGrid(true);return}
    if(a==="pick"){setCountry(id);return}
    if(a==="lang"){S.lang=S.lang==="ar"?"en":"ar";save();applyLang();renderAll(false);return}
    if(a==="open")openCart();
    if(a==="close")closeCart();
    });
    document.addEventListener("change",e=>{if(e.target.dataset.a==="ctry")setCountry(e.target.value)});
    $("#q").addEventListener("input",e=>{UI.q=e.target.value;renderGrid(true)});
    document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(UI.post){UI.post=null;renderPost()}else if(UI.detail){UI.detail=null;renderDetail()}else closeCart()}if(e.key==="Enter"&&e.target.dataset.a==="post"){UI.post=e.target.dataset.id;renderPost()}if(e.key==="Enter"&&e.target.dataset.a==="detail"){UI.detail=e.target.dataset.id;renderDetail()}});

    /* بدء التشغيل */
    const mark=C.logo?`<img src="${C.logo}" alt="">`:"";$("#lg").innerHTML=mark;$("#fl").innerHTML=mark;
    const hero=$(".hero");hero.style.backgroundImage="linear-gradient(135deg,#0d0d0d,#3a2c0c)";
    if(C.heroImage){const im=new Image();im.referrerPolicy="no-referrer";im.onload=()=>hero.style.backgroundImage=`linear-gradient(rgba(13,13,13,.55),rgba(13,13,13,.72)),url("${C.heroImage}")`;im.src=C.heroImage}
    const waBase="https://wa.me/"+C.phone;$("#fwa").href=waBase;$("#fab").href=waBase;
    $("#yr").textContent=new Date().getFullYear();
    applyLang();renderAll(true);
    {const L=[...document.querySelectorAll(".nv a")],M={shop:"shop",grid:"shop",bundles:"bundles",about:"about",blog:"blog"};
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)L.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+M[e.target.id]))}),{rootMargin:"-40% 0px -55% 0px"});
    Object.keys(M).forEach(id=>io.observe(document.getElementById(id)))}
