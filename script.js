// 1.
function power(a, n) {
  let res = 1;
  for (let i = 0; i < n; i++) res *= a;
  return res;
}
console.log("Func1:", power(3, 5));

// 2.
function mean(a, b) {
  let arif = (a + b) / 2;
  let geom = Math.sqrt(a * b);
  console.log("Func2:", arif, geom);
}
mean(12, 48);

// 3.
function sign(n) {
  if (n > 0) return 1;
  if (n < 0) return -1;
  return 0;
}
console.log("Func3:", sign(10));

// 4.
function numberOfRoots(A, B, C) {
  let D = B * B - 4 * A * C;
  if (D > 0) return 2;
  if (D === 0) return 1;
  return 0;
}
console.log("Func4:", numberOfRoots(1, -6, 9));

// 5.
function areaCircle(R) {
  return Math.PI * R * R;
}
console.log("Func5:", areaCircle(3).toFixed(2));

// 6.
function sumRange(A, B) {
  if (A > B) return 0;
  let sum = 0;
  for (let i = A; i <= B; i++) sum += i;
  return sum;
}
console.log("Func6:", sumRange(8, 10));

// 7.
function calc(A, B, S) {
  if (S === "+") return A + B;
  if (S === "-") return A - B;
  if (S === "*") return A * B;
  if (S === "/") return B !== 0 ? A / B : "Error";
  return 0;
}
console.log("Func7:", calc(10, 15, "*"));

// 8.
function isEven(K) {
  return K % 2 === 0;
}
console.log("Func8:", isEven(10));

// 9.
function sortABC(a, b, c) {
  let min = Math.min(a, b, c);
  let max = Math.max(a, b, c);
  let mid = a + b + c - min - max;
  console.log("Func9:", min, mid, max);
}
sortABC(10, 5, 8);

// 10.
const isPowerN = function(K, N) {
  let p = 1;
  while (p < K) p *= N;
  return p === K;
};
console.log("Func10:", isPowerN(27, 3));

// 11.
const isPrime = function(N) {
  if (N <= 1) return false;
  for (let i = 2; i <= Math.sqrt(N); i++) {
    if (N % i === 0) return false;
  }
  return true;
};
console.log("Func11:", isPrime(7));

// 12.
const numberOfPrime = function(N) {
  let count = 0;
  for (let i = 2; i <= N; i++) {
    if (isPrime(i)) count++;
  }
  return count;
};
console.log("Func12:", numberOfPrime(10));

// 13.
const digitNth = function(K, N) {
  let s = K.toString();
  if (N > s.length) return -1;
  return parseInt(s[N - 1]);
};
console.log("Func13:", digitNth(105782, 5));
console.log("Func13:", digitNth(1057, 5));

// 14. 
const inverseNumber = function(N) {
  return parseInt(N.toString().split("").reverse().join(""));
};
console.log("Func14:", inverseNumber(56814));

// 15.
const isPalindrom = function(N) {
  return N === inverseNumber(N);
};
console.log("Func15:", isPalindrom(1678761));

// 16.
const factorial = function(N) {
  if (N < 0) return 1;
  let res = 1;
  for (let i = 1; i <= N; i++) res *= i;
  return res;
};
console.log("Func16:", factorial(5));

// 17. 
const getSum3 = function(N) {
  let sum = 0;
  for (let i = 1; i <= N; i++) {
    if (i % 3 === 0) sum += i;
  }
  return sum;
};
console.log("Func17:", getSum3(15));

// 18.
const sumOddEven = function(N) {
  let evenSum = 0, oddSum = 0;
  for (let i = 1; i <= N; i++) {
    if (i % 2 === 0) evenSum += i;
    else oddSum += i;
  }
  console.log("Func18:", evenSum, oddSum);
};
sumOddEven(10);

// 19.
const invertTime = (H, M, S) => H * 3600 + M * 60 + S;
console.log("Func19:", invertTime(0, 6, 40));

// 20.
const decTime = (H, M, S) => {
  let total = invertTime(H, M, S) - 1;
  if (total < 0) total = 0;
  let h = Math.floor(total / 3600);
  let m = Math.floor((total % 3600) / 60);
  let s = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};
console.log("Func20:", decTime(0, 6, 40));

// 21.
const isLeapYear = Y => (Y % 4 === 0 && Y % 100 !== 0) || (Y % 400 === 0);
console.log("Func21:", isLeapYear(2020));

// 22. 
const monthDays = (M, Y) => {
  const daysInMonth = [31, isLeapYear(Y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return daysInMonth[M - 1];
};
console.log("Func22:", monthDays(2, 2020));

// 23.
const prevDate = (D, M, Y) => {
  if (D > 1) return `${String(D - 1).padStart(2, "0")}.${String(M).padStart(2, "0")}.${Y}`;
  if (M > 1) return `${monthDays(M - 1, Y)}.${String(M - 1).padStart(2, "0")}.${Y}`;
  return `31.12.${Y - 1}`;
};
console.log("Func23:", prevDate(10, 3, 2022));

// 24.
const nextDate = (D, M, Y) => {
  if (D < monthDays(M, Y)) return `${String(D + 1).padStart(2, "0")}.${String(M).padStart(2, "0")}.${Y}`;
  if (M < 12) return `01.${String(M + 1).padStart(2, "0")}.${Y}`;
  return `01.01.${Y + 1}`;
};
console.log("Func24:", nextDate(10, 3, 2022));

// 25.
const getDividersNumberAndSum = N => {
  let count = 0, sum = 0;
  for (let i = 1; i <= N; i++) {
    if (N % i === 0) {
      count++;
      sum += i;
    }
  }
  console.log("Func25:", count, sum);
};
getDividersNumberAndSum(12);
