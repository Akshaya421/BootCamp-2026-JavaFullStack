
function fun(){
    img=document.getElementById("bulb");
    if(img.getAttribute("src")=="off.png"){
        img.src="on.jpg";
    }
    else{
        img.src="off.png";
    }   
}
