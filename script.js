let users = JSON.parse(localStorage.getItem("users")) || [];

let editIndex = -1;

displayUsers();

/* ADD USER */

function addUser(){

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let age = document.getElementById("age").value.trim();
    let password = document.getElementById("password").value.trim();

    // VALIDATION

    if(name === "" || email === "" || age === "" || password === ""){
        alert("Please fill all fields");
        return;
    }

    // EMAIL VALIDATION

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        alert("Invalid Email");
        return;
    }

    // USER OBJECT

    let user = {
        name,
        email,
        age,
        password
    };

    // ADD OR UPDATE

    if(editIndex === -1){

        users.push(user);

    }else{

        users[editIndex] = user;
        editIndex = -1;
    }

    saveToLocalStorage();

    displayUsers();

    clearForm();
}

/* DISPLAY USERS */

function displayUsers(filteredUsers = users){

    let table = document.getElementById("userTable");

    table.innerHTML = "";

    if(filteredUsers.length === 0){

        table.innerHTML = `
        
        <tr>
            <td colspan="5" class="empty">
                No users found
            </td>
        </tr>
        
        `;
    }

    filteredUsers.forEach((user,index)=>{

        let status = user.age >= 18
        ? "<span style='color:lightgreen'>Adult</span>"
        : "<span style='color:orange'>Minor</span>";

        table.innerHTML += `
        
        <tr>

            <td>${user.name}</td>

            <td>${user.email}</td>

            <td>${user.age}</td>

            <td>${status}</td>

            <td>

                <div class="actions">

                    <button class="edit-btn" onclick="editUser(${index})">
                        <i class="fa-solid fa-pen"></i>
                    </button>

                    <button class="delete-btn" onclick="deleteUser(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </td>

        </tr>
        
        `;
    });

    updateStats();
}

/* DELETE USER */

function deleteUser(index){

    if(confirm("Are you sure you want to delete this user?")){

        users.splice(index,1);

        saveToLocalStorage();

        displayUsers();
    }
}

/* EDIT USER */

function editUser(index){

    let user = users[index];

    document.getElementById("name").value = user.name;

    document.getElementById("email").value = user.email;

    document.getElementById("age").value = user.age;

    document.getElementById("password").value = user.password;

    editIndex = index;

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

/* CLEAR FORM */

function clearForm(){

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("age").value = "";

    document.getElementById("password").value = "";
}

/* SAVE TO LOCAL STORAGE */

function saveToLocalStorage(){

    localStorage.setItem("users",JSON.stringify(users));
}

/* SEARCH */

function searchUser(){

    let searchValue = document
    .getElementById("search")
    .value
    .toLowerCase();

    let filteredUsers = users.filter(user =>

        user.name.toLowerCase().includes(searchValue) ||

        user.email.toLowerCase().includes(searchValue)
    );

    displayUsers(filteredUsers);
}

/* UPDATE STATS */

function updateStats(){

    document.getElementById("totalUsers").innerText = users.length;

    let adults = users.filter(user => user.age >= 18).length;

    let minors = users.filter(user => user.age < 18).length;

    document.getElementById("adultUsers").innerText = adults;

    document.getElementById("minorUsers").innerText = minors;
}

/* EXPORT DATA */

function downloadData(){

    if(users.length === 0){
        alert("No user data available");
        return;
    }

    let content = "USER MANAGEMENT SYSTEM DATA\n";
    content += "=============================\n\n";

    users.forEach((user, index) => {

        content += `User ${index + 1}\n`;
        content += `-------------------\n`;
        content += `Name     : ${user.name}\n`;
        content += `Email    : ${user.email}\n`;
        content += `Age      : ${user.age}\n`;
        content += `Password : ${user.password}\n\n`;

    });

    let blob = new Blob([content], { type: "text/plain" });

    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");

    a.href = url;

    a.download = "users-data.txt";

    a.click();
}