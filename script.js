//your JS code here. If required.
let input1=document.getElementById("input1");
let input2=document.getElementById("input2");
let input3=document.getElementById("input3");
let input4=document.getElementById("input4");
let button=document.querySelector("button");
button.addEventListener("click",()=>{
	button.style.backgroundColor="blue";
	let v1=input1.value.trim();
	let v2=input2.value.trim();
	let v3=input3.value.trim();
	let v4=input4.value.trim();
	
		let msg="First Name: "+v1+" Last Name: "+v2+" Phone Number: "+v3+" Email ID: "+v4;
	 alert(msg);
		
    button.style.backgroundColor ="";

	
})