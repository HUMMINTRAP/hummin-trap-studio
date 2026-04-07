// SLIDER
let slides=document.querySelectorAll('.slide');
let index=0;

setInterval(()=>{
slides[index].classList.remove('active');
index=(index+1)%slides.length;
slides[index].classList.add('active');
},4000);


// SLOT SYSTEM
function getSlotKey(date,time){
 return `slot_${date}_${time}`;
}

function disableBookedSlots(){
 let date=document.getElementById('date').value;
 let timeSelect=document.getElementById('time');

 for(let i=0;i<timeSelect.options.length;i++){
   let time=timeSelect.options[i].value;
   let key=getSlotKey(date,time);

   if(localStorage.getItem(key)){
     timeSelect.options[i].disabled=true;
     timeSelect.options[i].text=time+" (Booked)";
   }else{
     timeSelect.options[i].disabled=false;
   }
 }
}

document.getElementById('date').addEventListener('change',disableBookedSlots);


// BOOKING
document.getElementById('bookingForm').addEventListener('submit',function(e){
 e.preventDefault();

 let file=document.querySelector('input[type="file"]').files[0];
 if(!file){alert("Upload Payment Screenshot");return;}

 let name=document.getElementById('name').value;
 let phone=document.getElementById('phone').value;
 let date=document.getElementById('date').value;
 let time=document.getElementById('time').value;

 let key=getSlotKey(date,time);

 if(localStorage.getItem(key)){
   alert("Slot already booked");
   return;
 }

 localStorage.setItem(key,"booked");

 let msg=`Booking:%0AName:${name}%0APhone:${phone}%0ADate:${date}%0ATime:${time}`;

 window.open(`https://wa.me/918872749562?text=${msg}`);
});