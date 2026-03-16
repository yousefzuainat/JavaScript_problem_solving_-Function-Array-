function insertAtMiddle(arr,value) {
    let middle = arr[Math.floor(arr.length / 2)];
    arr.splice(middle,0,value);
    return arr;
}

arr = [1, 2, 3, 4, 5];
console.log(insertAtMiddle(arr,10));
