
const userForm = document.querySelector("#user-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const cityInput = document.querySelector("#city");

const userList = document.querySelector("#user-list");
const userCount = document.querySelector("#user-count");

const submitBtn = document.querySelector("#submit-btn");
const cancelBtn = document.querySelector("#cancel-btn");
const formTitle = document.querySelector("#form-title");



let users = [];

try {
    users = JSON.parse(localStorage.getItem("users")) || [];
    if (!Array.isArray(users)) users = [];
} catch (error) {
    users = [];
}


let editingId = null;



function saveUsers() {
    localStorage.setItem("users", JSON.stringify(users));
}



function displayUsers() {

    userList.innerHTML = "";

    userCount.textContent = `${users.length} Users`;

    if (users.length === 0) {
        userList.innerHTML = `
            <p class="text-center text-slate-400 py-8">
                No users found. Add your first user!
            </p>
        `;
        return;
    }

    users.forEach((user) => {

        const userCard = document.createElement("div");

        userCard.className =
            "border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row justify-between gap-4";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.className = "text-lg font-bold text-slate-800";
        name.textContent = user.name;

        const email = document.createElement("p");
        email.className = "text-slate-500 text-sm mt-1";
        email.textContent = user.email;

        const info = document.createElement("p");
        info.className = "text-slate-600 text-sm mt-2";
        info.textContent = `Age: ${user.age} | City: ${user.city}`;

        details.append(name, email, info);

        const actions = document.createElement("div");
        actions.className = "flex gap-2 items-center";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.dataset.action = "edit";
        editBtn.dataset.id = user.id;
        editBtn.className =
            "bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete";
        deleteBtn.dataset.id = user.id;
        deleteBtn.className =
            "bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg";

        actions.append(editBtn, deleteBtn);

        userCard.append(details, actions);

        userList.append(userCard);

    });
}


userForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const userData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        age: Number(ageInput.value),
        city: cityInput.value.trim()
    };

    if (
        !userData.name ||
        !userData.email ||
        !userData.city ||
        !Number.isInteger(userData.age) ||
        userData.age < 1
    ) {
        alert("Please enter valid information!");
        return;
    }

    if (editingId !== null) {

        users = users.map((user) => {

            if (user.id === editingId) {
                return {
                    ...user,
                    ...userData
                };
            }

            return user;

        });

        editingId = null;

        submitBtn.textContent = "Add User";
        formTitle.textContent = "Add New User";
        cancelBtn.classList.add("hidden");

    } else {

        const newUser = {
            id: crypto.randomUUID(),
            ...userData
        };

        users.push(newUser);

    }

    saveUsers();
    displayUsers();

    userForm.reset();

});


// Event Delegation
userList.addEventListener("click", (e) => {

    const btn = e.target.closest("button");

    if (!btn) return;

    const id = btn.dataset.id;
    const action = btn.dataset.action;

    if (action === "delete") {

        const confirmDelete = confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        users = users.filter((user) => user.id !== id);

        if (editingId === id) {
            resetForm();
        }

        saveUsers();
        displayUsers();

    }


    if (action === "edit") {

        const selectedUser = users.find((user) => user.id === id);

        if (!selectedUser) return;

        nameInput.value = selectedUser.name;
        emailInput.value = selectedUser.email;
        ageInput.value = selectedUser.age;
        cityInput.value = selectedUser.city;

        editingId = id;

        submitBtn.textContent = "Update User";
        formTitle.textContent = "Edit User";

        cancelBtn.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

});



function resetForm() {

    userForm.reset();

    editingId = null;

    submitBtn.textContent = "Add User";
    formTitle.textContent = "Add New User";

    cancelBtn.classList.add("hidden");

}

cancelBtn.addEventListener("click", resetForm);

displayUsers();
