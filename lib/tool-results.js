function normalizeText(value = "") {
  return value.trim().toLowerCase();
}

function buildSeed(value) {
  return Array.from(normalizeText(value)).reduce(
    (total, character, index) =>
      (total + character.charCodeAt(0) * (index + 11)) % 1000003,
    0,
  );
}

export function getTodayShareKey() {
  return new Date().toISOString().slice(0, 10);
}

export function getTextingResult(name, language, dateKey) {
  const people =
    language === "tr"
      ? ["Eski flört", "Beklenmedik biri", "Yakından takip eden biri", "En yakın arkadaşın", "Sessiz hayran"]
      : ["An old crush", "Someone unexpected", "A close watcher", "Your best friend", "A quiet admirer"];

  const moods =
    language === "tr"
      ? [
          "Merakla nabzını yoklayacak.",
          "Aniden sohbet başlatacak.",
          "Sana özlem dolu bir mesaj bırakacak.",
          "Gününü hareketlendirecek bir soru soracak.",
          "Küçük ama dikkat çekici bir açılış yapacak.",
        ]
      : [
          "They will test the waters with curiosity.",
          "They will start a conversation out of nowhere.",
          "They will leave a message full of longing.",
          "They will ask something that shifts your day.",
          "They will open with a small but memorable line.",
        ];

  const seed = buildSeed(`${name}-${dateKey}`);

  return {
    title: people[seed % people.length],
    description: moods[seed % moods.length],
  };
}

export function getCompatibilityResult(firstName, secondName, language, dateKey) {
  const seed = buildSeed(`${firstName}-${secondName}-${dateKey}`);
  const score = 40 + (seed % 58);
  const verdicts =
    language === "tr"
      ? [
          "Aranızdaki çekim hafif ama merak uyandırıcı.",
          "İkiniz arasında doğal bir uyum akışı var.",
          "Enerjiniz dramatik ama unutulmaz bir bağ yaratıyor.",
          "Doğru zamanda ciddi bir yakınlaşma potansiyeli taşıyorsunuz.",
        ]
      : [
          "The chemistry feels light but intriguing.",
          "There is a natural flow between you two.",
          "Your energy is dramatic but memorable.",
          "With the right timing, this pairing has serious potential.",
        ];

  return {
    score,
    description: verdicts[seed % verdicts.length],
  };
}

export function getLuckyNumberResult(name, language, dateKey) {
  const seed = buildSeed(`${name}-${dateKey}`);
  const luckyNumber = 1 + (seed % 99);
  const notes =
    language === "tr"
      ? [
          "Bugün hızlı karar gerektiren bir anda şansını açabilir.",
          "Özellikle iletişim ve kısa buluşmalarda dikkat çekebilir.",
          "Küçük bir tesadüfü avantaja çevirmenize yardımcı olabilir.",
          "Maddi ya da duygusal bir konuda pozitif ivme verebilir.",
        ]
      : [
          "It may open luck around a fast decision today.",
          "It looks especially strong for chats and quick meetups.",
          "It can help turn a small coincidence into momentum.",
          "It carries a nice lift for emotional or financial energy.",
        ];

  return {
    number: luckyNumber,
    description: notes[seed % notes.length],
  };
}
