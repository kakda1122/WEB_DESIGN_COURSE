 //Exercise 1: robot
 let name;
 let color;

function ronotGreen(name, color){
    alert("Hello "+name+", I see you like "+color+". I'm a robot, but I like that too!")
    
 }
 name = prompt("Enter your name: ");
 color = prompt("Enter your color:");
 ronotGreen(name, color);

 //Exercie 2: anonymous function
 const generateCodeName = function(name){
   console.log("Agent "+ name.toUpperCase());
}
 generateCodeName("Jonh");

//Exercise 3: grade evalunator 
 const getGrade = (score) => {

   if (score >= 90) return console.log("A");
  else if (score >= 80 && score <90) return console.log("B");
  else if (score >= 70 && score <80) return console.log("C");
  else if (score >= 60 && score <70) return console.log("D");
  else return console.log("F");

};

 getGrade(95); 
 getGrade(82); 
 getGrade(68); 
 getGrade(45); 

//Exercise 4: Spell Out Your Name
 function spellOutName(name) {
   for (let i = 0; i < name.length; i++) {
     console.log(name[i].toUpperCase());
  }
}

spellOutName("KAKDA");

 // Exercise 5: Music Playlist Manager 
 const addsong = function(playlist, song){
   playlist.push(song);
   return playlist;
 };
 console.log(addsong(["Shape of You", "Blinding Lights"], "Bad Guy"));

 // Exercise 6: Alien Translator
 const toAlienLanguage = sentence => 
   sentence
     .toUpperCase()
     .replace(/[AEIOU]/g, '*');

console.log(toAlienLanguage("hello world"));       
 console.log(toAlienLanguage("javascript is fun")); 

// Exercise 7: Password Strength Checker
const checkPassword = function(password) {
  const hasMinLength = password.length >= 8;
  const hasNumber = /\d/.test(password);              
  const hasSpecialChar = /[!@#]/.test(password);      

  if (hasMinLength && hasNumber && hasSpecialChar) {
    return "Strong";
  } else {
    return "Weak";
  }
};

console.log(checkPassword("hello123"));   
console.log(checkPassword("Hello@123"));   
console.log(checkPassword("short1!"));     
