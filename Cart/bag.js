
let bagitemobject ;

console.log(bagitems);

bagitemsobject() ; 
displaybagobjects() ;
placeorder() ;

function bagitemsobject(){
  const allItems = [...items1, ...items2, ...items3];
  bagitemobject = bagitems.map(itemid =>{ 
   for( let i=0 ; i<allItems.length ;i++){
         if(itemid == allItems[i].id){
         return allItems[i] ;
         }
              }
 })
 console.log(bagitemobject);
}
function displaybagobjects(){
  const bagitemcontainer= document.querySelector('.bagitemcontainer') ;
  let innerHTML='' ;
  bagitemobject.forEach(item => {
    innerHTML+=  generateHTML(item) ;
});
bagitemcontainer.innerHTML= innerHTML ;
 if(bagitemcontainer.innerHTML==[]){
   bagitemcontainer.innerHTML=`
   <div class="emptycart"> 
   YOUR CART IS EMPTY 
   <i class="fa-solid fa-face-sad-cry"></i>
   </div>` ;
  }
}

function removefromcart(itemid){
 bagitems = bagitems.filter(bagitemsid => bagitemsid!=itemid ) ;
   localStorage.setItem('bagitems', JSON.stringify(bagitems)) ; 
    bagitemsobject() ;
      displaybagobjects();
      DisplayBagcount() ;
      placeorder();
}
 function generateHTML(item) {
   return `<div class="leftpart">
  <div class="image">
    <img class="productimg" src=" ${item.image}" alt="product">
</div>
    <div class="productdetails">
      <div class="companyname">
        ${item.company}
      </div>
      <div class="itemname">
        ${item.item_name}
      </div>
      <div class="price">
       <span class="discountedprice">
         Rs ${item.discounted_price}
      </span>
      <span class="originalprice">
       Rs ${item.original_price}
      </span>
     </div>
     <div class="return">
      <span class="days">14 Days</span>
       <span class="text"> return available</span>
     </div>
  </div>
  <div class="remove" onclick=removefromcart(${item.id})> X </div>
   </div> 
`
}
console.log(bagitems) ; 

function placeorder(){
const cartsummary = document.querySelector(".cartsummary") ;
   if (bagitems.length === 0) {
    cartsummary.innerHTML = "Don't think just shop";
    return;
  }
let itemno= bagitems.length ; 
let mrpvalue=0;
let discountvalue=0;
const conveniencevalue=99;
let totalpricevalue=0 + conveniencevalue;


bagitemobject.forEach ( item => {
   mrpvalue+= item.original_price ;
     totalpricevalue+= item.discounted_price ;
     discountvalue+= item.original_price-item.discounted_price ;
})

cartsummary.innerHTML=
`   
<div class="placeorder">
 <div class="priceheader">
      PRICE DETAILS (${itemno} items )
    </div>
    <div class="priceitem">
      <span class="mrptag">TOTAL MRP</span>
      <span class="mrpvalue"> ₹${mrpvalue} </span>
    </div>
    <div class="priceitem">
      <span class="discounttag">DISCOUNT ON MRP</span>
      <span class="discountvalue"> -₹${discountvalue} </span>
    </div>
    <div class="priceitem">
      <span class="conveniencetag">CONVENIENCE FEE</span>
      <span class="conveniencevalue"> ₹${conveniencevalue}  </span>
      </div>
      <hr>
      <div class="priceitem">
     <span class="totalpricetag">TOTAL AMOUNT</span>
     <span class="totalpricevalue">₹${totalpricevalue}</span>
     </div>
      <button class="order">PLACE ORDER</button>
    </div>
    
    </div>
    `
}
 




