import type { OrganId } from "../anatomy-data";

/**
 * Labeled histology for every organ: the tissue layers an introductory course
 * expects you to identify, each with a one-line description. Bilingual and
 * rendered in the lesson view as a labelled "tissue layers" list. The
 * descriptions describe real, verifiable structures (see sources in
 * `lessons.ts`); they are educational, not diagnostic.
 */
export type HistologyLayer = { name: string; detail: string };

export type BilingualHistology = {
  en: HistologyLayer[];
  ru: HistologyLayer[];
};

export const histology: Record<OrganId, BilingualHistology> = {
  heart: {
    en: [
      { name: "Epicardium", detail: "Visceral pericardium — a serous layer covering the heart; carries the coronary vessels and nerves." },
      { name: "Myocardium", detail: "Cardiac muscle, thickest in the left ventricle; cells are connected by intercalated discs." },
      { name: "Endocardium", detail: "Thin endothelial lining of the chambers and the heart valves." },
    ],
    ru: [
      { name: "Эпикард", detail: "Висцеральный листок перикарда — серозный слой, покрывающий сердце; несёт венечные сосуды и нервы." },
      { name: "Миокард", detail: "Сердечная мышца, толще всего в левом желудочке; клетки соединены вставочными дисками." },
      { name: "Эндокард", detail: "Тонкая эндотелиальная выстилка камер сердца и клапанов." },
    ],
  },
  brain: {
    en: [
      { name: "Cerebral cortex (grey matter)", detail: "2–4 mm of neuron cell bodies; the neocortex has six layers." },
      { name: "White matter", detail: "Myelinated axons connecting cortical regions with each other and with deeper centres." },
      { name: "Meninges", detail: "Dura mater, arachnoid mater and pia mater, with cerebrospinal fluid in the subarachnoid space." },
    ],
    ru: [
      { name: "Кора больших полушарий (серое вещество)", detail: "2–4 мм тел нейронов; неокортекс имеет шесть слоёв." },
      { name: "Белое вещество", detail: "Миелинизированные аксоны, соединяющие области коры между собой и с глубинными центрами." },
      { name: "Мозговые оболочки", detail: "Твёрдая, паутинная и мягкая оболочки; спинномозговая жидкость — в подпаутинном пространстве." },
    ],
  },
  lungs: {
    en: [
      { name: "Visceral pleura", detail: "Serous membrane that lets the lung glide against the chest wall during breathing." },
      { name: "Alveolar epithelium", detail: "Type I pneumocytes (thin, for gas exchange) and type II pneumocytes (produce surfactant)." },
      { name: "Alveolar–capillary membrane", detail: "Fused basement membranes, 0.5–1 µm thick — the site of oxygen and CO₂ diffusion." },
    ],
    ru: [
      { name: "Висцеральная плевра", detail: "Серозная оболочка, позволяющая лёгкому скользить относительно грудной стенки при дыхании." },
      { name: "Альвеолярный эпителий", detail: "Пневмоциты I типа (тонкие, для газообмена) и II типа (вырабатывают сурфактант)." },
      { name: "Альвеолярно-капиллярная мембрана", detail: "Сросшиеся базальные мембраны толщиной 0,5–1 мкм — место диффузии кислорода и CO₂." },
    ],
  },
  liver: {
    en: [
      { name: "Glisson's capsule", detail: "Fibrous connective-tissue capsule at the surface of the organ." },
      { name: "Hepatic lobules", detail: "Plates of hepatocytes radiating from a central vein; the functional unit of the liver." },
      { name: "Sinusoids", detail: "Fenestrated capillaries lined by endothelium and Kupffer cells (macrophages)." },
      { name: "Portal triads", detail: "At the lobule corners: a branch of the portal vein, the hepatic artery and a bile duct." },
    ],
    ru: [
      { name: "Капсула Глиссона", detail: "Фиброзная соединительнотканная капсула на поверхности органа." },
      { name: "Печёночные дольки", detail: "Пластинки гепатоцитов, расходящиеся от центральной вены; функциональная единица печени." },
      { name: "Синусоиды", detail: "Фенестрированные капилляры с эндотелием и клетками Купфера (макрофагами)." },
      { name: "Портальные триады", detail: "По углам дольки: ветвь воротной вены, печёночная артерия и жёлчный проток." },
    ],
  },
  kidneys: {
    en: [
      { name: "Fibrous capsule", detail: "Collagenous sheath surrounding the kidney." },
      { name: "Renal cortex", detail: "Contains the renal corpuscles (glomerulus + Bowman's capsule) and convoluted tubules." },
      { name: "Renal medulla", detail: "Loops of Henle and collecting ducts arranged into pyramids converging on the papillae." },
      { name: "Urothelium", detail: "Transitional epithelium lining the renal pelvis and ureter." },
    ],
    ru: [
      { name: "Фиброзная капсула", detail: "Коллагеновая оболочка, окружающая почку." },
      { name: "Корковое вещество", detail: "Содержит почечные тельца (клубочек + капсула Боумена) и извитые канальцы." },
      { name: "Мозговое вещество", detail: "Петли Генле и собирательные трубочки, образующие пирамиды, сходящиеся к сосочкам." },
      { name: "Переходный эпителий", detail: "Выстилает почечную лоханку и мочеточник." },
    ],
  },
  eyeball: {
    en: [
      { name: "Sclera and cornea", detail: "The outer fibrous coat; the cornea is avascular, transparent and highly innervated." },
      { name: "Choroid", detail: "Vascular layer between sclera and retina, supplying the outer retinal layers." },
      { name: "Retina", detail: "Ten layers: retinal pigment epithelium, photoreceptors (rods and cones), bipolar and ganglion cells." },
      { name: "Lens", detail: "Avascular biconvex body of lens fibres, suspended by zonular fibres from the ciliary body." },
    ],
    ru: [
      { name: "Склера и роговица", detail: "Наружная фиброзная оболочка; роговица бессосудистая, прозрачная и богато иннервирована." },
      { name: "Сосудистая оболочка", detail: "Сосудистый слой между склерой и сетчаткой, питающий наружные слои сетчатки." },
      { name: "Сетчатка", detail: "Десять слоёв: пигментный эпителий, фоторецепторы (палочки и колбочки), биполярные и ганглиозные клетки." },
      { name: "Хрусталик", detail: "Бессосудистое двояковыпуклое тело из хрусталиковых волокон, подвешенное на цинновых связках." },
    ],
  },
  intestine: {
    en: [
      { name: "Mucosa", detail: "Villi with enterocytes and goblet cells; crypts of Lieberkühn at their bases." },
      { name: "Submucosa", detail: "Connective tissue with blood vessels and the submucosal (Meissner) nerve plexus." },
      { name: "Muscularis externa", detail: "Inner circular and outer longitudinal smooth muscle layers with the myenteric (Auerbach) plexus." },
      { name: "Serosa", detail: "Visceral peritoneum covering the free surface of the gut." },
    ],
    ru: [
      { name: "Слизистая оболочка", detail: "Ворсинки с энтероцитами и бокаловидными клетками; крипты Либеркюна у их оснований." },
      { name: "Подслизистая основа", detail: "Соединительная ткань с сосудами и подслизистым (мейснеровским) нервным сплетением." },
      { name: "Мышечная оболочка", detail: "Внутренний циркулярный и наружный продольный слои гладких мышц с межмышечным (ауэрбаховским) сплетением." },
      { name: "Серозная оболочка", detail: "Висцеральная брюшина, покрывающая свободную поверхность кишки." },
    ],
  },
  pancreas: {
    en: [
      { name: "Acini", detail: "Pyramid-shaped cells secreting digestive enzymes, stored as zymogen granules." },
      { name: "Islets of Langerhans", detail: "Endocrine clusters: α-cells (glucagon), β-cells (insulin), δ-cells (somatostatin), PP-cells." },
      { name: "Ductal system", detail: "Intercalated and intralobular ducts merging into the main pancreatic duct." },
    ],
    ru: [
      { name: "Ацинусы", detail: "Пирамидальные клетки, секретирующие пищеварительные ферменты в виде зимогенных гранул." },
      { name: "Островки Лангерганса", detail: "Эндокринные скопления: α-клетки (глюкагон), β-клетки (инсулин), δ-клетки (соматостатин), PP-клетки." },
      { name: "Протоковая система", detail: "Вставочные и внутридольковые протоки, сливающиеся в главный панкреатический проток." },
    ],
  },
  skin: {
    en: [
      { name: "Epidermis", detail: "Stratified keratinising epithelium: stratum basale, spinosum, granulosum, lucidum, corneum." },
      { name: "Dermis", detail: "Papillary layer (capillaries, Meissner corpuscles) and reticular layer (collagen, elastin, glands, follicles)." },
      { name: "Hypodermis", detail: "Adipose tissue with Pacinian corpuscles; insulates and cushions." },
    ],
    ru: [
      { name: "Эпидермис", detail: "Многослойный ороговевающий эпителий: базальный, шиповатый, зернистый, блестящий и роговой слои." },
      { name: "Дерма", detail: "Сосочковый слой (капилляры, тельца Мейснера) и сетчатый слой (коллаген, эластин, железы, фолликулы)." },
      { name: "Гиподерма", detail: "Жировая ткань с тельцами Пачини; изолирует и смягчает." },
    ],
  },
};
