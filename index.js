// Clear Output / Result
function ClearOutput() {
  document.getElementById("output").innerHTML = ""
}


// Print Users in Console

var users = []
function printUsersInConsole() {
  let firstName = document.getElementById("firstName").value;
  let lastName = document.getElementById("lastName").value;
  let inputEmail = document.getElementById("inputEmail").value;
  if (!firstName) {
    alert("Enter Your First Name")
    return;
  }
  if (!lastName) {
    alert("Enter Your Last Name")
    return;
  }
  if (!inputEmail) {
    alert("Enter Your Email")
    return;
  }

  let user = {
    firstName,
    lastName,
    inputEmail,
  }
  user.id = Math.random().toString(36).slice(2)
  user.createdAtTime = new Date().toDateString()

  users.push(user);
  alert("add user successful")

  for (const u of users) {
    console.log(u);
  }

}


// Show Table
function showTable() {
  let firstName = document.getElementById("firstName").value;
  let lastName = document.getElementById("lastName").value;
  let inputEmail = document.getElementById("inputEmail").value;
  if (!firstName) {
    alert("Enter Your First Name")
    return;
  }
  if (!lastName) {
    alert("Enter Your Last Name")
    return;
  }
  if (!inputEmail) {
    alert("Enter Your Email")
    return;
  }
  let user = {
    firstName,
    lastName,
    inputEmail,
  }
  user.id = Math.random().toString(36).slice(2)
  user.createdAtTime = new Date().toDateString()

  users.push(user);
  // document.getElementById('add').addEventListener('click', function (event) {
  //   event.preventDefault(); // Prevents page reload
  //   alert("add user successful")
  // });



  let tableStartingCode = '<div class="table-responsive"><table class="table">'
  let tableEndingCode = '</table></div>'

  let tableHead = '<thead><tr><th scope="col">#</th><th scope="col">First</th><th scope="col">Last</th><th scope="col">Email</th></tr></thead>'
  let tableBody = ''
  for (let i = 0; i < users.length; i++) {
    tableBody += '<tr><th scope="row">' + (i + 1) + '</th><td>' + users[i].firstName + '</td><td>' + users[i].lastName + '</td><td>' + users[i].inputEmail + '</td><tr>'
  }
  let table = tableStartingCode + tableHead + "<tbody>" + tableBody + "</tbody>" + tableEndingCode;
  output.innerHTML = table;

}



document.getElementById('add').addEventListener('click', function (event) {
  event.preventDefault(); // Prevents page reload
  showTable();
  alert("add user successful")

});