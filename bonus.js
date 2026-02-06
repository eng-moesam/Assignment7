/**
 * @param {string} s
 * @return {number}
 */
var romanint = function (s) {
    const rMap =
    {
        'I': 1, 'V': 5,'X': 10,'L': 50,
        'C': 100,'D': 500, 'M': 1000
    };

    let total = 0;

    for (let i = 0; i < s.length; i++) {
        let curVal = rMap[s[i]];
        let nexVal = rMap[s[i+1]];

        if (nexVal && curVal < nexVal) {
            total -= curVal;
        }
        else { total += curVal; }
    }

    return total;
};





console.log(romanint("III")); // 3 
console.log(romanint("LVIII")); // 58

console.log(romanint("MCMXCIV")); // 1994