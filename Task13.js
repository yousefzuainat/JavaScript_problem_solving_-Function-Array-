function arrayDifference(arr1,arr2){
    return arr1.filter(item=>!arr2.includes(item));
}

arr1=[1,2,3,4,5];
arr2=[4,5,6,7,8];
console.log(arrayDifference(arr1,arr2));