/* ==========================================
        STOCKSIM MARKET ENGINE
========================================== */



// Load portfolio data

let portfolio =
JSON.parse(localStorage.getItem("portfolio")) || [];



let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];



let balance =
Number(localStorage.getItem("balance"))
|| 1000000;









/* ==========================================
        BUY STOCK FUNCTION
========================================== */


function buyStock(name, symbol, price){



let quantity = 1;



let cost =
price * quantity;



// Check balance


if(balance < cost){


alert(
"❌ Insufficient balance"
);


return;


}






// Check existing stock


let existing =
portfolio.find(
stock => stock.symbol === symbol
);





if(existing){


existing.quantity += quantity;


existing.currentPrice = price;



}

else{


portfolio.push({

name:name,

symbol:symbol,

quantity:quantity,

buyPrice:price,

currentPrice:price

});


}






// Deduct money


balance -= cost;





// Add transaction


transactions.push(

"Bought "
+
quantity
+
" share of "
+
name

);








// Save data


saveMarketData();





alert(

"✅ Bought "
+
name

);



}









/* ==========================================
        SAVE DATA
========================================== */


function saveMarketData(){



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

balance

);



}









/* ==========================================
        SEARCH STOCKS
========================================== */


let searchBox =
document.getElementById(
"searchBox"
);



if(searchBox){


searchBox.addEventListener(
"keyup",
function(){



let value =
searchBox.value
.toLowerCase();



let rows =
document.querySelectorAll(
"#stockTable tbody tr"
);



rows.forEach(row=>{


let text =
row.innerText
.toLowerCase();



if(text.includes(value)){


row.style.display="";


}

else{


row.style.display="none";


}



});


});


}









/* ==========================================
        FLOATING TOP BUTTON
========================================== */


let topBtn =
document.getElementById(
"topBtn"
);



if(topBtn){



window.addEventListener(
"scroll",
()=>{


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


}