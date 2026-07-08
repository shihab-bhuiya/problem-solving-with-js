
const s = "banana";
let count = {};

for (let i = 0; i < s.length; i++) {
    let ch = s[i]
    if (count[ch] === undefined) {
        count[ch] = 1;
    }
    else {
        count[ch]++
    }
}
console.log(count);

// let count = {};

// for (let i = 0; i < s.length; i++) {
//     let ch = s[i];

//     if (count[ch] === undefined) {
//         count[ch] = 1;
//     } else {
//         count[ch]++;
//     }
// }

// console.log(count);