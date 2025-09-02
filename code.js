let last="op";
let iscal=false;
let lastval;
function refresh(){
    window.location="index.html"
}
function addNumOrOperator(char,wh){
    if(iscal==true && wh!='op'){
        document.getElementById("inp").value=''; 
    }    

    let prev=document.getElementById("inp").value;
    
    if(lastval=='.' && char=='.');
    else if(prev.length==0 && char=='-')
        document.getElementById("inp").value=prev+char;
    else if(last==wh && wh=="op"); 
    else
        document.getElementById("inp").value=prev+char;

    last=wh;
    iscal=false;
    lastval=char;
}

function calculate(){
    if(document.getElementById("inp").value=='');
    else{
    document.getElementById("inp").value=eval(document.getElementById("inp").value)
    iscal=true;
    }
}

function backSpace(){
     if(document.getElementById("inp").value=='');
    else{
        let lastind=document.getElementById("inp").value.length-1;
    document.getElementById("inp").value=document.getElementById("inp").value.slice(0,lastind);
    }
}