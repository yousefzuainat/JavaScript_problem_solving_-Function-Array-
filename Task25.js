function reverseWithoutReverse(arr){
    let arr1=[];
    for(let i=arr.length-1;i>=0;i--){
        arr1.push(arr[i]);
    }
    return arr1;
}

arr = [1, 2, 3, 4, 5];
console.log(reverseWithoutReverse(arr));