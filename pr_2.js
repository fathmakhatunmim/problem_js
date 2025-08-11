
function woodQuantity(chairQuantity,tableQuantity,bedQuantity){
           const perChairWood = 3;
           const perTablewood = 10;
           const perBedwood = 50;

           const ChairTotalwood = chairQuantity * perChairWood;
           const tableTotalwood = tableQuantity * perTablewood;
           const bedTotalwood = bedQuantity * perBedwood;

           const tatalWood = ChairTotalwood + tableTotalwood + bedTotalwood;

           return bedTotalwood;




}
const wood = woodQuantity(1,1,5);
console.log('Wood needed', wood);