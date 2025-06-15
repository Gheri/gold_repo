
let arr1 = [1,2,2]
let arr2 = [1,2,2,3]

if(arr1.length > arr2.length) {
    console.log("this is not subset");
} else  {
   let index1= 0;
   let index2 = arr2.indexOf(arr1[index1]);
   if(index2 < 0) {
    console.log("this is not subset");
   }

   while (index1 < arr1.length && index2 < arr2.length) {
       if(arr1[index1] != arr2[index2]) {
        console.log("this is not subset");
        break;
       }

       index1++;
       index2++;
   }
   if(index1 == arr1.length) {
      console.log("this is  subset");
   }
}

function isSubset(arr1, arr2) {
    const count1 = {};
    const count2 = {};
  
    // Count frequencies in arr1
    for (let num of arr1) {
      count1[num] = (count1[num] || 0) + 1;
    }
  
    // Count frequencies in arr2
    for (let num of arr2) {
      count2[num] = (count2[num] || 0) + 1;
    }
  
    // Check if every item in arr1 is in arr2 with enough count
    for (let key in count1) {
      if (!count2[key] || count2[key] < count1[key]) {
        return false;
      }
    }
  
    return true;
  }

  function isSubsequence(arr1, arr2) {
    let i = 0; // pointer for arr1
    let j = 0; // pointer for arr2
  
    while (i < arr1.length && j < arr2.length) {
      if (arr1[i] === arr2[j]) {
        i++; // match found, move to next in arr1
      }
      j++; // always move in arr2
    }
  
    return i === arr1.length; // if we finished all of arr1, it's a subsequence
  }
  
  
