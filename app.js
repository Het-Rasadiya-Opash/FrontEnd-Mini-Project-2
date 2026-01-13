var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var orders = [];
var loginSection = document.getElementById("loginSection");
var orderSection = document.getElementById("orderSection");
var orderList = document.getElementById("orderList");
function login() {
    var username = document.getElementById("username")
        .value;
    if (!username)
        return alert("Enter username");
    localStorage.setItem("user", username);
    showOrderSection();
}
function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("orders");
    location.reload();
}
function showOrderSection() {
    loginSection.classList.add("hidden");
    orderSection.classList.remove("hidden");
    loadOrders();
}
function addOrder() {
    var input = document.getElementById("orderInput");
    var qtyInput = document.getElementById("quantityInput");
    if (!input.value || !qtyInput.value) {
        alert("Enter order name and quantity");
        return;
    }
    var newOrder = {
        id: Date.now(),
        name: input.value,
        quantity: Number(qtyInput.value)
    };
    orders.push(newOrder);
    saveOrders();
    input.value = "";
    qtyInput.value = "";
    renderOrders();
}
function editOrder(id) {
    var order = orders.find(function (o) { return o.id === id; });
    if (!order)
        return;
    var newName = prompt("Edit order name", order.name);
    if (!newName)
        return;
    var newQty = prompt("Edit quantity", order.quantity.toString());
    if (!newQty || isNaN(Number(newQty)))
        return;
    orders = orders.map(function (o) {
        return o.id === id
            ? __assign(__assign({}, o), { name: newName, quantity: Number(newQty) }) : o;
    });
    saveOrders();
    renderOrders();
}
function deleteOrder(id) {
    orders = orders.filter(function (o) { return o.id !== id; });
    saveOrders();
    renderOrders();
}
function renderOrders() {
    orderList.innerHTML = "";
    orders.forEach(function (order) {
        var li = document.createElement("li");
        li.innerHTML = "\n      <span>\n        ".concat(order.name, " <strong>(Qty: ").concat(order.quantity, ")</strong>\n      </span>\n      <div>\n        <button onclick=\"editOrder(").concat(order.id, ")\">Edit</button>\n        <button onclick=\"deleteOrder(").concat(order.id, ")\">Delete</button>\n      </div>\n    ");
        orderList.appendChild(li);
    });
}
function saveOrders() {
    localStorage.setItem("orders", JSON.stringify(orders));
}
function loadOrders() {
    var storedOrders = localStorage.getItem("orders");
    orders = storedOrders ? JSON.parse(storedOrders) : [];
    renderOrders();
}
if (localStorage.getItem("user")) {
    showOrderSection();
}
