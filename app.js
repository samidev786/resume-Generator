const nameInput = document.getElementById("nameInput");
const aboutInput = document.getElementById("aboutInput");
const addressInput = document.getElementById("addressInput");
const professionInput = document.getElementById("professionInput");
const emailInput = document.getElementById("emailInput");
const contactInput = document.getElementById("contactInput");
const skillsNoInput = document.getElementById("skillsNoInput");
const hobbiesNoInput = document.getElementById("hobbiesNoInput");
const langsNoInput = document.getElementById("langsNoInput");
const expsNoInput = document.getElementById("expsNoInput");
const edusNoInput = document.getElementById("edusNoInput");

function submitFunc(e, form) {
    form.style.display = "none"
    e.preventDefault();
    document.getElementById("secondForm").style.display = "block";
Toastify({
  text: "Loading...",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  }
}).showToast();

dynamicInputFunc()

}

let langArr = [];
let skillArr = [];
let hobbyArr = [];
let expArr = [];
let eduArr = [];

function dynamicInputFunc() {

    // Skills
    for (let i = 0; i < skillsNoInput.value; i++) {
        document.getElementById("skillDivInput").innerHTML +=
        `<input type="text" class="skillNameInput" placeholder="Enter Skill ${i+1}" required>`;
    }

    // Hobbies
    for (let i = 0; i < hobbiesNoInput.value; i++) {
        document.getElementById("hobbyDivInput").innerHTML +=
        `<input type="text" class="hobbyNameInput" placeholder="Enter Hobby ${i+1}" required>`;
    }

    // Languages
    for (let i = 0; i < langsNoInput.value; i++) {
        document.getElementById("langDivInput").innerHTML +=
        `<input type="text" class="langNameInput" placeholder="Enter Language ${i+1}" required>`;
    }

    // Work Experience
    for (let i = 0; i < expsNoInput.value; i++) {
        document.getElementById("expDivInput").innerHTML += `
        <div class="exp mb-3">
            <input type="text" class="expRoleInput" placeholder="Enter Job Title for Experience ${i+1}" required>
            <input type="text" class="expCompanyInput" placeholder="Enter Company Name for Experience ${i+1}" required>
            <input type="date" class="expStrtDateInput" placeholder="Start Date" required>
            <input type="date" class="expLastDateInput" placeholder="End Date" required>
        </div>`;
    }

    // Education
    for (let i = 0; i < edusNoInput.value; i++) {
        document.getElementById("eduDivInput").innerHTML += `
        <div class="edu mb-3">
            <input type="text" class="eduRoleInput" placeholder="Enter Degree / Qualification ${i+1}" required>
            <input type="text" class="eduInstInput" placeholder="Enter Institute Name ${i+1}" required>
            <input type="date" class="eduStrtDateInput" placeholder="Start Date" required>
            <input type="date" class="eduLastDateInput" placeholder="End Date" required>
        </div>`;
    }
}

function secondSubmitFunc(event) {
    event.preventDefault();

    let skillsInputArr = document.querySelectorAll(".skillNameInput");
    let hobbiesInputArr = document.querySelectorAll(".hobbyNameInput");
    let langsInputArr = document.querySelectorAll(".langNameInput");
    let edusInputArr = document.querySelectorAll(".edu");
    let expsInputArr = document.querySelectorAll(".exp");

    // Skills
    for (let i = 0; i < skillsInputArr.length; i++) {
        skillArr.push(skillsInputArr[i].value);
    }

    // Hobbies
    for (let i = 0; i < hobbiesInputArr.length; i++) {
        hobbyArr.push(hobbiesInputArr[i].value);
    }

    // Languages
    for (let i = 0; i < langsInputArr.length; i++) {
        langArr.push(langsInputArr[i].value);
    }

    // Education
    for (let i = 0; i < edusInputArr.length; i++) {
        eduArr.push({
            degree: edusInputArr[i].querySelector(".eduRoleInput").value,
            institute: edusInputArr[i].querySelector(".eduInstInput").value,
            strt: edusInputArr[i].querySelector(".eduStrtDateInput").value,
            end: edusInputArr[i].querySelector(".eduLastDateInput").value
        });
    }

    // Experience
    for (let i = 0; i < expsInputArr.length; i++) {
        expArr.push({
            role: expsInputArr[i].querySelector(".expRoleInput").value,
            company: expsInputArr[i].querySelector(".expCompanyInput").value,
            strt: expsInputArr[i].querySelector(".expStrtDateInput").value,
            end: expsInputArr[i].querySelector(".expLastDateInput").value
        });
    }

    saveAllData();
}

function saveAllData() {
    localStorage.setItem("nameKey", nameInput.value);
    localStorage.setItem("aboutKey", aboutInput.value);
    localStorage.setItem("adressKey", addressInput.value);
    localStorage.setItem("emailKey", emailInput.value);
    localStorage.setItem("contactKey", contactInput.value);
    localStorage.setItem("professionKey", professionInput.value);

    localStorage.setItem("skillArrKey", JSON.stringify(skillArr));
    localStorage.setItem("langArrKey", JSON.stringify(langArr));
    localStorage.setItem("hobbyArrKey", JSON.stringify(hobbyArr));
    localStorage.setItem("eduArrKey", JSON.stringify(eduArr));
    localStorage.setItem("expArrKey", JSON.stringify(expArr));
Toastify({
  text: "Generating CV...",
  className: "info",
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  }
}).showToast();
    setTimeout(function(){
        window.location.href = "template.html";
    },2000)
}
