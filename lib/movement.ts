export type Language = "cs" | "en";
export const activities = ["strength", "walk", "stretch"] as const;
export type Activity = typeof activities[number] | "measure";
type Copy = { cs: string; en: string };
export type Field = {
  id: string;
  label: Copy;
  unit: string;
  hint?: Copy;
  target?: number;
  max?: number;
};

type Plan = {
  name: Copy;
  subtitle: Copy;
  source?: string;
  fields: Field[];
};

export const plans: Record<Activity, Plan> = {
  strength: {
    name: { cs: "Síla doma", en: "Home strength" },
    subtitle: { cs: "Židle, zeď a dvě lahve", en: "Chair, wall and two bottles" },
    source: "strength-exercises",
    fields: [
      {
        id: "stand", label: { cs: "Vstávání ze židle", en: "Sit to stand" }, target: 5, unit: "×",
        hint: {
          cs: "Sedni si na kraj stabilní židle bez koleček. Chodidla nech na zemi, lehce se předkloň, postav se a pomalu se posaď.",
          en: "Sit near the front of a stable chair without wheels. Keep your feet flat, lean forward slightly, stand up and sit back down slowly.",
        },
      },
      {
        id: "push", label: { cs: "Kliky o zeď", en: "Wall push-ups" }, target: 5, unit: "×",
        hint: {
          cs: "Dlaně opři o zeď ve výšce hrudníku. Drž tělo rovně, pokrč lokty podél těla a pomalu se odtlač zpět.",
          en: "Place your palms on the wall at chest height. Keep your body straight, bend your elbows close to your sides and slowly push back.",
        },
      },
      {
        id: "raise", label: { cs: "Výpony na špičky", en: "Calf raises" }, target: 5, unit: "×",
        hint: {
          cs: "Přidrž se opěradla pevné židle. Pomalu zvedni obě paty a stejně pomalu je vrať na zem.",
          en: "Hold the back of a sturdy chair. Slowly lift both heels, then lower them with control.",
        },
      },
      {
        id: "curl", label: { cs: "Bicepsové zdvihy", en: "Biceps curls" }, target: 5, unit: "×",
        hint: {
          cs: "Vezmi do každé ruky lehkou činku nebo malou lahev vody. Lokty nech u těla, zvedni ruce k ramenům a pomalu je spusť.",
          en: "Hold a light dumbbell or small water bottle in each hand. Keep elbows at your sides, curl toward your shoulders and lower slowly.",
        },
      },
    ],
  },
  walk: {
    name: { cs: "Svižná chůze", en: "Brisk walking" },
    subtitle: { cs: "15 minut venku", en: "15 minutes outdoors" },
    source: "walking-for-health",
    fields: [
      {
        id: "warm", label: { cs: "Rozchození", en: "Warm-up" }, target: 3, unit: "min",
        hint: { cs: "Začni volným krokem na rovině. Uvolni ramena a nech ruce přirozeně pracovat.", en: "Start at an easy pace on flat ground. Relax your shoulders and swing your arms naturally." },
      },
      {
        id: "brisk", label: { cs: "Svižné tempo", en: "Brisk pace" }, target: 10, unit: "min",
        hint: { cs: "Zrychli tak, abys zvládl mluvit, ale zpívat už ne. Klidně střídej svižné úseky s pomalejšími.", en: "Aim for a pace where you can talk but not sing. Alternate brisk and easy stretches as needed." },
      },
      {
        id: "cool", label: { cs: "Zvolnění", en: "Cool-down" }, target: 2, unit: "min",
        hint: { cs: "Závěr trasy dojdi pomalu a nech dech postupně zklidnit.", en: "Slow down for the last part of the walk and let your breathing settle." },
      },
    ],
  },
  stretch: {
    name: { cs: "Protažení", en: "Stretching" },
    subtitle: { cs: "Krk, trup a lýtka", en: "Neck, torso and calves" },
    source: "flexibility-exercises",
    fields: [
      {
        id: "neck", label: { cs: "Otáčení hlavy", en: "Neck rotations" }, target: 3, unit: "×",
        hint: { cs: "Vsedě s rovnými zády otoč hlavu pohodlně doleva. Po 5 sekundách se vrať a vystřídej strany.", en: "Sit tall, turn your head gently to the left, hold for 5 seconds and return to centre. Switch sides." },
      },
      {
        id: "side", label: { cs: "Úklony do stran", en: "Side bends" }, target: 3, unit: "×",
        hint: { cs: "Ve stoje posuň ruku po vnější straně stehna kousek dolů. Po 2 sekundách se narovnej a zopakuj na druhou stranu.", en: "Stand and slide one hand a little way down the outside of your thigh. Hold for 2 seconds, straighten up and switch sides." },
      },
      {
        id: "calf", label: { cs: "Protažení lýtek", en: "Calf stretch" }, target: 3, unit: "×",
        hint: { cs: "Opři se o zeď a jednou nohou ustup. Přední koleno pokrč, zadní patu nech na zemi. Vydrž pár sekund a vystřídej nohy.", en: "Lean against a wall and step one foot back. Bend your front knee, keeping the back heel down. Hold briefly and switch legs." },
      },
    ],
  },
  measure: {
    name: { cs: "Měření a regenerace", en: "Measurements and recovery" },
    subtitle: { cs: "Tělo a spánek", en: "Body and sleep" },
    fields: [
      { id: "weight", label: { cs: "Váha", en: "Weight" }, unit: "kg" },
      { id: "waist", label: { cs: "Obvod pasu", en: "Waist" }, unit: "cm" },
      { id: "chest", label: { cs: "Obvod hrudníku", en: "Chest" }, unit: "cm" },
      { id: "height", label: { cs: "Výška", en: "Height" }, unit: "cm" },
      { id: "sleep", label: { cs: "Spánek", en: "Sleep" }, unit: "h", max: 24 },
      { id: "energy", label: { cs: "Energie", en: "Energy" }, unit: "/ 5", max: 5 },
    ],
  },
};
