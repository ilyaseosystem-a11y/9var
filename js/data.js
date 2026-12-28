/* ==========================================================
   ВСЕ ТЕКСТЫ, КОНТАКТЫ, ЦЕНЫ, ПРОЕКТЫ И ОТЗЫВЫ САЙТА — ЗДЕСЬ.
   Редактируйте значения в кавычках. Пустая строка "" = данные
   не указаны (на сайте покажется аккуратная заглушка).
   ========================================================== */
window.SITE = {

  company: {
    name: "GARAEV STROY",
    tagline: "ремонт квартир под ключ",
    phone: "+7 962 556 6026",        // как показывать
    phoneHref: "+79625566026",           // для ссылки tel:
    email: "2166026@mail.ru",
    address: "Казань",                   // адрес офиса или зона работы
    area: "Казань и пригород",           // зона работы
    hours: "Пн–Пт 9:00–19:00, Сб 10:00–16:00", // ЗАГЛУШКА — укажите реальный режим
    legal: "", // ЗАГЛУШКА
    messengers: { telegram: "https://t.me/aktual_kzn", whatsapp: "", vk: "" }, // вставьте ссылки, например "https://t.me/username"
    mapEmbed: ""  // ссылка iframe карты (Яндекс.Карты → «Поделиться» → «Встроить»)
  },

  /* Отправка заявок. Пока пусто — формы честно сообщают, что отправка не подключена.
     Укажите URL обработчика (Formspree, Getform, свой Worker и т.п.), он получит POST JSON. */
  forms: { endpoint: "" },

  /* Тарифы калькулятора, ₽ за м². Пока null — калькулятор показывает сводку без суммы.
     Пример: cosmetic: 5000 */
  tariffs: { cosmetic: null, capital: null, turnkey: null },

  services: [
    {
      slug: "kosmeticheskiy-remont", key: "cosmetic",
      title: "Косметический ремонт", short: "Косметический",
      img: "/images/shared/pol-35.jpg", hero: "/images/shared/bor-09.jpg",
      lead: "Быстро обновить интерьер без вмешательства в инженерные системы и перепланировки.",
      text: "Подходит для квартир в хорошем техническом состоянии: меняем отделку стен и потолков, напольные покрытия, обновляем двери и светильники. Минимум пыли и сроков — максимум визуального эффекта.",
      price: "",   // например "от 3 500 ₽/м²"
      works: ["Демонтаж старых покрытий", "Шпаклёвка и окраска стен", "Поклейка обоев", "Отделка потолков", "Укладка ламината или кварцвинила", "Замена плинтусов, розеток и выключателей"],
      plus: [["Короткие сроки", "Работы ведутся без масштабного демонтажа — квартира быстро снова готова к жизни."], ["Понятный объём", "Состав работ фиксируется в смете до начала ремонта."], ["Аккуратность", "Защищаем мебель и полы, ежедневно убираем рабочую зону."]],
      faq: [["Можно ли жить в квартире во время ремонта?", "Чаще всего да — работы можно вести по комнатам. Порядок обсуждается при замере."], ["Меняются ли трубы и проводка?", "Нет, косметический ремонт не затрагивает инженерные системы. Если их нужно обновить — подойдёт капитальный ремонт."]]
    },
    {
      slug: "kapitalnyy-remont", key: "capital",
      title: "Капитальный ремонт", short: "Капитальный",
      img: "/images/shared/grivs-10.jpg", hero: "/images/shared/grivs-04.jpg",
      lead: "Полное обновление квартиры с заменой инженерных систем — для вторичного жилья и квартир без отделки.",
      text: "Демонтируем старые покрытия до основания, заменяем электрику и сантехнику, выравниваем стены, пол и потолок, выполняем чистовую отделку. Результат — квартира с новой «начинкой», рассчитанная на долгие годы.",
      price: "",
      works: ["Полный демонтаж", "Замена электропроводки и щитка", "Разводка водоснабжения и канализации", "Стяжка пола и выравнивание стен", "Укладка плитки в санузлах", "Чистовая отделка всех помещений"],
      plus: [["Новые инженерные системы", "Проводка и трубы меняются полностью — без «сюрпризов» через пару лет."], ["Скрытые работы под контролем", "Фотофиксация каждого этапа до закрытия коммуникаций."], ["Единая ответственность", "Все работы выполняет одна команда по одному договору."]],
      faq: [["Нужно ли согласовывать перепланировку?", "Если планируется перенос стен или мокрых зон — да. Мы подскажем, какие изменения требуют согласования."], ["Входит ли вывоз мусора?", "Состав работ, включая вывоз мусора, фиксируется в смете."]]
    },
    {
      slug: "remont-pod-klyuch", key: "turnkey",
      title: "Ремонт под ключ", short: "Под ключ",
      img: "/images/shared/grivs-38.jpg", hero: "/images/shared/grivs-16.jpg",
      lead: "Берём на себя всё — от замера и сметы до закупки материалов, чистовой отделки и уборки.",
      text: "Вы получаете готовую к жизни квартиру, не погружаясь в стройку. Мы составляем смету, ведём закупки, координируем мастеров, контролируем сроки и качество. Возможна работа по вашему дизайн-проекту.",
      price: "",
      works: ["Замер и смета", "Черновые и инженерные работы", "Закупка и доставка материалов", "Чистовая отделка", "Установка сантехники, дверей и света", "Финальная уборка и сдача объекта"],
      plus: [["Один ответственный", "Персональный менеджер проекта — на связи на всех этапах."], ["Закупки без хлопот", "Подбираем и закупаем материалы, отчитываемся по каждой позиции."], ["Готово к жизни", "Сдаём чистую квартиру — остаётся расставить мебель."]],
      faq: [["Можно ли работать по нашему дизайн-проекту?", "Да, мы реализуем ремонт по готовому дизайн-проекту и согласуем с дизайнером спорные решения."], ["Кто выбирает материалы?", "Вы — из предложенных вариантов или по своему выбору. Мы помогаем с подбором и закупаем."]]
    }
  ],

  /* Карточки «Виды ремонта» на главной: [название, описание, [входит], цена] */
  types4: [
    ["Косметический ремонт", "Обновим интерьер квартиры без масштабных изменений и сложных строительных работ.", ["Обновление стен и потолков", "Замена обоев и покраска", "Замена напольного покрытия", "Установка плинтусов и розеток", "Мелкие отделочные работы"], "от 14 990 ₽/м²"],
    ["Комплексный капитальный ремонт", "Полностью преобразим квартиру с выполнением черновых и чистовых работ.", ["Демонтаж старых покрытий", "Замена электрики и сантехники", "Заливка стяжки пола", "Возведение и выравнивание стен", "Полная чистовая отделка"], "от 19 990 ₽/м²"],
    ["Евроремонт", "Интерьер с использованием качественных материалов и продуманной отделкой.", ["Современные материалы и дизайн", "Полный цикл работ «под ключ»", "Многоуровневые потолки и подсветка", "Декоративные покрытия и плитка", "Монтаж мебели и сантехники"], "от 24 990 ₽/м²"],
    ["Ремонт по готовому проекту", "Реализуем дизайн-проект с точным соблюдением задумки и подбором необходимых материалов.", ["Реализация дизайн-проекта заказчика", "Подбор материалов", "Соблюдение планировки", "Авторский надзор", "Сдача объекта по проекту"], "от 28 900 ₽/м²"]
  ],

  /* 7 этапов работы с нами — блок на главной */
  steps7: [
    ["Обсуждение и знакомство", "Обсуждаем ваши пожелания, идеи и бюджет. Определяем задачи, сроки и желаемый результат. Отвечаем на вопросы и предлагаем оптимальные решения для вашей квартиры."],
    ["Разработка дизайн-проекта", "Продумываем будущий интерьер, планировку, расположение мебели, освещения и розеток. Подбираем материалы и согласовываем все детали, чтобы ремонт полностью соответствовал вашим ожиданиям."],
    ["Подготовка объекта", "Проводим необходимые замеры, организуем доставку материалов и подготовку помещения. При необходимости выполняем демонтаж старых покрытий и конструкций, подготавливая квартиру к основным работам."],
    ["Черновые и инженерные работы", "Выполняем электромонтажные и сантехнические работы, прокладываем коммуникации, возводим перегородки, выравниваем стены и полы. Создаём надёжную основу для будущего интерьера."],
    ["Чистовая отделка", "Переходим к созданию интерьера: укладываем напольные покрытия, выполняем покраску и отделку стен, монтаж потолков, плитки и другие отделочные работы согласно проекту."],
    ["Монтаж и финальные работы", "Устанавливаем двери, сантехнику, розетки, выключатели и осветительные приборы. Выполняем необходимые подключения, устанавливаем оборудование и доводим интерьер до завершённого вида."],
    ["Проверка качества и сдача объекта", "Проверяем выполненные работы, устраняем обнаруженные недочёты и проводим финальную уборку. Передаём вам готовую квартиру, полностью подготовленную к комфортной жизни."]
  ],

  advantages: [
    ["Прозрачная смета", "Подробный расчёт по каждому виду работ и материалов — до начала ремонта."],
    ["Работа по договору", "Состав работ, сроки и порядок оплаты закреплены в договоре."],
    ["Контроль качества на каждом этапе", "Проверяем результат каждого этапа перед переходом к следующему."],
    ["Организация ремонта под ключ", "Мы берём на себя закупку материалов, координацию мастеров и контроль сроков — вы получаете готовую квартиру без лишних забот."]
  ],

  steps: [
    ["Знакомство и замер", "Обсуждаем задачи, выезжаем на объект, делаем обмеры и фиксируем состояние помещения."],
    ["Составление сметы", "Готовим подробную смету по работам и материалам, согласуем её с вами."],
    ["Подготовка объекта", "Заключаем договор, защищаем общие зоны, завозим инструмент и материалы."],
    ["Выполнение ремонта", "Черновые, инженерные и чистовые работы по согласованному графику."],
    ["Контроль качества", "Проверяем каждый этап, фиксируем скрытые работы на фото."],
    ["Сдача объекта", "Совместная приёмка, финальная уборка, передача документов."]
  ],

  quality: [
    ["Отделка поверхностей", "/images/blocks/q-finish.jpg"],
    ["Укладка плитки", "/images/blocks/q-tile.jpg"],
    ["Освещение и электрика", "/images/blocks/q-light.jpg"],
    ["Инженерные коммуникации", "/images/blocks/q-eng.jpg"],
    ["Готовые интерьерные решения", "/images/blocks/q-ready.jpg"],
    ["Напольные покрытия", "/images/blocks/q-floor.jpg"]
  ],

  about: {
    text: [
      "Более 16 лет мы делаем ремонт квартир и домов в Казани и реализовали более 300 проектов. Относимся к ремонту как к архитектуре: важны пропорции, материалы, свет и то, как пространство ощущается каждый день.",
      "Внимание к деталям, честная коммуникация и ответственность за результат — основа нашей работы."
    ],
    facts: [["16", "лет опыта"], ["300+", "реализованных проектов"], ["3", "года гарантии"]],
    principles: [["Честность", "Не скрываем стоимость и сложности — обсуждаем всё заранее."], ["Аккуратность", "Чистота на объекте и бережное отношение к дому и соседям."], ["Ответственность", "Отвечаем за результат и сроки по договору."], ["Внимание к деталям", "Примыкания, швы и углы — то, из чего складывается качество."]]
  },

  /* Отзывы. Сейчас — ШАБЛОНЫ. Замените на реальные отзывы клиентов и поставьте template: false */
  reviews: [
    { name: "Имя клиента", object: "ЖК «Название»", type: "Ремонт под ключ", text: "Здесь будет размещён реальный отзыв клиента о ремонте: впечатления от работы, сроков и результата.", img: "/images/shared/grivs-16.jpg", template: true },
    { name: "Имя клиента", object: "ЖК «Название»", type: "Капитальный ремонт", text: "Здесь будет размещён реальный отзыв клиента о ремонте: впечатления от работы, сроков и результата.", img: "/images/shared/bor-09.jpg", template: true },
    { name: "Имя клиента", object: "ЖК «Название»", type: "Косметический ремонт", text: "Здесь будет размещён реальный отзыв клиента о ремонте: впечатления от работы, сроков и результата.", img: "/images/shared/pol-23.jpg", template: true }
  ],

  guarantees: [
    ["Работа по договору", "Все условия — объём работ, сроки, стоимость и ответственность сторон — фиксируются в договоре."],
    ["Согласование сметы", "Ремонт начинается только после утверждения подробной сметы."],
    ["Порядок оплаты", "Оплата поэтапно, по факту выполненных и принятых работ. [Уточните реальный порядок.]"],
    ["Контроль сроков", "График работ согласовывается заранее, о ходе работ вы получаете регулярные отчёты."],
    ["Согласование изменений", "Любые изменения объёма или стоимости — только по письменному согласованию."],
    ["Контроль качества", "Поэтапная приёмка и фотофиксация скрытых работ."],
    ["Гарантийные обязательства", "Гарантия на выполненные работы — 3 года, она прописывается в договоре."]
  ],

  faq: [
    ["Сколько стоит ремонт квартиры?", "Стоимость зависит от площади, состояния квартиры, вида ремонта и выбранных материалов. Точную сумму мы называем после замера и составления сметы. Предварительно сориентироваться поможет калькулятор на сайте."],
    ["Сколько времени занимает ремонт?", "Сроки зависят от объёма работ и площади. Конкретный график фиксируется в договоре после составления сметы."],
    ["Можно ли выполнить ремонт по готовому дизайн-проекту?", "Да. Мы реализуем ремонт по вашему дизайн-проекту и при необходимости согласуем технические решения с дизайнером."],
    ["Кто закупает строительные материалы?", "Можем взять закупку на себя или работать с вашими материалами. Чистовые материалы вы выбираете сами — мы помогаем с подбором."],
    ["Можно ли контролировать ремонт дистанционно?", "Да. Мы регулярно отправляем фото- и видеоотчёты о ходе работ и остаёмся на связи в мессенджерах."],
    ["Как происходит оплата?", "Оплата производится поэтапно в соответствии с договором. Порядок обсуждается до начала работ."],
    ["Какие гарантии предоставляются?", "На выполненные работы предоставляется гарантия 3 года. Гарантийные обязательства закрепляются в договоре."],
    ["Как заказать замер и смету?", "Оставьте заявку на сайте или позвоните нам — согласуем удобное время выезда на объект."]
  ],

  /* Проекты. type: cosmetic | capital | turnkey. Пустые area/term/price показываются как «—».
     Чтобы добавить проект: допишите объект сюда и создайте папку /proekty/<slug>/index.html
     (скопируйте любую существующую и поменяйте slug, title и description). */
  projects: [
    { slug: "borovye-bratev-battalovykh", title: "2 комн. квартира Братьев Батталовых", type: "turnkey", repair: "Евроремонт", area: "50м2", term: "50 дней",
      cover: "/images/projects/borovye-bratev-battalovykh/06.jpg",
      photos: ["/images/projects/borovye-bratev-battalovykh/01.jpg",
        "/images/projects/borovye-bratev-battalovykh/02.jpg",
        "/images/projects/borovye-bratev-battalovykh/03.jpg",
        "/images/projects/borovye-bratev-battalovykh/04.jpg",
        "/images/projects/borovye-bratev-battalovykh/05.jpg",
        "/images/projects/borovye-bratev-battalovykh/06.jpg",
        "/images/projects/borovye-bratev-battalovykh/07.jpg",
        "/images/projects/borovye-bratev-battalovykh/08.jpg",
        "/images/projects/borovye-bratev-battalovykh/09.jpg",
        "/images/projects/borovye-bratev-battalovykh/10.jpg",
        "/images/projects/borovye-bratev-battalovykh/11.jpg",
        "/images/projects/borovye-bratev-battalovykh/12.jpg",
        "/images/projects/borovye-bratev-battalovykh/13.jpg",
        "/images/projects/borovye-bratev-battalovykh/14.jpg",
        "/images/projects/borovye-bratev-battalovykh/15.jpg"],
      text: "Реализованный объект. [Добавьте описание: задача клиента, особенности объекта, выполненные работы.]",
      solutions: [] },
    { slug: "grivskaya-12b", title: "2-х этажный дом Гривская", type: "turnkey", repair: "Дизайнерский", area: "300м2", term: "11 месяцев",
      cover: "/images/projects/grivskaya-12b/12.jpg",
      photos: ["/images/projects/grivskaya-12b/01.jpg",
        "/images/projects/grivskaya-12b/02.jpg",
        "/images/projects/grivskaya-12b/03.jpg",
        "/images/projects/grivskaya-12b/04.jpg",
        "/images/projects/grivskaya-12b/05.jpg",
        "/images/projects/grivskaya-12b/06.jpg",
        "/images/projects/grivskaya-12b/07.jpg",
        "/images/projects/grivskaya-12b/08.jpg",
        "/images/projects/grivskaya-12b/09.jpg",
        "/images/projects/grivskaya-12b/10.jpg",
        "/images/projects/grivskaya-12b/11.jpg",
        "/images/projects/grivskaya-12b/12.jpg",
        "/images/projects/grivskaya-12b/13.jpg",
        "/images/projects/grivskaya-12b/14.jpg",
        "/images/projects/grivskaya-12b/15.jpg",
        "/images/projects/grivskaya-12b/16.jpg",
        "/images/projects/grivskaya-12b/17.jpg",
        "/images/projects/grivskaya-12b/18.jpg",
        "/images/projects/grivskaya-12b/19.jpg",
        "/images/projects/grivskaya-12b/20.jpg",
        "/images/projects/grivskaya-12b/21.jpg",
        "/images/projects/grivskaya-12b/22.jpg",
        "/images/projects/grivskaya-12b/23.jpg",
        "/images/projects/grivskaya-12b/24.jpg",
        "/images/projects/grivskaya-12b/25.jpg",
        "/images/projects/grivskaya-12b/26.jpg",
        "/images/projects/grivskaya-12b/27.jpg",
        "/images/projects/grivskaya-12b/28.jpg",
        "/images/projects/grivskaya-12b/29.jpg",
        "/images/projects/grivskaya-12b/30.jpg",
        "/images/projects/grivskaya-12b/31.jpg",
        "/images/projects/grivskaya-12b/32.jpg",
        "/images/projects/grivskaya-12b/33.jpg",
        "/images/projects/grivskaya-12b/34.jpg",
        "/images/projects/grivskaya-12b/35.jpg",
        "/images/projects/grivskaya-12b/36.jpg"],
      text: "Реализованный объект. [Добавьте описание: задача клиента, особенности объекта, выполненные работы.]",
      solutions: [] },
    { slug: "polushkina-1", title: "1 комн. квартира Полушкина", type: "capital", repair: "Комплексный капитальный ремонт", area: "36м2", term: "45 дней",
      cover: "/images/projects/polushkina-1/09.jpg",
      photos: ["/images/projects/polushkina-1/01.jpg",
        "/images/projects/polushkina-1/02.jpg",
        "/images/projects/polushkina-1/03.jpg",
        "/images/projects/polushkina-1/04.jpg",
        "/images/projects/polushkina-1/05.jpg",
        "/images/projects/polushkina-1/06.jpg",
        "/images/projects/polushkina-1/07.jpg",
        "/images/projects/polushkina-1/08.jpg",
        "/images/projects/polushkina-1/09.jpg",
        "/images/projects/polushkina-1/10.jpg",
        "/images/projects/polushkina-1/11.jpg"],
      text: "Реализованный объект. [Добавьте описание: задача клиента, особенности объекта, выполненные работы.]",
      solutions: [] },
    { slug: "akhmetzyanova-8", title: "1 комн. квартира Ахметзянова", type: "turnkey", repair: "Евроремонт", area: "42м2", term: "50 дней",
      cover: "/images/projects/akhmetzyanova-8/14.jpg",
      photos: ["/images/projects/akhmetzyanova-8/01.jpg",
        "/images/projects/akhmetzyanova-8/02.jpg",
        "/images/projects/akhmetzyanova-8/03.jpg",
        "/images/projects/akhmetzyanova-8/04.jpg",
        "/images/projects/akhmetzyanova-8/05.jpg",
        "/images/projects/akhmetzyanova-8/06.jpg",
        "/images/projects/akhmetzyanova-8/07.jpg",
        "/images/projects/akhmetzyanova-8/08.jpg",
        "/images/projects/akhmetzyanova-8/09.jpg",
        "/images/projects/akhmetzyanova-8/10.jpg",
        "/images/projects/akhmetzyanova-8/11.jpg",
        "/images/projects/akhmetzyanova-8/12.jpg",
        "/images/projects/akhmetzyanova-8/13.jpg",
        "/images/projects/akhmetzyanova-8/14.jpg"],
      text: "Реализованный объект. [Добавьте описание: задача клиента, особенности объекта, выполненные работы.]",
      solutions: [] },
    { slug: "vasilevo-raduzhnaya-3", title: "3-х этажный дом Васильево", type: "turnkey", repair: "Дизайнерский", area: "512м2", term: "12 месяцев",
      cover: "/images/projects/vasilevo-raduzhnaya-3/26.jpg",
      photos: ["/images/projects/vasilevo-raduzhnaya-3/01.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/02.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/03.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/04.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/05.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/06.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/07.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/08.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/09.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/10.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/11.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/12.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/13.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/14.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/15.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/16.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/17.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/18.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/19.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/20.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/21.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/22.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/23.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/24.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/25.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/26.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/27.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/28.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/29.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/30.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/31.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/32.jpg",
        "/images/projects/vasilevo-raduzhnaya-3/33.jpg"],
      text: "Реализованный объект. [Добавьте описание: задача клиента, особенности объекта, выполненные работы.]",
      solutions: [] },
    { slug: "borovoe-matyushino", title: "2-х этажный дом Боровое Матюшино", type: "turnkey", repair: "Дизайнерский", area: "180м2", term: "6 месяцев",
      cover: "/images/projects/borovoe-matyushino/21.jpg",
      photos: ["/images/projects/borovoe-matyushino/01.jpg",
        "/images/projects/borovoe-matyushino/02.jpg",
        "/images/projects/borovoe-matyushino/03.jpg",
        "/images/projects/borovoe-matyushino/04.jpg",
        "/images/projects/borovoe-matyushino/05.jpg",
        "/images/projects/borovoe-matyushino/06.jpg",
        "/images/projects/borovoe-matyushino/07.jpg",
        "/images/projects/borovoe-matyushino/08.jpg",
        "/images/projects/borovoe-matyushino/09.jpg",
        "/images/projects/borovoe-matyushino/10.jpg",
        "/images/projects/borovoe-matyushino/11.jpg",
        "/images/projects/borovoe-matyushino/12.jpg",
        "/images/projects/borovoe-matyushino/13.jpg",
        "/images/projects/borovoe-matyushino/14.jpg",
        "/images/projects/borovoe-matyushino/15.jpg",
        "/images/projects/borovoe-matyushino/16.jpg",
        "/images/projects/borovoe-matyushino/17.jpg",
        "/images/projects/borovoe-matyushino/18.jpg",
        "/images/projects/borovoe-matyushino/19.jpg",
        "/images/projects/borovoe-matyushino/20.jpg",
        "/images/projects/borovoe-matyushino/21.jpg",
        "/images/projects/borovoe-matyushino/22.jpg",
        "/images/projects/borovoe-matyushino/23.jpg"],
      text: "Реализованный объект. [Добавьте описание: задача клиента, особенности объекта, выполненные работы.]",
      solutions: [] }
  ]
};
