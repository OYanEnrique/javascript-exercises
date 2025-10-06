function media(a,b){
    if(typeof a !== 'number' || typeof b !== 'number'){
        return "Digite apenas números";
    }
    return(a+b)/2;
}
alert(media(10,20)); // 15
alert(media(5,15)); // 10
alert(media(10,"5")); // Digite apenas números