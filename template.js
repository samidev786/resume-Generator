Toastify({
  text: "CV Generated Successfully!",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  }
}).showToast();

const Name = localStorage.getItem("nameKey");
const email = localStorage.getItem("emailKey");
const contact = localStorage.getItem("contactKey");
const adress = localStorage.getItem("adressKey");
const aboutPara = localStorage.getItem("aboutKey");
const profession = localStorage.getItem("professionKey");

// arrays
const skillArr = JSON.parse(localStorage.getItem("skillArrKey"));
const hobbyArr = JSON.parse(localStorage.getItem("hobbyArrKey"));
const langArr = JSON.parse(localStorage.getItem("langArrKey"));
const eduArr = JSON.parse(localStorage.getItem("eduArrKey"));
const expArr = JSON.parse(localStorage.getItem("expArrKey"));

// assignment
document.getElementById("userName").innerText = Name;
document.getElementById("aboutPara").innerText = aboutPara;
document.getElementById("profession").innerText = profession;
document.getElementById("contact").innerText = contact;
document.getElementById("email").innerText = email;
document.getElementById("address").innerText = adress;
document.getElementById("profession").innerText = profession;


// for skills assigment 
for(var i=0;i<skillArr.length;i++){
    document.getElementById("skillUl").innerHTML +=  
    `<li class="skill">${skillArr[i]}</li>`;
}

// for langs assigment 
for(var i=0;i<langArr.length;i++){
    document.getElementById("langUl").innerHTML +=  
    `<li class="lang">${langArr[i]}</li>`;
}
// for hobbies assigment 
for(var i=0;i<hobbyArr.length;i++){
    document.getElementById("hobbyUl").innerHTML +=  
    `<li class="hobby">${hobbyArr[i]}</li>`;
}

// for education assignment 
for(var i=0;i<eduArr.length;i++){
    document.getElementById("edu").innerHTML +=  
    `<h5 class="eduSubject">${eduArr[i].degree}</h5>
     <p class="m-0"><span class="eduStrtDate">${eduArr[i].strt}</span> - <edu class="endDate">${eduArr[i].end}</edu></p>
     <p class="mx-0 mt-0 mb-4"><span class="eduInstitute">${eduArr[i].institute}</span></p>`;
}

// for experience assignment 
for(var i=0;i<eduArr.length;i++){
    document.getElementById("exp").innerHTML +=  
    ` <h5 class="expProfession m-0">${expArr[i].role}</h5>
      <div class="d-flex justify-content-between">
      <p class="expCountry m-0">${expArr[i].company}</p>
      <p class='mx-0 mt-0 mb-4'><span class="expStrtDate">${expArr[i].strt}</span> - <span class="expEnd">${expArr[i].end}</span></p>`;
}


    const cv = document.querySelector(".resume");

    html2canvas(cv).then(canvas => {
        const link = document.createElement("a");
        link.download = "resume.png";
        link.href = canvas.toDataURL();
        link.click();
    });

