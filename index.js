
const ToCapital="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const ToSmall = "abcdefghijklmnopqrstuvwxyz"
const ToNumb='0123456789'
const ToCharecter="~!@#$%^&*()_+-=/*-+."
let InputPassword=document.getElementById('inputbox')
// to get a random alphabet


// console.log(`Password is: ${Password}= and it's length :${Password.length}`);
function handelGenaret(){
    let Password='';
const All =ToCapital + ToSmall + ToNumb + ToCharecter;
for (let i = 0; i < 12; i++) {
 Password += All[Math.floor(Math.random() * All.length)]    
}
InputPassword.value=Password;
}
function  handelCopy(){
const copy= InputPassword.value;
if (copy=='') {
    alert('click genarate password')
    return
}
const isCopy= navigator.clipboard.writeText(copy)
if (isCopy) {
    alert('copy password')
}else{
    alert('something wrong')
}
}


