
var imgInput = document.querySelector(".photo-input");
var nameInput = document.querySelector(".name");
var phoneNumberInput = document.querySelector(".phone");
var emailInput = document.querySelector(".email");
var addressInput = document.querySelector(".address");
var selectInput = document.querySelector(".select");
var noteInput = document.querySelector(".notes");
var favInput = document.querySelector(".favorite-checkbox");
var emergencyInput = document.querySelector(".emergency-checkbox");
var btn_save = document.querySelector(".save");
var pre = document.querySelector(".pre");
var card = document.querySelector(".contact-card");
var searchInput = document.querySelector(".contact-search");


var currentIndex = null;
var allContact = [];


if (localStorage.getItem("allContact")) {
  allContact = JSON.parse(localStorage.getItem("allContact"));
  display();
  updateStats();
}

//add
function addNewContact() {
  var contact = {
    name: nameInput.value,
    phone: phoneNumberInput.value,
    email: emailInput.value,
    address: addressInput.value,
    select: selectInput.value,
    note: noteInput.value,
    favorite: favInput.checked,
    emergency: emergencyInput.checked
  };

  if (currentIndex === null) {
    allContact.push(contact);
    Swal.fire("Added!", "Contact has been added successfully", "success");
  } else {
    allContact[currentIndex] = contact;
    currentIndex = null;
    btn_save.innerText = "Save Contact";
    Swal.fire("Updated!", "Contact has been updated successfully", "success");
  }

  localStorage.setItem("allContact", JSON.stringify(allContact));
  display();
  updateStats();
  clearInputs();


  var modalEl = document.getElementById('exampleModal');
  var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  modal.hide();
}

//clear
function clearInputs() {
  nameInput.value = "";
  phoneNumberInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  selectInput.value = "";
  noteInput.value = "";
  favInput.checked = false;
  emergencyInput.checked = false;
  imgInput.value = "";
}

//display
function display(arr = allContact) {
  if (arr.length === 0) {
    card.classList.add("d-none");
    pre.classList.remove("d-none");
    return;
  }

  var cartoona = "";
  for (var i = 0; i < arr.length; i++) {
    cartoona += `
      <div class="single-contact border rounded-3 p-3 mb-3 bg-white w-50">
        <div class="contact-header d-flex align-items-center gap-3">
          <div class="avatar"></div>
          <div class="info">
            <h3>${arr[i].name}</h3>
            <p class="d-flex align-items-center gap-2">
              <i class="fa-solid fa-phone iconX p-3 rounded-3" style="color: #155DFC; background-color: #DBEAFE;"></i>
              ${arr[i].phone}
            </p>
          </div>
        </div>
        <div class="mt-3 ps-3 d-flex gap-2">
          <i class="fa-solid fa-envelope icon-purple iconX p-3 rounded-3" style="color:#7F22FE; background-color: #deccf8ff;"></i>
          ${arr[i].email}
        </div>
        <div class="mt-3 ps-3 d-flex gap-2">
          <i class="fa-solid fa-location-dot icon-green iconX p-3 rounded-3" style="color:#009966; background-color: #D0FAE5;"></i>
          ${arr[i].address}
        </div>
        <div class="d-flex mt-3 gap-3 border-top pt-2">
          <div class="ms-auto d-flex gap-2">
            <i onclick="preUpdate(${i})" class="fa-solid fa-pen icon-gray iconX p-3 rounded-3"></i>
            <i onclick="delete_contact(${i})" class="fa-solid fa-trash icon-gray iconX p-3 rounded-3"></i>
          </div>
        </div>
      </div>
    `;
  }

  card.innerHTML = cartoona;
  card.classList.remove("d-none");
  pre.classList.add("d-none");
}


//delete
function delete_contact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      allContact.splice(index, 1);
      localStorage.setItem("allContact", JSON.stringify(allContact));
      display();
      updateStats();
      Swal.fire("Deleted!", "Your Contact has been deleted.", "success");
    }
  });
}

//update
function preUpdate(index) {
  currentIndex = index;

  var modalEl = document.getElementById('exampleModal');
  var modal = new bootstrap.Modal(modalEl);
  modal.show();

  document.getElementById("exampleModalLabel").innerText = "Update Contact";
  btn_save.innerText = "Update Contact";

  nameInput.value = allContact[index].name;
  phoneNumberInput.value = allContact[index].phone;
  emailInput.value = allContact[index].email;
  addressInput.value = allContact[index].address;
  selectInput.value = allContact[index].select;
  noteInput.value = allContact[index].note;
  favInput.checked = allContact[index].favorite;
  emergencyInput.checked = allContact[index].emergency;
}

function updateStats() {
  document.querySelector(".card-total").innerText = allContact.length;
  document.querySelector(".card-favorites").innerText = allContact.filter(c => c.favorite).length;
  document.querySelector(".card-emergency").innerText = allContact.filter(c => c.emergency).length;
}

btn_save.addEventListener("click", function (e) {
  e.preventDefault();
  addNewContact();
});


//search
searchInput.addEventListener("input", search);
function search() {
  var searchArr = [];
  for (var i = 0; i < allContact.length; i++) {
    if (allContact[i].name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      allContact[i].phone.toLowerCase().includes(searchInput.value.toLowerCase()) ||
      allContact[i].email.toLowerCase().includes(searchInput.value.toLowerCase())
    ) {
      searchArr.push(allContact[i])
    }
  }
  display(searchArr);
}

//validation
var selectedInputs = document.querySelectorAll(".selectedInput");
console.log(selectedInputs);
for (var i = 0; i < selectedInputs.length; i++) {
  selectedInputs[i].addEventListener('input', function (e) {
    console.log(e.target)
    var inputId = e.target.id;
    var inputVal = e.target.value;
    validateInput(inputId, inputVal)
  })
}

function validateInput(id,value){
    var regex ={
        fullName:/^[a-z\s]{3,15}$/,
        phoneNumber:/^01[0125][0-9]{8}$/
    }
    var element = document.getElementById(id)
    if(regex[id].test(value)==true){ 
       element.classList.add('is-valid')
       element.classList.remove('is-invalid')
      element.nextElementSibling.classList.replace('d-block','d-none')
      return true;

    }
    else{
        element.classList.add('is-invalid')
         element.classList.remove('valid')
        element.nextElementSibling.classList.replace('d-none','d-block')
        return false;
    }
}