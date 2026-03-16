function removeGreaterThan(arr,value){
    return arr.filter(item => item < value);
}

arr = [1, 2, 3, 4, 5];
console.log(removeGreaterThan(arr,3));