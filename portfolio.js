/* ==========================================
        STOCKSIM PORTFOLIO ENGINE
========================================== */



// Load saved data

let portfolio =
JSON.parse(localStorage.getItem("portfolio")) || [];


let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];



let cash =
Number(localStorage.getItem("balance"))
|| 1000000;







/* ==========================================
        FORMAT CURRENCY
========================================== */


function formatMoney(value){


return "₹" + 
value.toLocaleString("en-IN",
{

maximumFractionDigits:2

});


}









/* ==========================================
        UPDATE SUMMARY
========================================== */


function updateSummary(){


let invested = 0;

let currentValue = 0;



portfolio.forEach(stock=>{


invested += 
stock.buyPrice *
stock.quantity;



currentValue +=
stock.currentPrice *
stock.quantity;


});



let profit =
currentValue - invested;



document.getElementById(
"portfolioValue"
).innerHTML =
formatMoney(currentValue);




document.getElementById(
"investment"
).innerHTML =
formatMoney(invested);




document.getElementById(
"profit"
).innerHTML =
formatMoney(profit);



document.getElementById(
"cash"
).innerHTML =
formatMoney(cash);



}









/* ==========================================
        DISPLAY HOLDINGS
========================================== */


function displayHoldings(){


let table =
document.getElementById(
"holdings"
);



table.innerHTML="";



if(portfolio.length===0){


table.innerHTML=`

<tr>

<td colspan="7">

Your portfolio is empty.

<br>

Buy stocks from Markets.

</td>

</tr>

`;


return;


}







portfolio.forEach((stock,index)=>{


let profit =
(stock.currentPrice-stock.buyPrice)
*
stock.quantity;



let colour =
profit>=0
?
"green"
:
"red";



table.innerHTML +=

`

<tr>


<td>

${stock.name}

</td>



<td>

${stock.symbol}

</td>



<td>

${stock.quantity}

</td>



<td>

${formatMoney(stock.buyPrice)}

</td>



<td>

${formatMoney(stock.currentPrice)}

</td>



<td class="${colour}">

${formatMoney(profit)}

</td>



<td>


<button 
class="sell-btn"
onclick="sellStock(${index})">

Sell

</button>


</td>



</tr>


`;



});


}









/* ==========================================
        ASSET ALLOCATION
========================================== */


function displayAllocation(){


let box =
document.getElementById(
"allocation"
);



box.innerHTML="";



if(portfolio.length===0){


box.innerHTML=

`

<div class="allocation-card">

<h3>

No Investments

</h3>


<span>

0%

</span>


</div>

`;

return;

}




portfolio.forEach(stock=>{


box.innerHTML +=

`

<div class="allocation-card">


<h3>

${stock.symbol}

</h3>


<span>

${stock.quantity}
Shares

</span>


</div>


`;


});


}









/* ==========================================
        TRANSACTIONS
========================================== */


function displayTransactions(){


let box =
document.getElementById(
"transactionList"
);



box.innerHTML="";



if(transactions.length===0){


box.innerHTML=

`

<div class="transaction-card">

No transactions yet.

</div>

`;


return;

}





transactions
.slice()
.reverse()
.forEach(item=>{


box.innerHTML +=

`

<div class="transaction-card">

${item}

</div>


`;



});


}









/* ==========================================
        SELL FUNCTION
========================================== */


function sellStock(index){



let stock =
portfolio[index];



let amount =
stock.currentPrice *
stock.quantity;



cash += amount;



transactions.push(

"Sold "
+
stock.quantity
+
" shares of "
+
stock.name

);



portfolio.splice(index,1);



saveData();


loadPortfolio();


}









/* ==========================================
        SAVE DATA
========================================== */


function saveData(){


localStorage.setItem(

"portfolio",

JSON.stringify(portfolio)

);



localStorage.setItem(

"transactions",

JSON.stringify(transactions)

);



localStorage.setItem(

"balance",

cash

);



}









/* ==========================================
        LOAD EVERYTHING
========================================== */


function loadPortfolio(){


updateSummary();


displayHoldings();


displayAllocation();


displayTransactions();


}



loadPortfolio();









/* ==========================================
        GO TO TOP BUTTON
========================================== */


let topBtn =
document.getElementById(
"topBtn"
);



window.addEventListener(
"scroll",
function(){


if(window.scrollY > 300){


topBtn.classList.add(
"show"
);


}

else{


topBtn.classList.remove(
"show"
);


}


});





topBtn.onclick=function(){


window.scrollTo({

top:0,

behavior:"smooth"

});


};