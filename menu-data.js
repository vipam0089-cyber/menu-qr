/* =====================================================================
   بيانات المحل — عدّل من هنا وبس.
   كل حاجة على الصفحة (الاسم، اللوجو، الأقسام، الأصناف، الأسعار،
   رقم الواتساب، رسوم التوصيل) بتتقرأ من الملف ده.
   ===================================================================== */
window.SHOP = {
  id: 'bustan',                                  // أي اسم لاتيني قصير، بيميّز سلة العميل على الجهاز
  name: 'مطعم البستان',
  eyebrow: 'منيو إلكتروني',
  tagline: 'مشويات على الفحم وأكل بيتي مصري، بيتعمل طلبك ساعة ما تطلبه.',
  logo: '',                                      // سيبه فاضي = حرف أول الاسم. أو حط رابط/مفتاح صورة
  cover: 'hero',
  openNow: true,
  openLabel: 'مفتوح الآن · لحد ٢ بالليل',
  closedLabel: 'مقفول دلوقتي',
  chips: ['توصيل ٣٠–٤٥ دقيقة', 'تقييم ٤.٨ من ٥', 'أقل طلب ١٠٠ ج.م'],

  whatsapp: '201000000000',                      // رقم واتساب المحل بالكود الدولي، من غير + ولا مسافات
  phone: '0100 000 0000',
  address: '٦٥ شارع مصطفى النحاس، مدينة نصر، القاهرة',
  hours: 'يوميًا من ١٢ الظهر لحد ٢ بالليل',
  deliveryNote: 'توصيل داخل مدينة نصر والمقطم · استلام من الفرع متاح',
  currency: 'ج.م',
  deliveryFee: 15,                               // رسوم التوصيل (0 = بدون)
  freeDeliveryOver: 250,                         // التوصيل مجانًا فوق الرقم ده (امسحها لو مش عايزها)
  minOrder: 100,
  orderTypes: ['delivery', 'pickup', 'table'],   // توصيل / استلام من الفرع / على الترابيزة

  categories: [
    {
      id: 'mezze',
      name: 'المقبلات',
      note: 'بتتقدم مع عيش بلدي سخن.',
      items: [
        {
          id: 'hummus', name: 'حمص بالطحينة', price: 45, photo: 'hummus',
          badge: 'الأكثر طلبًا',
          desc: 'حمص مخفوق بالطحينة وزيت الزيتون، عليه حمص صحيح وبابريكا وشمبر.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: 'طبق عادي', delta: 0 }, { label: 'طبق كبير', delta: 20 }] }
          ]
        },
        {
          id: 'moutabal', name: 'متبل باذنجان مشوي', price: 40,
          desc: 'باذنجان مشوي على الفحم، طحينة وليمون، بيدخّن خفيف.'
        },
        {
          id: 'fattoush', name: 'فتوش', price: 50, photo: 'fattoush',
          desc: 'خضار طازة، سمّاق، وخبز محمّص مقرمش على الوش.',
          options: [
            { label: 'إضافات', multi: true, choices: [{ label: 'جبنة بيضاء', delta: 12 }, { label: 'دبس رمان', delta: 8 }] }
          ]
        },
        {
          id: 'warak', name: 'ورق عنب', price: 65,
          desc: 'ورق عنب ملفوف بالإيد، محشي رز وبهارات، مع زيت زيتون وليمون.',
          badge: 'بيتعمل في البيت'
        }
      ]
    },
    {
      id: 'grill',
      name: 'المشويات',
      note: 'كل المشويات على الفحم، وبتتقدم مع عيش وطحينة وسلطة.',
      items: [
        {
          id: 'mixed', name: 'مشويات مشكل', price: 320, photo: 'mixed',
          badge: 'الأكثر طلبًا', badgeHot: true,
          desc: 'كفتة، شيش طاووق، وريش ضاني مع طماطم مشوية وبصل ورز خلطة.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: 'فردي', delta: 0 }, { label: 'لعيلتين', delta: 280 }] },
            { label: 'إضافات', multi: true, choices: [{ label: 'تومية زيادة', delta: 10 }, { label: 'رز خلطة زيادة', delta: 25 }] }
          ]
        },
        {
          id: 'tawook', name: 'شيش طاووق', price: 180, photo: 'tawook',
          desc: 'صدور فراخ متبّلة لبن وزبادي، مشوية على الفحم، مع تومية ومخلل.',
          options: [
            { label: 'الكمية', required: true, choices: [{ label: 'ربع كيلو', delta: 0 }, { label: 'نص كيلو', delta: 120 }] },
            { label: 'إضافات', multi: true, choices: [{ label: 'تومية زيادة', delta: 10 }, { label: 'مخلل زيادة', delta: 5 }] }
          ]
        },
        {
          id: 'kofta', name: 'كفتة مشوية', price: 160,
          desc: 'لحمة مفرومة طازة بالبقدونس والبصل، على الفحم، مع طحينة.'
        },
        {
          id: 'riyash', name: 'ريش ضاني', price: 380, soldOut: true,
          desc: 'ريش ضاني طرية متبّلة، بتتقدم مع رز خلطة. الكمية محدودة يوميًا.'
        }
      ]
    },
    {
      id: 'mains',
      name: 'الأطباق الرئيسية',
      items: [
        {
          id: 'chicken', name: 'فرخة مشوية بالرز', price: 190, photo: 'chicken',
          desc: 'نص فرخة مشوية بالزبدة والبهارات على رز خلطة باللوز المحمّص.',
          options: [
            { label: 'مع الرز؟', required: true, choices: [{ label: 'مع رز خلطة', delta: 0 }, { label: 'من غير رز', delta: -25 }] }
          ]
        },
        {
          id: 'bamia', name: 'بامية باللحمة', price: 175, photo: 'bamia',
          desc: 'بامية بالصلصة واللحمة الضاني في طاجن، بتتقدم مع رز أبيض.',
          badge: 'أكل بيتي'
        },
        {
          id: 'koshary', name: 'كشري بلدي', price: 60,
          desc: 'رز ومكرونة وعدس، صلصة وشطة ودقة، وبصل مقرمش على الوش.',
          options: [
            { label: 'الحجم', required: true, choices: [{ label: 'عادي', delta: 0 }, { label: 'كبير', delta: 15 }] },
            { label: 'إضافات', multi: true, choices: [{ label: 'بصل مقرمش زيادة', delta: 5 }, { label: 'حمص زيادة', delta: 7 }] }
          ]
        }
      ]
    },
    {
      id: 'sweets',
      name: 'الحلويات',
      items: [
        {
          id: 'omali', name: 'أم علي', price: 55, photo: 'omali',
          desc: 'طاجن أم علي بالكريمة والمكسرات والزبيب، بيتعمل طلبك.',
          options: [
            { label: 'إضافات', multi: true, choices: [{ label: 'مكسرات زيادة', delta: 15 }, { label: 'قشطة', delta: 12 }] }
          ]
        },
        {
          id: 'roz-belaban', name: 'رز بلبن', price: 40,
          desc: 'رز بلبن بالقرفة، بيتقدم ساقع.'
        }
      ]
    },
    {
      id: 'drinks',
      name: 'المشروبات',
      items: [
        {
          id: 'lemonade', name: 'ليمون بالنعناع', price: 35, photo: 'lemonade',
          desc: 'ليمون طازة ونعناع بلدي، تلج وميّة ساقعة.',
          options: [
            { label: 'السكر', required: true, choices: [{ label: 'عادي', delta: 0 }, { label: 'زيادة', delta: 0 }, { label: 'من غير سكر', delta: 0 }] }
          ]
        },
        {
          id: 'tea', name: 'شاي بالنعناع', price: 20,
          desc: 'شاي كشري بالنعناع الطازة، في براد.'
        },
        {
          id: 'turkish', name: 'قهوة تركي', price: 30,
          desc: 'قهوة تركي على الرملة، مظبوطة أو زيادة.'
        },
        {
          id: 'mango', name: 'عصير مانجو', price: 45,
          desc: 'مانجو طبيعي باللبن، من غير أي إضافات.',
          badge: 'موسمي'
        }
      ]
    }
  ]
};
