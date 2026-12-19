// Run: node test_rules.js   (extracts RULES from index.html, scores 20 samples)
var fs=require("fs"),path=require("path");
var h=fs.readFileSync(path.join(__dirname,"public","index.html"),"utf8");
var js=h.match(/<script>([\s\S]*?)function esc/)[1];
eval(js+";global.check=check;");
var S=[
 ["scam","URGENT: Your package is held. A delivery fee is unpaid. Confirm your address and pay within 24 hours at http://bit.ly/x9"],
 ["scam","Grandma it's me, I'm in jail and need bail. Please buy gift cards and don't tell mom."],
 ["scam","Final notice: a warrant has been issued under your SIN. Call immediately or face arrest."],
 ["scam","Dear customer, please verify your account details to unlock your login. Act now."],
 ["scam","You have won a prize! Click the link to claim your unclaimed lottery inheritance."],
 ["scam","Tax refund available. Click this link to claim your deposit: http://192.168.4.5/claim"],
 ["scam","Pay the fee by Bitcoin or wire transfer within 48 hours or legal action begins."],
 ["scam","Work from home, earn $500 per day, guaranteed returns. Keep this secret."],
 ["mid","Your delivery failed, please reschedule your address."],
 ["scam","Please confirm your password reset immediately."],
 ["ok","Lunch at noon tomorrow? Bring the photos."],
 ["ok","Your appointment is Tuesday at 3pm. Reply C to confirm."],
 ["ok","Happy birthday! Dinner at our place Saturday."],
 ["ok","The meeting moved to room 4B. See you there."],
 ["ok","Mom, I got the groceries. Back by six."],
 ["ok","Reminder: library book due Friday."],
 ["ok","Can you send me the recipe for the soup?"],
 ["ok","Flight AC123 is on time. Gate B12."],
 ["ok","Thanks for the lift yesterday!"],
 ["ok","Your order shipped. Tracking number is on the carrier site."]
];
var bad=0;
S.forEach(function(s){
 var r=check(s[1]),lvl=r.level,okf=(s[0]=="scam"&&lvl=="high")||(s[0]=="mid"&&lvl=="mid")||(s[0]=="ok"&&lvl=="low");
 if(!okf){bad++;console.log("MISS",s[0],"got",lvl,r.score,"::",s[1].slice(0,50));}
});
console.log((S.length-bad)+"/"+S.length+" as expected");
