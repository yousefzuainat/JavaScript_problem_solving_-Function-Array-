arr=[1,2,3,4,5,-6,-7]

function removeNegativeNumbers(arr){
    return arr.filter(item=>item>=0);
}

console.log(removeNegativeNumbers(arr));