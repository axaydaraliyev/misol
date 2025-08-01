// 1-misol 
// let son = prompt("1 dan 999 gacha son kiriting:");
// son = parseInt(son);

// if (isNaN(son) || son < 1 || son > 999) {
//   console.log("Xatolik: 1-999 oralig'ida son kiriting.");
// } else {
//   let birlik = [
//     "",
//     "bir",
//     "ikki",
//     "uch",
//     "to'rt",
//     "besh",
//     "olti",
//     "yetti",
//     "sakkiz",
//     "to'qqiz",
//   ];
//   let onlar = [
//     "",
//     "o'n",
//     "yigirma",
//     "o'ttiz",
//     "qirq",
//     "ellik",
//     "oltmish",
//     "yetmish",
//     "sakson",
//     "to'qson",
//   ];
//   let yuzlar = [
//     "",
//     "bir yuz",
//     "ikki yuz",
//     "uch yuz",
//     "to'rt yuz",
//     "besh yuz",
//     "olti yuz",
//     "yetti yuz",
//     "sakkiz yuz",
//     "to'qqiz yuz",
//   ];

//   let yuz = Math.floor(son / 100);
//   let on = Math.floor((son % 100) / 10);
//   let bir = son % 10;

//   let natija = yuzlar[yuz] + " " + onlar[on] + " " + birlik[bir];
//   console.log(natija.trim());
// }

// 2-misol 
// while (true) {
//   const num = Math.trunc(Math.random() * 21) + 45;
//   const check = prompt("Sen shu sonni o'ylaganmisan?: " + num);
//   if (check === "y") {
//     break;
//   }
// }
// 3-misol 
let soz = prompt("So'z kiriting:");

for (let i = 0; i < soz.length; i++) {
  console.log(soz[i]);
}


