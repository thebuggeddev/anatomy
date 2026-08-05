import type { OrganId } from "../anatomy-data";

/**
 * Per-organ function animations. The 3D viewer plays these procedurally (no
 * animation clips required): a heartbeat, a breathing cycle, peristalsis etc.
 * The label/description pair is shown in the viewer chip while the model is
 * animating and is fully bilingual.
 */
export type BilingualAnimation = {
  en: { label: string; desc: string };
  ru: { label: string; desc: string };
};

export const functionAnimations: Record<OrganId, BilingualAnimation> = {
  heart: {
    en: {
      label: "Cardiac cycle",
      desc: "A pulse follows each heartbeat: the atria fill, the ventricles contract from the apex, then the muscle relaxes before the next beat.",
    },
    ru: {
      label: "Сердечный цикл",
      desc: "Пульс повторяет каждый удар: предсердия наполняются, желудочки сокращаются от верхушки, затем мышца расслабляется до следующего сокращения.",
    },
  },
  lungs: {
    en: {
      label: "Breathing cycle",
      desc: "The lungs expand as the diaphragm descends and recoil as it rises — a full cycle about every four seconds.",
    },
    ru: {
      label: "Дыхательный цикл",
      desc: "Лёгкие расширяются, когда диафрагма опускается, и спадаются при её подъёме — полный цикл примерно раз в четыре секунды.",
    },
  },
  brain: {
    en: {
      label: "Neural rhythms",
      desc: "The brain's surface pulses with the blood that supplies its ~86 billion neurons.",
    },
    ru: {
      label: "Нейронные ритмы",
      desc: "Поверхность мозга пульсирует в такт крови, питающей его ~86 миллиардов нейронов.",
    },
  },
  liver: {
    en: {
      label: "Metabolic pulse",
      desc: "Blood flows through the sinusoids continuously; the subtle pulse mirrors hepatic blood flow.",
    },
    ru: {
      label: "Метаболический пульс",
      desc: "Кровь непрерывно течёт по синусоидам; лёгкая пульсация отражает печёночный кровоток.",
    },
  },
  kidneys: {
    en: {
      label: "Filtration rhythm",
      desc: "A gentle pulse as about 1.25 litres of blood pass through the kidneys every minute.",
    },
    ru: {
      label: "Ритм фильтрации",
      desc: "Лёгкая пульсация в такт примерно 1,25 литра крови, проходящим через почки каждую минуту.",
    },
  },
  eyeball: {
    en: {
      label: "Scanning motion",
      desc: "The eye makes small scanning movements (saccades) even when you think you are holding still.",
    },
    ru: {
      label: "Сканирующее движение",
      desc: "Глаз совершает мелкие сканирующие движения (саккады), даже когда вам кажется, что вы смотрите неподвижно.",
    },
  },
  intestine: {
    en: {
      label: "Peristalsis",
      desc: "Segmentation and peristaltic waves mix and propel the contents along the digestive tube.",
    },
    ru: {
      label: "Перистальтика",
      desc: "Сегментация и перистальтические волны перемешивают и продвигают содержимое по пищеварительной трубке.",
    },
  },
  pancreas: {
    en: {
      label: "Glandular rhythm",
      desc: "Enzymes are released in waves; the gentle motion mirrors secretion.",
    },
    ru: {
      label: "Ритм железы",
      desc: "Ферменты выделяются волнами; мягкое движение отражает секрецию.",
    },
  },
  skin: {
    en: {
      label: "Renewal",
      desc: "The epidermis constantly sheds and renews — a quiet, continuous turnover.",
    },
    ru: {
      label: "Обновление",
      desc: "Эпидермис постоянно слущивается и обновляется — тихий непрерывный процесс.",
    },
  },
};
