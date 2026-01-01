function checkProbabilityTheory(count){
let evenNumber = 0;
let oddNumber = 0;
for ( let i = 0; i < count; i++)
{ 
    randomNumber = Math.round(Math.random()*900+100)
if (randomNumber%2==0)
{evenNumber++}
else {oddNumber++}
}
console.log(`Кількість чисел: ${count}`);
console.log(`Кількість парних чисел: ${evenNumber}`);
console.log(`Кількість непарних чисел: ${oddNumber}`);
console.log(`Парні: ${Math.round((evenNumber / count) * 100)}%  Непарні: ${Math.round((oddNumber / count) * 100)}%`);
}
checkProbabilityTheory(180);
