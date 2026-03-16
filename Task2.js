function removeMiddle(arr){

    let middle = Math.floor(arr.length / 2);
    
    arr= arr.filter(item => item !== middle);

    return arr;

}

arr = [1, 2, 3, 4, 5,6];
console.log(removeMiddle(arr));
