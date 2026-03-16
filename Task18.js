


function removeShortWords(arr , arrlength){
    return arr.filter(item=>item.length>arrlength);
}

arr = ["alex","mohammad","ali","sara"];
console.log(removeShortWords(arr,arr.length));