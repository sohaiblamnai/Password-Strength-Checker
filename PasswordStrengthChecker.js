function StrengthChecker(){
let lowercase = new Array();
let uppercase = new Array();
let numbers = new Array();
let specialcharacters= new Array();
let password = document.getElementById('a').value;
let TypeOfCaracters= new Array();

for(let i=65;i<=90;i++){
    uppercase.push(String.fromCharCode(i));
}
for(let i=97;i<=122;i++){
    lowercase.push(String.fromCharCode(i));
}
for(let i=48;i<=57;i++){
    numbers.push(String.fromCharCode(i));
}
for(let i=58;i<=64;i++){
    specialcharacters.push(String.fromCharCode(i));
}
for(let i=33;i<=47;i++){
    specialcharacters.push(String.fromCharCode(i));
}



for(let i=0;i<lowercase.length;i++){
   for(let j=0;j<password.length;j++){
     if(password[j] == lowercase[i]){
        TypeOfCaracters.push('l');
     }
    }
}

for(let i=0;i<uppercase.length;i++){
   for(let j=0;j<password.length;j++){
     if(password[j] == uppercase[i]){
        TypeOfCaracters.push('u');
     }
    }
}

for(let i=0;i<numbers.length;i++){
   for(let j=0;j<password.length;j++){
     if(password[j] == numbers[i]){
        TypeOfCaracters.push('n');
     }
    }
}

for(let i=0;i<specialcharacters.length;i++){
   for(let j=0;j<password.length;j++){
     if(password[j] == specialcharacters[i]){
        TypeOfCaracters.push('s');
     }
    }
}

let countUpperCase = 0;
let countLowerCase = 0;
let countNumbers = 0;
let countSpecialCaracters = 0;


for(let i=0;i<TypeOfCaracters.length;i++){
   switch(TypeOfCaracters[i]){
    case 'u':
        countUpperCase++;
        break;
    case 'l':
        countLowerCase++;
        break;
    case 'n':
        countNumbers++;
        break;
    case 's':
        countSpecialCaracters++;
        break;
    default :
        break;
   }
}

let weak = "Weak password.";
let medium = "Moderate password strength.";
let strong = "Strong password.";
if(password.length<8 || countLowerCase == password.length || countUpperCase == password.length || countNumbers == password.length || countSpecialCaracters == password.length){
    document.getElementById('result').innerHTML= weak;
    document.getElementById('result').style.color="red";
}

let countTypeOfCaracters = countUpperCase+countLowerCase+countNumbers+countSpecialCaracters;

if(((password.length >= 8 && password.length<=11) && (countTypeOfCaracters != countLowerCase && countTypeOfCaracters != countUpperCase && countTypeOfCaracters != countNumbers && countTypeOfCaracters != countSpecialCaracters))||((password.length >= 8 || password.length>=12) && (countTypeOfCaracters != countLowerCase && countTypeOfCaracters != countUpperCase && countTypeOfCaracters != countNumbers && countTypeOfCaracters != countSpecialCaracters)&&!(countLowerCase > 0 && countUpperCase > 0 && countNumbers > 0 && countSpecialCaracters > 0))){
    document.getElementById('result').innerHTML= medium;
    document.getElementById('result').style.color="yellow";
}

if(password.length >= 12 && (countLowerCase > 0 && countUpperCase > 0 && countNumbers > 0 && countSpecialCaracters > 0)){
    document.getElementById('result').innerHTML= strong;
    document.getElementById('result').style.color="green";
}

}
