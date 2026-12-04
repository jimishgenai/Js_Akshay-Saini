// 1. EMPLOYEE DATA
const employees = [
    { 
        id: 1, 
        name: "Asha", 
        skills: ["React"], 
        experience: 3 
    },
    { 
        id: 2, 
        name: "Raj", 
        skills: ["React", "Node"], 
        experience: 5 
    }
];
console.log(employees);

// 2. DISPLAY EMPLOYEES
function displayEmployees(data) {

    let rows = "";

    data.forEach(function(emp) {
        rows += "<tr>";
        rows += "<td>" + emp.id + "</td>";
        rows += "<td>" + emp.name + "</td>";
        rows += "<td>" + emp.skills.join(", ") + "</td>";
        rows += "<td>" + emp.experience + "</td>";
        rows += "</tr>";
    });

    document.getElementById("employeeBody").innerHTML = rows;
    console.log("Emplyee Data: "+data);
}

// 3. GET EMPLOYEE INPUT
function getEmployeeData() {
    let id = Number(document.getElementById("empId").value);
    let name = document.getElementById("empName").value;
    let skills = document.getElementById("empSkills").value.split(",");
    let experience = Number(document.getElementById("empExperience").value);

    if (!id || !name.trim() || !skills.join("").trim() ||
        document.getElementById("empExperience").value === "" ||
        experience < 0) {

        throw new Error("Please enter valid employee details.");
    }

    let employee = {
        id: id,
        name: name.trim(),
        skills: skills.map(function(skill) {
            return skill.trim();
        }),
        experience: experience
    };

    // Check data in console
    console.log("Employee ID:", id);
    console.log("Employee Name:", name);
    console.log("Employee Skills:", skills);
    console.log("Employee Experience:", experience);
    console.log("Complete Employee Data:", employee);

    return employee;
}

// 4. ADD EMPLOYEE

function addEmployee() {

    try {

        let newEmployee = getEmployeeData();

        let employee = employees.find(function(emp) {
            return emp.id === newEmployee.id;
        });

        if (employee) {
            throw new Error("Employee ID already exists.");
        }

        employees.push(newEmployee);

        refreshData();

        showMessage("Employee added successfully!");

    }
    catch(error) {
        showMessage(error.message);
    }

}


// 5. UPDATE EMPLOYEE

function updateEmployee() {

    try {

        let updatedEmployee = getEmployeeData();

        let employee = employees.find(function(emp) {
            return emp.id === updatedEmployee.id;
        });

        if (!employee) {
            throw new Error("Employee not found.");
        }

        employee.name = updatedEmployee.name;
        employee.skills = updatedEmployee.skills;
        employee.experience = updatedEmployee.experience;

        refreshData();

        showMessage("Employee updated successfully!");

    }
    catch(error) {
        showMessage(error.message);
    }

}


// 6. DELETE EMPLOYEE

function deleteEmployee() {

    try {

        let id = Number(document.getElementById("empId").value);

        let index = employees.findIndex(function(emp) {
            return emp.id === id;
        });

        if (index === -1) {
            throw new Error("Employee not found.");
        }

        employees.splice(index, 1);

        refreshData();

        showMessage("Employee deleted successfully!");

    }
    catch(error) {
        showMessage(error.message);
    }

}


// 7. FIND EMPLOYEE BY ID

function findEmployee() {

    try {

        let id = Number(document.getElementById("findId").value);

        let employee = employees.find(function(emp) {
            return emp.id === id;
        });

        if (!employee) {
            throw new Error("Employee not found.");
        }

        displayEmployees([employee]);

        showMessage("Employee found successfully!");

    }
    catch(error) {
        showMessage(error.message);
    }

}


// 8. FILTER EMPLOYEES BY SKILL

function filterBySkill() {

    let skill = document.getElementById("isSkills").value.toLowerCase();

    let result = employees.filter(function(emp) {

        return emp.skills.some(function(item) {
            return item.toLowerCase().includes(skill);
        });

    });

    displayEmployees(result);

}


// 9. SORT EMPLOYEES BY EXPERIENCE

function sortEmployees() {

    let order = document.getElementById("isExperience").value;

    let result = [...employees];

    result.sort(function(a, b) {

        if (order === "asc") {
            return a.experience - b.experience;
        }

        return b.experience - a.experience;

    });

    displayEmployees(result);

}


// 10. TOTAL AND AVERAGE EXPERIENCE

function calculateAverageExperience() {

    let total = employees.reduce(function(sum, emp) {
        return sum + emp.experience;
    }, 0);

    let average = employees.length ? total / employees.length : 0;

    let names = employees.map(function(emp) {
        return emp.name;
    }).join(", ");

    document.getElementById("averageExperience").innerHTML =

        "Employees: " + names +
        " | Total Experience: " + total + " Years" +
        " | Average Experience: " + average.toFixed(2) + " Years";

}


// 11. SIMULATE API CALL

function getEmployeesFromAPI() {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            if (employees.length > 0) {
                resolve(employees);
            }
            else {
                reject("No employee data found.");
            }

        }, 1000);

    });

}


// 12. LOAD EMPLOYEES USING ASYNC / AWAIT

async function loadEmployees() {

    try {

        showMessage("Loading employees...");

        let data = await getEmployeesFromAPI();

        displayEmployees(data);

        calculateAverageExperience();

        showMessage("Employees loaded successfully!");

    }
    catch(error) {
        showMessage(error.message || error);
    }

}


// 13. REFRESH TABLE AND CALCULATE AVERAGE

function refreshData() {

    displayEmployees(employees);

    calculateAverageExperience();

}


// 14. DISPLAY MESSAGE

function showMessage(message) {

    document.getElementById("message").innerHTML = message;

}


// 15. START APPLICATION

loadEmployees();