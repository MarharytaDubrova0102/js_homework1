var services = {
"стрижка": "60 грн",
"гоління": "80 грн",
"миття голови": "100 грн",
"розбити скло": "200 грн",


price: function sum() 
{
    let sum = 0;
    for (let key in this)
        {
        if (typeof this[key] === 'string')
        {
            sum += parseInt(this[key]);
        } 
    }
    return sum;
},

minPrice: function min()
{
    let min;
    for (let key in this)
    {
   if (typeof this[key] === 'string')
    {
        if (min == undefined || parseInt(this[key]) < min)
        {
     min = parseInt(this[key]);
        }
    }
}
return min;
},
maxPrice: function max()
{
    let max;
    for (let key in this)
    {
   if (typeof this[key] === 'string')
   {
    if (max == undefined || parseInt(this[key]) > max)
        {
     max = parseInt(this[key]);
        }
   }
}
return max;
},
}
console.log(services.price())
console.log(services.minPrice())
console.log(services.maxPrice())
