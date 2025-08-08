console.log('Task 1 ----------------')
// Task-1  
// Take four parameters. Multiply the four numbers and then return the result 

function multiplication(num1, num2, num3, num4){
    const result = num1 * num2 * num3 * num4;
    console.log('Result: ' + result);
    return result;
    
}
multiplication(5, 2, 2, 2);

// ### Task-2
// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.
console.log('Task 2 ----------------')
function oddEven(num){
    let result = 0;
    if(num%2===0){
        result = num/2
        console.log('Even Number: ' , result);
        return result;
    }
    else{
        result = num*2
        console.log('Odd Number: ' , result);
        return result;
    }
    
    
}

oddEven(5);
console.log('Task 3 ----------------')

// ### Task-3
// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.

function make_avg(numbers, size){
    let sum = 0;
    for(let i = 0; i< numbers.length; i++){
        sum += numbers[i];
    }
    const average = sum / size;
    console.log(average);
    return sum;
    
}

make_avg([2,55,72,6,4,90], 6);

console.log('Task 4 ----------------')
// ### Task-4  
// Write a function called count_zero() which will take a binary string (Binary string is a string which is consist of only 0 and 1) as parameter and count how many 0’s are there in that string.

function count_zero(str){
    let count = 0;
    for(let strings in str){
        if(str[strings] === '0'){
            count += 1
        }
    }
    console.log(count);
    return count;
}
count_zero('0110101010')

console.log('Task 5 ----------------')
// ### Task-5 
// Write a function called odd_even() which takes an integer value and tells whether this value is even or odd. If even return `Even`. If odd return `Odd`

function odd_even(value){
    if(value%2 === 0){
        console.log('Even');
        return 'Even';
    }
    else{
        console.log('Odd');
    }
}

odd_even(89);