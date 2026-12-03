const wallets = [
{ naam: "Alice", balance: 0.5 },
{ naam: "Bob", balance: 1.2 },
{ naam: "Vishal", balance: 0.05 },
];
let total = 0;
for (let i =0; i < wallets.length; i++) {
total = total + wallets[i].balance;
console.log(wallets[i].naam, "ke paas" , wallets[i].balance, "ETH");
}
console.log("Total:", total,"ETH");
function sabseAmeer(list) {
  let ameer = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i].balance > ameer.balance) {
      ameer = list[i];
    }
  }
  return ameer;
}
console.log("Sabse ameer:", sabseAmeer(wallets).naam);


