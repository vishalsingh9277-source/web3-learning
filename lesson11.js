function khaanaMangao() {
return new Promise((resolve) => {
setTimeout(() => { resolve("khaana aa gaya"); }, 2000);
});
}
async function main() {
console.log("order diya");
const result = await khaanaMangao();
console.log (result);
}
main();

