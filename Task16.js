function wordsLongerThan(arr,length){
    return arr.filter(item=>item.length>length);
}

arr=["alex","mohammad","ali","sara"];
console.log(wordsLongerThan(arr,arr.length));

