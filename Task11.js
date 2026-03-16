function countOccurrences(arr,value){
    return arr.filter(item=>item==value).length; //ال fillter بعمل اريي جديد 
    //ثم length تعطي عدد هذه العناصر
}

arr = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5,6,7,8,9,10];
console.log(countOccurrences(arr,2));
