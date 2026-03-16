arr = ["apple","banana","car","dog"]

function countLetterInWords(arr , letter){
    return arr.filter(item=>item.includes(letter)).length;
}

console.log(countLetterInWords(arr, "a"));