import type { OrganId } from "../anatomy-data";

/**
 * Professional quiz bank: 5 questions per organ, bilingual (en/ru), each with
 * one correct answer, distractors, and a short educational explanation.
 * Parity between languages is guaranteed by construction (one bilingual object
 * per question).
 */
export type QuizQuestion = {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type BilingualQuestion = { en: QuizQuestion; ru: QuizQuestion };

export const quizBank: Record<OrganId, BilingualQuestion[]> = {
  heart: [
    {
      en: {
        prompt: "Which chamber pumps oxygenated blood into the systemic circulation?",
        options: ["Right atrium", "Left ventricle", "Right ventricle", "Left atrium"],
        correct: 1,
        explanation:
          "The left ventricle has the thickest myocardium: its contraction generates the pressure that drives blood through the aorta and into the systemic circulation.",
      },
      ru: {
        prompt: "Какой отдел сердца нагнетает артериальную кровь в большой круг кровообращения?",
        options: ["Правое предсердие", "Левый желудочек", "Правый желудочек", "Левое предсердие"],
        correct: 1,
        explanation:
          "Левый желудочек имеет самый толстый миокард: его сокращение создаёт давление, которое проталкивает кровь через аорту в большой круг кровообращения.",
      },
    },
    {
      en: {
        prompt: "Which valve prevents backflow from the left ventricle into the left atrium?",
        options: ["Aortic valve", "Mitral valve", "Tricuspid valve", "Pulmonary valve"],
        correct: 1,
        explanation:
          "The mitral (bicuspid) valve closes during ventricular systole, so the ventricle ejects blood forward through the aortic valve instead of backwards into the atrium.",
      },
      ru: {
        prompt: "Какой клапан препятствует обратному току крови из левого желудочка в левое предсердие?",
        options: ["Аортальный клапан", "Митральный клапан", "Трёхстворчатый клапан", "Клапан лёгочного ствола"],
        correct: 1,
        explanation:
          "Митральный (двустворчатый) клапан закрывается во время систолы желудочков, поэтому кровь выбрасывается вперёд через аортальный клапан, а не возвращается в предсердие.",
      },
    },
    {
      en: {
        prompt: "Through which vessel does the right ventricle pump blood?",
        options: ["Aorta", "Pulmonary trunk", "Superior vena cava", "Coronary sinus"],
        correct: 1,
        explanation:
          "The right ventricle ejects deoxygenated blood into the pulmonary trunk, which divides into the pulmonary arteries — the only arteries carrying venous blood.",
      },
      ru: {
        prompt: "Через какой сосуд правый желудочек выбрасывает кровь?",
        options: ["Аорта", "Лёгочный ствол", "Верхняя полая вена", "Венечный синус"],
        correct: 1,
        explanation:
          "Правый желудочек выбрасывает венозную кровь в лёгочный ствол, который делится на лёгочные артерии — единственные артерии, несущие венозную кровь.",
      },
    },
    {
      en: {
        prompt: "Which structure generates the electrical impulse that drives the heartbeat?",
        options: ["Atrioventricular node", "Purkinje fibres", "Sinoatrial node", "Bundle of His"],
        correct: 2,
        explanation:
          "The sinoatrial (SA) node in the right atrial wall is the heart's natural pacemaker; the impulse then spreads through the atria to the AV node and the His–Purkinje system.",
      },
      ru: {
        prompt: "Какая структура генерирует электрический импульс, запускающий сокращение сердца?",
        options: ["Атриовентрикулярный узел", "Волокна Пуркинье", "Синоатриальный узел", "Пучок Гиса"],
        correct: 2,
        explanation:
          "Синоатриальный (СА) узел в стенке правого предсердия — естественный водитель ритма сердца; импульс распространяется по предсердиям к АВ-узлу и системе Гиса–Пуркинье.",
      },
    },
    {
      en: {
        prompt: "Where do the coronary arteries arise?",
        options: ["Pulmonary trunk", "Ascending aorta", "Left atrium", "Superior vena cava"],
        correct: 1,
        explanation:
          "The left and right coronary arteries arise from the aortic sinuses at the root of the ascending aorta, perfusing the heart muscle between contractions.",
      },
      ru: {
        prompt: "Откуда отходят венечные (коронарные) артерии?",
        options: ["Лёгочный ствол", "Восходящая аорта", "Левое предсердие", "Верхняя полая вена"],
        correct: 1,
        explanation:
          "Левая и правая венечные артерии отходят от синусов аорты у корня восходящей аорты и кровоснабжают сердечную мышцу между сокращениями.",
      },
    },
  ],
  brain: [
    {
      en: {
        prompt: "Which lobe is primarily responsible for voluntary movement planning and execution?",
        options: ["Occipital lobe", "Temporal lobe", "Parietal lobe", "Frontal lobe"],
        correct: 3,
        explanation:
          "The primary motor cortex (precentral gyrus) lies in the frontal lobe; the prefrontal part handles planning, decision-making and personality.",
      },
      ru: {
        prompt: "Какая доля отвечает прежде всего за планирование и выполнение произвольных движений?",
        options: ["Затылочная доля", "Височная доля", "Теменная доля", "Лобная доля"],
        correct: 3,
        explanation:
          "Первичная моторная кора (прецентральная извилина) находится в лобной доле; её префронтальная часть отвечает за планирование, принятие решений и личность.",
      },
    },
    {
      en: {
        prompt: "Which structure coordinates balance and fine motor coordination?",
        options: ["Cerebellum", "Hypothalamus", "Amygdala", "Thalamus"],
        correct: 0,
        explanation:
          "The cerebellum compares planned and actual movement and corrects it in real time; damage causes ataxia, dysmetria and balance problems.",
      },
      ru: {
        prompt: "Какая структура координирует равновесие и тонкую моторику?",
        options: ["Мозжечок", "Гипоталамус", "Миндалевидное тело", "Таламус"],
        correct: 0,
        explanation:
          "Мозжечок сравнивает планируемое и фактическое движение и корректирует его в реальном времени; при его поражении возникают атаксия, дисметрия и нарушения равновесия.",
      },
    },
    {
      en: {
        prompt: "Which vessels supply the majority of the brain's blood?",
        options: ["Internal carotid and vertebral arteries", "External carotid and subclavian arteries", "Pulmonary and bronchial arteries", "Facial and maxillary arteries"],
        correct: 0,
        explanation:
          "The internal carotid and vertebral arteries form the cerebral arterial circle (of Willis), distributing blood to both hemispheres.",
      },
      ru: {
        prompt: "Какие сосуды кровоснабжают большую часть головного мозга?",
        options: ["Внутренние сонные и позвоночные артерии", "Наружная сонная и подключичная артерии", "Лёгочные и бронхиальные артерии", "Лицевая и верхнечелюстная артерии"],
        correct: 0,
        explanation:
          "Внутренние сонные и позвоночные артерии образуют артериальный круг большого мозга (Виллизиев круг), распределяющий кровь по обоим полушариям.",
      },
    },
    {
      en: {
        prompt: "Which cells form the walls of the capillaries that create the blood–brain barrier?",
        options: ["Astrocytes", "Endothelial cells", "Microglia", "Ependymal cells"],
        correct: 1,
        explanation:
          "Tight junctions between brain capillary endothelial cells, reinforced by astrocyte end-feet, form the blood–brain barrier that protects neural tissue.",
      },
      ru: {
        prompt: "Какие клетки образуют стенку капилляров, создающих гематоэнцефалический барьер?",
        options: ["Астроциты", "Эндотелиальные клетки", "Микроглия", "Эпендимоциты"],
        correct: 1,
        explanation:
          "Плотные контакты между эндотелиальными клетками капилляров мозга, усиленные отростками астроцитов, образуют гематоэнцефалический барьер, защищающий нервную ткань.",
      },
    },
    {
      en: {
        prompt: "Which brain region regulates body temperature, hunger and thirst?",
        options: ["Medulla oblongata", "Hypothalamus", "Hippocampus", "Pons"],
        correct: 1,
        explanation:
          "The hypothalamus is the autonomic control centre: thermoregulation, appetite, thirst, sleep–wake cycles and hormone release via the pituitary gland.",
      },
      ru: {
        prompt: "Какой отдел мозга регулирует температуру тела, голод и жажду?",
        options: ["Продолговатый мозг", "Гипоталамус", "Гиппокамп", "Варолиев мост"],
        correct: 1,
        explanation:
          "Гипоталамус — вегетативный центр управления: терморегуляция, аппетит, жажда, циклы сна и бодрствования, регуляция гормонов через гипофиз.",
      },
    },
  ],
  lungs: [
    {
      en: {
        prompt: "Where does gas exchange between air and blood occur?",
        options: ["Bronchi", "Bronchioles", "Alveoli", "Trachea"],
        correct: 2,
        explanation:
          "Oxygen and carbon dioxide diffuse across the thin alveolar–capillary membrane; ~300 million alveoli provide a surface of about 70–100 m².",
      },
      ru: {
        prompt: "Где происходит газообмен между воздухом и кровью?",
        options: ["Бронхи", "Бронхиолы", "Альвеолы", "Трахея"],
        correct: 2,
        explanation:
          "Кислород и углекислый газ диффундируют через тонкую альвеолярно-капиллярную мембрану; около 300 млн альвеол создают поверхность примерно 70–100 м².",
      },
    },
    {
      en: {
        prompt: "How many lobes does the right lung have?",
        options: ["Two", "Three", "Four", "One"],
        correct: 1,
        explanation:
          "The right lung has three lobes (superior, middle, inferior); the left lung has two, because the heart occupies space on that side.",
      },
      ru: {
        prompt: "Сколько долей в правом лёгком?",
        options: ["Две", "Три", "Четыре", "Одна"],
        correct: 1,
        explanation:
          "В правом лёгком три доли (верхняя, средняя, нижняя); в левом — две, потому что часть грудной полости занимает сердце.",
      },
    },
    {
      en: {
        prompt: "Which muscle is the primary muscle of inspiration?",
        options: ["External intercostals", "Diaphragm", "Sternocleidomastoid", "Rectus abdominis"],
        correct: 1,
        explanation:
          "The diaphragm, a dome-shaped skeletal muscle, provides about 60–75% of inspiratory work; intercostal and accessory muscles assist during deep breathing.",
      },
      ru: {
        prompt: "Какая мышца является главной мышцей вдоха?",
        options: ["Наружные межрёберные мышцы", "Диафрагма", "Грудино-ключично-сосцевидная мышца", "Прямая мышца живота"],
        correct: 1,
        explanation:
          "Диафрагма — куполообразная скелетная мышца, обеспечивающая около 60–75% работы вдоха; межрёберные и вспомогательные мышцы подключаются при глубоком дыхании.",
      },
    },
    {
      en: {
        prompt: "What is the total surface area of the alveolar membrane?",
        options: ["About 0.5 m²", "About 70–100 m² (a tennis court)", "About 1,000 m²", "About 10 m²"],
        correct: 1,
        explanation:
          "The alveolar surface area is roughly 70–100 m² — comparable to a tennis court — packed into the chest, which is why diffusion is so efficient.",
      },
      ru: {
        prompt: "Какова общая площадь альвеолярной мембраны?",
        options: ["Около 0,5 м²", "Около 70–100 м² (как теннисный корт)", "Около 1 000 м²", "Около 10 м²"],
        correct: 1,
        explanation:
          "Площадь альвеолярной поверхности составляет примерно 70–100 м² — как теннисный корт — и упакована в грудную клетку, поэтому диффузия так эффективна.",
      },
    },
    {
      en: {
        prompt: "Which condition features reversible airway narrowing (bronchospasm)?",
        options: ["COPD", "Asthma", "Pulmonary fibrosis", "Emphysema"],
        correct: 1,
        explanation:
          "Asthma is characterised by reversible bronchoconstriction, inflammation and mucus hypersecretion, often triggered by allergens or infection.",
      },
      ru: {
        prompt: "Какое заболевание характеризуется обратимым сужением бронхов (бронхоспазмом)?",
        options: ["ХОБЛ", "Бронхиальная астма", "Фиброз лёгких", "Эмфизема"],
        correct: 1,
        explanation:
          "Астма характеризуется обратимым бронхоспазмом, воспалением и гиперсекрецией слизи, часто провоцируется аллергенами или инфекцией.",
      },
    },
  ],
  liver: [
    {
      en: {
        prompt: "What is the functional unit of the liver?",
        options: ["Nephron", "Hepatic lobule", "Alveolus", "Islet of Langerhans"],
        correct: 1,
        explanation:
          "The hepatic lobule is a hexagonal arrangement of hepatocyte plates around a central vein; blood flows from portal tracts to the central vein.",
      },
      ru: {
        prompt: "Что является функциональной единицей печени?",
        options: ["Нефрон", "Печёночная долька", "Альвеола", "Островок Лангерганса"],
        correct: 1,
        explanation:
          "Печёночная долька — шестиугольное образование из пластинок гепатоцитов вокруг центральной вены; кровь течёт от портальных трактов к центральной вене.",
      },
    },
    {
      en: {
        prompt: "Which vessel carries nutrient-rich blood from the digestive tract to the liver?",
        options: ["Hepatic artery", "Portal vein", "Hepatic vein", "Splenic vein"],
        correct: 1,
        explanation:
          "The hepatic portal vein collects blood from the gut, spleen and pancreas, delivering absorbed nutrients to the liver for processing (first-pass metabolism).",
      },
      ru: {
        prompt: "Какой сосуд несёт богатую питательными веществами кровь от пищеварительного тракта к печени?",
        options: ["Печёночная артерия", "Воротная вена", "Печёночная вена", "Селезёночная вена"],
        correct: 1,
        explanation:
          "Воротная вена собирает кровь от кишечника, селезёнки и поджелудочной железы и доставляет всосавшиеся питательные вещества в печень для переработки (первый проход через печень).",
      },
    },
    {
      en: {
        prompt: "Which substance does the liver produce to aid fat digestion?",
        options: ["Insulin", "Bile", "Pepsin", "Trypsin"],
        correct: 1,
        explanation:
          "Hepatocytes secrete bile (bile salts, bilirubin, cholesterol), which emulsifies dietary fat and enables its digestion by pancreatic lipase.",
      },
      ru: {
        prompt: "Какое вещество вырабатывает печень для переваривания жиров?",
        options: ["Инсулин", "Желчь", "Пепсин", "Трипсин"],
        correct: 1,
        explanation:
          "Гепатоциты секретируют желчь (жёлчные кислоты, билирубин, холестерин), которая эмульгирует пищевые жиры и обеспечивает их переваривание панкреатической липазой.",
      },
    },
    {
      en: {
        prompt: "Which liver cell performs most metabolic and detoxification functions?",
        options: ["Kupffer cell", "Hepatocyte", "Stellate (Ito) cell", "Cholangiocyte"],
        correct: 1,
        explanation:
          "Hepatocytes are the workhorses: synthesis of plasma proteins, gluconeogenesis, bile production, and cytochrome P450 detoxification.",
      },
      ru: {
        prompt: "Какая клетка печени выполняет большинство метаболических и детоксикационных функций?",
        options: ["Клетки Купфера", "Гепатоциты", "Звёздчатые клетки (Ито)", "Холангиоциты"],
        correct: 1,
        explanation:
          "Гепатоциты — главные «работники» печени: синтез белков плазмы, глюконеогенез, продукция желчи и детоксикация через цитохром P450.",
      },
    },
    {
      en: {
        prompt: "Approximately what share of cardiac output passes through the liver?",
        options: ["About 5%", "About 25–30%", "About 60%", "About 2%"],
        correct: 1,
        explanation:
          "Hepatic blood flow is about 1.5 L/min (~25–30% of cardiac output), supplied ~75% by the portal vein and ~25% by the hepatic artery.",
      },
      ru: {
        prompt: "Какая примерно доля сердечного выброса проходит через печень?",
        options: ["Около 5%", "Около 25–30%", "Около 60%", "Около 2%"],
        correct: 1,
        explanation:
          "Печёночный кровоток составляет около 1,5 л/мин (~25–30% сердечного выброса): ~75% даёт воротная вена, ~25% — печёночная артерия.",
      },
    },
  ],
  kidneys: [
    {
      en: {
        prompt: "What is the functional unit of the kidney?",
        options: ["Nephron", "Neuron", "Acinus", "Villus"],
        correct: 0,
        explanation:
          "Each kidney contains about 1 million nephrons — each a glomerulus plus a tubule — that filter blood and modify the filtrate into urine.",
      },
      ru: {
        prompt: "Что является функциональной единицей почки?",
        options: ["Нефрон", "Нейрон", "Ацинус", "Ворсинка"],
        correct: 0,
        explanation:
          "В каждой почке около миллиона нефронов — каждый состоит из клубочка и канальца — которые фильтруют кровь и превращают фильтрат в мочу.",
      },
    },
    {
      en: {
        prompt: "Approximately how much fluid do both kidneys filter per day?",
        options: ["1.5 litres", "18 litres", "180 litres", "1,800 litres"],
        correct: 2,
        explanation:
          "Glomerular filtration rate is ~125 mL/min per kidney pair, i.e. about 180 litres of primary filtrate per day — of which 99% is reabsorbed.",
      },
      ru: {
        prompt: "Сколько жидкости обе почки фильтруют за сутки?",
        options: ["1,5 литра", "18 литров", "180 литров", "1 800 литров"],
        correct: 2,
        explanation:
          "Скорость клубочковой фильтрации — около 125 мл/мин на пару почек, то есть примерно 180 литров первичного фильтрата в сутки, из которых 99% реабсорбируется.",
      },
    },
    {
      en: {
        prompt: "Which hormone produced by the kidneys stimulates red blood cell production?",
        options: ["Aldosterone", "Erythropoietin", "Renin", "Antidiuretic hormone"],
        correct: 1,
        explanation:
          "Peritubular fibroblasts release erythropoietin in response to hypoxia; it drives erythropoiesis in the bone marrow. Chronic renal failure causes anaemia.",
      },
      ru: {
        prompt: "Какой гормон, вырабатываемый почками, стимулирует образование эритроцитов?",
        options: ["Альдостерон", "Эритропоэтин", "Ренин", "Антидиуретический гормон"],
        correct: 1,
        explanation:
          "При гипоксии клетки вокруг канальцев выделяют эритропоэтин, который стимулирует эритропоэз в костном мозге. При хронической почечной недостаточности развивается анемия.",
      },
    },
    {
      en: {
        prompt: "Where does the bulk of water, glucose and amino acid reabsorption occur?",
        options: ["Distal tubule", "Proximal tubule", "Collecting duct", "Loop of Henle"],
        correct: 1,
        explanation:
          "The proximal tubule reabsorbs ~65–70% of filtered sodium and water and virtually all filtered glucose and amino acids via secondary active transport.",
      },
      ru: {
        prompt: "Где происходит основная реабсорбция воды, глюкозы и аминокислот?",
        options: ["Дистальный каналец", "Проксимальный каналец", "Собирательная трубочка", "Петля Генле"],
        correct: 1,
        explanation:
          "Проксимальный каналец реабсорбирует 65–70% натрия и воды и практически всю глюкозу и аминокислоты за счёт вторичного активного транспорта.",
      },
    },
    {
      en: {
        prompt: "Which of these is normally absent from the glomerular filtrate?",
        options: ["Sodium", "Glucose", "Red blood cells and plasma proteins", "Urea"],
        correct: 2,
        explanation:
          "The glomerular filtration barrier (fenestrated endothelium, basement membrane, podocyte slits) blocks cells and large proteins, while small solutes pass freely.",
      },
      ru: {
        prompt: "Что в норме отсутствует в клубочковом фильтрате?",
        options: ["Натрий", "Глюкоза", "Эритроциты и белки плазмы", "Мочевина"],
        correct: 2,
        explanation:
          "Клубочковый фильтрационный барьер (фенестрированный эндотелий, базальная мембрана, щели подоцитов) задерживает клетки и крупные белки, а мелкие вещества проходят свободно.",
      },
    },
  ],
  eyeball: [
    {
      en: {
        prompt: "Which structure focuses light by changing its shape?",
        options: ["Cornea", "Lens", "Iris", "Sclera"],
        correct: 1,
        explanation:
          "The crystalline lens changes curvature (accommodation) to focus near and distant objects; the cornea provides most of the static refractive power.",
      },
      ru: {
        prompt: "Какая структура фокусирует свет, меняя свою форму?",
        options: ["Роговица", "Хрусталик", "Радужка", "Склера"],
        correct: 1,
        explanation:
          "Хрусталик меняет кривизну (аккомодация), чтобы фокусировать близкие и дальние объекты; основную статическую преломляющую силу даёт роговица.",
      },
    },
    {
      en: {
        prompt: "Which photoreceptors enable colour vision?",
        options: ["Rods", "Cones", "Ganglion cells", "Bipolar cells"],
        correct: 1,
        explanation:
          "Three types of cones (S, M, L) are sensitive to short, medium and long wavelengths; rods handle vision in dim light and contain rhodopsin.",
      },
      ru: {
        prompt: "Какие фоторецепторы обеспечивают цветовое зрение?",
        options: ["Палочки", "Колбочки", "Ганглиозные клетки", "Биполярные клетки"],
        correct: 1,
        explanation:
          "Три типа колбочек (S, M, L) чувствительны к коротким, средним и длинным волнам; палочки отвечают за зрение при слабом освещении и содержат родопсин.",
      },
    },
    {
      en: {
        prompt: "Which condition results from chronically elevated intraocular pressure?",
        options: ["Cataract", "Glaucoma", "Strabismus", "Conjunctivitis"],
        correct: 1,
        explanation:
          "Glaucoma damages the optic nerve, usually through raised intraocular pressure from impaired aqueous humour drainage; it is a leading cause of irreversible blindness.",
      },
      ru: {
        prompt: "Какое заболевание развивается при хронически повышенном внутриглазном давлении?",
        options: ["Катаракта", "Глаукома", "Косоглазие", "Конъюнктивит"],
        correct: 1,
        explanation:
          "Глаукома повреждает зрительный нерв, обычно из-за повышения внутриглазного давления при нарушении оттока водянистой влаги; это ведущая причина необратимой слепоты.",
      },
    },
    {
      en: {
        prompt: "Where does light undergo its first refraction on entering the eye?",
        options: ["Lens", "Cornea", "Vitreous body", "Aqueous humour"],
        correct: 1,
        explanation:
          "The air–cornea interface provides the largest refractive step (~40 dioptres); the lens adds the remaining ~20 dioptres and adjusts for focusing.",
      },
      ru: {
        prompt: "Где свет впервые преломляется при входе в глаз?",
        options: ["Хрусталик", "Роговица", "Стекловидное тело", "Водянистая влага"],
        correct: 1,
        explanation:
          "Граница «воздух–роговица» даёт наибольшее преломление (около 40 дптр); хрусталик добавляет ещё около 20 дптр и обеспечивает наводку на фокус.",
      },
    },
    {
      en: {
        prompt: "The blind spot (optic disc) is the point where which structure exits the eye?",
        options: ["Choroid", "Optic nerve", "Ciliary body", "Lacrimal gland"],
        correct: 1,
        explanation:
          "The optic disc is where the optic nerve and retinal vessels leave the eye; it has no photoreceptors, which is why it appears as a blind spot.",
      },
      ru: {
        prompt: "Слепое пятно (диск зрительного нерва) — это место, где глаз покидает…",
        options: ["Сосудистая оболочка", "Зрительный нерв", "Цилиарное тело", "Слёзная железа"],
        correct: 1,
        explanation:
          "В диске зрительного нерва глаз покидают зрительный нерв и сосуды сетчатки; там нет фоторецепторов, поэтому он воспринимается как слепое пятно.",
      },
    },
  ],
  intestine: [
    {
      en: {
        prompt: "Which segment is the major site of nutrient absorption?",
        options: ["Stomach", "Small intestine", "Colon", "Rectum"],
        correct: 1,
        explanation:
          "The small intestine (~6 m) absorbs most nutrients: iron, calcium and folate in the duodenum, most carbohydrates, proteins and fats in the jejunum and ileum.",
      },
      ru: {
        prompt: "Какой отдел является главным местом всасывания питательных веществ?",
        options: ["Желудок", "Тонкая кишка", "Ободочная кишка", "Прямая кишка"],
        correct: 1,
        explanation:
          "Тонкая кишка (около 6 м) всасывает большинство питательных веществ: железо, кальций и фолаты — в двенадцатиперстной, основную массу углеводов, белков и жиров — в тощей и подвздошной.",
      },
    },
    {
      en: {
        prompt: "Which structures amplify the absorptive surface of the small intestine?",
        options: ["Alveoli", "Villi and microvilli", "Taeniae coli", "Plicae of the colon"],
        correct: 1,
        explanation:
          "Circular folds, villi and microvilli increase the small-intestine surface to about 250–300 m² — roughly the size of a tennis court.",
      },
      ru: {
        prompt: "Какие структуры увеличивают всасывающую поверхность тонкой кишки?",
        options: ["Альвеолы", "Ворсинки и микроворсинки", "Ленты ободочной кишки", "Складки ободочной кишки"],
        correct: 1,
        explanation:
          "Циркулярные складки, ворсинки и микроворсинки увеличивают поверхность тонкой кишки примерно до 250–300 м² — как теннисный корт.",
      },
    },
    {
      en: {
        prompt: "What is absorbed mainly in the colon?",
        options: ["Glucose", "Water and electrolytes", "Amino acids", "Fatty acids"],
        correct: 1,
        explanation:
          "The colon reabsorbs ~90% of the remaining water and electrolytes (mainly sodium), converting the chyme into formed stool.",
      },
      ru: {
        prompt: "Что всасывается преимущественно в ободочной кишке?",
        options: ["Глюкоза", "Вода и электролиты", "Аминокислоты", "Жирные кислоты"],
        correct: 1,
        explanation:
          "Ободочная кишка реабсорбирует около 90% оставшейся воды и электролитов (прежде всего натрия), превращая химус в оформленный кал.",
      },
    },
    {
      en: {
        prompt: "Which nerve provides the main parasympathetic supply to most of the gut?",
        options: ["Vagus nerve", "Phrenic nerve", "Glossopharyngeal nerve", "Hypoglossal nerve"],
        correct: 0,
        explanation:
          "The vagus (CN X) supplies parasympathetic fibres to the foregut and midgut, promoting motility and secretion; the pelvic splanchnics serve the hindgut.",
      },
      ru: {
        prompt: "Какой нерв даёт основную парасимпатическую иннервацию большей части кишечника?",
        options: ["Блуждающий нерв", "Диафрагмальный нерв", "Языкоглоточный нерв", "Подъязычный нерв"],
        correct: 0,
        explanation:
          "Блуждающий нерв (X пара ЧН) иннервирует переднюю и среднюю кишку, усиливая моторику и секрецию; заднюю кишку обслуживают тазовые внутренностные нервы.",
      },
    },
    {
      en: {
        prompt: "Which disease is an autoimmune reaction to gluten?",
        options: ["Crohn's disease", "Celiac disease", "Irritable bowel syndrome", "Diverticulitis"],
        correct: 1,
        explanation:
          "Celiac disease is an immune reaction to gluten causing villous atrophy and malabsorption; a strict gluten-free diet restores the mucosa.",
      },
      ru: {
        prompt: "Какое заболевание представляет собой аутоиммунную реакцию на глютен?",
        options: ["Болезнь Крона", "Целиакия", "Синдром раздражённого кишечника", "Дивертикулит"],
        correct: 1,
        explanation:
          "Целиакия — иммунная реакция на глютен с атрофией ворсинок и нарушением всасывания; строгая безглютеновая диета восстанавливает слизистую.",
      },
    },
  ],
  pancreas: [
    {
      en: {
        prompt: "Which cells produce insulin?",
        options: ["Acinar cells", "Beta cells of the islets", "Alpha cells", "Ductal cells"],
        correct: 1,
        explanation:
          "Insulin is secreted by β-cells of the islets of Langerhans; α-cells secrete glucagon, δ-cells somatostatin, PP-cells pancreatic polypeptide.",
      },
      ru: {
        prompt: "Какие клетки вырабатывают инсулин?",
        options: ["Ацинарные клетки", "Бета-клетки островков", "Альфа-клетки", "Протоковые клетки"],
        correct: 1,
        explanation:
          "Инсулин секретируют β-клетки островков Лангерганса; α-клетки выделяют глюкагон, δ-клетки — соматостатин, PP-клетки — панкреатический полипептид.",
      },
    },
    {
      en: {
        prompt: "The pancreatic duct joins which structure before opening into the duodenum?",
        options: ["Cystic duct", "Common bile duct", "Hepatic vein", "Portal vein"],
        correct: 1,
        explanation:
          "The main pancreatic duct and common bile duct unite at the hepatopancreatic ampulla (of Vater), which opens at the major duodenal papilla.",
      },
      ru: {
        prompt: "С каким протоком соединяется главный панкреатический проток перед впадением в двенадцатиперстную кишку?",
        options: ["Пузырный проток", "Общий жёлчный проток", "Печёночная вена", "Воротная вена"],
        correct: 1,
        explanation:
          "Главный панкреатический проток и общий жёлчный проток сливаются в печёночно-поджелудочную ампулу (Фатера), открывающуюся на большом дуоденальном сосочке.",
      },
    },
    {
      en: {
        prompt: "Which hormone opposes insulin by raising blood glucose?",
        options: ["Glucagon", "Cortisol", "Aldosterone", "Somatostatin"],
        correct: 0,
        explanation:
          "Glucagon from α-cells raises blood glucose by promoting glycogenolysis and gluconeogenesis in the liver — the counterbalance to insulin.",
      },
      ru: {
        prompt: "Какой гормон противодействует инсулину, повышая уровень глюкозы в крови?",
        options: ["Глюкагон", "Кортизол", "Альдостерон", "Соматостатин"],
        correct: 0,
        explanation:
          "Глюкагон α-клеток повышает уровень глюкозы, стимулируя гликогенолиз и глюконеогенез в печени — он противовес инсулину.",
      },
    },
    {
      en: {
        prompt: "What is the exocrine product of the pancreas?",
        options: ["Insulin", "Digestive enzymes and bicarbonate", "Bile", "Gastric acid"],
        correct: 1,
        explanation:
          "Acinar cells secrete amylase, lipase and proteases; ductal cells secrete alkaline bicarbonate to neutralise gastric acid in the duodenum.",
      },
      ru: {
        prompt: "Что является экзокринным продуктом поджелудочной железы?",
        options: ["Инсулин", "Пищеварительные ферменты и бикарбонат", "Желчь", "Желудочный сок"],
        correct: 1,
        explanation:
          "Ацинарные клетки секретируют амилазу, липазу и протеазы; клетки протоков выделяют щелочной бикарбонат, нейтрализующий желудочную кислоту в двенадцатиперстной кишке.",
      },
    },
    {
      en: {
        prompt: "Where is the pancreas located?",
        options: ["Behind the stomach, retroperitoneally", "In the thoracic cavity", "In the lesser pelvis", "In the neck"],
        correct: 0,
        explanation:
          "The pancreas lies retroperitoneally on the posterior abdominal wall, behind the stomach, with its head cradled by the duodenum and its tail reaching the spleen.",
      },
      ru: {
        prompt: "Где расположена поджелудочная железа?",
        options: ["Позади желудка, забрюшинно", "В грудной полости", "В малом тазу", "В области шеи"],
        correct: 0,
        explanation:
          "Поджелудочная железа лежит забрюшинно на задней брюшной стенке, позади желудка; её головка охвачена двенадцатиперстной кишкой, а хвост достигает селезёнки.",
      },
    },
  ],
  skin: [
    {
      en: {
        prompt: "Which epidermal layer continuously renews by cell division?",
        options: ["Stratum corneum", "Stratum basale", "Stratum lucidum", "Dermis"],
        correct: 1,
        explanation:
          "Keratinocyte stem cells divide in the stratum basale; daughter cells migrate upwards, keratinise, and are shed from the stratum corneum after ~4 weeks.",
      },
      ru: {
        prompt: "Какой слой эпидермиса постоянно обновляется за счёт деления клеток?",
        options: ["Роговой слой", "Базальный слой", "Блестящий слой", "Дерма"],
        correct: 1,
        explanation:
          "Стволовые кератиноциты делятся в базальном слое; дочерние клетки мигрируют вверх, ороговевают и слущиваются с рогового слоя примерно через 4 недели.",
      },
    },
    {
      en: {
        prompt: "Which cells produce the pigment melanin?",
        options: ["Keratinocytes", "Melanocytes", "Langerhans cells", "Merkel cells"],
        correct: 1,
        explanation:
          "Melanocytes in the stratum basale transfer melanin to keratinocytes via dendrites; melanin absorbs UV radiation and protects DNA.",
      },
      ru: {
        prompt: "Какие клетки вырабатывают пигмент меланин?",
        options: ["Кератиноциты", "Меланоциты", "Клетки Лангерганса", "Клетки Меркеля"],
        correct: 1,
        explanation:
          "Меланоциты базального слоя передают меланин кератиноцитам через отростки; меланин поглощает УФ-излучение и защищает ДНК.",
      },
    },
    {
      en: {
        prompt: "Which glands produce sweat?",
        options: ["Sebaceous glands", "Eccrine and apocrine glands", "Mammary glands", "Lacrimal glands"],
        correct: 1,
        explanation:
          "Eccrine glands (millions, over most of the body) produce watery sweat for thermoregulation; apocrine glands open into hair follicles in the axillae and groin.",
      },
      ru: {
        prompt: "Какие железы вырабатывают пот?",
        options: ["Сальные железы", "Эккриновые и апокриновые железы", "Молочные железы", "Слёзные железы"],
        correct: 1,
        explanation:
          "Эккриновые железы (их миллионы, по всему телу) выделяют водянистый пот для терморегуляции; апокриновые открываются в волосяные фолликулы в подмышечных впадинах и паху.",
      },
    },
    {
      en: {
        prompt: "Which structure is found in the dermis but not in the epidermis?",
        options: ["Blood vessels", "Keratinocytes", "Melanocytes", "Corneocytes"],
        correct: 0,
        explanation:
          "The epidermis is avascular — it is nourished by diffusion from the dermal capillary plexus; blood vessels, nerve endings, glands and follicles live in the dermis.",
      },
      ru: {
        prompt: "Какая структура есть в дерме, но отсутствует в эпидермисе?",
        options: ["Кровеносные сосуды", "Кератиноциты", "Меланоциты", "Корнеоциты"],
        correct: 0,
        explanation:
          "Эпидермис бессосудистый — он питается диффузией из капиллярного сплетения дермы; сосуды, нервные окончания, железы и фолликулы находятся в дерме.",
      },
    },
    {
      en: {
        prompt: "Which condition is a malignant tumour of melanocytes?",
        options: ["Basal cell carcinoma", "Melanoma", "Psoriasis", "Eczema"],
        correct: 1,
        explanation:
          "Melanoma arises from melanocytes and metastasises early; the ABCDE rule (asymmetry, border, colour, diameter, evolution) helps detect it.",
      },
      ru: {
        prompt: "Какое заболевание является злокачественной опухолью меланоцитов?",
        options: ["Базальноклеточный рак", "Меланома", "Псориаз", "Экзема"],
        correct: 1,
        explanation:
          "Меланома возникает из меланоцитов и рано метастазирует; для её выявления используют правило ABCDE (асимметрия, границы, цвет, диаметр, динамика).",
      },
    },
  ],
};

export const QUIZ_QUESTIONS_PER_ORGAN = 5;
