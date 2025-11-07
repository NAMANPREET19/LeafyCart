

let bagitems ; 
onload() ; 
function onload(){
let bagitemsStr = localStorage.getItem('bagitems') ;
 bagitems= bagitemsStr ? JSON.parse(bagitemsStr) : [] ; 
    DisplayItems() ;
 DisplayBagcount() ;
}

function addtobag(itemid){
 bagitems.push(itemid) ;
 localStorage.setItem('bagitems' , JSON.stringify(bagitems)) ;  
 DisplayBagcount() ;
}

function DisplayBagcount() {
let bagitemcount = document.querySelector(".bagitem-count") ; 
if(bagitems.length >0){
    bagitemcount.innerHTML = bagitems.length ;
     bagitemcount.style.visibility = "visible   " ; 
}
else{
    bagitemcount.style.visibility = "hidden" ; 
}
}

function DisplayItems() {
    let itemscontainer= document.querySelector(".items-container") ;
    if(!itemscontainer){
        return ;
    }
let innerHTML=`` ;  
items1.forEach( item =>{
    innerHTML+=   
    ` 
    <div class="item-container">
        <img class="pic" src="${item.image}">
        <div class="rating"> ${item.rating} </div>
        <div class="comapnyname">${item.company}</div>
        <div class="itemname"> ${item.item_name}</div>
        <div class="price">
        <span class="discountedprice"> ${item.discounted_price}</span>
        <span class="originalprice">${ item.original_price}</span>
        </div>  
        <button class="addtobag" onclick="addtobag(${item.id})">ADD TO CART</button>
    </div>
   </div>
    
    `;
 }) ; 
itemscontainer.innerHTML= innerHTML ; 
}



