// 1. Array ichidagi eng katta sonni toping

let numbers = [3, 7, 2, 9, 5];

let max = numbers[0];

for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}

console.log(max);
//==============================================
// 2. Array ichidagi eng kichik sonni toping
let arr = [3, 7, 2, 9, 5];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] < min) {
    min = arr[i];
  }
}
console.log(min);
//==============================================

// 3. Array ichidagi barcha juft sonlarni alohida arrayga ajrating.
let even = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    even.push(arr[i]);
  }
}
console.log(even);
//==============================================

// 4. Array ichidagi barcha toq sonlarni alohida arrayga ajrating.
let odd = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 !== 0) {
    odd.push(arr[i]);
  }
}
console.log(odd);
//==============================================

// 5. Array ichidagi musbat sonlarni alohida arrayga ajrating.
let positive = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 0) {
    positive.push(arr[i]);
  }
}
console.log(positive);
//==============================================

// 6. Array ichidagi manfiy sonlarni alohida arrayga ajrating.
let negative = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] < 0) {
    negative.push(arr[i]);
  }
}
console.log(negative);
//==============================================

// 7. Array ichidagi sonlar yig‘indisini toping.
let sum = 0;
for (let i = 0; i < arr.length; i++) {
  sum += arr[i];
}
console.log(sum);
//==============================================

// 8. Array ichidagi sonlar o‘rtachasini hisoblang.
let avg = sum / arr.length;
console.log(avg);
//==============================================

// 9. Array ichida nechta juft son borligini toping.
let evenCount = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    evenCount++;
  }
}
console.log(evenCount);
//==============================================

// 10. Array ichida nechta toq son borligini toping.
let oddCount = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 !== 0) {
    oddCount++;
  }
}
console.log(oddCount);
//==============================================

// 11. Array ichida nechta musbat son borligini toping.
let posCount = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 0) {
    posCount++;
  }
}
console.log(posCount);
//==============================================

// 12. Array ichida nechta manfiy son borligini toping.
let negCount = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] < 0) {
    negCount++;
  }
}
console.log(negCount);
//==============================================

// 13. Array ichidagi barcha stringlarni katta harfga o‘tkazing.
let strArr = ["hello", "world"];
let upper = [];
for (let i = 0; i < strArr.length; i++) {
  upper.push(strArr[i].toUpperCase());
}
console.log(upper);
//==============================================

// 14. Array ichidagi barcha stringlarni kichik harfga o‘tkazing.
let lower = [];
for (let i = 0; i < strArr.length; i++) {
  lower.push(strArr[i].toLowerCase());
}
console.log(lower);
//==============================================

// 15. Array ichidagi har bir stringni teskari qilib qaytaring.
let reversed = [];
for (let i = 0; i < strArr.length; i++) {
  reversed.push(strArr[i].split("").reverse().join(""));
}
console.log(reversed);
//==============================================

// 16. Array ichidagi stringlar uzunligini alohida arrayga joylang.
let lengths = [];
for (let i = 0; i < strArr.length; i++) {
  lengths.push(strArr[i].length);
}
console.log(lengths);
//==============================================

// 17. Array ichidagi eng uzun stringni toping.
let longest = strArr[0];
for (let i = 1; i < strArr.length; i++) {
  if (strArr[i].length > longest.length) {
    longest = strArr[i];
  }
}
console.log(longest);
//==============================================

// 18. Array ichidagi eng qisqa stringni toping.
let shortest = strArr[0];
for (let i = 1; i < strArr.length; i++) {
  if (strArr[i].length < shortest.length) {
    shortest = strArr[i];
  }
}
console.log(shortest);
//==============================================

// 19. Array ichidagi 5 dan katta sonlarni alohida arrayga ajrating.
let greater5 = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 5) {
    greater5.push(arr[i]);
  }
}
console.log(greater5);
//==============================================

// 20. Array ichidagi 3 ga bo‘linadigan sonlarni alohida arrayga ajrating.
let div3 = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 3 === 0) {
    div3.push(arr[i]);
  }
}
console.log(div3);
//==============================================

// 21. Array ichidagi takrorlanadigan elementlarni toping.
let duplicates = [];
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
      duplicates.push(arr[i]);
    }
  }
}
console.log(duplicates);
//==============================================

// 22. Array ichidagi noyob elementlarni toping.
let unique = [];
for (let i = 0; i < arr.length; i++) {
  if (arr.indexOf(arr[i]) === arr.lastIndexOf(arr[i])) {
    unique.push(arr[i]);
  }
}
console.log(unique);
//==============================================

// 23. Array ichidagi barcha elementlarni teskari tartibda yangi arrayga joylang.
let reversedArr = [];
for (let i = arr.length - 1; i >= 0; i--) {
  reversedArr.push(arr[i]);
}
console.log(reversedArr);
//==============================================

// 24. Array ichidagi stringlardan faqat 'a' harfi borlarini ajratib oling.
let hasA = [];
for (let i = 0; i < strArr.length; i++) {
  if (strArr[i].includes("a")) {
    hasA.push(strArr[i]);
  }
}
console.log(hasA);
//==============================================

// 25. Array ichidagi stringlarning bosh harfini katta qilib qaytaring.
let capitalized = [];
for (let i = 0; i < strArr.length; i++) {
  capitalized.push(strArr[i][0].toUpperCase() + strArr[i].slice(1));
}
console.log(capitalized);

