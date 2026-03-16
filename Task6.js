function removeDuplicates(arr){
    
    return arr.filter((item, index) => arr.indexOf(item) === index);
    
}

arr = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5,6,7,8,9,10];
console.log(removeDuplicates(arr));

// way 2 


