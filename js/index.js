// Напиши скрипт, який об'єднує всі елементи массива в один рядок. Елементів може бути довільна кількість. Нехай елементи массива в рядку будут розділені комою. join
const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = friends.join(",");
console.log(string);

// Працюємо з колекцією карток в trello. Метод splice()
const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];
let addedCard = cards.splice(5, 0, "Карточка-add");
console.log(cards);
// Видалити
const cardToRemove = "Карточка-3";
let index = cards.indexOf(cardToRemove);
let removedCard = cards.splice(index, 1);
console.log(cards);
//  Додати
const cardToInsert = "Карточка-6";
const lastIndex = cards.indexOf("Карточка-5");

if (lastIndex !== -1) {
  cards.splice(lastIndex + 1, 0, cardToInsert);
  console.log(cards);
}

// Оновлення
const inda = cards.indexOf("Карточка-4");

if (inda !== -1) {
  cards[inda] = "Карточка-Оновлена";
}
console.log(cards);