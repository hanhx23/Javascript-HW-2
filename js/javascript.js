// Bài 1
document.getElementById("button-score").addEventListener("click", function () {
  const cutoff = parseFloat(document.getElementById("inputScore1").value) || 0;

  const area = document.getElementById("selLocation").value;
  let areaBonus = 0;
  if (area === "A") areaBonus = 2;
  else if (area === "B") areaBonus = 1;
  else if (area === "C") areaBonus = 0.5;

  const object = document.getElementById("selObject").value;
  let objectBonus = 0;
  if (object === "1") objectBonus = 2.5;
  else if (object === "2") objectBonus = 1.5;
  else if (object === "3") objectBonus = 1;

  const score1 = parseFloat(document.getElementById("inputScore2").value) || 0;
  const score2 = parseFloat(document.getElementById("inputScore3").value) || 0;
  const score3 = parseFloat(document.getElementById("inputScore4").value) || 0;

  const result = document.getElementById("result-score");

  if (score1 === 0 || score2 === 0 || score3 === 0) {
    result.textContent = "👉 Bạn đã rớt. Do có điểm nhỏ hơn hoặc bằng 0";
    return;
  }

  const total = score1 + score2 + score3 + areaBonus + objectBonus;

  if (total >= cutoff) {
    result.textContent = `👉 Bạn đã đậu. Tổng điểm: ${total}`;
  } else {
    result.textContent = `👉 Bạn đã rớt. Tổng điểm: ${total}`;
  }
});

// Bài 2
document.getElementById("button-electricity").addEventListener("click", function () {
  const name = document.getElementById("inputName").value.trim();
  const kw = parseFloat(document.getElementById("inputElectricity").value);
  const result = document.getElementById("result-electricity");


  let total = 0;
  let remaining = kw;

  if (remaining > 0) {
    const tier1 = Math.min(remaining, 50);
    total += tier1 * 500;
    remaining -= tier1;
  }

  if (remaining > 0) {
    const tier2 = Math.min(remaining, 50);
    total += tier2 * 650;
    remaining -= tier2;
  }

  if (remaining > 0) {
    const tier3 = Math.min(remaining, 100);
    total += tier3 * 850;
    remaining -= tier3;
  }

  if (remaining > 0) {
    const tier4 = Math.min(remaining, 150);
    total += tier4 * 1100;
    remaining -= tier4;
  }

  if (remaining > 0) {
    total += remaining * 1300;
  }

  result.textContent = `👉 Họ tên: ${name}\n ; Tiền điện phải trả: ${total.toLocaleString()}`;
});

// Bài 3
// document.getElementById("button-tax").addEventListener("click", function () {
//   const name = document.getElementById("inputName1").value.trim();
//   const income = parseFloat(document.getElementById("inputIncome").value) || 0;
//   const dependents = parseInt(document.getElementById("inputFam").value) || 0;
//   const result = document.getElementById("result-tax");

//   const deduction = 4e6 + dependents * 1.6e6;
//   const taxableIncome = income - deduction;

//   if (taxableIncome <= 0) {
//     result.textContent = `👉 Họ tên: ${name}; Tiền thuế thu nhập cá nhân: 0 VND`;
//     return;
//   }

//   let taxRate = 0;
//   if (taxableIncome <= 60e6) {
//     taxRate = 0.05;
//   } else if (taxableIncome <= 120e6) {
//     taxRate = 0.10;
//   } else if (taxableIncome <= 210e6) {
//     taxRate = 0.15;
//   } else if (taxableIncome <= 384e6) {
//     taxRate = 0.20;
//   } else if (taxableIncome <= 624e6) {
//     taxRate = 0.25;
//   } else if (taxableIncome <= 960e6) {
//     taxRate = 0.30;
//   } else {
//     taxRate = 0.35;
//   }

//   const tax = taxableIncome * taxRate;

//   result.textContent = `👉 Họ tên: ${name}; Tiền thuế thu nhập cá nhân: ${tax.toLocaleString()} VND`;
// });

document.getElementById("button-tax").addEventListener("click", function () {
  const name = document.getElementById("inputName1").value.trim();
  const income = parseFloat(document.getElementById("inputIncome").value) || 0;
  const dependents = parseInt(document.getElementById("inputFam").value) || 0;
  const result = document.getElementById("result-tax");

  // Nếu thu nhập < 10 triệu thì báo lỗi
  if (income < 10e6) {
    alert("Số tiền thu nhập không hợp lệ");
    result.textContent = `👉 Họ tên: ${name}; Tiền thuế thu nhập cá nhân: 0 VND`;
    return;
  }

  const deduction = 4e6 + dependents * 1.6e6;
  const taxableIncome = income - deduction;

  if (taxableIncome <= 0) {
    result.textContent = `👉 Họ tên: ${name}; Tiền thuế thu nhập cá nhân: 0 VND`;
    return;
  }

  let taxRate = 0;
  if (taxableIncome <= 60e6) {
    taxRate = 0.05;
  } else if (taxableIncome <= 120e6) {
    taxRate = 0.10;
  } else if (taxableIncome <= 210e6) {
    taxRate = 0.15;
  } else if (taxableIncome <= 384e6) {
    taxRate = 0.20;
  } else if (taxableIncome <= 624e6) {
    taxRate = 0.25;
  } else if (taxableIncome <= 960e6) {
    taxRate = 0.30;
  } else {
    taxRate = 0.35;
  }

  const tax = taxableIncome * taxRate;

  result.textContent = `👉 Họ tên: ${name}; Tiền thuế thu nhập cá nhân: ${tax.toLocaleString()} VND`;
});

// Bài 4:
document.getElementById("button-tivi").addEventListener("click", function () {
  const type = document.getElementById("customerType").value;
  const customerCode = document.getElementById("inputCustomer").value.trim();
  const channels = parseInt(document.getElementById("inputChannel").value) || 0;
  const result = document.getElementById("result-tivi");

  let total = 0;

  if (type === "residential") {
    total = 4.5 + 20.5 + channels * 7.5;
  } else if (type === "business") {
    total = 15 + 75 + channels * 50;
  } else {
    alert("Hãy chọn loại khách hàng");
    return;
  }

  result.textContent = `👉 Mã khách hàng: ${customerCode}; Tiền cáp: $${total.toLocaleString()}`;
});