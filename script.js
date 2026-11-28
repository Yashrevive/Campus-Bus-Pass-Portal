var users = [{ id: "12617334", name: "Yash Kumar", pass: "1234" }];
var passes = [
  { id: "P-101", name: "Yash Kumar", reg: "12617334", route: "Phagwara Junction", plan: "Semester", fee: 6000, status: "Approved" },
  { id: "P-102", name: "Aarav Sharma", reg: "12601109", route: "Jalandhar Cantt", plan: "Monthly", fee: 1800, status: "Pending" },
  { id: "P-103", name: "Rohan Verma", reg: "12509832", route: "BH6 Shuttle", plan: "Monthly", fee: 500, status: "Expired" }
];

var currentId = "", currentName = "", isAdmin = false;

function showRegister(show) {
  document.getElementById("authTitle").innerText = show ? "Create Student Account" : "Student / Admin Login";
  document.getElementById("nameField").style.display = show ? "block" : "none";
  document.getElementById("loginBtns").style.display = show ? "none" : "block";
  document.getElementById("regBtns").style.display = show ? "block" : "none";
}

function register() {
  var name = document.getElementById("uname").value.trim();
  var id = document.getElementById("uid").value.trim();
  var pass = document.getElementById("upass").value.trim();

  if (name === "" || id.length !== 8 || isNaN(id) || pass === "") {
    alert("Please enter Full Name, an 8-digit Reg ID, and a Password.");
    return;
  }

  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      alert("This Reg ID is already registered! Click Back to Login.");
      return;
    }
  }

  users.push({ id: id, name: name, pass: pass });
  alert("Account Created for " + name + "! Click Login now.");
  showRegister(false);
}

function login() {
  var id = document.getElementById("uid").value.trim();
  var pass = document.getElementById("upass").value;

  if (id === "admin" && pass === "admin123") {
    currentId = "admin"; currentName = "Admin"; isAdmin = true;
    showPortal(); return;
  }
  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id && users[i].pass === pass) {
      currentId = users[i].id; currentName = users[i].name; isAdmin = false;
      showPortal(); return;
    }
  }
  alert("Invalid Login! Use 12617334 / 1234, admin / admin123, or Create Account.");
}

function showPortal() {
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("mainApp").style.display = "block";
  document.getElementById("topBar").style.display = "block";
  document.getElementById("sName").value = isAdmin ? "" : currentName;
  document.getElementById("sId").value = isAdmin ? "12617334" : currentId;
  updateAdminUI();
  render();
}

function logout() {
  isAdmin = false;
  document.getElementById("mainApp").style.display = "none";
  document.getElementById("topBar").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

function toggleAdmin() {
  if (isAdmin) {
    isAdmin = false;
  } else {
    var pwd = prompt("Restricted Access: Enter Admin Password (admin123):");
    if (pwd === "admin123") isAdmin = true;
    else { alert("Wrong Password!"); return; }
  }
  updateAdminUI();
  render();
}

function updateAdminUI() {
  document.getElementById("userLabel").innerText = currentName + (isAdmin ? " [ADMIN] " : " [STUDENT] ");
  var badge = document.getElementById("lockBadge");
  badge.innerText = isAdmin ? "Admin Unlocked" : "Restricted Access";
  badge.className = isAdmin ? "tag-green" : "tag-red";
  document.getElementById("adminMsg").innerText = isAdmin
    ? "Admin Mode Active: You can approve or renew passes below."
    : "Approval controls are locked. Only Admin can unlock them with password admin123.";
  document.getElementById("lockBtn").innerText = isAdmin ? "Lock Admin Panel" : "Enter Admin Password";
}

function calcFee() {
  var r = document.getElementById("sRoute").value;
  var p = document.getElementById("sPlan").value;
  var rate = (r === "Phagwara Junction") ? 1200 : (r === "Jalandhar Cantt") ? 1800 : (r === "BH6 Shuttle") ? 500 : 0;
  var total = (p === "Semester") ? rate * 5 : rate;
  document.getElementById("feeText").innerText = "Rs. " + total;
  return total;
}

function applyPass() {
  var name = document.getElementById("sName").value.trim();
  var reg = document.getElementById("sId").value.trim();
  var route = document.getElementById("sRoute").value;
  var plan = document.getElementById("sPlan").value;
  if (name === "" || route === "") { alert("Fill all fields!"); return; }

  passes.push({ id: "P-" + (101 + passes.length), name: name, reg: reg, route: route, plan: plan, fee: calcFee(), status: "Pending" });
  alert("Pass Request Submitted!");
  render();
}

function render() {
  var q = document.getElementById("search").value.toLowerCase();
  var f = document.getElementById("filter").value;
  var app = 0, pen = 0, exp = 0, html = "";

  for (var i = 0; i < passes.length; i++) {
    var x = passes[i];
    if (!isAdmin && x.reg !== currentId) continue;

    if (x.status === "Approved") app++;
    else if (x.status === "Pending") pen++;
    else exp++;

    if ((x.name.toLowerCase().indexOf(q) !== -1 || x.route.toLowerCase().indexOf(q) !== -1) && (f === "All" || x.status === f)) {
      var btn = !isAdmin
        ? "<button class='btn-lock' onclick='toggleAdmin()'>Locked</button>"
        : (x.status === "Pending" ? "<button onclick='setStat(" + i + ",\"Approved\")'>Approve</button>"
        : (x.status === "Expired" ? "<button class='btn-gray' onclick='setStat(" + i + ",\"Approved\")'>Renew</button>" : "Active"));

      html += "<tr><td>" + x.id + "</td><td>" + x.name + " (" + x.reg + ")</td><td>" + x.route + "</td><td>" + x.plan + " (Rs." + x.fee + ")</td><td><b>" + x.status + "</b></td><td>" + btn + "</td></tr>";
    }
  }
  document.getElementById("cApp").innerText = app;
  document.getElementById("cPen").innerText = pen;
  document.getElementById("cExp").innerText = exp;
  document.getElementById("tbl").innerHTML = html;
}

function setStat(i, status) {
  passes[i].status = status;
  render();
}