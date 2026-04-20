// SEARCH EMPLOYEE
function searchEmployee(){

let id = document.getElementById("id").value

fetch("http://127.0.0.1:5000/employees")
.then(res=>res.json())
.then(data=>{

let emp = data.find(e => e.id == id)

if(emp){
document.getElementById("name").value = emp.name
document.getElementById("email").value = emp.email
document.getElementById("department").value = emp.department
document.getElementById("salary").value = emp.salary
}
else{
alert("Employee not found")
}

})

}

// SAVE EMPLOYEE
function saveEmployee(){

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let department = document.getElementById("department").value
let salary = document.getElementById("salary").value

fetch("http://127.0.0.1:5000/add",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:name,
email:email,
department:department,
salary:salary
})
})
.then(res=>res.json())
.then(data=>{
alert(data.message)
})
}



// UPDATE EMPLOYEE
function updateEmployee(){

let id = document.getElementById("id").value
let name = document.getElementById("name").value
let email = document.getElementById("email").value
let department = document.getElementById("department").value
let salary = document.getElementById("salary").value

fetch(`http://127.0.0.1:5000/update/${id}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
name:name,
email:email,
department:department,
salary:salary
})
})
.then(res=>res.json())
.then(data=>{
alert(data.message)
})

}


// DELETE EMPLOYEE
function deleteEmployee(){

let id = document.getElementById("id").value

fetch(`http://127.0.0.1:5000/delete/${id}`,{
method:"DELETE"
})
.then(res=>res.json())
.then(data=>{
alert(data.message)
})

}


// CLEAR FORM
function clearForm(){

document.getElementById("id").value=""
document.getElementById("name").value=""
document.getElementById("email").value=""
document.getElementById("department").value=""
document.getElementById("salary").value=""
document.getElementById("address").value=""
document.getElementById("gender").value=""

}

function openViewPage(){
    window.location.href = "/templates/view.html";
}

fetch("http://127.0.0.1:5000/employees")
.then(res => res.json())
.then(data => {

let table = document.getElementById("tableBody")

data.forEach(emp => {

let row = `
<tr>
<td>${emp.id}</td>
<td>${emp.name}</td>
<td>${emp.email}</td>
<td>${emp.department}</td>
<td>${emp.salary}</td>
</tr>
`

table.innerHTML += row

})

})