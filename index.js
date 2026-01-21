// console.log('1', this); // prints winow object
// () => {'2', console.log(this)} // prints window object
// -----
const a = 10;
function fn() {
  console.log(a);
}
function bn() {
  const b = 20;
  fn();
}
bn(); // logs 10 
// ---
// var a = 10;
// function fn() {
//   console.log(a);
// }
// function bn() {
//   var b = 20;
//   fn();
// }
// bn(); // logs 10 


