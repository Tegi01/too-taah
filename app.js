// For davtalt -> ijil uildeltei kodiig davtah
// for(hedees ehleh;hed hurtel davtah;nemegdeh/hasagdah){davtah code}
for(var i=1;i<=10;i++){
	console.log(i+".tegi");
}
for(var i=10;i>=1;i--){
	console.log(i);
}
for(var i=1;i<=20;i++){
	if(i%2==0){
		console.log(i);
	}
}
for(var i=1;i<=100;i++){
	if(i%3==0 && i%5==0){
		console.log(i)
	}
}
for(var i=1;i<=10;i++){
	console.log(2+"*"+i+"="+i*2 )
}
//var random=Math.floor(Math.random()*10)+1;
//console.log(random);
//for(var i=1;i<=3;i++){
   //var too=+prompt("1-10 hurtleh toog taana uu");
   //if(random==too){
	  //alert("zov baina");
	  //break;
   //}else if(random>too){
	   //alert("taini too ogogdson too noos baga baina");
   //}else if(random<too){
	  // alert("taini too ogogdson too noos ih baina");
  // }else if(too<0 || too>10){
	   //alert("ta 0ees baga too oruulla");
   //}else{
	 //alert("buruu baina");
   //}
//}
var random=Math.floor(Math.random()*10)+1;
console.log(random);
for(var i=1;i<=3;i++){
   var too=+prompt("1-10 hurtleh toog taana uu");
   if(random==too){
	  alert("zov baina")
	  alert("bayr hurgey")
   }else if(too>10){
	   alert("oruulsan too 10 aas ih baina");
   }else if(too<1){
	   alert("oruulsan too 1 ees baga baina");
   }else{
	   alert("buruu baina");
	   alert("hojigdloo");
	   break;
   }
}