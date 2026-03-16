arr2=[1,2,3,4,5,6,7,8,9,10];

function sumEvenNumbers2(arr2){
    return  arr2.filter((item, index) => item % 2 !== 0).reduce((sum, current) => sum + current);
}

console.log(sumEvenNumbers2(arr2));