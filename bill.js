// // bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
// 2. billText Number()-ით რიცხვად გადაქცევა.
const bill = Number(billText);
// 3. % გამოიყენება ნაშთის საპოვნელად, მერე თითოეული მეგობრის მთელი წილი დათვლა.
const leftover = bill % friends; 
const share = (bill - leftover) / friends; 
// 4. მეგობრების რაოდენობის ლუწ-კენტობის შემოწმება (მხოლოდ ===)
const friendsRemainder = friends % 2;
const isFriendsEven = friendsRemainder === 0; 
const isLeftoverZero = leftover === 0; 
// 5. კომბინირებული შემოწმება (&&)
const canCoverBill = wallet >= share && bill > 0; 
// 6. Number("ten") - აბრუნებს NaN-ს (Not-a-Number), რადგან "ten" ტექსტია და არა ვალიდური რიცხვი
const invalidNumber = Number("ten");
console.log("bill:", bill);
console.log("share:", share);
console.log("leftover:", leftover);
console.log("isFriendsEven:", isFriendsEven);
console.log("isLeftoverZero:", isLeftoverZero);
console.log("canCoverBill:", canCoverBill);
console.log('Number("ten"):', invalidNumber);