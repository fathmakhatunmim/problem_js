const heigHts = [65,66,68,72,78,60,65,66];

function getMax(num){
            let max = num[0];
    // console.log(num);{
    for (const number of num){

        if(number > max){
            max = number;
        }
    }
    return max;
}
const max = getMax(heigHts);
console.log(max);



function getMin(num){
            let min = num[0];
    // console.log(num);{
    for (const number of num){

        if(number < min){
            mim = number;
        }
    }
    return min;
}
const min = getMin(heigHts);
console.log(min);