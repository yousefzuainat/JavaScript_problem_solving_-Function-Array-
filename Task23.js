arr = [1, 2, 3, 4, 5 , 7 , 9];

function sumEvenNumbers(arr){
    let sum=0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            sum+=arr[i];
        }
    }
    return sum;
}

console.log(sumEvenNumbers(arr));

// way 2
arr2=[1,2,3,4,5,6]

function sumEvenNumbers2(arr2){
    return arr2.filter((item, index) => item % 2 === 0).reduce((sum, current) => sum + current, 0);
}

console.log(sumEvenNumbers2(arr2));