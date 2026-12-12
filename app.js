/* ==========================================================================
   MY HOME — Asosiy JavaScript Funksiyalari (script.js)
   60 ta mahsulot, 3 til (UZ/EN/RU), Dark/Light rejim, Qidiruv/Filtr/Saralash,
   Batafsil oyna, Savatcha, Sevimlilar, Login/Register, Buyurtma, FAQ, Aloqa.
   ========================================================================== */

   "use strict";

   /* ==========================================================================
      1. MAHSULOTLAR BAZASI (60 TA MAHSULOT)
      Har bir mahsulotga mos alohida rasm fayli (images/product-01.jpg .. 60.jpg)
      ========================================================================== */
   const PRODUCTS_DATA = [
     // 1-8: Divan va yumshoq mebellar
     {
       id: 1,
       name: { uz: "Zamonaviy 3 kishilik divan", en: "Modern 3-Seater Sofa", ru: "Современный 3-местный диван" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 5400000,
       oldPrice: 6400000,
       discount: 16,
       colors: ["Bej", "Kulrang", "Oltin"],
       size: "Katta",
       sizeText: { uz: "230 × 95 × 85 sm", en: "230 × 95 × 85 cm", ru: "230 × 95 × 85 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Tabiiy yog‘och karkas, velur mato", en: "Solid wood frame, velvet fabric", ru: "Каркас из дерева, велюр" },
       rating: 4.9,
       reviewsCount: 42,
       isNew: true,
       popularity: 98,
       image: "images/product-01.jpg",
       description: {
         uz: "Mehmonxona uchun yaratilgan keng va yumshoq 3 o‘rinli divan. Mustahkam yog‘och karkas hamda yuqori zichlikdagi ko‘pik uzoq muddat shaklini saqlaydi.",
         en: "Spacious and plush 3-seater sofa crafted for living rooms with a sturdy wood frame and high-density foam.",
         ru: "Просторный и мягкий 3-местный диван для гостиной с прочным деревянным каркасом и упругим наполнителем."
       }
     },
     {
       id: 2,
       name: { uz: "L shaklidagi burchak divan", en: "L-Shaped Corner Sofa", ru: "Угловой диван формы L" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 8200000,
       oldPrice: 9500000,
       discount: 14,
       colors: ["Bej", "Jigarrang"],
       size: "Katta",
       sizeText: { uz: "290 × 175 × 88 sm", en: "290 × 175 × 88 cm", ru: "290 × 175 × 88 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Qayin yog‘ochi, mustahkam mato", en: "Beech wood, durable upholstery", ru: "Массив бука, износостойкая ткань" },
       rating: 4.8,
       reviewsCount: 35,
       isNew: true,
       popularity: 95,
       image: "images/product-02.jpg",
       description: {
         uz: "Katta oilaviy dam olish zonalari uchun burchak divan. Qulay yonbosh qismi va chuqur o‘rindiqlari bilan ajralib turadi.",
         en: "Corner sofa ideal for large family lounges featuring a relaxing chaise section and deep seats.",
         ru: "Угловой диван для просторных гостиных с удобной оттоманкой и глубокой посадкой."
       }
     },
     {
       id: 3,
       name: { uz: "Klassik divan", en: "Classic Sofa", ru: "Классический диван" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 6900000,
       oldPrice: 7800000,
       discount: 12,
       colors: ["Jigarrang", "Oltin", "Bej"],
       size: "Katta",
       sizeText: { uz: "225 × 92 × 94 sm", en: "225 × 92 × 94 cm", ru: "225 × 92 × 94 см" },
       material: "Yog‘och",
       materialText: { uz: "O‘ymakor yog‘och detallar, baxmal", en: "Carved wood accents, velvet", ru: "Резное дерево, бархат" },
       rating: 4.7,
       reviewsCount: 28,
       isNew: false,
       popularity: 84,
       image: "images/product-03.jpg",
       description: {
         uz: "Nafis klassik uslubdagi divan. Oltin va jigarrang rang uyg‘unligi interyerga aristokratik ko‘rinish bag‘ishlaydi.",
         en: "Refined classic sofa with warm brown and gold accents for an elegant interior.",
         ru: "Изысканный классический диван с благородными деталями в коричневых и золотистых тонах."
       }
     },
     {
       id: 4,
       name: { uz: "Yumshoq kreslo", en: "Lounge Armchair", ru: "Мягкое кресло" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 2350000,
       oldPrice: 2700000,
       discount: 13,
       colors: ["Bej", "Oltin", "Oq"],
       size: "O‘rta",
       sizeText: { uz: "85 × 82 × 80 sm", en: "85 × 82 × 80 cm", ru: "85 × 82 × 80 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Bukle mato, yog‘och oyoqlar", en: "Bouclé fabric, wooden legs", ru: "Букле, деревянные ножки" },
       rating: 4.8,
       reviewsCount: 31,
       isNew: true,
       popularity: 89,
       image: "images/product-04.jpg",
       description: {
         uz: "Kitob o‘qish, dam olish yoki mehmonxona burchagini bezash uchun qulay va ixcham yumshoq kreslo.",
         en: "Cozy lounge armchair designed for reading corners, relaxation, and stylish accents.",
         ru: "Уютное мягкое кресло для зоны отдыха, чтения и акцента в интерьере."
       }
     },
     {
       id: 5,
       name: { uz: "Tebranadigan kreslo", en: "Rocking Chair", ru: "Кресло-качалка" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 2850000,
       oldPrice: 0,
       discount: 0,
       colors: ["Jigarrang", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "76 × 98 × 102 sm", en: "76 × 98 × 102 cm", ru: "76 × 98 × 102 см" },
       material: "Yog‘och",
       materialText: { uz: "Tabiiy yong‘oq yog‘ochi, mato", en: "Natural walnut wood, fabric", ru: "Натуральный орех, ткань" },
       rating: 4.6,
       reviewsCount: 19,
       isNew: false,
       popularity: 76,
       image: "images/product-05.jpg",
       description: {
         uz: "Sokin tebranish mexanizmi va ergonomik suyanchiqqa ega klassik-zamonaviy tebranadigan kreslo.",
         en: "Smooth rocking chair with ergonomic backrest and warm walnut wood finish.",
         ru: "Плавное кресло-качалка с эргономичной спинкой и отделкой под орех."
       }
     },
     {
       id: 6,
       name: { uz: "Divan-krovat", en: "Sofa Bed", ru: "Диван-кровать" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 6150000,
       oldPrice: 7100000,
       discount: 13,
       colors: ["Kulrang", "Bej"],
       size: "Katta",
       sizeText: { uz: "215 × 96 × 86 sm", en: "215 × 96 × 86 cm", ru: "215 × 96 × 86 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Transformatsiya mexanizmi, mato", en: "Pull-out mechanism, fabric", ru: "Раскладной механизм, ткань" },
       rating: 4.7,
       reviewsCount: 27,
       isNew: false,
       popularity: 86,
       image: "images/product-06.jpg",
       description: {
         uz: "Kunduzi chiroyli divan, kechasi esa qulay krovatga aylanadigan ko‘p funksiyali model. Ichida ko‘rpa-to‘shak joyi mavjud.",
         en: "Dual-purpose sofa bed that converts smoothly into a comfortable bed with built-in storage.",
         ru: "Практичный диван-кровать с удобным механизмом трансформации и бельевым коробом."
       }
     },
     {
       id: 7,
       name: { uz: "Modulli divan", en: "Modular Sofa", ru: "Модульный диван" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 9400000,
       oldPrice: 10800000,
       discount: 13,
       colors: ["Oq", "Bej", "Qora"],
       size: "Katta",
       sizeText: { uz: "310 × 105 × 82 sm", en: "310 × 105 × 82 cm", ru: "310 × 105 × 82 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Modulli bloklar, yumshoq mato", en: "Modular units, soft upholstery", ru: "Модульные секции, мягкая ткань" },
       rating: 4.9,
       reviewsCount: 24,
       isNew: true,
       popularity: 92,
       image: "images/product-07.jpg",
       description: {
         uz: "Xona konfiguratsiyasiga moslab joylashtirish mumkin bo‘lgan zamonaviy modulli divan.",
         en: "Contemporary modular sofa adaptable to your living space layout.",
         ru: "Современный модульный диван, легко адаптируемый под планировку комнаты."
       }
     },
     {
       id: 8,
       name: { uz: "Mehmonxona uchun yumshoq to‘plam", en: "Living Room Soft Set", ru: "Мягкий комплект для гостиной" },
       category: "divan",
       categoryLabel: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" },
       price: 11500000,
       oldPrice: 13200000,
       discount: 13,
       colors: ["Bej", "Jigarrang", "Oltin"],
       size: "Katta",
       sizeText: { uz: "Divan + 2 kreslo", en: "Sofa + 2 armchairs", ru: "Диван + 2 кресла" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Yog‘och karkas, premium mato", en: "Wood frame, premium fabric", ru: "Деревянный каркас, премиум ткань" },
       rating: 4.9,
       reviewsCount: 33,
       isNew: false,
       popularity: 94,
       image: "images/product-08.jpg",
       description: {
         uz: "Bir xil uslubdagi katta divan va ikkita kreslodan iborat to‘liq mehmonxona yumshoq to‘plami.",
         en: "Complete living room soft set including a spacious sofa and two matching armchairs.",
         ru: "Гармоничный мягкий комплект для гостиной из просторного дивана и двух кресел."
       }
     },
   
     // 9-16: Yotoqxona mebellari
     {
       id: 9,
       name: { uz: "Ikki kishilik krovat", en: "Double Bed", ru: "Двуспальная кровать" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 5800000,
       oldPrice: 6700000,
       discount: 13,
       colors: ["Bej", "Jigarrang", "Oq"],
       size: "Katta",
       sizeText: { uz: "180 × 200 sm", en: "180 × 200 cm", ru: "180 × 200 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Yumshoq boshliq, MDF va yog‘och", en: "Padded headboard, MDF & wood", ru: "Мягкое изголовье, МДФ и дерево" },
       rating: 4.8,
       reviewsCount: 39,
       isNew: true,
       popularity: 93,
       image: "images/product-09.jpg",
       description: {
         uz: "Zamonaviy yumshoq boshliqli ikki kishilik krovat. Mustahkam asos va sokin yotoqxona muhiti uchun nafis dizayn.",
         en: "Double bed with a plush headboard and solid support for restful sleep.",
         ru: "Двуспальная кровать с мягким изголовьем и надёжным основанием для комфортного сна."
       }
     },
     {
       id: 10,
       name: { uz: "Bir kishilik krovat", en: "Single Bed", ru: "Односпальная кровать" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 3100000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oq", "Jigarrang"],
       size: "O‘rta",
       sizeText: { uz: "100 × 200 sm", en: "100 × 200 cm", ru: "100 × 200 см" },
       material: "Yog‘och",
       materialText: { uz: "Tabiiy yog‘och", en: "Natural wood", ru: "Натуральное дерево" },
       rating: 4.6,
       reviewsCount: 18,
       isNew: false,
       popularity: 74,
       image: "images/product-10.jpg",
       description: {
         uz: "Ixcham va mustahkam bir kishilik krovat. Mehmon xonasi yoki shaxsiy yotoqxona uchun juda qulay.",
         en: "Compact and sturdy single bed well suited for guest or personal bedrooms.",
         ru: "Компактная и надёжная односпальная кровать для личной или гостевой комнаты."
       }
     },
     {
       id: 11,
       name: { uz: "Zamonaviy yotoqxona garnituri", en: "Modern Bedroom Set", ru: "Современный спальный гарнитур" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 14200000,
       oldPrice: 16500000,
       discount: 14,
       colors: ["Bej", "Oltin", "Jigarrang"],
       size: "Katta",
       sizeText: { uz: "Krovat + shkaf + 2 tumba", en: "Bed + wardrobe + 2 nightstands", ru: "Кровать + шкаф + 2 тумбы" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Premium MDF, shpon va oltin furnitura", en: "Premium MDF, veneer & gold hardware", ru: "Премиум МДФ, шпон и фурнитура" },
       rating: 4.9,
       reviewsCount: 31,
       isNew: true,
       popularity: 96,
       image: "images/product-11.jpg",
       description: {
         uz: "Yotoqxonani yagona uyg‘un uslubda jihozlash uchun krovat, shkaf va tungi tumbalardan iborat to‘plam.",
         en: "Coordinated bedroom set combining bed, wardrobe, and nightstands in one design.",
         ru: "Единый спальный гарнитур с кроватью, шкафом и прикроватными тумбами."
       }
     },
     {
       id: 12,
       name: { uz: "Ikki eshikli shkaf", en: "Two-Door Wardrobe", ru: "Двухдверный шкаф" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 4250000,
       oldPrice: 4800000,
       discount: 11,
       colors: ["Oq", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "100 × 58 × 210 sm", en: "100 × 58 × 210 cm", ru: "100 × 58 × 210 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Silliq MDF, metall ilgaklar", en: "Smooth MDF, metal hinges", ru: "Гладкий МДФ, надёжные петли" },
       rating: 4.7,
       reviewsCount: 22,
       isNew: false,
       popularity: 81,
       image: "images/product-12.jpg",
       description: {
         uz: "Kundalik kiyimlar uchun qulay javonlar va osma shtangaga ega ikki eshikli shkaf.",
         en: "Two-door wardrobe featuring shelves and hanging rail for everyday garments.",
         ru: "Двухдверный шкаф с полками и штангой для аккуратного хранения одежды."
       }
     },
     {
       id: 13,
       name: { uz: "Uch eshikli shkaf", en: "Three-Door Wardrobe", ru: "Трёхдверный шкаф" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 6100000,
       oldPrice: 0,
       discount: 0,
       colors: ["Jigarrang", "Oq"],
       size: "Katta",
       sizeText: { uz: "150 × 60 × 215 sm", en: "150 × 60 × 215 cm", ru: "150 × 60 × 215 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "MDF va tabiiy yog‘och qoplama", en: "MDF with natural wood finish", ru: "МДФ с отделкой под дерево" },
       rating: 4.8,
       reviewsCount: 25,
       isNew: false,
       popularity: 83,
       image: "images/product-13.jpg",
       description: {
         uz: "Keng ichki bo‘limlarga ega uch eshikli shkaf. Ko‘p miqdordagi kiyim va aksessuarlarni tartibli saqlash imkonini beradi.",
         en: "Spacious three-door wardrobe offering generous storage for clothes and accessories.",
         ru: "Вместительный трёхдверный шкаф для одежды, текстиля и аксессуаров."
       }
     },
     {
       id: 14,
       name: { uz: "Surilma eshikli shkaf", en: "Sliding Door Wardrobe", ru: "Шкаф-купе" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 7450000,
       oldPrice: 8500000,
       discount: 12,
       colors: ["Qora", "Bej", "Oltin"],
       size: "Katta",
       sizeText: { uz: "180 × 62 × 220 sm", en: "180 × 62 × 220 cm", ru: "180 × 62 × 220 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Jim yuruvchi surilma tizim, MDF", en: "Smooth sliding tracks, MDF", ru: "Плавный раздвижной механизм, МДФ" },
       rating: 4.8,
       reviewsCount: 29,
       isNew: true,
       popularity: 90,
       image: "images/product-14.jpg",
       description: {
         uz: "Tor joylarda ham qulay ochiladigan surilma eshikli zamonaviy shkaf.",
         en: "Space-saving sliding door wardrobe ideal for modern rooms and narrow spaces.",
         ru: "Современный шкаф-купе с плавным ходом дверей для экономии пространства."
       }
     },
     {
       id: 15,
       name: { uz: "Komod", en: "Chest of Drawers", ru: "Комод" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 2650000,
       oldPrice: 3000000,
       discount: 12,
       colors: ["Bej", "Jigarrang", "Oltin"],
       size: "O‘rta",
       sizeText: { uz: "110 × 45 × 85 sm", en: "110 × 45 × 85 cm", ru: "110 × 45 × 85 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "4 ta keng tortma, MDF", en: "4 spacious drawers, MDF", ru: "4 вместительных ящика, МДФ" },
       rating: 4.7,
       reviewsCount: 21,
       isNew: false,
       popularity: 80,
       image: "images/product-15.jpg",
       description: {
         uz: "To‘rtta qulay tortmali komod. Ustki yuzasida dekorativ lampa yoki ramkalar joylashtirish mumkin.",
         en: "Four-drawer chest ideal for organizing linens and placing decor on top.",
         ru: "Комод с четырьмя плавными ящиками и удобной верхней поверхностью для декора."
       }
     },
     {
       id: 16,
       name: { uz: "Tungi tumba", en: "Nightstand", ru: "Прикроватная тумба" },
       category: "yotoqxona",
       categoryLabel: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" },
       price: 1150000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oq", "Bej", "Oltin"],
       size: "Kichik",
       sizeText: { uz: "48 × 40 × 52 sm", en: "48 × 40 × 52 cm", ru: "48 × 40 × 52 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "2 ta tortma, yog‘och oyoqlar", en: "2 drawers, wooden legs", ru: "2 ящика, деревянные ножки" },
       rating: 4.6,
       reviewsCount: 16,
       isNew: false,
       popularity: 75,
       image: "images/product-16.jpg",
       description: {
         uz: "Krovat yoniga qo‘yiladigan ixcham tungi tumba. Telefon, kitob va tungi chiroq uchun qulay.",
         en: "Compact bedside nightstand for lamps, books, and daily essentials.",
         ru: "Компактная прикроватная тумба для светильника, книги и мелочей."
       }
     },
   
     // 17-24: Oshxona mebellari
     {
       id: 17,
       name: { uz: "Oshxona garnituri", en: "Kitchen Set", ru: "Кухонный гарнитур" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 12800000,
       oldPrice: 14500000,
       discount: 12,
       colors: ["Oq", "Bej", "Jigarrang"],
       size: "Katta",
       sizeText: { uz: "300 × 60 × 215 sm", en: "300 × 60 × 215 cm", ru: "300 × 60 × 215 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Namlikka chidamli MDF, stol usti", en: "Moisture-resistant MDF, countertop", ru: "Влагостойкий МДФ, столешница" },
       rating: 4.9,
       reviewsCount: 34,
       isNew: true,
       popularity: 95,
       image: "images/product-17.jpg",
       description: {
         uz: "Zamonaviy oshxona uchun funksional shkaflar va keng ishchi yuzaga ega oshxona garnituri.",
         en: "Functional kitchen set with ample cabinet storage and durable counter space.",
         ru: "Функциональный кухонный гарнитур с удобными шкафами и рабочей поверхностью."
       }
     },
     {
       id: 18,
       name: { uz: "Zamonaviy oshxona shkafi", en: "Modern Kitchen Cabinet", ru: "Современный кухонный шкаф" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 3400000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oq", "Kulrang"],
       size: "O‘rta",
       sizeText: { uz: "90 × 45 × 180 sm", en: "90 × 45 × 180 cm", ru: "90 × 45 × 180 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Ema qoplamali MDF", en: "Enamel-coated MDF", ru: "МДФ с эмалевым покрытием" },
       rating: 4.7,
       reviewsCount: 15,
       isNew: true,
       popularity: 78,
       image: "images/product-18.jpg",
       description: {
         uz: "Oshxona anjomlari, ziravorlar va idishlarni saqlash uchun ixcham va toza ko‘rinishli shkaf.",
         en: "Clean modern cabinet for organizing cookware, pantry items, and tableware.",
         ru: "Аккуратный шкаф для посуды, продуктов и кухонных принадлежностей."
       }
     },
     {
       id: 19,
       name: { uz: "Oshxona stoli", en: "Kitchen Table", ru: "Кухонный стол" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 2950000,
       oldPrice: 3400000,
       discount: 13,
       colors: ["Jigarrang", "Oq"],
       size: "O‘rta",
       sizeText: { uz: "140 × 80 × 75 sm", en: "140 × 80 × 75 cm", ru: "140 × 80 × 75 см" },
       material: "Yog‘och",
       materialText: { uz: "Tabiiy yog‘och", en: "Solid wood", ru: "Натуральное дерево" },
       rating: 4.8,
       reviewsCount: 23,
       isNew: false,
       popularity: 85,
       image: "images/product-19.jpg",
       description: {
         uz: "Kundalik oilaviy nonushta va tushliklar uchun mustahkam, oson tozalanadigan oshxona stoli.",
         en: "Durable kitchen table designed for everyday family meals and easy care.",
         ru: "Прочный кухонный стол для семейных завтраков и обедов."
       }
     },
     {
       id: 20,
       name: { uz: "Oshxona stullari", en: "Kitchen Chairs", ru: "Кухонные стулья" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 1650000,
       oldPrice: 1900000,
       discount: 13,
       colors: ["Bej", "Jigarrang", "Qora"],
       size: "Kichik",
       sizeText: { uz: "46 × 48 × 82 sm (1 dona)", en: "46 × 48 × 82 cm (each)", ru: "46 × 48 × 82 см (шт.)" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Yog‘och karkas, yumshoq o‘rindiq", en: "Wood frame, cushioned seat", ru: "Деревянный каркас, мягкое сиденье" },
       rating: 4.7,
       reviewsCount: 26,
       isNew: false,
       popularity: 82,
       image: "images/product-20.jpg",
       description: {
         uz: "Yumshoq o‘rindiqli va qulay suyanchiqqa ega oshxona stuli.",
         en: "Comfortable kitchen chair with a cushioned seat and supportive backrest.",
         ru: "Удобный кухонный стул с мягким сиденьем и эргономичной спинкой."
       }
     },
     {
       id: 21,
       name: { uz: "Bar stuli", en: "Bar Stool", ru: "Барный стул" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 1450000,
       oldPrice: 1700000,
       discount: 15,
       colors: ["Qora", "Oltin", "Bej"],
       size: "Kichik",
       sizeText: { uz: "44 × 44 × 98 sm", en: "44 × 44 × 98 cm", ru: "44 × 44 × 98 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Metall asos, yumshoq o‘rindiq", en: "Metal base, padded seat", ru: "Металлический каркас, мягкое сиденье" },
       rating: 4.8,
       reviewsCount: 20,
       isNew: true,
       popularity: 87,
       image: "images/product-21.jpg",
       description: {
         uz: "Oshxona orolchasi yoki bar peshtaxtasi uchun zamonaviy va barqaror bar stuli.",
         en: "Modern bar stool with footrest, ideal for kitchen islands and counters.",
         ru: "Современный барный стул для кухонного острова и барной стойки."
       }
     },
     {
       id: 22,
       name: { uz: "Oshxona burchak divani", en: "Kitchen Corner Bench", ru: "Кухонный уголок" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 4900000,
       oldPrice: 0,
       discount: 0,
       colors: ["Bej", "Jigarrang"],
       size: "O‘rta",
       sizeText: { uz: "175 × 135 × 84 sm", en: "175 × 135 × 84 cm", ru: "175 × 135 × 84 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Eko-charm/mato, saqlash joyi", en: "Fabric upholstery, under-seat storage", ru: "Обивка из ткани, ниша для хранения" },
       rating: 4.6,
       reviewsCount: 17,
       isNew: false,
       popularity: 77,
       image: "images/product-22.jpg",
       description: {
         uz: "Oshxona burchagini samarali tashkil etuvchi va qo‘shimcha saqlash joyiga ega burchak divan.",
         en: "Space-smart kitchen corner bench with practical hidden storage compartments.",
         ru: "Удобный кухонный уголок с дополнительными отсеками для хранения."
       }
     },
     {
       id: 23,
       name: { uz: "Idishlar uchun vitrina", en: "China Display Cabinet", ru: "Витрина для посуды" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 5200000,
       oldPrice: 5900000,
       discount: 12,
       colors: ["Oq", "Oltin"],
       size: "O‘rta",
       sizeText: { uz: "95 × 42 × 195 sm", en: "95 × 42 × 195 cm", ru: "95 × 42 × 195 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Shisha eshiklar, metall/MDF karkas", en: "Glass doors, metal & MDF frame", ru: "Стеклянные дверцы, каркас МДФ/металл" },
       rating: 4.8,
       reviewsCount: 14,
       isNew: false,
       popularity: 79,
       image: "images/product-23.jpg",
       description: {
         uz: "Servizlar va chiroyli idishlarni changdan saqlagan holda namoyish etuvchi vitrina shkaf.",
         en: "Glass-front display cabinet to showcase dinnerware and keep it dust-free.",
         ru: "Витрина со стеклянными дверцами для красивой посуды и сервизов."
       }
     },
     {
       id: 24,
       name: { uz: "Oshxona javoni", en: "Kitchen Shelving Rack", ru: "Кухонный стеллаж" },
       category: "oshxona",
       categoryLabel: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" },
       price: 1850000,
       oldPrice: 0,
       discount: 0,
       colors: ["Qora", "Jigarrang"],
       size: "O‘rta",
       sizeText: { uz: "80 × 38 × 155 sm", en: "80 × 38 × 155 cm", ru: "80 × 38 × 155 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "4 qavatli yog‘och javon, metall", en: "4-tier wood shelves, metal frame", ru: "4 полки из дерева, металлический каркас" },
       rating: 4.6,
       reviewsCount: 12,
       isNew: false,
       popularity: 73,
       image: "images/product-24.jpg",
       description: {
         uz: "Mikroto‘lqinli pech, banka va oshxona buyumlari uchun ochiq ko‘rinishli mustahkam javon.",
         en: "Open shelving rack for appliances, jars, and everyday kitchen essentials.",
         ru: "Открытый стеллаж для кухонной техники, баночек и утвари."
       }
     },
   
     // 25-32: Stol va stullar
     {
       id: 25,
       name: { uz: "Ofis stoli", en: "Office Desk", ru: "Офисный стол" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 3650000,
       oldPrice: 4200000,
       discount: 13,
       colors: ["Jigarrang", "Qora"],
       size: "Katta",
       sizeText: { uz: "150 × 70 × 75 sm", en: "150 × 70 × 75 cm", ru: "150 × 70 × 75 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Yog‘och stol usti, po‘lat karkas", en: "Wood top, steel frame", ru: "Столешница из дерева, стальной каркас" },
       rating: 4.8,
       reviewsCount: 28,
       isNew: true,
       popularity: 88,
       image: "images/product-25.jpg",
       description: {
         uz: "Kabinet va ofis uchun keng ishchi yuzali, mustahkam metall oyoqli zamonaviy ofis stoli.",
         en: "Spacious office desk with a wide work surface and sturdy steel legs.",
         ru: "Просторный офисный стол с широкой столешницей и прочным каркасом."
       }
     },
     {
       id: 26,
       name: { uz: "Kompyuter stoli", en: "Computer Desk", ru: "Компьютерный стол" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 2750000,
       oldPrice: 0,
       discount: 0,
       colors: ["Qora", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "130 × 65 × 75 sm", en: "130 × 65 × 75 cm", ru: "130 × 65 × 75 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Kabel o‘tkazgichli, MDF va metall", en: "Cable-friendly, MDF & metal", ru: "С кабель-каналом, МДФ и металл" },
       rating: 4.7,
       reviewsCount: 24,
       isNew: false,
       popularity: 84,
       image: "images/product-26.jpg",
       description: {
         uz: "Monitor, klaviatura va aksessuarlar uchun qulay joylashuvga ega kompyuter stoli.",
         en: "Practical computer desk designed for monitors, peripherals, and clean cable routing.",
         ru: "Удобный компьютерный стол для монитора, периферии и аккуратной укладки кабелей."
       }
     },
     {
       id: 27,
       name: { uz: "Yozuv stoli", en: "Writing Desk", ru: "Письменный стол" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 2550000,
       oldPrice: 2900000,
       discount: 12,
       colors: ["Oq", "Jigarrang", "Oltin"],
       size: "O‘rta",
       sizeText: { uz: "120 × 60 × 76 sm", en: "120 × 60 × 76 cm", ru: "120 × 60 × 76 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "2 ta tortma, MDF va yog‘och", en: "2 drawers, MDF & wood", ru: "2 ящика, МДФ и дерево" },
       rating: 4.7,
       reviewsCount: 19,
       isNew: false,
       popularity: 80,
       image: "images/product-27.jpg",
       description: {
         uz: "Daftar, noutbuk va kundalik ish yuritish uchun tortmali ixcham yozuv stoli.",
         en: "Minimalist writing desk with drawers for notebooks, laptop, and daily work.",
         ru: "Аккуратный письменный стол с ящиками для работы и учёбы."
       }
     },
     {
       id: 28,
       name: { uz: "Ovqatlanish stoli", en: "Dining Table", ru: "Обеденный стол" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 4600000,
       oldPrice: 5300000,
       discount: 13,
       colors: ["Jigarrang", "Bej"],
       size: "Katta",
       sizeText: { uz: "180 × 90 × 76 sm", en: "180 × 90 × 76 cm", ru: "180 × 90 × 76 см" },
       material: "Yog‘och",
       materialText: { uz: "Tabiiy eman yog‘ochi", en: "Solid oak wood", ru: "Массив дуба" },
       rating: 4.9,
       reviewsCount: 30,
       isNew: true,
       popularity: 91,
       image: "images/product-28.jpg",
       description: {
         uz: "Mehmonlar va katta oila davrasi uchun mustahkam, nafis ko‘rinishdagi ovqatlanish stoli.",
         en: "Generous dining table crafted for family gatherings and dinner parties.",
         ru: "Просторный обеденный стол для семейных ужинов и приёма гостей."
       }
     },
     {
       id: 29,
       name: { uz: "Dumaloq stol", en: "Round Table", ru: "Круглый стол" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 3150000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oq", "Jigarrang", "Oltin"],
       size: "O‘rta",
       sizeText: { uz: "Ø 115 × 75 sm", en: "Ø 115 × 75 cm", ru: "Ø 115 × 75 см" },
       material: "Yog‘och",
       materialText: { uz: "Dumaloq yog‘och ustki qism", en: "Round wooden tabletop", ru: "Круглая деревянная столешница" },
       rating: 4.8,
       reviewsCount: 21,
       isNew: true,
       popularity: 85,
       image: "images/product-29.jpg",
       description: {
         uz: "O‘tkir burchaklarsiz, suhbat va oilaviy ovqatlanish uchun juda qulay dumaloq stol.",
         en: "Round table without sharp corners, encouraging warm conversation and easy flow.",
         ru: "Круглый стол без острых углов — уютное решение для столовой или гостиной."
       }
     },
     {
       id: 30,
       name: { uz: "To‘rt kishilik stol to‘plami", en: "4-Seater Dining Set", ru: "Обеденный комплект на 4 персоны" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 6800000,
       oldPrice: 7700000,
       discount: 12,
       colors: ["Bej", "Jigarrang"],
       size: "O‘rta",
       sizeText: { uz: "Stol + 4 stul", en: "Table + 4 chairs", ru: "Стол + 4 стула" },
       material: "Mato va Yog‘och",
       materialText: { uz: "Yog‘och stol, yumshoq stullar", en: "Wood table, upholstered chairs", ru: "Деревянный стол, мягкие стулья" },
       rating: 4.8,
       reviewsCount: 27,
       isNew: false,
       popularity: 87,
       image: "images/product-30.jpg",
       description: {
         uz: "4 nafar kishi uchun mo‘ljallangan uyg‘un stol va 4 ta stuldan iborat tayyor to‘plam.",
         en: "Coordinated 4-person dining set featuring a table and four matching chairs.",
         ru: "Готовый обеденный комплект из стола и четырёх сочетающихся стульев."
       }
     },
     {
       id: 31,
       name: { uz: "Olti kishilik stol to‘plami", en: "6-Seater Dining Set", ru: "Обеденный комплект на 6 персон" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 9600000,
       oldPrice: 11000000,
       discount: 13,
       colors: ["Jigarrang", "Oltin", "Bej"],
       size: "Katta",
       sizeText: { uz: "Stol + 6 stul", en: "Table + 6 chairs", ru: "Стол + 6 стульев" },
       material: "Yog‘och",
       materialText: { uz: "Mustahkam yog‘och to‘plam", en: "Solid wood dining ensemble", ru: "Прочный комплект из дерева" },
       rating: 4.9,
       reviewsCount: 29,
       isNew: false,
       popularity: 92,
       image: "images/product-31.jpg",
       description: {
         uz: "Katta oilalar va bayram dasturxonlari uchun 6 ta stulga ega keng stol to‘plami.",
         en: "Spacious 6-seater dining set ideal for family dinners and hosting guests.",
         ru: "Просторный комплект на 6 персон для семейных торжеств и приёма гостей."
       }
     },
     {
       id: 32,
       name: { uz: "Ergonomik ofis stuli", en: "Ergonomic Office Chair", ru: "Эргономичное офисное кресло" },
       category: "stol-stul",
       categoryLabel: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" },
       price: 2450000,
       oldPrice: 2850000,
       discount: 14,
       colors: ["Qora", "Kulrang"],
       size: "O‘rta",
       sizeText: { uz: "62 × 60 × 112–120 sm", en: "62 × 60 × 112–120 cm", ru: "62 × 60 × 112–120 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Nafas oluvchi to‘r/mato, metall asos", en: "Breathable mesh/fabric, metal base", ru: "Дышащая обивка, прочный каркас" },
       rating: 4.8,
       reviewsCount: 36,
       isNew: true,
       popularity: 91,
       image: "images/product-32.jpg",
       description: {
         uz: "Uzoq vaqt ishlashda umurtqa pog‘onasini qo‘llab-quvvatlovchi, balandligi sozlanadigan ergonomik kreslo.",
         en: "Adjustable ergonomic desk chair supporting posture during long work sessions.",
         ru: "Эргономичное кресло с регулировкой высоты и поддержкой спины для долгой работы."
       }
     },
   
     // 33-40: Mehmonxona mebellari
     {
       id: 33,
       name: { uz: "Televizor tagligi", en: "TV Stand", ru: "Тумба под телевизор" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 2890000,
       oldPrice: 3300000,
       discount: 12,
       colors: ["Jigarrang", "Qora", "Oltin"],
       size: "Katta",
       sizeText: { uz: "170 × 42 × 52 sm", en: "170 × 42 × 52 cm", ru: "170 × 42 × 52 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "MDF, yog‘och va oltin tutqichlar", en: "MDF, wood & gold accents", ru: "МДФ, дерево и золотистые детали" },
       rating: 4.8,
       reviewsCount: 25,
       isNew: true,
       popularity: 89,
       image: "images/product-33.jpg",
       description: {
         uz: "Katta diagonal televizorlar va media qurilmalar uchun keng, zamonaviy TV tagligi.",
         en: "Wide modern TV stand with storage for media devices and accessories.",
         ru: "Широкая тумба под телевизор с отсеками для медиаплееров и аксессуаров."
       }
     },
     {
       id: 34,
       name: { uz: "Kitob javoni", en: "Bookcase", ru: "Книжный шкаф" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 3200000,
       oldPrice: 0,
       discount: 0,
       colors: ["Jigarrang", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "90 × 36 × 185 sm", en: "90 × 36 × 185 cm", ru: "90 × 36 × 185 см" },
       material: "Yog‘och",
       materialText: { uz: "5 qavatli yog‘och javon", en: "5-tier wood bookcase", ru: "5 полок из натурального дерева" },
       rating: 4.7,
       reviewsCount: 18,
       isNew: false,
       popularity: 80,
       image: "images/product-34.jpg",
       description: {
         uz: "Kitoblar, hujjatlar va dekorativ buyumlarni tartibli saqlash uchun baland javon.",
         en: "Tall bookcase for books, binders, and decorative objects.",
         ru: "Высокий книжный стеллаж для книг, папок и элементов декора."
       }
     },
     {
       id: 35,
       name: { uz: "Devor javoni", en: "Wall Shelf", ru: "Настенная полка" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 950000,
       oldPrice: 1150000,
       discount: 17,
       colors: ["Bej", "Qora", "Oltin"],
       size: "Kichik",
       sizeText: { uz: "100 × 24 × 22 sm", en: "100 × 24 × 22 cm", ru: "100 × 24 × 22 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Yog‘och taxta, metall kronshteyn", en: "Wood board, metal brackets", ru: "Деревянная полка, металлические крепления" },
       rating: 4.6,
       reviewsCount: 15,
       isNew: false,
       popularity: 76,
       image: "images/product-35.jpg",
       description: {
         uz: "Devor bo‘shlig‘ini chiroyli bezash uchun ixcham va mustahkam devor javoni.",
         en: "Sleek wall shelf to display frames, plants, and small decor.",
         ru: "Аккуратная настенная полка для рамок, растений и декора."
       }
     },
     {
       id: 36,
       name: { uz: "Jurnal stoli", en: "Coffee Table", ru: "Журнальный столик" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 1980000,
       oldPrice: 2350000,
       discount: 16,
       colors: ["Oltin", "Oq", "Jigarrang"],
       size: "Kichik",
       sizeText: { uz: "105 × 60 × 44 sm", en: "105 × 60 × 44 cm", ru: "105 × 60 × 44 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Mustahkam shisha/yog‘och, oltin metall", en: "Tempered glass/wood, gold metal", ru: "Прочное стекло/дерево, золотистый металл" },
       rating: 4.8,
       reviewsCount: 32,
       isNew: true,
       popularity: 90,
       image: "images/product-36.jpg",
       description: {
         uz: "Divan oldiga qo‘yiladigan nafis jurnal stoli. Qahva, jurnal va dekor buyumlari uchun qulay.",
         en: "Stylish coffee table for the living room, ideal for beverages and decor.",
         ru: "Стильный журнальный столик для гостиной — удобно для кофе, книг и декора."
       }
     },
     {
       id: 37,
       name: { uz: "Mehmonxona garnituri", en: "Living Room Wall Set", ru: "Стенка для гостиной" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 9800000,
       oldPrice: 11200000,
       discount: 13,
       colors: ["Bej", "Jigarrang", "Oq"],
       size: "Katta",
       sizeText: { uz: "280 × 45 × 200 sm", en: "280 × 45 × 200 cm", ru: "280 × 45 × 200 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Zamonaviy MDF va shisha vitrina", en: "Modern MDF & glass display", ru: "Современный МДФ и стеклянная витрина" },
       rating: 4.8,
       reviewsCount: 21,
       isNew: false,
       popularity: 85,
       image: "images/product-37.jpg",
       description: {
         uz: "Mehmonxona devorini to‘liq va tartibli bezovchi televizor zonasi, shkaf va javonlardan iborat garnitur.",
         en: "Complete living room wall unit combining TV space, cabinets, and shelves.",
         ru: "Комплексная стенка в гостиную с зоной под ТВ, шкафами и полками."
       }
     },
     {
       id: 38,
       name: { uz: "Dekorativ konsol", en: "Decorative Console Table", ru: "Декоративная консоль" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 2450000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oltin", "Oq"],
       size: "Kichik",
       sizeText: { uz: "115 × 35 × 78 sm", en: "115 × 35 × 78 cm", ru: "115 × 35 × 78 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Oltin rang metall, yorug‘ ustki qism", en: "Gold-tone metal, light top", ru: "Металл золотистого оттенка, светлый верх" },
       rating: 4.7,
       reviewsCount: 14,
       isNew: true,
       popularity: 79,
       image: "images/product-38.jpg",
       description: {
         uz: "Oyna, guldon yoki lampa bilan bezash uchun nafis dekorativ konsol stoli.",
         en: "Graceful console table suited for mirrors, vases, and entryway or living accents.",
         ru: "Изящный консольный столик для зеркала, вазы или декоративного освещения."
       }
     },
     {
       id: 39,
       name: { uz: "Vitrina shkafi", en: "Display Cabinet", ru: "Шкаф-витрина" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 4750000,
       oldPrice: 5400000,
       discount: 12,
       colors: ["Jigarrang", "Oltin"],
       size: "O‘rta",
       sizeText: { uz: "88 × 40 × 190 sm", en: "88 × 40 × 190 cm", ru: "88 × 40 × 190 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Shisha eshiklar va yog‘och/metall", en: "Glass doors, wood & metal", ru: "Стеклянные дверцы, дерево и металл" },
       rating: 4.7,
       reviewsCount: 16,
       isNew: false,
       popularity: 78,
       image: "images/product-39.jpg",
       description: {
         uz: "Kolleksiya buyumlari, kitoblar va bezaklarni namoyish etuvchi nafis vitrina shkaf.",
         en: "Elegant display cabinet for collectibles, books, and decorative pieces.",
         ru: "Элегантный шкаф-витрина для книг, памятных вещей и декора."
       }
     },
     {
       id: 40,
       name: { uz: "TV panel", en: "TV Wall Panel", ru: "ТВ-панель" },
       category: "mehmonxona",
       categoryLabel: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" },
       price: 3850000,
       oldPrice: 4400000,
       discount: 13,
       colors: ["Jigarrang", "Qora", "Oltin"],
       size: "Katta",
       sizeText: { uz: "220 × 12 × 140 sm", en: "220 × 12 × 140 cm", ru: "220 × 12 × 140 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Reykali dekorativ MDF panel", en: "Slatted decorative MDF panel", ru: "Реечная декоративная панель из МДФ" },
       rating: 4.8,
       reviewsCount: 22,
       isNew: true,
       popularity: 86,
       image: "images/product-40.jpg",
       description: {
         uz: "Televizor ortidagi devorga zamonaviy urg‘u beruvchi va simlarni yashiruvchi dekorativ panel.",
         en: "Decorative TV wall panel that adds architectural warmth and conceals cables.",
         ru: "Декоративная ТВ-панель, придающая интерьеру выразительность и скрывающая провода."
       }
     },
   
     // 41-48: Uy jihozlari va dekor
     {
       id: 41,
       name: { uz: "Zamonaviy pol chirog‘i", en: "Modern Floor Lamp", ru: "Современный торшер" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 1550000,
       oldPrice: 1850000,
       discount: 16,
       colors: ["Oltin", "Qora"],
       size: "O‘rta",
       sizeText: { uz: "Ø 35 × 165 sm", en: "Ø 35 × 165 cm", ru: "Ø 35 × 165 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Metall korpus, shisha plafon", en: "Metal body, glass shade", ru: "Металлический корпус, стеклянный плафон" },
       rating: 4.8,
       reviewsCount: 21,
       isNew: true,
       popularity: 85,
       image: "images/product-41.jpg",
       description: {
         uz: "Kechki paytda yumshoq yorug‘lik beruvchi va interyerga nafislik qo‘shuvchi pol chirog‘i.",
         en: "Floor lamp casting warm ambient light with a refined metallic silhouette.",
         ru: "Напольный торшер с мягким тёплым светом и аккуратной отделкой."
       }
     },
     {
       id: 42,
       name: { uz: "Stol chirog‘i", en: "Table Lamp", ru: "Настольная лампа" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 780000,
       oldPrice: 0,
       discount: 0,
       colors: ["Bej", "Oltin", "Oq"],
       size: "Kichik",
       sizeText: { uz: "Ø 24 × 46 sm", en: "Ø 24 × 46 cm", ru: "Ø 24 × 46 см" },
       material: "To‘qimachilik",
       materialText: { uz: "Mato abajur, keramika/metall asos", en: "Fabric shade, sturdy base", ru: "Текстильный абажур, устойчивое основание" },
       rating: 4.7,
       reviewsCount: 19,
       isNew: false,
       popularity: 81,
       image: "images/product-42.jpg",
       description: {
         uz: "Ish stoli yoki tungi tumba uchun ko‘zni charchatmaydigan yorug‘lik beruvchi stol chirog‘i.",
         en: "Table lamp providing gentle light for desks, nightstands, and side tables.",
         ru: "Настольная лампа с комфортным освещением для рабочего стола или тумбы."
       }
     },
     {
       id: 43,
       name: { uz: "Shift lyustrasi", en: "Ceiling Chandelier", ru: "Потолочная люстра" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 2900000,
       oldPrice: 3400000,
       discount: 15,
       colors: ["Oltin", "Qora"],
       size: "O‘rta",
       sizeText: { uz: "Ø 68 × 45 sm", en: "Ø 68 × 45 cm", ru: "Ø 68 × 45 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Oltin rang metall, shisha diffuzor", en: "Gold-tone metal, glass diffusers", ru: "Металл золотистого цвета, стекло" },
       rating: 4.9,
       reviewsCount: 28,
       isNew: true,
       popularity: 90,
       image: "images/product-43.jpg",
       description: {
         uz: "Mehmonxona va ovqatlanish xonasi markaziga chiroyli yorug‘lik taratuvchi zamonaviy lyustra.",
         en: "Statement ceiling chandelier designed to illuminate living and dining spaces.",
         ru: "Эффектная потолочная люстра для центрального освещения гостиной или столовой."
       }
     },
     {
       id: 44,
       name: { uz: "Devor chirog‘i", en: "Wall Sconce", ru: "Настенный светильник" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 640000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oltin", "Qora"],
       size: "Kichik",
       sizeText: { uz: "16 × 18 × 28 sm", en: "16 × 18 × 28 cm", ru: "16 × 18 × 28 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Metall va shisha", en: "Metal & glass", ru: "Металл и стекло" },
       rating: 4.6,
       reviewsCount: 13,
       isNew: false,
       popularity: 74,
       image: "images/product-44.jpg",
       description: {
         uz: "Yo‘lak, zinapoya yoki krovat yonidagi devorga qo‘shimcha yorug‘lik beruvchi bra.",
         en: "Wall sconce ideal for hallways, stairways, and bedside accent lighting.",
         ru: "Настенное бра для акцентной подсветки коридора, спальни или гостиной."
       }
     },
     {
       id: 45,
       name: { uz: "Gilam", en: "Area Rug", ru: "Ковёр" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 2250000,
       oldPrice: 2650000,
       discount: 15,
       colors: ["Bej", "Kulrang", "Oltin"],
       size: "Katta",
       sizeText: { uz: "200 × 300 sm", en: "200 × 300 cm", ru: "200 × 300 см" },
       material: "To‘qimachilik",
       materialText: { uz: "Yumshoq tolali to‘qimachilik", en: "Soft woven textile pile", ru: "Мягкий тканый ворс" },
       rating: 4.8,
       reviewsCount: 25,
       isNew: false,
       popularity: 86,
       image: "images/product-45.jpg",
       description: {
         uz: "Oyoq ostiga yumshoqlik va xonaga iliqlik beruvchi zamonaviy naqshli gilam.",
         en: "Soft area rug adding warmth, texture, and harmony to living or bedroom floors.",
         ru: "Мягкий ковёр, добавляющий уюта и тепла гостиной или спальне."
       }
     },
     {
       id: 46,
       name: { uz: "Pardalar", en: "Curtains Set", ru: "Комплект штор" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 1380000,
       oldPrice: 1600000,
       discount: 14,
       colors: ["Bej", "Oq", "Jigarrang"],
       size: "Katta",
       sizeText: { uz: "2 × (145 × 270 sm)", en: "2 × (145 × 270 cm)", ru: "2 × (145 × 270 см)" },
       material: "To‘qimachilik",
       materialText: { uz: "Zichlikka ega interyer matosi", en: "Draped interior fabric", ru: "Плотная интерьерная ткань" },
       rating: 4.7,
       reviewsCount: 17,
       isNew: true,
       popularity: 80,
       image: "images/product-46.jpg",
       description: {
         uz: "Yorug‘likni muloyim filtrlovchi va derazalarga chiroyli burma beruvchi pardalar to‘plami.",
         en: "Curtain pair offering soft light control and graceful drapery.",
         ru: "Комплект штор с красивой драпировкой и мягким рассеиванием света."
       }
     },
     {
       id: 47,
       name: { uz: "Devor soati", en: "Wall Clock", ru: "Настенные часы" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 690000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oltin", "Qora"],
       size: "Kichik",
       sizeText: { uz: "Ø 45 × 5 sm", en: "Ø 45 × 5 cm", ru: "Ø 45 × 5 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Jim yuruvchi mexanizm, metall", en: "Silent movement, metal frame", ru: "Бесшумный ход, металлический корпус" },
       rating: 4.7,
       reviewsCount: 15,
       isNew: false,
       popularity: 77,
       image: "images/product-47.jpg",
       description: {
         uz: "Jim yuruvchi mexanizmga ega, devorda zamonaviy aksent bo‘lib turuvchi soat.",
         en: "Quiet wall clock serving as a refined focal point on living or study walls.",
         ru: "Настенные часы с бесшумным механизмом в современном стиле."
       }
     },
     {
       id: 48,
       name: { uz: "Katta oyna", en: "Large Mirror", ru: "Большое зеркало" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Uy jihozlari va dekor", en: "Home & Decor", ru: "Товары для дома и декор" },
       price: 1750000,
       oldPrice: 2050000,
       discount: 15,
       colors: ["Oltin", "Qora", "Oq"],
       size: "Katta",
       sizeText: { uz: "80 × 175 sm", en: "80 × 175 cm", ru: "80 × 175 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Tiniq oyna, ingichka rom", en: "Clear mirror glass, slim frame", ru: "Чистое зеркальное полотно, тонкая рама" },
       rating: 4.8,
       reviewsCount: 23,
       isNew: true,
       popularity: 86,
       image: "images/product-48.jpg",
       description: {
         uz: "Xonani vizual kengaytiruvchi va yorug‘likni aks ettiruvchi bo‘yiga tushadigan katta oyna.",
         en: "Full-length mirror that brightens rooms and visually expands space.",
         ru: "Большое зеркало в полный рост, визуально расширяющее пространство."
       }
     },
   
     // 49-60: Qo‘shimcha mahsulotlar
     {
       id: 49,
       name: { uz: "Poyabzal javoni", en: "Shoe Rack", ru: "Обувница" },
       category: "shkaf",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 1490000,
       oldPrice: 0,
       discount: 0,
       colors: ["Jigarrang", "Qora"],
       size: "O‘rta",
       sizeText: { uz: "85 × 32 × 95 sm", en: "85 × 32 × 95 cm", ru: "85 × 32 × 95 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "3 qavatli javon, metall/yog‘och", en: "3-tier rack, metal & wood", ru: "3 яруса, металл и дерево" },
       rating: 4.6,
       reviewsCount: 14,
       isNew: false,
       popularity: 75,
       image: "images/product-49.jpg",
       description: {
         uz: "Kirish qismida poyabzallarni ozoda va havo aylanadigan holda saqlash uchun javon.",
         en: "Practical entryway shoe rack keeping footwear organized and ventilated.",
         ru: "Практичная обувница для аккуратного хранения обуви в прихожей."
       }
     },
     {
       id: 50,
       name: { uz: "Kir yuvish uchun shkaf", en: "Laundry Cabinet", ru: "Шкаф для белья" },
       category: "shkaf",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 2550000,
       oldPrice: 2900000,
       discount: 12,
       colors: ["Oq", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "65 × 42 × 180 sm", en: "65 × 42 × 180 cm", ru: "65 × 42 × 180 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Namlikka chidamli MDF", en: "Moisture-resistant MDF", ru: "Влагостойкий МДФ" },
       rating: 4.7,
       reviewsCount: 11,
       isNew: false,
       popularity: 72,
       image: "images/product-50.jpg",
       description: {
         uz: "Kir yuvish vositalari, sochiqlar va maishiy buyumlarni yashirin saqlash uchun shkaf.",
         en: "Tall utility cabinet for laundry supplies, towels, and household items.",
         ru: "Вместительный шкаф для бытовой химии, полотенец и хозяйственных мелочей."
       }
     },
     {
       id: 51,
       name: { uz: "Hammom javoni", en: "Bathroom Shelf", ru: "Полка для ванной" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 890000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oq", "Oltin"],
       size: "Kichik",
       sizeText: { uz: "50 × 20 × 65 sm", en: "50 × 20 × 65 cm", ru: "50 × 20 × 65 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Zanglamaydigan qoplama, yog‘och", en: "Rust-resistant finish, wood", ru: "Влагостойкое покрытие, дерево" },
       rating: 4.6,
       reviewsCount: 12,
       isNew: false,
       popularity: 73,
       image: "images/product-51.jpg",
       description: {
         uz: "Gigiyena vositalari va sochiqlar uchun ixcham, namlikka moslangan hammom javoni.",
         en: "Compact bathroom shelf designed for toiletries and rolled towels.",
         ru: "Компактная полка для ванной комнаты под принадлежности и полотенца."
       }
     },
     {
       id: 52,
       name: { uz: "Hammom oynasi", en: "Bathroom Mirror", ru: "Зеркало для ванной" },
       category: "chiroq-dekor",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 1120000,
       oldPrice: 1300000,
       discount: 14,
       colors: ["Oq", "Qora"],
       size: "O‘rta",
       sizeText: { uz: "70 × 85 sm", en: "70 × 85 cm", ru: "70 × 85 см" },
       material: "Shisha va Metall",
       materialText: { uz: "Namlikka chidamli oyna romi", en: "Moisture-resistant mirror frame", ru: "Влагостойкая рама зеркала" },
       rating: 4.7,
       reviewsCount: 15,
       isNew: true,
       popularity: 78,
       image: "images/product-52.jpg",
       description: {
         uz: "Hammom interyeriga toza va zamonaviy ko‘rinish beruvchi devor oynasi.",
         en: "Clean wall mirror tailored for bathroom spaces.",
         ru: "Аккуратное зеркало для ванной комнаты в современном стиле."
       }
     },
     {
       id: 53,
       name: { uz: "Bolalar krovati", en: "Kids Bed", ru: "Детская кровать" },
       category: "yotoqxona",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 3450000,
       oldPrice: 3950000,
       discount: 13,
       colors: ["Oq", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "90 × 190 sm", en: "90 × 190 cm", ru: "90 × 190 см" },
       material: "Yog‘och",
       materialText: { uz: "Xavfsiz yumaloq qirralar, yog‘och", en: "Rounded safety edges, wood", ru: "Скруглённые края, дерево" },
       rating: 4.9,
       reviewsCount: 24,
       isNew: true,
       popularity: 88,
       image: "images/product-53.jpg",
       description: {
         uz: "Bolalar xonasi uchun xavfsiz, yumaloq qirrali va mustahkam yog‘och krovat.",
         en: "Safe wooden kids bed with rounded edges and sturdy construction.",
         ru: "Надёжная детская кровать из дерева со скруглёнными углами."
       }
     },
     {
       id: 54,
       name: { uz: "Bolalar stoli", en: "Kids Study Table", ru: "Детский столик" },
       category: "stol-stul",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 1590000,
       oldPrice: 0,
       discount: 0,
       colors: ["Oq", "Bej", "Oltin"],
       size: "Kichik",
       sizeText: { uz: "95 × 55 × 62 sm", en: "95 × 55 × 62 cm", ru: "95 × 55 × 62 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Bolalar uchun qulay balandlik, MDF", en: "Kid-friendly height, MDF & wood", ru: "Удобная высота, МДФ и дерево" },
       rating: 4.7,
       reviewsCount: 16,
       isNew: false,
       popularity: 79,
       image: "images/product-54.jpg",
       description: {
         uz: "Rasm chizish, o‘qish va o‘yinlar uchun mo‘ljallangan ixcham bolalar stoli.",
         en: "Compact kids table for drawing, homework, and creative play.",
         ru: "Компактный детский стол для рисования, занятий и игр."
       }
     },
     {
       id: 55,
       name: { uz: "Bolalar shkafi", en: "Kids Wardrobe", ru: "Детский шкаф" },
       category: "shkaf",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 3890000,
       oldPrice: 4400000,
       discount: 12,
       colors: ["Oq", "Bej"],
       size: "O‘rta",
       sizeText: { uz: "95 × 50 × 190 sm", en: "95 × 50 × 190 cm", ru: "95 × 50 × 190 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Kiyim va o‘yinchoqlar uchun bo‘limlar", en: "Compartments for clothes & toys", ru: "Отделения для одежды и игрушек" },
       rating: 4.8,
       reviewsCount: 18,
       isNew: false,
       popularity: 81,
       image: "images/product-55.jpg",
       description: {
         uz: "Bolalar kiyimlari va o‘yinchoqlarini oson tartiblash imkonini beruvchi quvnoq va nafis shkaf.",
         en: "Practical kids wardrobe organizing clothes, books, and play items.",
         ru: "Удобный детский шкаф для одежды, книг и игрушек."
       }
     },
     {
       id: 56,
       name: { uz: "Kitob javoni (Keng)", en: "Wide Bookcase", ru: "Широкий книжный стеллаж" },
       category: "mehmonxona",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 3950000,
       oldPrice: 4500000,
       discount: 12,
       colors: ["Jigarrang", "Qora"],
       size: "Katta",
       sizeText: { uz: "140 × 35 × 175 sm", en: "140 × 35 × 175 cm", ru: "140 × 35 × 175 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Keng javonlar, metall karkas", en: "Wide shelves, metal frame", ru: "Широкие полки, металлический каркас" },
       rating: 4.8,
       reviewsCount: 15,
       isNew: false,
       popularity: 78,
       image: "images/product-56.jpg",
       description: {
         uz: "Uy kutubxonasi yoki ish kabineti uchun keng ko‘p bo‘limli kitob javoni.",
         en: "Wide multi-tier bookcase suited for home libraries and study spaces.",
         ru: "Широкий стеллаж с множеством полок для домашней библиотеки или кабинета."
       }
     },
     {
       id: 57,
       name: { uz: "Balkon stoli", en: "Balcony Table", ru: "Балконный столик" },
       category: "stol-stul",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 1290000,
       oldPrice: 0,
       discount: 0,
       colors: ["Jigarrang", "Qora"],
       size: "Kichik",
       sizeText: { uz: "Ø 65 × 72 sm", en: "Ø 65 × 72 cm", ru: "Ø 65 × 72 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Tashqi muhitga chidamli yog‘och/metall", en: "Weather-treated wood & metal", ru: "Устойчивое дерево и металл" },
       rating: 4.6,
       reviewsCount: 13,
       isNew: true,
       popularity: 76,
       image: "images/product-57.jpg",
       description: {
         uz: "Balkon yoki ayvonda ertalabki qahva ichish uchun ixcham va chidamli stol.",
         en: "Compact balcony table ideal for morning coffee and outdoor relaxation.",
         ru: "Компактный столик для балкона или террасы — отлично для утреннего кофе."
       }
     },
     {
       id: 58,
       name: { uz: "Balkon stullari", en: "Balcony Chairs", ru: "Балконные стулья" },
       category: "stol-stul",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 1480000,
       oldPrice: 1750000,
       discount: 15,
       colors: ["Bej", "Qora"],
       size: "Kichik",
       sizeText: { uz: "52 × 50 × 78 sm", en: "52 × 50 × 78 cm", ru: "52 × 50 × 78 см" },
       material: "Metall va Yog‘och",
       materialText: { uz: "Yengil va mustahkam balkon stullari", en: "Lightweight & sturdy balcony chairs", ru: "Лёгкие и прочные стулья для балкона" },
       rating: 4.7,
       reviewsCount: 14,
       isNew: false,
       popularity: 75,
       image: "images/product-58.jpg",
       description: {
         uz: "Balkon va terassa uchun qulay, ixcham joylashadigan stullar.",
         en: "Comfortable, compact chairs designed for balconies and terraces.",
         ru: "Удобные компактные стулья для балкона, лоджии или террасы."
       }
     },
     {
       id: 59,
       name: { uz: "Oyoq kiyim uchun tumba", en: "Shoe Storage Bench", ru: "Тумба для обуви" },
       category: "shkaf",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 1920000,
       oldPrice: 2200000,
       discount: 13,
       colors: ["Bej", "Jigarrang", "Oltin"],
       size: "O‘rta",
       sizeText: { uz: "90 × 38 × 48 sm", en: "90 × 38 × 48 cm", ru: "90 × 38 × 48 см" },
       material: "Mato va Yog‘och",
       materialText: { uz: "O‘tirish uchun yumshoq ustki qism", en: "Cushioned top seat, shoe cubbies", ru: "Мягкое сиденье сверху, отсеки для обуви" },
       rating: 4.8,
       reviewsCount: 20,
       isNew: true,
       popularity: 83,
       image: "images/product-59.jpg",
       description: {
         uz: "Oyoq kiyim kiyishda o‘tirish uchun yumshoq yostiqli va ichki bo‘limli qulay tumba.",
         en: "Entryway bench with a cushioned seat and shoe storage below.",
         ru: "Удобная тумба в прихожую с мягким сиденьем и отделениями для обуви."
       }
     },
     {
       id: 60,
       name: { uz: "Kirish yo‘lagi garnituri", en: "Hallway Set", ru: "Прихожая (гарнитур)" },
       category: "shkaf",
       categoryLabel: { uz: "Qo‘shimcha mahsulotlar", en: "Additional Items", ru: "Дополнительные товары" },
       price: 5650000,
       oldPrice: 6500000,
       discount: 13,
       colors: ["Bej", "Jigarrang", "Oltin"],
       size: "Katta",
       sizeText: { uz: "160 × 40 × 205 sm", en: "160 × 40 × 205 cm", ru: "160 × 40 × 205 см" },
       material: "MDF va Yog‘och",
       materialText: { uz: "Shkaf, oyna va poyabzal bo‘limi", en: "Cabinet, mirror & shoe storage", ru: "Шкаф, зеркало и обувница" },
       rating: 4.9,
       reviewsCount: 26,
       isNew: true,
       popularity: 91,
       image: "images/product-60.jpg",
       description: {
         uz: "Uyingizga kirishdayoq tartib va nafislik hissini beruvchi to‘liq kirish yo‘lagi garnituri.",
         en: "Complete hallway set bringing organization and polish right from the entrance.",
         ru: "Готовый комплект для прихожей со шкафом, зеркалом и местом для обуви."
       }
     }
   ];
   
   /* ==========================================================================
      2. KATEGORIYALAR, FAQ VA DEMO MIJOZLAR FIKRLARI
      ========================================================================== */
   const POPULAR_CATEGORIES = [
     { key: "divan", name: { uz: "Divan va yumshoq mebellar", en: "Sofas & Upholstery", ru: "Диваны и мягкая мебель" }, image: "images/category-sofas.jpg" },
     { key: "yotoqxona", name: { uz: "Yotoqxona mebellari", en: "Bedroom Furniture", ru: "Мебель для спальни" }, image: "images/category-bedroom.jpg" },
     { key: "oshxona", name: { uz: "Oshxona mebellari", en: "Kitchen Furniture", ru: "Мебель для кухни" }, image: "images/category-kitchen.jpg" },
     { key: "stol-stul", name: { uz: "Stol va stullar", en: "Tables & Chairs", ru: "Столы и стулья" }, image: "images/category-tables.jpg" },
     { key: "mehmonxona", name: { uz: "Mehmonxona mebellari", en: "Living Room Furniture", ru: "Мебель для гостиной" }, image: "images/category-living.jpg" },
     { key: "chiroq-dekor", name: { uz: "Chiroqlar va dekor", en: "Lighting & Decor", ru: "Освещение и декор" }, image: "images/category-lighting.jpg" },
     { key: "shkaf", name: { uz: "Shkaflar va saqlash", en: "Wardrobes & Storage", ru: "Шкафы и хранение" }, image: "images/category-wardrobes.jpg" },
     { key: "discounts", name: { uz: "Chegirmadagi mahsulotlar", en: "Discounted Items", ru: "Товары со скидкой" }, image: "images/category-discounts.jpg" }
   ];
   
   const FAQ_DATA = [
     {
       q: {
         uz: "Buyurtma qilingan mebellar qancha muddatda yetkazib beriladi?",
         en: "How long does delivery take for ordered furniture?",
         ru: "Сколько времени занимает доставка заказанной мебели?"
       },
       a: {
         uz: "Odatda buyurtmalar 1–3 ish kuni ichida yetkazib beriladi. Viloyatlarga logistika jadvaliga muvofiq 2–5 ish kuni ichida yetkaziladi.",
         en: "Orders are typically delivered within 1–3 business days, and 2–5 business days for regional destinations.",
         ru: "Обычно доставка занимает 1–3 рабочих дня, а в регионы — 2–5 рабочих дней в зависимости от графика."
       }
     },
     {
       q: {
         uz: "Saytdagi to‘lov tizimi haqiqiymi yoki demo rejimdami?",
         en: "Is the payment system live or in demo mode?",
         ru: "Платёжная система работает в реальном или демо-режиме?"
       },
       a: {
         uz: "Ushbu demo internet-do‘konda barcha to‘lov va buyurtma jarayonlari namoyish rejimida ishlaydi — haqiqiy bank kartasidan mablag‘ yechilmaydi.",
         en: "In this demo storefront, checkout and payment options run in demonstration mode with no real charges.",
         ru: "В данном демо-магазине оформление заказа и способы оплаты работают в демонстрационном режиме без реального списания средств."
       }
     },
     {
       q: {
         uz: "Mahsulotni qaytarish yoki almashtirish mumkinmi?",
         en: "Can I return or exchange a product?",
         ru: "Возможен ли возврат или обмен товара?"
       },
       a: {
         uz: "Ha, mahsulot foydalanilmagan, shikastlanmagan va asl qadoqlashida bo‘lsa, 14 kalendar kun ichida qaytarish yoki boshqa modelga almashtirish mumkin.",
         en: "Yes, unused items in original undamaged packaging can be returned or exchanged within 14 calendar days.",
         ru: "Да, товар без следов использования и в сохранной упаковке можно вернуть или обменять в течение 14 календарных дней."
       }
     },
     {
       q: {
         uz: "Savatcha va sevimli mahsulotlar sahifa yangilanganda saqlanadimi?",
         en: "Are cart items and favorites saved when reloading the page?",
         ru: "Сохраняются ли корзина и избранное при обновлении страницы?"
       },
       a: {
         uz: "Ha, savatcha, sevimlilar ro‘yxati, tanlangan til va tungi/kunduzgi rejim brauzerning localStorage xotirasida saqlanadi.",
         en: "Yes, your cart, wishlist, selected language, and theme mode are saved in browser localStorage.",
         ru: "Да, корзина, избранное, выбранный язык и тема сохраняются в localStorage вашего браузера."
       }
     }
   ];
   
   const INITIAL_DEMO_REVIEWS = [
     {
       id: 1,
       author: "Azizbek T. (Demo fikr)",
       rating: 5,
       productName: "Zamonaviy 3 kishilik divan",
       comment: "Mehmonxonamizga bej rangli divan juda mos tushdi. Matosi yumshoq va o‘tirish juda qulay.",
       avatar: "images/review-01.jpg",
       isDemo: true
     },
     {
       id: 2,
       author: "Madina K. (Demo fikr)",
       rating: 5,
       productName: "Zamonaviy yotoqxona garnituri",
       comment: "Garnitur ranglari va o‘lchamlari kutilganidek chiqdi, xonaga shinam ko‘rinish berdi.",
       avatar: "images/review-02.jpg",
       isDemo: true
     },
     {
       id: 3,
       author: "Jasur M. (Demo fikr)",
       rating: 4,
       productName: "Ofis stoli",
       comment: "Karkasi baquvvat, ish joyi keng. Kundalik ishlash uchun qulay yechim.",
       avatar: "images/review-03.jpg",
       isDemo: true
     },
     {
       id: 4,
       author: "Nilufar R. (Demo fikr)",
       rating: 5,
       productName: "Shift lyustrasi",
       comment: "Oltin rang detallari xona yorug‘ligi bilan chiroyli uyg‘unlashdi.",
       avatar: "images/review-04.jpg",
       isDemo: true
     }
   ];
   
   /* ==========================================================================
      3. 3 TA TIL TARJIMASI (UZ / EN / RU)
      ========================================================================== */
   const TRANSLATIONS = {
     uz: {
       topDelivery: "Toshkent va barcha viloyatlarga yetkazib berish",
       demoModeShort: "DEMO REJIM",
       darkMode: "Tungi rejim",
       lightMode: "Kunduzgi rejim",
       selectLanguage: "Tilni tanlang",
       brandTagline: "INTERIOR & FURNITURE",
       headerSearchPlaceholder: "Mahsulot nomini yozing (masalan: divan, stol, shkaf)...",
       navWishlist: "Sevimlilar",
       navCart: "Savatcha",
       navLogin: "Kirish",
       navRegister: "Ro‘yxatdan o‘tish",
       logoutBtn: "Chiqish",
       navHome: "Bosh sahifa",
       navAllProducts: "Barcha mahsulotlar",
       navFurniture: "Mebellar",
       navBedroom: "Yotoqxona",
       navLivingRoom: "Mehmonxona",
       navKitchen: "Oshxona",
       navTablesChairs: "Stol va stullar",
       navWardrobes: "Shkaflar",
       navLighting: "Chiroqlar",
       navDiscounts: "Chegirmalar",
       navAbout: "Biz haqimizda",
       navContact: "Aloqa",
       heroEyebrow: "MY HOME PREMIUM COLLECTION",
       heroTitle: "Uyingiz uchun eng yaxshi tanlov!",
       heroSubtitle: "Zamonaviy divanlar, nafis yotoqxona garniturlari, mustahkam stol-stullar va uy interyeri uchun 60+ saralangan mahsulotlar.",
       seeProductsBtn: "Mahsulotlarni ko‘rish",
       seeDiscountsBtn: "Chegirmalarni ko‘rish",
       statProducts: "Mahsulotlar",
       statCategories: "Asosiy kategoriya",
       statSupport: "Mijozlarga xizmat",
       featuredCardBadge: "Tanlangan interyer",
       heroCardTitle: "Zamonaviy 3 kishilik divan",
       heroCardDesc: "Tabiiy yog‘och karkas va yumshoq mato bilan ishlangan premium model.",
       viewDetails: "Batafsil",
       categoriesTag: "KATEGORIYALAR",
       popularCategoriesTitle: "Mashhur kategoriyalar",
       popularCategoriesDesc: "Uyning har bir xonasi uchun puxta o‘ylangan mebel va jihozlar to‘plami.",
       newTag: "YANGILIKLAR",
       newArrivalsTitle: "Yangi kelgan mahsulotlar",
       bestsellerTag: "XIT MAHSULOTLAR",
       bestSellersTitle: "Eng ko‘p sotilgan mahsulotlar",
       recommendedTag: "DIZAYNER TANLOVI",
       recommendedTitle: "Tavsiya etilgan mahsulotlar",
       viewAll: "Barchasini ko‘rish",
       catalogTag: "KATALOG",
       catalogTitle: "Barcha mahsulotlar",
       catalogSearchPlaceholder: "Mahsulot nomi bo‘yicha qidirish...",
       sortLabel: "Saralash:",
       sortPopular: "Eng mashhurlari",
       sortPriceAsc: "Arzonidan qimmatiga",
       sortPriceDesc: "Qimmatidan arzoniga",
       sortNewest: "Eng yangilari",
       sortRatingDesc: "Eng yuqori reytinglilar",
       filterCategoryLabel: "Kategoriya",
       allCategories: "Barcha kategoriyalar",
       catDivan: "Divan va yumshoq mebellar",
       catBedroom: "Yotoqxona mebellari",
       catKitchen: "Oshxona mebellari",
       catTablesChairs: "Stol va stullar",
       catLiving: "Mehmonxona mebellari",
       catDecor: "Uy jihozlari va dekor",
       catExtra: "Qo‘shimcha mahsulotlar",
       filterColorLabel: "Rang",
       allColors: "Barcha ranglar",
       colorWhite: "Oq",
       colorBlack: "Qora",
       colorBeige: "Bej",
       colorBrown: "Jigarrang",
       colorGold: "Oltin",
       colorGray: "Kulrang",
       filterMaterialLabel: "Material",
       allMaterials: "Barcha materiallar",
       matWood: "Yog‘och",
       matMdfWood: "MDF va Yog‘och",
       matFabricWood: "Mato va Yog‘och",
       matMetalWood: "Metall va Yog‘och",
       matGlassMetal: "Shisha va Metall",
       matTextile: "To‘qimachilik",
       filterSizeLabel: "O‘lcham",
       allSizes: "Barcha o‘lchamlar",
       sizeSmall: "Kichik / ixcham",
       sizeMedium: "O‘rta",
       sizeLarge: "Katta / keng",
       filterRatingLabel: "Reyting",
       allRatings: "Barcha reytinglar",
       filterPriceLabel: "Narx oralig‘i (so‘m)",
       discountOnlyLabel: "Faqat chegirmadagi mahsulotlar",
       applyFiltersBtn: "Filtrlarni qo‘llash",
       resetFiltersBtn: "Tozalash",
       showAll60Btn: "Barcha 60 ta mahsulotni ko‘rsatish",
       showCompactBtn: "Ixcham ko‘rinishga qaytish",
       discountsTag: "MAXSUS TAKLIFLAR",
       discountsTitle: "Chegirmadagi mahsulotlar",
       discountsDesc: "Eski narx, yangi narx va chegirma foizi bilan maxsus tanlangan mahsulotlar.",
       wishlistTag: "SAQLANGANLAR",
       wishlistTitle: "Sevimli mahsulotlar",
       clearWishlistBtn: "Sevimlilarni tozalash",
       wishlistEmptyTitle: "Sevimlilar ro‘yxati hozircha bo‘sh",
       wishlistEmptyDesc: "Mahsulot kartasidagi yurakcha belgisini bosib, yoqtirgan buyumlaringizni saqlab qo‘ying.",
       deliveryTag: "SERVIS VA KAFOLAT",
       deliveryTitle: "Yetkazib berish va to‘lov",
       demoPaymentNotice: "To‘lov tizimi demo rejimda ishlaydi (haqiqiy yechim amalga oshirilmaydi)",
       deliveryTermsTitle: "Yetkazib berish shartlari",
       deliveryTermsDesc: "Buyurtmalar 1–3 ish kuni ichida ehtiyotkorlik bilan qadoqlanib manzilga yetkaziladi. Katta hajmli mebellarni olib chiqish va yig‘ish kelishuv asosida amalga oshiriladi.",
       deliveryRegionsTitle: "Yetkazib berish hududlari",
       deliveryRegionsDesc: "Toshkent shahri va Toshkent viloyati hamda O‘zbekistonning barcha viloyatlari bo‘ylab logistika hamkorlari orqali yetkazib beramiz.",
       orderStatusTitle: "Buyurtma holati haqida ma’lumot",
       orderStatusDesc: "Buyurtma rasmiylashtirilgach, menejerimiz telefon orqali bog‘lanib, «Qabul qilindi», «Tayyorlanmoqda», «Yo‘lda» va «Topshirildi» bosqichlari bo‘yicha xabardor qiladi.",
       paymentMethodsTitle: "To‘lov usullari",
       paymentMethodsDesc: "Naqd pul, bank kartasi (Demo), onlayn o‘tkazma (Demo) va bo‘lib to‘lash (Demo) variantlari mavjud. Haqiqiy moliyaviy tranzaksiya bajarilmaydi.",
       returnRulesTitle: "Qaytarish va almashtirish qoidalari",
       returnRulesDesc: "Mahsulot asl holatida, ishlatilmagan va qadoqlanishi buzilmagan holda 14 kalendar kun ichida qaytarilishi yoki boshqa modelga almashtirilishi mumkin.",
       reviewsTag: "FIKRLAR",
       reviewsTitle: "Mijozlar fikri",
       reviewsDemoNote: "Quyidagi namunaviy fikrlar demo ma’lumotlar hisoblanadi; o‘z fikringizni pastdagi forma orqali qo‘shishingiz mumkin.",
       addReviewTitle: "Fikr qoldirish",
       addReviewSubtitle: "Xarid yoki interyer tajribangiz bilan bo‘lishing (demo/mahalliy saqlash).",
       yourNameLabel: "Ismingiz *",
       purchasedProductLabel: "Xarid qilingan mahsulot *",
       ratingLabel: "Yulduzli reyting *",
       reviewTextLabel: "Fikr matni *",
       submitReviewBtn: "Fikrni yuborish",
       aboutTag: "BREND HAQIDA",
       aboutTitle: "Biz haqimizda — MY HOME",
       aboutHistoryTitle: "Do‘kon tarixi",
       aboutHistoryDesc: "MY HOME zamonaviy uylarga shinamlik, uyg‘unlik va uzoq muddatli qulaylik olib kirish maqsadida tashkil etilgan. Biz klassik nafislik va zamonaviy minimalizmni birlashtiramiz.",
       aboutMissionTitle: "Maqsadimiz",
       aboutMissionDesc: "Har bir oila o‘z didi, xona o‘lchami va byudjetiga mos ishonchli mebel hamda dekor buyumlarini bir joydan qulay tanlashini ta’minlash.",
       aboutQualityTitle: "Sifat kafolati",
       aboutQualityDesc: "Mahsulotlarimiz mustahkam karkaslar, ishonchli furnitura, aşınmaya bardoshli matolar va ekologik jihatdan puxta tanlangan materiallardan tayyorlanadi.",
       aboutServiceTitle: "Mijozlarga xizmat ko‘rsatish",
       aboutServiceDesc: "Maslahat berishdan tortib buyurtmani yetkazish va joylashtirishgacha bo‘lgan har bir bosqichda mijozlarimizga e’tiborli yordam ko‘rsatamiz.",
       aboutWhyUsTitle: "Nima uchun bizni tanlash kerak?",
       whyUs1: "60 dan ortiq turli xona va vazifalar uchun saralangan mahsulotlar katalogi.",
       whyUs2: "Oq, qora, bej, jigarrang va oltin rang uyg‘unligidagi zamonaviy interyer yechimlari.",
       whyUs3: "Shaffof narxlar, muntazam aksiyalar va qulay qidiruv-filtrlash tizimi.",
       whyUs4: "Mijoz fikrlariga asoslangan doimiy yangilanib boruvchi assortiment.",
       faqTag: "YORDAM MARKAZI",
       faqTitle: "Ko‘p beriladigan savollar (FAQ)",
       contactTag: "BOG‘LANISH",
       contactTitle: "Aloqa bo‘limi",
       contactInfoHeading: "Biz bilan bog‘laning",
       phoneLabel: "Telefon raqam:",
       emailLabel: "Email:",
       addressLabel: "Do‘kon manzili:",
       storeAddressValue: "Toshkent sh., Amir Temur shoh ko‘chasi, 108-uy, MY HOME Showroom",
       storeAddressShort: "Toshkent sh., Amir Temur shoh ko‘chasi, 108",
       mapPinTitle: "MY HOME Showroom — Toshkent",
       mapPinCoords: "41.3385° N, 69.2846° E (Interaktiv xarita joyi)",
       openInMaps: "Xaritada ochish",
       contactFormTitle: "Xabar yuborish",
       contactFormDesc: "Savolingiz yoki maxsus buyurtma bo‘yicha so‘rovingizni qoldiring.",
       messageLabel: "Xabar *",
       sendMessageBtn: "Xabarni yuborish",
       contactSuccessMsg: "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog‘lanamiz.",
       footerAboutText: "Zamonaviy mebel, yumshoq divanlar, stol-stullar va uy interyeri buyumlari do‘koni.",
       footerSectionsTitle: "Sayt bo‘limlari",
       footerCategoriesTitle: "Mahsulot kategoriyalari",
       footerContactTitle: "Aloqa ma’lumotlari",
       deliveryLinkLabel: "Yetkazib berish haqida",
       copyrightText: "© 2026 MY HOME. Barcha huquqlar himoyalangan.",
       footerDemoNote: "Demo internet-do‘kon loyihasi — narxlar va to‘lovlar namoyish maqsadida.",
       cartTitle: "Savatcha",
       cartEmptyText: "Savatchangiz hozircha bo‘sh.",
       totalItemsLabel: "Mahsulotlar soni:",
       totalPriceLabel: "Umumiy narx:",
       checkoutBtn: "Buyurtma berish",
       clearCartBtn: "Savatchani tozalash",
       loginTitle: "Hisobga kirish",
       loginSubtitle: "Email yoki telefon raqam va parolni kiriting.",
       loginIdentifierLabel: "Email yoki telefon *",
       passwordLabel: "Parol *",
       noAccountYet: "Hisobingiz yo‘qmi?",
       registerTitle: "Ro‘yxatdan o‘tish",
       registerSubtitle: "MY HOME hisobini yarating.",
       firstNameLabel: "Ism *",
       lastNameLabel: "Familiya *",
       confirmPasswordLabel: "Parolni tasdiqlash *",
       registerSubmitBtn: "Ro‘yxatdan o‘tishni yakunlash",
       alreadyHaveAccount: "Hisobingiz bormi?",
       checkoutTitle: "Buyurtmani rasmiylashtirish",
       checkoutDemoNote: "Demo rejim: haqiqiy bank/to‘lov yechimi amalga oshirilmaydi, buyurtma namoyish tariqasida qabul qilinadi.",
       selectRegionOption: "Viloyatni tanlang",
       regionLabel: "Viloyat *",
       districtLabel: "Tuman yoki shahar *",
       deliveryMethodLabel: "Yetkazib berish usuli *",
       delivCourier: "Kuryer / Mebel transporti",
       delivPickup: "Showroomdan olib ketish",
       delivRegional: "Viloyat logistika xizmati",
       fullAddressLabel: "To‘liq manzil *",
       paymentMethodLabel: "To‘lov usuli (Demo) *",
       payCashDemo: "Naqd pul (Demo)",
       payCardDemo: "Karta orqali (Demo)",
       payTransferDemo: "Onlayn o‘tkazma (Demo)",
       orderNoteLabel: "Buyurtma izohi",
       confirmOrderBtn: "Buyurtmani tasdiqlash (Demo)",
       orderItemsSummaryTitle: "Buyurtma tarkibi",
       addToCart: "Savatchaga",
       currency: "so‘m",
       colorLabel: "Rang",
       sizeLabel: "O‘lcham",
       materialLabel: "Material",
       foundCountSuffix: "ta mahsulot topildi"
     },
     en: {
       topDelivery: "Delivery across Tashkent and all regions",
       demoModeShort: "DEMO MODE",
       darkMode: "Dark Mode",
       lightMode: "Light Mode",
       selectLanguage: "Select language",
       brandTagline: "INTERIOR & FURNITURE",
       headerSearchPlaceholder: "Type product name (e.g., sofa, table, wardrobe)...",
       navWishlist: "Wishlist",
       navCart: "Cart",
       navLogin: "Login",
       navRegister: "Register",
       logoutBtn: "Logout",
       navHome: "Home",
       navAllProducts: "All Products",
       navFurniture: "Furniture",
       navBedroom: "Bedroom",
       navLivingRoom: "Living Room",
       navKitchen: "Kitchen",
       navTablesChairs: "Tables & Chairs",
       navWardrobes: "Wardrobes",
       navLighting: "Lighting",
       navDiscounts: "Discounts",
       navAbout: "About Us",
       navContact: "Contact",
       heroEyebrow: "MY HOME PREMIUM COLLECTION",
       heroTitle: "The Best Choice for Your Home!",
       heroSubtitle: "60+ curated items including modern sofas, refined bedroom sets, sturdy tables and chairs, and home interior decor.",
       seeProductsBtn: "View Products",
       seeDiscountsBtn: "View Discounts",
       statProducts: "Products",
       statCategories: "Core Categories",
       statSupport: "Customer Support",
       featuredCardBadge: "Featured Interior",
       heroCardTitle: "Modern 3-Seater Sofa",
       heroCardDesc: "Premium model built with a solid wood frame and soft upholstery.",
       viewDetails: "Details",
       categoriesTag: "CATEGORIES",
       popularCategoriesTitle: "Popular Categories",
       popularCategoriesDesc: "Thoughtfully designed furniture and decor for every room in your home.",
       newTag: "NEW ARRIVALS",
       newArrivalsTitle: "New Arrivals",
       bestsellerTag: "TOP SELLERS",
       bestSellersTitle: "Best Selling Products",
       recommendedTag: "DESIGNER PICKS",
       recommendedTitle: "Recommended Products",
       viewAll: "View All",
       catalogTag: "CATALOG",
       catalogTitle: "All Products",
       catalogSearchPlaceholder: "Search by product name...",
       sortLabel: "Sort by:",
       sortPopular: "Most Popular",
       sortPriceAsc: "Price: Low to High",
       sortPriceDesc: "Price: High to Low",
       sortNewest: "Newest First",
       sortRatingDesc: "Highest Rated",
       filterCategoryLabel: "Category",
       allCategories: "All Categories",
       catDivan: "Sofas & Upholstery",
       catBedroom: "Bedroom Furniture",
       catKitchen: "Kitchen Furniture",
       catTablesChairs: "Tables & Chairs",
       catLiving: "Living Room Furniture",
       catDecor: "Home & Decor",
       catExtra: "Additional Items",
       filterColorLabel: "Color",
       allColors: "All Colors",
       colorWhite: "White",
       colorBlack: "Black",
       colorBeige: "Beige",
       colorBrown: "Brown",
       colorGold: "Gold",
       colorGray: "Gray",
       filterMaterialLabel: "Material",
       allMaterials: "All Materials",
       matWood: "Wood",
       matMdfWood: "MDF & Wood",
       matFabricWood: "Fabric & Wood",
       matMetalWood: "Metal & Wood",
       matGlassMetal: "Glass & Metal",
       matTextile: "Textile",
       filterSizeLabel: "Size",
       allSizes: "All Sizes",
       sizeSmall: "Small / Compact",
       sizeMedium: "Medium",
       sizeLarge: "Large / Spacious",
       filterRatingLabel: "Rating",
       allRatings: "All Ratings",
       filterPriceLabel: "Price Range (UZS)",
       discountOnlyLabel: "Discounted items only",
       applyFiltersBtn: "Apply Filters",
       resetFiltersBtn: "Reset",
       showAll60Btn: "Show All 60 Products",
       showCompactBtn: "Show Compact View",
       discountsTag: "SPECIAL OFFERS",
       discountsTitle: "Discounted Products",
       discountsDesc: "Selected products with old price, discounted price, and savings percentage.",
       wishlistTag: "SAVED ITEMS",
       wishlistTitle: "Favorite Products",
       clearWishlistBtn: "Clear Wishlist",
       wishlistEmptyTitle: "Your wishlist is currently empty",
       wishlistEmptyDesc: "Click the heart icon on any product card to save your favorite items.",
       deliveryTag: "SERVICE & WARRANTY",
       deliveryTitle: "Delivery & Payment",
       demoPaymentNotice: "Payment system runs in demo mode (no real charges are made)",
       deliveryTermsTitle: "Delivery Terms",
       deliveryTermsDesc: "Orders are carefully packed and delivered within 1–3 business days. Large furniture assembly and placement are arranged upon request.",
       deliveryRegionsTitle: "Delivery Regions",
       deliveryRegionsDesc: "We deliver across Tashkent city, Tashkent region, and all regions nationwide via logistics partners.",
       orderStatusTitle: "Order Status Updates",
       orderStatusDesc: "After order placement, our team contacts you and updates you through Received, Preparing, In Transit, and Delivered stages.",
       paymentMethodsTitle: "Payment Methods",
       paymentMethodsDesc: "Cash, bank card (Demo), online transfer (Demo), and installment (Demo) options are shown. No real financial transaction occurs.",
       returnRulesTitle: "Return & Exchange Policy",
       returnRulesDesc: "Unused items in original undamaged packaging can be returned or exchanged within 14 calendar days.",
       reviewsTag: "TESTIMONIALS",
       reviewsTitle: "Customer Reviews",
       reviewsDemoNote: "Sample reviews below are demo entries; you can submit your own review using the form.",
       addReviewTitle: "Leave a Review",
       addReviewSubtitle: "Share your experience with our furniture or decor (demo/local storage).",
       yourNameLabel: "Your Name *",
       purchasedProductLabel: "Purchased Product *",
       ratingLabel: "Star Rating *",
       reviewTextLabel: "Review Text *",
       submitReviewBtn: "Submit Review",
       aboutTag: "ABOUT BRAND",
       aboutTitle: "About Us — MY HOME",
       aboutHistoryTitle: "Store History",
       aboutHistoryDesc: "MY HOME was created to bring warmth, balance, and lasting comfort to modern homes by blending classic elegance with contemporary minimalism.",
       aboutMissionTitle: "Our Mission",
       aboutMissionDesc: "To help every household easily choose reliable furniture and decor tailored to their style, room dimensions, and budget.",
       aboutQualityTitle: "Quality Guarantee",
       aboutQualityDesc: "Our items feature sturdy frames, dependable hardware, durable upholstery fabrics, and carefully selected materials.",
       aboutServiceTitle: "Customer Care",
       aboutServiceDesc: "We support customers attentively from initial guidance through delivery and placement.",
       aboutWhyUsTitle: "Why Choose Us?",
       whyUs1: "Catalog of 60+ products curated for different rooms and daily needs.",
       whyUs2: "Modern interior palettes in white, black, beige, brown, and gold tones.",
       whyUs3: "Transparent pricing, regular promotions, and convenient search & filtering.",
       whyUs4: "Continuously updated assortment shaped by customer feedback.",
       faqTag: "HELP CENTER",
       faqTitle: "Frequently Asked Questions (FAQ)",
       contactTag: "GET IN TOUCH",
       contactTitle: "Contact Us",
       contactInfoHeading: "Reach Out to Us",
       phoneLabel: "Phone:",
       emailLabel: "Email:",
       addressLabel: "Store Address:",
       storeAddressValue: "108 Amir Temur Avenue, Tashkent, MY HOME Showroom",
       storeAddressShort: "108 Amir Temur Ave, Tashkent",
       mapPinTitle: "MY HOME Showroom — Tashkent",
       mapPinCoords: "41.3385° N, 69.2846° E (Interactive Map Placeholder)",
       openInMaps: "Open in Maps",
       contactFormTitle: "Send a Message",
       contactFormDesc: "Leave your question or custom furniture inquiry.",
       messageLabel: "Message *",
       sendMessageBtn: "Send Message",
       contactSuccessMsg: "Your message has been sent successfully! We will contact you shortly.",
       footerAboutText: "Modern furniture, sofas, tables & chairs, and home interior store.",
       footerSectionsTitle: "Site Sections",
       footerCategoriesTitle: "Product Categories",
       footerContactTitle: "Contact Details",
       deliveryLinkLabel: "Delivery Info",
       copyrightText: "© 2026 MY HOME. All rights reserved.",
       footerDemoNote: "Demo e-commerce project — prices and payments are for display purposes.",
       cartTitle: "Shopping Cart",
       cartEmptyText: "Your shopping cart is empty.",
       totalItemsLabel: "Total Items:",
       totalPriceLabel: "Total Price:",
       checkoutBtn: "Proceed to Checkout",
       clearCartBtn: "Clear Cart",
       loginTitle: "Account Login",
       loginSubtitle: "Enter your email or phone number and password.",
       loginIdentifierLabel: "Email or Phone *",
       passwordLabel: "Password *",
       noAccountYet: "Don't have an account?",
       registerTitle: "Create Account",
       registerSubtitle: "Create your MY HOME account.",
       firstNameLabel: "First Name *",
       lastNameLabel: "Last Name *",
       confirmPasswordLabel: "Confirm Password *",
       registerSubmitBtn: "Complete Registration",
       alreadyHaveAccount: "Already have an account?",
       checkoutTitle: "Checkout",
       checkoutDemoNote: "Demo mode: no real bank/payment charge occurs; orders are accepted for demonstration.",
       selectRegionOption: "Select Region",
       regionLabel: "Region *",
       districtLabel: "District or City *",
       deliveryMethodLabel: "Delivery Method *",
       delivCourier: "Courier / Furniture Transport",
       delivPickup: "Showroom Pickup",
       delivRegional: "Regional Logistics",
       fullAddressLabel: "Full Address *",
       paymentMethodLabel: "Payment Method (Demo) *",
       payCashDemo: "Cash (Demo)",
       payCardDemo: "Bank Card (Demo)",
       payTransferDemo: "Online Transfer (Demo)",
       orderNoteLabel: "Order Note",
       confirmOrderBtn: "Confirm Order (Demo)",
       orderItemsSummaryTitle: "Order Summary",
       addToCart: "Add to Cart",
       currency: "UZS",
       colorLabel: "Color",
       sizeLabel: "Size",
       materialLabel: "Material",
       foundCountSuffix: "products found"
     },
     ru: {
       topDelivery: "Доставка по Ташкенту и всем регионам",
       demoModeShort: "ДЕМО-РЕЖИМ",
       darkMode: "Тёмная тема",
       lightMode: "Светлая тема",
       selectLanguage: "Выберите язык",
       brandTagline: "INTERIOR & FURNITURE",
       headerSearchPlaceholder: "Введите название товара (например: диван, стол, шкаф)...",
       navWishlist: "Избранное",
       navCart: "Корзина",
       navLogin: "Войти",
       navRegister: "Регистрация",
       logoutBtn: "Выйти",
       navHome: "Главная",
       navAllProducts: "Все товары",
       navFurniture: "Мебель",
       navBedroom: "Спальня",
       navLivingRoom: "Гостиная",
       navKitchen: "Кухня",
       navTablesChairs: "Столы и стулья",
       navWardrobes: "Шкафы",
       navLighting: "Освещение",
       navDiscounts: "Скидки",
       navAbout: "О нас",
       navContact: "Контакты",
       heroEyebrow: "MY HOME PREMIUM COLLECTION",
       heroTitle: "Лучший выбор для вашего дома!",
       heroSubtitle: "60+ товаров: современные диваны, спальные гарнитуры, столы и стулья, а также предметы интерьера для уютного дома.",
       seeProductsBtn: "Смотреть товары",
       seeDiscountsBtn: "Смотреть скидки",
       statProducts: "Товаров",
       statCategories: "Категорий",
       statSupport: "Поддержка",
       featuredCardBadge: "Выбор интерьера",
       heroCardTitle: "Современный 3-местный диван",
       heroCardDesc: "Модель с прочным деревянным каркасом и мягкой обивкой.",
       viewDetails: "Подробнее",
       categoriesTag: "КАТЕГОРИИ",
       popularCategoriesTitle: "Популярные категории",
       popularCategoriesDesc: "Продуманная мебель и декор для каждой комнаты вашего дома.",
       newTag: "НОВИНКИ",
       newArrivalsTitle: "Новинки",
       bestsellerTag: "ХИТЫ ПРОДАЖ",
       bestSellersTitle: "Лидеры продаж",
       recommendedTag: "ВЫБОР ДИЗАЙНЕРА",
       recommendedTitle: "Рекомендуемые товары",
       viewAll: "Смотреть все",
       catalogTag: "КАТАЛОГ",
       catalogTitle: "Все товары",
       catalogSearchPlaceholder: "Поиск по названию товара...",
       sortLabel: "Сортировка:",
       sortPopular: "Популярные",
       sortPriceAsc: "Сначала дешевле",
       sortPriceDesc: "Сначала дороже",
       sortNewest: "Сначала новые",
       sortRatingDesc: "По рейтингу",
       filterCategoryLabel: "Категория",
       allCategories: "Все категории",
       catDivan: "Диваны и мягкая мебель",
       catBedroom: "Мебель для спальни",
       catKitchen: "Мебель для кухни",
       catTablesChairs: "Столы и стулья",
       catLiving: "Мебель для гостиной",
       catDecor: "Товары для дома и декор",
       catExtra: "Дополнительные товары",
       filterColorLabel: "Цвет",
       allColors: "Все цвета",
       colorWhite: "Белый",
       colorBlack: "Чёрный",
       colorBeige: "Бежевый",
       colorBrown: "Коричневый",
       colorGold: "Золотой",
       colorGray: "Серый",
       filterMaterialLabel: "Материал",
       allMaterials: "Все материалы",
       matWood: "Дерево",
       matMdfWood: "МДФ и дерево",
       matFabricWood: "Ткань и дерево",
       matMetalWood: "Металл и дерево",
       matGlassMetal: "Стекло и металл",
       matTextile: "Текстиль",
       filterSizeLabel: "Размер",
       allSizes: "Все размеры",
       sizeSmall: "Малый / компактный",
       sizeMedium: "Средний",
       sizeLarge: "Большой",
       filterRatingLabel: "Рейтинг",
       allRatings: "Любой рейтинг",
       filterPriceLabel: "Цена (сум)",
       discountOnlyLabel: "Только товары со скидкой",
       applyFiltersBtn: "Применить",
       resetFiltersBtn: "Сбросить",
       showAll60Btn: "Показать все 60 товаров",
       showCompactBtn: "Компактный вид",
       discountsTag: "СПЕЦПРЕДЛОЖЕНИЯ",
       discountsTitle: "Товары со скидкой",
       discountsDesc: "Подборка товаров со старой ценой, новой ценой и процентом скидки.",
       wishlistTag: "ИЗБРАННОЕ",
       wishlistTitle: "Избранные товары",
       clearWishlistBtn: "Очистить избранное",
       wishlistEmptyTitle: "Список избранного пока пуст",
       wishlistEmptyDesc: "Нажмите на сердечко на карточке товара, чтобы сохранить понравившиеся позиции.",
       deliveryTag: "СЕРВИС И ГАРАНТИЯ",
       deliveryTitle: "Доставка и оплата",
       demoPaymentNotice: "Платёжная система работает в демо-режиме (реальное списание не производится)",
       deliveryTermsTitle: "Условия доставки",
       deliveryTermsDesc: "Доставка выполняется за 1–3 рабочих дня в аккуратной упаковке. Подъём и сборка крупной мебели оговариваются отдельно.",
       deliveryRegionsTitle: "Регионы доставки",
       deliveryRegionsDesc: "Доставляем по Ташкенту, Ташкентской области и всем регионам через партнёрские службы.",
       orderStatusTitle: "Статус заказа",
       orderStatusDesc: "После оформления менеджер свяжется с вами и сообщит об этапах: Принят, Готовится, В пути и Доставлен.",
       paymentMethodsTitle: "Способы оплаты",
       paymentMethodsDesc: "Представлены наличные, карта (Демо), онлайн-перевод (Демо) и рассрочка (Демо). Реальных списаний нет.",
       returnRulesTitle: "Правила возврата и обмена",
       returnRulesDesc: "Товар надлежащего качества без следов использования и в целой упаковке можно вернуть или обменять в течение 14 дней.",
       reviewsTag: "ОТЗЫВЫ",
       reviewsTitle: "Отзывы покупателей",
       reviewsDemoNote: "Приведённые отзывы являются демо-примерами; вы можете добавить свой отзыв через форму.",
       addReviewTitle: "Оставить отзыв",
       addReviewSubtitle: "Поделитесь впечатлением о покупке или интерьере (демо/локальное сохранение).",
       yourNameLabel: "Ваше имя *",
       purchasedProductLabel: "Купленный товар *",
       ratingLabel: "Оценка *",
       reviewTextLabel: "Текст отзыва *",
       submitReviewBtn: "Отправить отзыв",
       aboutTag: "О БРЕНДЕ",
       aboutTitle: "О нас — MY HOME",
       aboutHistoryTitle: "История магазина",
       aboutHistoryDesc: "MY HOME создан, чтобы привносить в современные дома уют, гармонию и долговечный комфорт, сочетая классику и минимализм.",
       aboutMissionTitle: "Наша цель",
       aboutMissionDesc: "Помочь каждой семье подобрать надёжную мебель и декор под свой стиль, площадь комнат и бюджет.",
       aboutQualityTitle: "Гарантия качества",
       aboutQualityDesc: "Мы используем прочные каркасы, надёжную фурнитуру, износостойкие ткани и проверенные материалы.",
       aboutServiceTitle: "Клиентский сервис",
       aboutServiceDesc: "Сопровождаем покупателей на каждом этапе — от подбора до доставки и размещения.",
       aboutWhyUsTitle: "Почему выбирают нас?",
       whyUs1: "Каталог из 60+ товаров для разных комнат и задач.",
       whyUs2: "Актуальные сочетания белого, чёрного, бежевого, коричневого и золотого цветов.",
       whyUs3: "Прозрачные цены, акции и удобный поиск с фильтрами.",
       whyUs4: "Ассортимент регулярно обновляется с учётом отзывов покупателей.",
       faqTag: "ПОМОЩЬ",
       faqTitle: "Частые вопросы (FAQ)",
       contactTag: "СВЯЗЬ",
       contactTitle: "Контакты",
       contactInfoHeading: "Свяжитесь с нами",
       phoneLabel: "Телефон:",
       emailLabel: "Email:",
       addressLabel: "Адрес магазина:",
       storeAddressValue: "г. Ташкент, проспект Амира Темура, 108, MY HOME Showroom",
       storeAddressShort: "г. Ташкент, пр. Амира Темура, 108",
       mapPinTitle: "MY HOME Showroom — Ташкент",
       mapPinCoords: "41.3385° N, 69.2846° E (Место для интерактивной карты)",
       openInMaps: "Открыть на карте",
       contactFormTitle: "Написать нам",
       contactFormDesc: "Оставьте вопрос или заявку на индивидуальный подбор.",
       messageLabel: "Сообщение *",
       sendMessageBtn: "Отправить сообщение",
       contactSuccessMsg: "Сообщение успешно отправлено! Мы скоро свяжемся с вами.",
       footerAboutText: "Магазин современной мебели, диванов, столов, стульев и товаров для интерьера.",
       footerSectionsTitle: "Разделы сайта",
       footerCategoriesTitle: "Категории товаров",
       footerContactTitle: "Контактная информация",
       deliveryLinkLabel: "О доставке",
       copyrightText: "© 2026 MY HOME. Все права защищены.",
       footerDemoNote: "Демо-проект интернет-магазина — цены и платежи приведены для демонстрации.",
       cartTitle: "Корзина",
       cartEmptyText: "Ваша корзина пока пуста.",
       totalItemsLabel: "Количество товаров:",
       totalPriceLabel: "Итоговая цена:",
       checkoutBtn: "Оформить заказ",
       clearCartBtn: "Очистить корзину",
       loginTitle: "Вход в аккаунт",
       loginSubtitle: "Введите email или телефон и пароль.",
       loginIdentifierLabel: "Email или телефон *",
       passwordLabel: "Пароль *",
       noAccountYet: "Нет аккаунта?",
       registerTitle: "Регистрация",
       registerSubtitle: "Создайте аккаунт MY HOME.",
       firstNameLabel: "Имя *",
       lastNameLabel: "Фамилия *",
       confirmPasswordLabel: "Подтвердите пароль *",
       registerSubmitBtn: "Завершить регистрацию",
       alreadyHaveAccount: "Уже есть аккаунт?",
       checkoutTitle: "Оформление заказа",
       checkoutDemoNote: "Демо-режим: реальное списание средств не производится, заказ оформляется в демонстрационных целях.",
       selectRegionOption: "Выберите регион",
       regionLabel: "Регион *",
       districtLabel: "Район или город *",
       deliveryMethodLabel: "Способ доставки *",
       delivCourier: "Курьер / Мебельный транспорт",
       delivPickup: "Самовывоз из шоурума",
       delivRegional: "Региональная логистика",
       fullAddressLabel: "Полный адрес *",
       paymentMethodLabel: "Способ оплаты (Демо) *",
       payCashDemo: "Наличными (Демо)",
       payCardDemo: "Картой (Демо)",
       payTransferDemo: "Онлайн-перевод (Демо)",
       orderNoteLabel: "Комментарий к заказу",
       confirmOrderBtn: "Подтвердить заказ (Демо)",
       orderItemsSummaryTitle: "Состав заказа",
       addToCart: "В корзину",
       currency: "сум",
       colorLabel: "Цвет",
       sizeLabel: "Размер",
       materialLabel: "Материал",
       foundCountSuffix: "товаров найдено"
     }
   };
   
   /* ==========================================================================
      4. HOLAT (STATE) VA LOCALSTORAGE KALITLARI
      ========================================================================== */
   const STORAGE_KEYS = {
     LANG: "myhome_lang_v1",
     THEME: "myhome_theme_v1",
     CART: "myhome_cart_v1",
     WISHLIST: "myhome_wishlist_v1",
     USERS: "myhome_users_v1",
     CURRENT_USER: "myhome_current_user_v1",
     REVIEWS: "myhome_reviews_v1",
     ORDERS: "myhome_orders_v1"
   };
   
   const state = {
     lang: localStorage.getItem(STORAGE_KEYS.LANG) || "uz",
     theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
     cart: loadJson(STORAGE_KEYS.CART, []),
     wishlist: loadJson(STORAGE_KEYS.WISHLIST, []),
     users: loadJson(STORAGE_KEYS.USERS, []),
     currentUser: loadJson(STORAGE_KEYS.CURRENT_USER, null),
     reviews: loadJson(STORAGE_KEYS.REVIEWS, INITIAL_DEMO_REVIEWS),
     orders: loadJson(STORAGE_KEYS.ORDERS, []),
     showAllInCatalog: true,
     filters: {
       search: "",
       category: "all",
       color: "all",
       material: "all",
       size: "all",
       rating: 0,
       minPrice: null,
       maxPrice: null,
       discountOnly: false,
       sort: "popular"
     }
   };
   
   function loadJson(key, fallback) {
     try {
       const raw = localStorage.getItem(key);
       return raw ? JSON.parse(raw) : fallback;
     } catch (_) {
       return fallback;
     }
   }
   
   function saveJson(key, value) {
     try {
       localStorage.setItem(key, JSON.stringify(value));
     } catch (_) {}
   }
   
   function t(key) {
     return (TRANSLATIONS[state.lang] && TRANSLATIONS[state.lang][key]) || TRANSLATIONS.uz[key] || key;
   }
   
   function formatPrice(num) {
     return `${Number(num || 0).toLocaleString("ru-RU").replace(/,/g, " ")} ${t("currency")}`;
   }
   
   function getColorHex(colorName) {
     const map = {
       "Oq": "#f8f7f4",
       "Qora": "#1a1816",
       "Bej": "#e3d5c1",
       "Jigarrang": "#6f4e37",
       "Oltin": "#d4a24c",
       "Kulrang": "#8c8780"
     };
     return map[colorName] || "#c69749";
   }
   
   function getLocalizedColorName(colorName) {
     const map = {
       "Oq": t("colorWhite"),
       "Qora": t("colorBlack"),
       "Bej": t("colorBeige"),
       "Jigarrang": t("colorBrown"),
       "Oltin": t("colorGold"),
       "Kulrang": t("colorGray")
     };
     return map[colorName] || colorName;
   }
   
   function renderStars(rating) {
     const full = Math.round(rating);
     let stars = "";
     for (let i = 1; i <= 5; i++) {
       stars += i <= full ? "★" : "☆";
     }
     return `<span class="stars-wrap" aria-label="${rating}">${stars}</span> <strong>${rating.toFixed(1)}</strong>`;
   }
   
   /* ==========================================================================
      5. RASM FALLBACK (Agar rasm fayli hali qo‘yilmagan bo‘lsa)
      ========================================================================== */
   function createFallbackSvgDataUri(titleText) {
     const safe = String(titleText || "MY HOME").slice(0, 26).replace(/[<>&"]/g, "");
     const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
       <defs>
         <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
           <stop offset="0%" stop-color="#efe5d6"/>
           <stop offset="100%" stop-color="#d7c2a3"/>
         </linearGradient>
       </defs>
       <rect width="600" height="420" fill="url(#g)"/>
       <rect x="36" y="36" width="528" height="348" rx="18" fill="none" stroke="#b98b42" stroke-width="2" stroke-dasharray="8 6"/>
       <text x="300" y="185" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#3a2a1d">MY HOME</text>
       <text x="300" y="226" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#5c4736">${safe}</text>
     </svg>`;
     return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
   }
   
   function handleImageFallback(imgEl, fallbackLabel) {
     imgEl.addEventListener("error", function onErr() {
       imgEl.removeEventListener("error", onErr);
       imgEl.src = createFallbackSvgDataUri(fallbackLabel);
     });
   }
   
   /* ==========================================================================
      6. BILDIRISHNOMALAR (TOAST)
      ========================================================================== */
   function showToast(message, type = "info") {
     const container = document.getElementById("toastContainer");
     if (!container) return;
   
     const toast = document.createElement("div");
     toast.className = "toast-item";
     const icon = type === "error" ? "fa-circle-exclamation" : "fa-circle-check";
     toast.innerHTML = `<i class="fa-solid ${icon}" style="color: var(--brand-gold);"></i><span>${message}</span>`;
     container.appendChild(toast);
   
     setTimeout(() => {
       toast.style.opacity = "0";
       toast.style.transform = "translateY(8px)";
       toast.style.transition = "0.25s ease";
       setTimeout(() => toast.remove(), 260);
     }, 2800);
   }
   
   /* ==========================================================================
      7. TUNGI VA KUNDUZGI REJIM (DARK / LIGHT MODE)
      ========================================================================== */
   function applyTheme(theme) {
     state.theme = theme === "dark" ? "dark" : "light";
     document.documentElement.setAttribute("data-theme", state.theme);
     saveJson(STORAGE_KEYS.THEME, state.theme);
   
     const icon = document.getElementById("themeIcon");
     const label = document.getElementById("themeLabel");
     if (state.theme === "dark") {
       if (icon) icon.className = "fa-solid fa-sun";
       if (label) label.textContent = t("lightMode");
     } else {
       if (icon) icon.className = "fa-solid fa-moon";
       if (label) label.textContent = t("darkMode");
     }
   }
   
   function initThemeToggle() {
     applyTheme(state.theme);
     const btn = document.getElementById("themeToggleBtn");
     if (btn) {
       btn.addEventListener("click", () => {
         applyTheme(state.theme === "light" ? "dark" : "light");
         showToast(state.theme === "dark" ? t("darkMode") : t("lightMode"));
       });
     }
   }
   
   /* ==========================================================================
      8. 3 TA TILNI ALMASHTIRISH (UZ / EN / RU)
      ========================================================================== */
   function applyLanguage(lang) {
     state.lang = TRANSLATIONS[lang] ? lang : "uz";
     document.documentElement.setAttribute("lang", state.lang);
     saveJson(STORAGE_KEYS.LANG, state.lang);
   
     const select = document.getElementById("languageSelect");
     if (select) select.value = state.lang;
   
     document.querySelectorAll("[data-i18n]").forEach((el) => {
       const key = el.getAttribute("data-i18n");
       if (key) el.textContent = t(key);
     });
   
     document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
       const key = el.getAttribute("data-i18n-placeholder");
       if (key) el.setAttribute("placeholder", t(key));
     });
   
     applyTheme(state.theme);
     renderPopularCategories();
     renderShowcases();
     renderCatalog();
     renderDiscountsSection();
     renderWishlistSection();
     renderCartDrawer();
     renderReviews();
     renderFaq();
     populateReviewProductSelect();
     updateAuthUI();
   }
   
   function initLanguageSwitcher() {
     const select = document.getElementById("languageSelect");
     if (select) {
       select.value = state.lang;
       select.addEventListener("change", (e) => {
         applyLanguage(e.target.value);
       });
     }
   }
   
   /* ==========================================================================
      9. KARTA RENDER FUNKSIYASI (HAR BIR MAHSULOT UCHUN)
      ========================================================================== */
   function createProductCard(product) {
     const isWished = state.wishlist.includes(product.id);
     const name = product.name[state.lang] || product.name.uz;
     const categoryName = product.categoryLabel[state.lang] || product.categoryLabel.uz;
     const materialText = product.materialText[state.lang] || product.materialText.uz;
     const sizeText = product.sizeText[state.lang] || product.sizeText.uz;
   
     const card = document.createElement("article");
     card.className = "product-card";
     card.dataset.productId = String(product.id);
   
     const colorSwatchesHtml = product.colors
       .map((c) => `<span class="color-swatch" title="${getLocalizedColorName(c)}" style="background:${getColorHex(c)}"></span>`)
       .join("");
   
     const discountBadge = product.discount > 0
       ? `<span class="badge-discount">-${product.discount}%</span>`
       : "";
     const newBadge = product.isNew
       ? `<span class="badge-new">${t("newTag")}</span>`
       : "";
   
     const oldPriceHtml = product.oldPrice > 0
       ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>`
       : "";
   
     card.innerHTML = `
       <div class="product-media">
         <div class="product-badges">
           ${discountBadge}
           ${newBadge}
         </div>
         <button type="button" class="wishlist-heart-btn ${isWished ? "active" : ""}" data-wishlist-id="${product.id}" aria-label="${t("navWishlist")}">
           <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
         </button>
         <img src="${product.image}" alt="${name}" loading="lazy" />
       </div>
       <div class="product-body">
         <span class="product-category-label">${categoryName}</span>
         <h3 class="product-title">${name}</h3>
         <div class="product-rating-row">
           ${renderStars(product.rating)}
           <span>(${product.reviewsCount})</span>
         </div>
         <div class="product-specs-mini">
           <div><strong>${t("colorLabel")}:</strong> <span class="color-dots-row">${colorSwatchesHtml}</span></div>
           <div><strong>${t("sizeLabel")}:</strong> ${sizeText}</div>
           <div><strong>${t("materialLabel")}:</strong> ${materialText}</div>
         </div>
         <div class="product-price-box">
           <span class="price-current">${formatPrice(product.price)}</span>
           ${oldPriceHtml}
         </div>
         <div class="product-card-actions">
           <button type="button" class="btn-outline-sm" data-detail-id="${product.id}">${t("viewDetails")}</button>
           <button type="button" class="btn-gold-sm" data-add-cart-id="${product.id}">
             <i class="fa-solid fa-cart-plus"></i> ${t("addToCart")}
           </button>
         </div>
       </div>
     `;
   
     const img = card.querySelector("img");
     if (img) handleImageFallback(img, name);
   
     return card;
   }
   
   /* ==========================================================================
      10. BOSH SAHIFA BO‘LIMLARI (MASHHUR KATEGORIYALAR, YANGI, XIT, TAVSIYA)
      ========================================================================== */
   function renderPopularCategories() {
     const grid = document.getElementById("popularCategoriesGrid");
     if (!grid) return;
     grid.innerHTML = "";
   
     POPULAR_CATEGORIES.forEach((cat) => {
       const title = cat.name[state.lang] || cat.name.uz;
       const card = document.createElement("div");
       card.className = "category-card";
       card.innerHTML = `
         <img src="${cat.image}" alt="${title}" loading="lazy" />
         <div class="category-card-overlay">
           <h3>${title}</h3>
           <span>${t("seeProductsBtn")} →</span>
         </div>
       `;
       const img = card.querySelector("img");
       if (img) handleImageFallback(img, title);
   
       card.addEventListener("click", () => {
         if (cat.key === "discounts") {
           document.getElementById("discountsSection")?.scrollIntoView({ behavior: "smooth" });
           return;
         }
         resetFiltersState();
         state.filters.category = cat.key;
         syncFilterInputsFromState();
         renderCatalog();
         document.getElementById("catalogSection")?.scrollIntoView({ behavior: "smooth" });
       });
   
       grid.appendChild(card);
     });
   }
   
   function renderShowcases() {
     const newGrid = document.getElementById("newArrivalsGrid");
     const bestGrid = document.getElementById("bestSellersGrid");
     const recGrid = document.getElementById("recommendedGrid");
   
     if (newGrid) {
       newGrid.innerHTML = "";
       PRODUCTS_DATA.filter((p) => p.isNew).slice(0, 4).forEach((p) => newGrid.appendChild(createProductCard(p)));
     }
   
     if (bestGrid) {
       bestGrid.innerHTML = "";
       [...PRODUCTS_DATA].sort((a, b) => b.popularity - a.popularity).slice(0, 4).forEach((p) => bestGrid.appendChild(createProductCard(p)));
     }
   
     if (recGrid) {
       recGrid.innerHTML = "";
       [...PRODUCTS_DATA].sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount).slice(0, 4).forEach((p) => recGrid.appendChild(createProductCard(p)));
     }
   }
   
   /* ==========================================================================
      11. QIDIRUV, FILTRLASH VA SARALASH
      ========================================================================== */
   function getFilteredAndSortedProducts() {
     const q = state.filters.search.trim().toLowerCase();
   
     const filtered = PRODUCTS_DATA.filter((p) => {
       const nameUz = p.name.uz.toLowerCase();
       const nameEn = p.name.en.toLowerCase();
       const nameRu = p.name.ru.toLowerCase();
       const catUz = p.categoryLabel.uz.toLowerCase();
   
       if (q && !nameUz.includes(q) && !nameEn.includes(q) && !nameRu.includes(q) && !catUz.includes(q)) {
         return false;
       }
       if (state.filters.category !== "all" && p.category !== state.filters.category) {
         return false;
       }
       if (state.filters.color !== "all" && !p.colors.includes(state.filters.color)) {
         return false;
       }
       if (state.filters.material !== "all" && p.material !== state.filters.material) {
         return false;
       }
       if (state.filters.size !== "all" && p.size !== state.filters.size) {
         return false;
       }
       if (state.filters.rating > 0 && p.rating < state.filters.rating) {
         return false;
       }
       if (state.filters.minPrice !== null && p.price < state.filters.minPrice) {
         return false;
       }
       if (state.filters.maxPrice !== null && p.price > state.filters.maxPrice) {
         return false;
       }
       if (state.filters.discountOnly && !(p.discount > 0)) {
         return false;
       }
       return true;
     });
   
     switch (state.filters.sort) {
       case "price-asc":
         filtered.sort((a, b) => a.price - b.price);
         break;
       case "price-desc":
         filtered.sort((a, b) => b.price - a.price);
         break;
       case "newest":
         filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id);
         break;
       case "rating-desc":
         filtered.sort((a, b) => b.rating - a.rating);
         break;
       case "popular":
       default:
         filtered.sort((a, b) => b.popularity - a.popularity);
         break;
     }
   
     return filtered;
   }
   
   function renderCatalog() {
     const grid = document.getElementById("catalogProductsGrid");
     const countEl = document.getElementById("catalogResultCount");
     const toggleBtn = document.getElementById("toggleAllProductsBtn");
     if (!grid) return;
   
     const list = getFilteredAndSortedProducts();
     if (countEl) countEl.textContent = `${list.length} ${t("foundCountSuffix")}`;
   
     const toShow = state.showAllInCatalog ? list : list.slice(0, 12);
     grid.innerHTML = "";
   
     if (toShow.length === 0) {
       grid.innerHTML = `
         <div class="empty-state-box" style="grid-column: 1 / -1;">
           <i class="fa-solid fa-magnifying-glass"></i>
           <h3>${t("catalogTitle")}</h3>
           <p>${t("resetFiltersBtn")}</p>
         </div>
       `;
     } else {
       toShow.forEach((p) => grid.appendChild(createProductCard(p)));
     }
   
     if (toggleBtn) {
       if (list.length <= 12) {
         toggleBtn.classList.add("hidden");
       } else {
         toggleBtn.classList.remove("hidden");
         toggleBtn.textContent = state.showAllInCatalog ? t("showCompactBtn") : t("showAll60Btn");
       }
     }
   }
   
   function resetFiltersState() {
     state.filters = {
       search: "",
       category: "all",
       color: "all",
       material: "all",
       size: "all",
       rating: 0,
       minPrice: null,
       maxPrice: null,
       discountOnly: false,
       sort: "popular"
     };
     syncFilterInputsFromState();
   }
   
   function syncFilterInputsFromState() {
     const setVal = (id, v) => {
       const el = document.getElementById(id);
       if (el) el.value = v;
     };
     setVal("catalogSearchInput", state.filters.search);
     setVal("headerSearchInput", state.filters.search);
     setVal("filterCategory", state.filters.category);
     setVal("filterColor", state.filters.color);
     setVal("filterMaterial", state.filters.material);
     setVal("filterSize", state.filters.size);
     setVal("filterRating", String(state.filters.rating));
     setVal("filterMinPrice", state.filters.minPrice ?? "");
     setVal("filterMaxPrice", state.filters.maxPrice ?? "");
     setVal("sortSelect", state.filters.sort);
   
     const discEl = document.getElementById("filterDiscountOnly");
     if (discEl) discEl.checked = state.filters.discountOnly;
   
     const clearBtn = document.getElementById("clearHeaderSearchBtn");
     if (clearBtn) clearBtn.classList.toggle("hidden", !state.filters.search.trim());
   }
   
   function readFilterInputsToState() {
     state.filters.search = document.getElementById("catalogSearchInput")?.value || "";
     state.filters.category = document.getElementById("filterCategory")?.value || "all";
     state.filters.color = document.getElementById("filterColor")?.value || "all";
     state.filters.material = document.getElementById("filterMaterial")?.value || "all";
     state.filters.size = document.getElementById("filterSize")?.value || "all";
     state.filters.rating = Number(document.getElementById("filterRating")?.value || 0);
   
     const minRaw = document.getElementById("filterMinPrice")?.value;
     const maxRaw = document.getElementById("filterMaxPrice")?.value;
     state.filters.minPrice = minRaw !== "" && minRaw !== undefined ? Number(minRaw) : null;
     state.filters.maxPrice = maxRaw !== "" && maxRaw !== undefined ? Number(maxRaw) : null;
   
     state.filters.discountOnly = Boolean(document.getElementById("filterDiscountOnly")?.checked);
     state.filters.sort = document.getElementById("sortSelect")?.value || "popular";
   }
   
   function initFiltersAndSearch() {
     const headerSearch = document.getElementById("headerSearchInput");
     const catalogSearch = document.getElementById("catalogSearchInput");
     const clearHeaderBtn = document.getElementById("clearHeaderSearchBtn");
   
     if (headerSearch) {
       headerSearch.addEventListener("input", (e) => {
         state.filters.search = e.target.value;
         if (catalogSearch) catalogSearch.value = e.target.value;
         if (clearHeaderBtn) clearHeaderBtn.classList.toggle("hidden", !e.target.value.trim());
         renderCatalog();
       });
     }
   
     if (clearHeaderBtn) {
       clearHeaderBtn.addEventListener("click", () => {
         state.filters.search = "";
         if (headerSearch) headerSearch.value = "";
         if (catalogSearch) catalogSearch.value = "";
         clearHeaderBtn.classList.add("hidden");
         renderCatalog();
       });
     }
   
     if (catalogSearch) {
       catalogSearch.addEventListener("input", (e) => {
         state.filters.search = e.target.value;
         if (headerSearch) headerSearch.value = e.target.value;
         if (clearHeaderBtn) clearHeaderBtn.classList.toggle("hidden", !e.target.value.trim());
         renderCatalog();
       });
     }
   
     document.getElementById("applyFiltersBtn")?.addEventListener("click", () => {
       readFilterInputsToState();
       renderCatalog();
       showToast(t("applyFiltersBtn"));
     });
   
     ["filterCategory", "filterColor", "filterMaterial", "filterSize", "filterRating", "filterDiscountOnly", "sortSelect"].forEach((id) => {
       document.getElementById(id)?.addEventListener("change", () => {
         readFilterInputsToState();
         renderCatalog();
       });
     });
   
     document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
       resetFiltersState();
       renderCatalog();
       showToast(t("resetFiltersBtn"));
     });
   
     document.getElementById("toggleAllProductsBtn")?.addEventListener("click", () => {
       state.showAllInCatalog = !state.showAllInCatalog;
       renderCatalog();
     });
   
     document.querySelectorAll("[data-jump-catalog]").forEach((btn) => {
       btn.addEventListener("click", () => {
         const sortMode = btn.getAttribute("data-jump-catalog");
         resetFiltersState();
         if (sortMode === "newest") state.filters.sort = "newest";
         if (sortMode === "popular") state.filters.sort = "popular";
         if (sortMode === "rating") state.filters.sort = "rating-desc";
         syncFilterInputsFromState();
         renderCatalog();
         document.getElementById("catalogSection")?.scrollIntoView({ behavior: "smooth" });
       });
     });
   }
   
   /* ==========================================================================
      12. CHEGIRMALAR BO‘LIMI
      ========================================================================== */
   function renderDiscountsSection() {
     const grid = document.getElementById("discountsGrid");
     if (!grid) return;
     grid.innerHTML = "";
     const discounted = PRODUCTS_DATA.filter((p) => p.discount > 0);
     discounted.forEach((p) => grid.appendChild(createProductCard(p)));
   }
   
   /* ==========================================================================
      13. SEVIMLILAR (WISHLIST)
      ========================================================================== */
   function toggleWishlist(productId) {
     const id = Number(productId);
     const idx = state.wishlist.indexOf(id);
     if (idx > -1) {
       state.wishlist.splice(idx, 1);
       showToast(`${t("navWishlist")}: -1`);
     } else {
       state.wishlist.push(id);
       showToast(`${t("navWishlist")}: +1`);
     }
     saveJson(STORAGE_KEYS.WISHLIST, state.wishlist);
     updateBadges();
     renderShowcases();
     renderCatalog();
     renderDiscountsSection();
     renderWishlistSection();
   }
   
   function renderWishlistSection() {
     const grid = document.getElementById("wishlistGrid");
     const emptyBox = document.getElementById("wishlistEmptyState");
     if (!grid) return;
   
     const items = PRODUCTS_DATA.filter((p) => state.wishlist.includes(p.id));
     grid.innerHTML = "";
   
     if (items.length === 0) {
       if (emptyBox) emptyBox.classList.remove("hidden");
     } else {
       if (emptyBox) emptyBox.classList.add("hidden");
       items.forEach((p) => grid.appendChild(createProductCard(p)));
     }
   }
   
   /* ==========================================================================
      14. SAVATCHA (CART) VA BADGE YANGILASH
      ========================================================================== */
   function updateBadges() {
     const cartQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
     const cartBadge = document.getElementById("cartCountBadge");
     const drawerCount = document.getElementById("cartDrawerCount");
     if (cartBadge) cartBadge.textContent = String(cartQty);
     if (drawerCount) drawerCount.textContent = String(cartQty);
   
     const wishBadge = document.getElementById("wishlistCountBadge");
     if (wishBadge) wishBadge.textContent = String(state.wishlist.length);
   }
   
   function addToCart(productId, selectedColor = null, selectedSizeText = null) {
     const id = Number(productId);
     const product = PRODUCTS_DATA.find((p) => p.id === id);
     if (!product) return;
   
     const color = selectedColor || product.colors[0] || "Bej";
     const size = selectedSizeText || (product.sizeText[state.lang] || product.sizeText.uz);
     const name = product.name[state.lang] || product.name.uz;
   
     const existing = state.cart.find((item) => item.id === id && item.color === color && item.size === size);
     if (existing) {
       existing.qty += 1;
     } else {
       state.cart.push({
         id: product.id,
         price: product.price,
         image: product.image,
         nameObj: product.name,
         color,
         size,
         qty: 1
       });
     }
   
     saveJson(STORAGE_KEYS.CART, state.cart);
     updateBadges();
     renderCartDrawer();
     showToast(`${name} (${t("navCart")})`);
   }
   
   function changeCartItemQty(index, delta) {
     const item = state.cart[index];
     if (!item) return;
     item.qty += delta;
     if (item.qty <= 0) {
       state.cart.splice(index, 1);
     }
     saveJson(STORAGE_KEYS.CART, state.cart);
     updateBadges();
     renderCartDrawer();
   }
   
   function removeCartItem(index) {
     state.cart.splice(index, 1);
     saveJson(STORAGE_KEYS.CART, state.cart);
     updateBadges();
     renderCartDrawer();
   }
   
   function clearCart() {
     state.cart = [];
     saveJson(STORAGE_KEYS.CART, state.cart);
     updateBadges();
     renderCartDrawer();
   }
   
   function renderCartDrawer() {
     const container = document.getElementById("cartItemsContainer");
     const emptyState = document.getElementById("cartEmptyState");
     const footerBox = document.getElementById("cartFooterBox");
     const totalQtyEl = document.getElementById("cartTotalQty");
     const totalPriceEl = document.getElementById("cartTotalPrice");
     if (!container) return;
   
     container.innerHTML = "";
   
     if (state.cart.length === 0) {
       if (emptyState) emptyState.classList.remove("hidden");
       if (footerBox) footerBox.classList.add("hidden");
     } else {
       if (emptyState) emptyState.classList.add("hidden");
       if (footerBox) footerBox.classList.remove("hidden");
   
       state.cart.forEach((item, idx) => {
         const itemName = (item.nameObj && (item.nameObj[state.lang] || item.nameObj.uz)) || "Mahsulot";
         const row = document.createElement("div");
         row.className = "cart-item-row";
         row.innerHTML = `
           <img src="${item.image}" alt="${itemName}" />
           <div class="cart-item-info">
             <h4>${itemName}</h4>
             <div class="cart-item-meta">${getLocalizedColorName(item.color)} • ${item.size}</div>
             <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
             <div class="qty-stepper">
               <button type="button" data-cart-dec="${idx}" aria-label="-">−</button>
               <span>${item.qty}</span>
               <button type="button" data-cart-inc="${idx}" aria-label="+">+</button>
             </div>
           </div>
           <button type="button" class="remove-cart-item-btn" data-cart-del="${idx}" aria-label="O‘chirish">
             <i class="fa-solid fa-trash"></i>
           </button>
         `;
         const img = row.querySelector("img");
         if (img) handleImageFallback(img, itemName);
         container.appendChild(row);
       });
     }
   
     const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
     const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
     if (totalQtyEl) totalQtyEl.textContent = String(totalQty);
     if (totalPriceEl) totalPriceEl.textContent = formatPrice(totalPrice);
   }
   
   function openCartDrawer() {
     renderCartDrawer();
     document.getElementById("cartOverlay")?.classList.remove("hidden");
     const drawer = document.getElementById("cartDrawer");
     if (drawer) {
       drawer.classList.add("open");
       drawer.setAttribute("aria-hidden", "false");
     }
   }
   
   function closeCartDrawer() {
     document.getElementById("cartOverlay")?.classList.add("hidden");
     const drawer = document.getElementById("cartDrawer");
     if (drawer) {
       drawer.classList.remove("open");
       drawer.setAttribute("aria-hidden", "true");
     }
   }
   
   /* ==========================================================================
      15. MAHSULOT HAQIDA BATAFSIL OYNA (MODAL)
      ========================================================================== */
   function openProductDetailModal(productId) {
     const product = PRODUCTS_DATA.find((p) => p.id === Number(productId));
     const modal = document.getElementById("productDetailModal");
     const content = document.getElementById("productDetailContent");
     if (!product || !modal || !content) return;
   
     const name = product.name[state.lang] || product.name.uz;
     const catName = product.categoryLabel[state.lang] || product.categoryLabel.uz;
     const desc = product.description[state.lang] || product.description.uz;
     const matText = product.materialText[state.lang] || product.materialText.uz;
     const baseSize = product.sizeText[state.lang] || product.sizeText.uz;
     const sizeVariants = [baseSize, `${t("sizeSmall")}: ${baseSize}`, `${t("sizeLarge")}: ${baseSize}`];
   
     let chosenColor = product.colors[0];
     let chosenSize = sizeVariants[0];
   
     const matchingReviews = state.reviews.filter(
       (r) => r.productName.toLowerCase().includes(product.name.uz.toLowerCase().slice(0, 10))
     );
   
     content.innerHTML = `
       <div class="detail-img-box">
         <img src="${product.image}" alt="${name}" />
       </div>
       <div>
         <span class="product-category-label">${catName}</span>
         <h2 class="modal-title">${name}</h2>
         <div class="product-rating-row">
           ${renderStars(product.rating)}
           <span>(${product.reviewsCount})</span>
         </div>
         <div class="product-price-box">
           <span class="price-current" style="font-size:1.35rem;">${formatPrice(product.price)}</span>
           ${product.oldPrice > 0 ? `<span class="price-old">${formatPrice(product.oldPrice)}</span> (${product.discount}%)` : ""}
         </div>
         <p style="color:var(--text-secondary); font-size:0.92rem; margin-bottom:12px;">${desc}</p>
         <p style="font-size:0.86rem;"><strong>${t("materialLabel")}:</strong> ${matText}</p>
   
         <div class="detail-options-group">
           <label>${t("colorLabel")}:</label>
           <div class="option-chips" id="detailColorChips">
             ${product.colors.map((c, i) => `
               <button type="button" class="option-chip ${i === 0 ? "active" : ""}" data-color-val="${c}">${getLocalizedColorName(c)}</button>
             `).join("")}
           </div>
         </div>
   
         <div class="detail-options-group">
           <label>${t("sizeLabel")}:</label>
           <div class="option-chips" id="detailSizeChips">
             ${sizeVariants.map((s, i) => `
               <button type="button" class="option-chip ${i === 0 ? "active" : ""}" data-size-val="${s}">${s}</button>
             `).join("")}
           </div>
         </div>
   
         <button type="button" id="detailAddToCartBtn" class="btn-primary-gold full-width" style="margin-top:10px;">
           <i class="fa-solid fa-cart-plus"></i> ${t("addToCart")}
         </button>
   
         <div class="detail-reviews-box">
           <h4 style="margin-bottom:8px;">${t("reviewsTitle")}</h4>
           ${matchingReviews.length > 0
             ? matchingReviews.slice(0, 3).map((r) => `<div class="detail-review-item"><strong>${r.author}</strong> ${renderStars(r.rating)}<p>${r.comment}</p></div>`).join("")
             : `<p style="font-size:0.84rem; color:var(--text-muted);">${t("reviewsDemoNote")}</p>`
           }
         </div>
       </div>
     `;
   
     const img = content.querySelector("img");
     if (img) handleImageFallback(img, name);
   
     content.querySelectorAll("#detailColorChips .option-chip").forEach((chip) => {
       chip.addEventListener("click", () => {
         content.querySelectorAll("#detailColorChips .option-chip").forEach((c) => c.classList.remove("active"));
         chip.classList.add("active");
         chosenColor = chip.getAttribute("data-color-val");
       });
     });
   
     content.querySelectorAll("#detailSizeChips .option-chip").forEach((chip) => {
       chip.addEventListener("click", () => {
         content.querySelectorAll("#detailSizeChips .option-chip").forEach((c) => c.classList.remove("active"));
         chip.classList.add("active");
         chosenSize = chip.getAttribute("data-size-val");
       });
     });
   
     content.querySelector("#detailAddToCartBtn")?.addEventListener("click", () => {
       addToCart(product.id, chosenColor, chosenSize);
       closeModal("productDetailModal");
     });
   
     openModal("productDetailModal");
   }
   
   /* ==========================================================================
      16. MODALLARNI BOSHQARISH, LOGIN, RO‘YXATDAN O‘TISH VA BUYURTMA BERISH
      ========================================================================== */
   function openModal(modalId) {
     document.getElementById(modalId)?.classList.remove("hidden");
   }
   
   function closeModal(modalId) {
     document.getElementById(modalId)?.classList.add("hidden");
   }
   
   function updateAuthUI() {
     const guestBox = document.getElementById("authGuestButtons");
     const userChip = document.getElementById("authUserProfile");
     const nameSpan = document.getElementById("loggedUserName");
   
     if (state.currentUser) {
       if (guestBox) guestBox.classList.add("hidden");
       if (userChip) userChip.classList.remove("hidden");
       if (nameSpan) nameSpan.textContent = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
     } else {
       if (guestBox) guestBox.classList.remove("hidden");
       if (userChip) userChip.classList.add("hidden");
     }
   }
   
   function initAuthForms() {
     document.getElementById("openLoginModalBtn")?.addEventListener("click", () => openModal("loginModal"));
     document.getElementById("openRegisterModalBtn")?.addEventListener("click", () => openModal("registerModal"));
     document.getElementById("switchToRegisterBtn")?.addEventListener("click", () => {
       closeModal("loginModal");
       openModal("registerModal");
     });
     document.getElementById("switchToLoginBtn")?.addEventListener("click", () => {
       closeModal("registerModal");
       openModal("loginModal");
     });
   
     document.getElementById("logoutUserBtn")?.addEventListener("click", () => {
       state.currentUser = null;
       saveJson(STORAGE_KEYS.CURRENT_USER, null);
       updateAuthUI();
       showToast(t("logoutBtn"));
     });
   
     document.getElementById("registerForm")?.addEventListener("submit", (e) => {
       e.preventDefault();
       const firstName = document.getElementById("regFirstName").value.trim();
       const lastName = document.getElementById("regLastName").value.trim();
       const phone = document.getElementById("regPhone").value.trim();
       const email = document.getElementById("regEmail").value.trim();
       const password = document.getElementById("regPassword").value;
       const confirmPassword = document.getElementById("regConfirmPassword").value;
   
       const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
       setErr("regFirstNameError", "");
       setErr("regLastNameError", "");
       setErr("regPhoneError", "");
       setErr("regEmailError", "");
       setErr("regPasswordError", "");
       setErr("regConfirmPasswordError", "");
   
       let valid = true;
       if (firstName.length < 2) { setErr("regFirstNameError", "Ism kamida 2 ta harf bo‘lsin"); valid = false; }
       if (lastName.length < 2) { setErr("regLastNameError", "Familiya kamida 2 ta harf bo‘lsin"); valid = false; }
       if (phone.length < 7) { setErr("regPhoneError", "Telefon raqamni to‘g‘ri kiriting"); valid = false; }
       if (!email.includes("@") || !email.includes(".")) { setErr("regEmailError", "Yaroqli email kiriting"); valid = false; }
       if (password.length < 6) { setErr("regPasswordError", "Parol kamida 6 ta belgidan iborat bo‘lsin"); valid = false; }
       if (password !== confirmPassword) { setErr("regConfirmPasswordError", "Parollar mos kelmadi"); valid = false; }
   
       if (!valid) return;
   
       const newUser = { firstName, lastName, phone, email, password };
       state.users.push(newUser);
       state.currentUser = { firstName, lastName, phone, email };
       saveJson(STORAGE_KEYS.USERS, state.users);
       saveJson(STORAGE_KEYS.CURRENT_USER, state.currentUser);
       updateAuthUI();
       closeModal("registerModal");
       e.target.reset();
       showToast(`${firstName} — ${t("registerTitle")} OK`);
     });
   
     document.getElementById("loginForm")?.addEventListener("submit", (e) => {
       e.preventDefault();
       const identifier = document.getElementById("loginIdentifier").value.trim();
       const password = document.getElementById("loginPassword").value;
   
       const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
       setErr("loginIdentifierError", "");
       setErr("loginPasswordError", "");
   
       let valid = true;
       if (!identifier) { setErr("loginIdentifierError", "Email yoki telefonni kiriting"); valid = false; }
       if (!password || password.length < 4) { setErr("loginPasswordError", "Parolni kiriting"); valid = false; }
       if (!valid) return;
   
       const matched = state.users.find(
         (u) => (u.email.toLowerCase() === identifier.toLowerCase() || u.phone === identifier) && u.password === password
       );
   
       if (matched) {
         state.currentUser = { firstName: matched.firstName, lastName: matched.lastName, phone: matched.phone, email: matched.email };
       } else {
         const derivedName = identifier.includes("@") ? identifier.split("@")[0] : identifier;
         state.currentUser = { firstName: derivedName, lastName: "(Demo)", phone: identifier, email: identifier };
       }
   
       saveJson(STORAGE_KEYS.CURRENT_USER, state.currentUser);
       updateAuthUI();
       closeModal("loginModal");
       e.target.reset();
       showToast(`${state.currentUser.firstName} — ${t("navLogin")} OK`);
     });
   }
   
   function renderCheckoutSummary() {
     const listEl = document.getElementById("checkoutItemsList");
     const qtyEl = document.getElementById("checkoutTotalQty");
     const priceEl = document.getElementById("checkoutTotalPrice");
     if (!listEl) return;
   
     listEl.innerHTML = "";
     let totalQty = 0;
     let totalPrice = 0;
   
     state.cart.forEach((item) => {
       const name = (item.nameObj && (item.nameObj[state.lang] || item.nameObj.uz)) || "Mahsulot";
       const linePrice = item.price * item.qty;
       totalQty += item.qty;
       totalPrice += linePrice;
   
       const div = document.createElement("div");
       div.className = "checkout-mini-item";
       div.innerHTML = `<span>${name} × ${item.qty}</span><strong>${formatPrice(linePrice)}</strong>`;
       listEl.appendChild(div);
     });
   
     if (qtyEl) qtyEl.textContent = String(totalQty);
     if (priceEl) priceEl.textContent = formatPrice(totalPrice);
   }
   
   function initCheckout() {
     document.getElementById("openCheckoutBtn")?.addEventListener("click", () => {
       if (state.cart.length === 0) {
         showToast(t("cartEmptyText"), "error");
         return;
       }
       closeCartDrawer();
       document.getElementById("checkoutSuccessBox")?.classList.add("hidden");
   
       if (state.currentUser) {
         const fn = document.getElementById("chkFirstName");
         const ln = document.getElementById("chkLastName");
         const ph = document.getElementById("chkPhone");
         if (fn && !fn.value) fn.value = state.currentUser.firstName || "";
         if (ln && !ln.value) ln.value = state.currentUser.lastName || "";
         if (ph && !ph.value) ph.value = state.currentUser.phone || "";
       }
   
       renderCheckoutSummary();
       openModal("checkoutModal");
     });
   
     document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
       e.preventDefault();
       const firstName = document.getElementById("chkFirstName").value.trim();
       const lastName = document.getElementById("chkLastName").value.trim();
       const phone = document.getElementById("chkPhone").value.trim();
       const region = document.getElementById("chkRegion").value.trim();
       const district = document.getElementById("chkDistrict").value.trim();
       const address = document.getElementById("chkAddress").value.trim();
       const deliveryMethod = document.getElementById("chkDeliveryMethod").value;
       const paymentMethod = document.getElementById("chkPaymentMethod").value;
       const note = document.getElementById("chkNote").value.trim();
   
       const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
       ["chkFirstNameError", "chkLastNameError", "chkPhoneError", "chkRegionError", "chkDistrictError", "chkAddressError"]
         .forEach((id) => setErr(id, ""));
   
       let valid = true;
       if (firstName.length < 2) { setErr("chkFirstNameError", "Ismni kiriting"); valid = false; }
       if (lastName.length < 2) { setErr("chkLastNameError", "Familiyani kiriting"); valid = false; }
       if (phone.length < 7) { setErr("chkPhoneError", "Telefon raqamni kiriting"); valid = false; }
       if (!region) { setErr("chkRegionError", "Viloyatni tanlang"); valid = false; }
       if (district.length < 2) { setErr("chkDistrictError", "Tuman yoki shaharni kiriting"); valid = false; }
       if (address.length < 4) { setErr("chkAddressError", "To‘liq manzilni kiriting"); valid = false; }
   
       if (!valid) return;
   
       const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
       const totalPrice = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
       const orderCode = `MH-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
   
       const orderRecord = {
         orderCode,
         createdAt: new Date().toISOString(),
         customer: { firstName, lastName, phone, region, district, address },
         deliveryMethod,
         paymentMethod,
         note,
         totalQty,
         totalPrice,
         items: [...state.cart],
         demo: true
       };
   
       state.orders.unshift(orderRecord);
       saveJson(STORAGE_KEYS.ORDERS, state.orders);
   
       const successBox = document.getElementById("checkoutSuccessBox");
       if (successBox) {
         successBox.classList.remove("hidden");
         successBox.innerHTML = `
           <strong>✓ ${t("demoModeShort")}: ${orderCode}</strong><br/>
           ${firstName} ${lastName} • ${region}, ${district}<br/>
           ${deliveryMethod} • ${paymentMethod}<br/>
           ${t("totalItemsLabel")} <strong>${totalQty}</strong> • ${t("totalPriceLabel")} <strong>${formatPrice(totalPrice)}</strong>
         `;
       }
   
       clearCart();
       renderCheckoutSummary();
       showToast(`${orderCode} — ${t("demoModeShort")}`);
     });
   }
   
   /* ==========================================================================
      17. MIJOZLAR FIKRLARI, FAQ VA ALOQA FORMASI
      ========================================================================== */
   function populateReviewProductSelect() {
     const select = document.getElementById("reviewProductSelect");
     if (!select) return;
     const currentVal = select.value;
     select.innerHTML = "";
     PRODUCTS_DATA.forEach((p) => {
       const opt = document.createElement("option");
       opt.value = p.name[state.lang] || p.name.uz;
       opt.textContent = p.name[state.lang] || p.name.uz;
       select.appendChild(opt);
     });
     if (currentVal) select.value = currentVal;
   }
   
   function renderReviews() {
     const grid = document.getElementById("reviewsGrid");
     if (!grid) return;
     grid.innerHTML = "";
   
     state.reviews.slice(0, 6).forEach((rev) => {
       const card = document.createElement("article");
       card.className = "review-card";
       card.innerHTML = `
         <div class="review-card-top">
           <img src="${rev.avatar || "images/review-01.jpg"}" alt="${rev.author}" class="review-avatar" />
           <div class="review-author-info">
             <h4>${rev.author}</h4>
             <div>${renderStars(Number(rev.rating || 5))}</div>
           </div>
         </div>
         <span class="review-product-tag">${rev.productName}</span>
         <p class="review-text">${rev.comment}</p>
       `;
       const img = card.querySelector("img");
       if (img) handleImageFallback(img, rev.author);
       grid.appendChild(card);
     });
   }
   
   function initReviewForm() {
     populateReviewProductSelect();
     renderReviews();
   
     document.getElementById("addReviewForm")?.addEventListener("submit", (e) => {
       e.preventDefault();
       const name = document.getElementById("reviewAuthorName").value.trim();
       const productName = document.getElementById("reviewProductSelect").value;
       const rating = Number(document.getElementById("reviewRatingSelect").value || 5);
       const comment = document.getElementById("reviewCommentText").value.trim();
   
       const nameErr = document.getElementById("reviewNameError");
       const commErr = document.getElementById("reviewCommentError");
       if (nameErr) nameErr.textContent = "";
       if (commErr) commErr.textContent = "";
   
       let valid = true;
       if (name.length < 2) { if (nameErr) nameErr.textContent = "Ismingizni kiriting"; valid = false; }
       if (comment.length < 5) { if (commErr) commErr.textContent = "Fikr matnini kiriting"; valid = false; }
       if (!valid) return;
   
       state.reviews.unshift({
         id: Date.now(),
         author: `${name} (${t("demoModeShort")})`,
         rating,
         productName,
         comment,
         avatar: "images/review-01.jpg",
         isDemo: true
       });
       saveJson(STORAGE_KEYS.REVIEWS, state.reviews);
       renderReviews();
       e.target.reset();
       showToast(t("submitReviewBtn"));
     });
   }
   
   function renderFaq() {
     const container = document.getElementById("faqAccordion");
     if (!container) return;
     container.innerHTML = "";
   
     FAQ_DATA.forEach((item, idx) => {
       const qText = item.q[state.lang] || item.q.uz;
       const aText = item.a[state.lang] || item.a.uz;
   
       const wrap = document.createElement("div");
       wrap.className = `faq-item ${idx === 0 ? "open" : ""}`;
       wrap.innerHTML = `
         <button type="button" class="faq-question-btn" aria-expanded="${idx === 0}">
           <span>${qText}</span>
           <i class="fa-solid fa-chevron-down"></i>
         </button>
         <div class="faq-answer">${aText}</div>
       `;
   
       const btn = wrap.querySelector(".faq-question-btn");
       btn.addEventListener("click", () => {
         const isOpen = wrap.classList.toggle("open");
         btn.setAttribute("aria-expanded", String(isOpen));
       });
   
       container.appendChild(wrap);
     });
   }
   
   function initContactForm() {
     document.getElementById("contactForm")?.addEventListener("submit", (e) => {
       e.preventDefault();
       const name = document.getElementById("contactName").value.trim();
       const phone = document.getElementById("contactPhone").value.trim();
       const email = document.getElementById("contactEmail").value.trim();
       const message = document.getElementById("contactMessage").value.trim();
   
       const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
       ["contactNameError", "contactPhoneError", "contactEmailError", "contactMessageError"].forEach((id) => setErr(id, ""));
   
       let valid = true;
       if (name.length < 2) { setErr("contactNameError", "Ismingizni kiriting"); valid = false; }
       if (phone.length < 7) { setErr("contactPhoneError", "Telefon raqamni kiriting"); valid = false; }
       if (!email.includes("@")) { setErr("contactEmailError", "Yaroqli email kiriting"); valid = false; }
       if (message.length < 5) { setErr("contactMessageError", "Xabar matnini kiriting"); valid = false; }
       if (!valid) return;
   
       document.getElementById("contactFormSuccess")?.classList.remove("hidden");
       e.target.reset();
       showToast(t("sendMessageBtn"));
     });
   }
   
   /* ==========================================================================
      18. NAVBAR, MOBIL MENYU VA DELEGATSIYA TUGMALARI
      ========================================================================== */
   function initNavigationAndEvents() {
     const hamburger = document.getElementById("hamburgerBtn");
     const mainNav = document.getElementById("mainNav");
   
     hamburger?.addEventListener("click", () => {
       const expanded = mainNav?.classList.toggle("mobile-open");
       hamburger.setAttribute("aria-expanded", String(Boolean(expanded)));
     });
   
     document.querySelectorAll("[data-filter-preset]").forEach((link) => {
       link.addEventListener("click", () => {
         const preset = link.getAttribute("data-filter-preset");
         resetFiltersState();
         if (preset && preset !== "all") {
           state.filters.category = preset;
         }
         syncFilterInputsFromState();
         renderCatalog();
         mainNav?.classList.remove("mobile-open");
       });
     });
   
     document.querySelectorAll(".nav-link").forEach((link) => {
       link.addEventListener("click", () => {
         document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
         link.classList.add("active");
         mainNav?.classList.remove("mobile-open");
       });
     });
   
     document.getElementById("openCartHeaderBtn")?.addEventListener("click", openCartDrawer);
     document.getElementById("closeCartDrawerBtn")?.addEventListener("click", closeCartDrawer);
     document.getElementById("cartOverlay")?.addEventListener("click", closeCartDrawer);
     document.getElementById("clearCartBtn")?.addEventListener("click", () => {
       clearCart();
       showToast(t("clearCartBtn"));
     });
   
     document.getElementById("openWishlistHeaderBtn")?.addEventListener("click", () => {
       document.getElementById("wishlistSection")?.scrollIntoView({ behavior: "smooth" });
     });
   
     document.getElementById("clearWishlistBtn")?.addEventListener("click", () => {
       state.wishlist = [];
       saveJson(STORAGE_KEYS.WISHLIST, state.wishlist);
       updateBadges();
       renderWishlistSection();
       renderShowcases();
       renderCatalog();
       renderDiscountsSection();
       showToast(t("clearWishlistBtn"));
     });
   
     document.getElementById("heroQuickInspectBtn")?.addEventListener("click", () => {
       openProductDetailModal(1);
     });
   
     // Sahifa bo‘ylab delegatsiya (yurakcha, savatcha, batafsil, modal yopish, cart +/-)
     document.addEventListener("click", (e) => {
       const wishBtn = e.target.closest("[data-wishlist-id]");
       if (wishBtn) {
         toggleWishlist(wishBtn.getAttribute("data-wishlist-id"));
         return;
       }
   
       const addCartBtn = e.target.closest("[data-add-cart-id]");
       if (addCartBtn) {
         addToCart(addCartBtn.getAttribute("data-add-cart-id"));
         return;
       }
   
       const detailBtn = e.target.closest("[data-detail-id]");
       if (detailBtn) {
         openProductDetailModal(detailBtn.getAttribute("data-detail-id"));
         return;
       }
   
       const openCartTrigger = e.target.closest("[data-open-cart='true']");
       if (openCartTrigger) {
         e.preventDefault();
         mainNav?.classList.remove("mobile-open");
         openCartDrawer();
         return;
       }
   
       const openModalTrigger = e.target.closest("[data-open-modal]");
       if (openModalTrigger) {
         e.preventDefault();
         mainNav?.classList.remove("mobile-open");
         openModal(openModalTrigger.getAttribute("data-open-modal"));
         return;
       }
   
       const closeModalBtn = e.target.closest("[data-close-modal]");
       if (closeModalBtn) {
         closeModal(closeModalBtn.getAttribute("data-close-modal"));
         return;
       }
   
       if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
         e.target.classList.add("hidden");
         return;
       }
   
       const decBtn = e.target.closest("[data-cart-dec]");
       if (decBtn) {
         changeCartItemQty(Number(decBtn.getAttribute("data-cart-dec")), -1);
         return;
       }
   
       const incBtn = e.target.closest("[data-cart-inc]");
       if (incBtn) {
         changeCartItemQty(Number(incBtn.getAttribute("data-cart-inc")), 1);
         return;
       }
   
       const delBtn = e.target.closest("[data-cart-del]");
       if (delBtn) {
         removeCartItem(Number(delBtn.getAttribute("data-cart-del")));
       }
     });
   
     document.addEventListener("keydown", (e) => {
       if (e.key === "Escape") {
         closeCartDrawer();
         document.querySelectorAll(".modal-backdrop:not(.hidden)").forEach((m) => m.classList.add("hidden"));
       }
     });
   }
   
   /* ==========================================================================
      19. ISHGA TUSHIRISH (INIT)
      ========================================================================== */
   document.addEventListener("DOMContentLoaded", () => {
     const heroImg = document.querySelector(".hero-bg-img");
     if (heroImg) handleImageFallback(heroImg, "MY HOME Interior");
   
     const heroCardImg = document.querySelector(".hero-card-img");
     if (heroCardImg) handleImageFallback(heroCardImg, "Zamonaviy 3 kishilik divan");
   
     initThemeToggle();
     initLanguageSwitcher();
     initFiltersAndSearch();
     initAuthForms();
     initCheckout();
     initReviewForm();
     initContactForm();
     initNavigationAndEvents();
   
     applyLanguage(state.lang);
     updateBadges();
   });