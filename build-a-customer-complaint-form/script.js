const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const orderNo = document.getElementById("order-no");
const productCode = document.getElementById("product-code");
const quantity = document.getElementById("quantity");
const complaintsGroup = document.getElementById("complaints-group");
const complaintDesc = document.getElementById("complaint-description");
const solutionsGroup = document.getElementById("solutions-group");
const solutionDesc = document.getElementById("solution-description");
const submitBtn = document.getElementById("submit-btn");


// Functions //

function isValidName(input) {
  let isTrue = false;
  if (input.length > 0) {
    isTrue = true;
  }
  return isTrue;
}

function isValidEmail(input) {
  let isTrue = false;
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/gi;
  if (regex.test(input)) {
    isTrue = true;
  }
  return isTrue;
}

function isValidOrderNo(input) {
  let isTrue = false;
  const regex = /2024\d{6}/g;
  if (regex.test(input)) {
    isTrue = true;
  }
  return isTrue;
}

function isValidProductCode(input) {
  let isTrue = false;
  const regex = /\w{2}\d{2}-\w\d{3}-\w{2}\d/g;
  if (regex.test(input)) {
    isTrue = true;
  }
  return isTrue;
}

function isValidQuantity(input) {
  let isTrue = false;
  if (input > 0) {
    isTrue = true;
  }
  return isTrue;
}

function isValidComplaintsGroup(input) {
  let isTrue = false;
  let checkBoxes = complaintsGroup.querySelectorAll('[type="checkbox"]')
  checkBoxes.forEach(i => {
    if (i.checked){
      isTrue = true;
    }
  })
  
  return isTrue;
}

function isValidComplaintDesc(input) {
  let isTrue = false;
  const otherCBox = document.getElementById("other-complaint");
  if (!otherCBox.checked) {
    isTrue = true;
  }
  if (otherCBox.checked && complaintDesc.value.length >= 20){
    isTrue = true;
  }

  return isTrue;
}

function isValidSolutionsGroup(input) {
  let isTrue = false;
  const radioBtn = solutionsGroup.querySelectorAll('[type="radio"]');
  radioBtn.forEach(i => {
    if (i.checked) {
      isTrue = true;
    }
  })
  return isTrue;
}

function isValidSolutionDesc(input) {
  let isTrue = false;
  const otherRBtn = document.getElementById("other-solution");
  if (!otherRBtn.checked) {
    isTrue = true;
  }
  if (otherRBtn.checked && solutionDesc.value.length >= 20){
    isTrue = true;
  }
  return isTrue;
}



function validateForm() {
  let obj = new Object();
  obj["full-name"] = isValidName(fullName.value);
  obj["email"] = isValidEmail(email.value);
  obj["order-no"] = isValidOrderNo(orderNo.value)
  obj["product-code"] = isValidProductCode(productCode.value)
  obj["quantity"] = isValidQuantity(quantity.value)
  obj["complaints-group"] = isValidComplaintsGroup(complaintsGroup.value)
  obj["complaint-description"] = isValidComplaintDesc(complaintDesc.value)
  obj["solutions-group"] = isValidSolutionsGroup(solutionsGroup.value)
  obj["solution-description"] = isValidSolutionDesc(solutionDesc.value)


  return obj;
}

function isValid(obj) {
  let isTrue = false;
  let boolArr =  new Array();
  for (let bool in obj) {
    boolArr.push(obj[bool]);
  }

  if (boolArr.every(i => i)) {
    isTrue = true;
  }

  return isTrue;
}


// eventListeners //

fullName.addEventListener("change", (e) => {
  if (isValidName(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

email.addEventListener("change", (e) => {
  if (isValidEmail(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

orderNo.addEventListener("change", (e) => {
  if (isValidOrderNo(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

productCode.addEventListener("change", (e) => {
  if (isValidProductCode(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

quantity.addEventListener("change", (e) => {
  if (isValidQuantity(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

complaintsGroup.addEventListener("change", (e) => {
  console.log(e.target.value)
  if (isValidComplaintsGroup(e.target.value)) {
    complaintsGroup.style.border = "4px solid green";
  } else {
    complaintsGroup.style.border = "4px solid red";
  }
})

complaintDesc.addEventListener("change", (e) => {
  if (isValidComplaintDesc(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

solutionsGroup.addEventListener("change", (e) => {
  if (isValidSolutionsGroup(e.target.value)) {
    solutionsGroup.style.border = "4px solid green";
  } else {
    solutionsGroup.style.border = "4px solid red";
  }
})

solutionDesc.addEventListener("change", (e) => {
  if (isValidSolutionDesc(e.target.value)) {
    e.target.style.border = "4px solid green";
  } else {
    e.target.style.border = "4px solid red";
  }
})

submitBtn.addEventListener("submit", (e) => {
  let submit = isValid(validateForm());
  if (!submit) {
    for (let obj in validateForm()) {
      if (validateForm()[obj]){
        document.getElementById(obj).style.border = "4px solid green";
      } else {
        document.getElementById(obj).style.border = "4px solid red";
      }
    }
  }
})



// console.log(validateForm())










// different version, i didn't like enough //

// const fullName = document.getElementById("full-name");
// const email = document.getElementById("email");
// const orderNo = document.getElementById("order-no");
// const productCode = document.getElementById("product-code");
// const quantity = document.getElementById("quantity");
// const complaintsGroup = document.getElementById("complaints-group");
// const complaintDesc = document.getElementById("complaint-description");
// const solutionsGroup = document.getElementById("solutions-group");
// const solutionDesc = document.getElementById("solution-description");
// const submitBtn = document.getElementById("submit-btn");


// // Functions //

// function isValidName(input) {
//   let isTrue = false;
//   if (input.value.length > 0) {
//     input.style.border = "4px solid green";
//     isTrue = true;
//   } else {
//     input.style.border = "4px solid red";
//     isTrue = false;
//   }
  
//   return isTrue;
// }

// function isValidEmail(input) {
//   let isTrue = false;
//   const regex = /(?<!@)@\S+mail\.\S+/gi;
//   if (regex.test(input.value)) {
//     isTrue = true;
//     input.style.border = "4px solid green";;
//   } else {
//     isTrue = false;
//     input.style.border = "4px solid red";
//   }
//   return isTrue;
// }

// function isValidOrderNo(input) {
//   let isTrue = false;
//   const regex = /2024\d{6}/g;
//   if (regex.test(input.value)) {
//     isTrue = true;
//     input.style.border = "4px solid green";
//   } else {
//     isTrue = false;
//     input.style.border = "4px solid red";
//   }
//   return isTrue;
// }

// function isValidProductCode(input) {
//   let isTrue = false;
//   const regex = /\w{2}\d{2}-\w\d{3}-\w{2}\d/g;
//   if (regex.test(input.value)) {
//     isTrue = true;
//     input.style.border = "4px solid green";
//   } else {
//     isTrue = false;
//     input.style.border = "4px solid red";
//   }
//   return isTrue;
// }

// function isValidQuantity(input) {
//   let isTrue = false;
//   if (input.value > 0) {
//     isTrue = true;
//     input.style.border = "4px solid green";
//   } else {
//     isTrue = false;
//     input.style.border = "4px solid red";
//   }
//   return isTrue;
// }

// function isValidComplaintsGroup(input) {
//   let isTrue = false;
//   let checkBoxes = complaintsGroup.querySelectorAll('[type="checkbox"]')
//   checkBoxes.forEach(i => {
//     if (i.checked){
//       isTrue = true;
//       input.style.border = "4px solid green";
//     } else {
//       isTrue = false;
//       input.style.border = "4px solid red";
//     }
//   })
  
//   return isTrue;
// }

// function isValidComplaintDesc(input) {
//   let isTrue = false;
//   const otherCBox = document.getElementById("other-complaint");
//   if (!otherCBox.checked) {
//     isTrue = true;
//   }
//   if (otherCBox.checked && complaintDesc.value.length >= 20){
//     isTrue = true;
//   }

//   return isTrue;
// }

// function isValidSolutionsGroup(input) {
//   let isTrue = false;
//   const radioBtn = solutionsGroup.querySelectorAll('[type="radio"]');
//   radioBtn.forEach(i => {
//     if (i.checked) {
//       isTrue = true;
//     }
//   })
//   return isTrue;
// }

// function isValidSolutionDesc(input) {
//   let isTrue = false;
//   const otherRBtn = document.getElementById("other-solution");
//   if (!otherRBtn.checked) {
//     isTrue = true;
//   }
//   if (otherRBtn.checked && solutionDesc.value.length >= 20){
//     isTrue = true;
//   }
//   return isTrue;
// }



// function validateForm() {
//   let obj = new Object();
//   obj["full-name"] = isValidName(fullName);
//   obj["email"] = isValidEmail(email);
//   obj["order-no"] = isValidOrderNo(orderNo)
//   obj["product-code"] = isValidProductCode(productCode)
//   obj["quantity"] = isValidQuantity(quantity)
//   obj["complaints-group"] = isValidComplaintsGroup(complaintsGroup)
//   obj["complaint-description"] = isValidComplaintDesc(complaintDesc)
//   obj["solutions-group"] = isValidSolutionsGroup(solutionsGroup)
//   obj["solution-description"] = isValidSolutionDesc(solutionDesc)


//   return obj;
// }

// function isValid(obj) {
//   let isTrue = false;
//   let boolArr =  new Array();
//   for (let bool in obj) {
//     boolArr.push(obj[bool]);
//   }

//   if (boolArr.every(i => i)) {
//     isTrue = true;
//   }

//   return isTrue;
// }


// // eventListeners //

// fullName.addEventListener("change", (e) => {
//   isValidName(e.target);
// })

// email.addEventListener("change", (e) => {
//   isValidEmail(e.target);
// })

// orderNo.addEventListener("change", (e) => {
//   isValidOrderNo(e.target);
// })

// productCode.addEventListener("change", (e) => {
//   isValidProductCode(e.target);
// })

// quantity.addEventListener("change", (e) => {
//   isValidQuantity(e.target);
// })

// complaintsGroup.addEventListener("change", (e) => {
//   isValidComplaintsGroup(e.target);
// })

// complaintDesc.addEventListener("change", (e) => {
//   if (isValidComplaintDesc(e.target.value)) {
//     e.target.style.border = "4px solid green";
//   } else {
//     e.target.style.border = "4px solid red";
//   }
// })

// solutionsGroup.addEventListener("change", (e) => {
//   if (isValidSolutionsGroup(e.target.value)) {
//     e.target.style.border = "4px solid green";
//   } else {
//     e.target.style.border = "4px solid red";
//   }
// })

// solutionDesc.addEventListener("change", (e) => {
//   if (isValidSolutionDesc(e.target.value)) {
//     e.target.style.border = "4px solid green";
//   } else {
//     e.target.style.border = "4px solid red";
//   }
// })

// submitBtn.addEventListener("click", (e) => {
//   console.log(validateForm());
// })



// console.log(validateForm(), "\n\n", isValid(validateForm()))
