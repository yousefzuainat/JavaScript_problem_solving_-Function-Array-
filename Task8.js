function findSecondSmallest(arr){
    arr1=arr.sort();
    return arr1[1];
}

arr = [1, 2, 3, 4, 5];
console.log(findSecondSmallest(arr));