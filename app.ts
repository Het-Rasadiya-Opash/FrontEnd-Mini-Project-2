interface Order {
  id: number;
  name: string;
  quantity: number;
}

let orders: Order[] = [];

const loginSection = document.getElementById("loginSection")!;
const orderSection = document.getElementById("orderSection")!;
const orderList = document.getElementById("orderList")! as HTMLUListElement;

function login(): void {
  const username = (document.getElementById("username") as HTMLInputElement)
    .value;
  if (!username) return alert("Enter username");

  localStorage.setItem("user", username);
  showOrderSection();
}

function logout(): void {
  localStorage.removeItem("user");
  localStorage.removeItem("orders");
  location.reload();
}

function showOrderSection(): void {
  loginSection.classList.add("hidden");
  orderSection.classList.remove("hidden");
  loadOrders();
}

function addOrder(): void {
  const input = document.getElementById("orderInput") as HTMLInputElement;
  const qtyInput = document.getElementById("quantityInput") as HTMLInputElement;

  if (!input.value || !qtyInput.value) {
    alert("Enter order name and quantity");
    return;
  }
  
  const newOrder: Order = {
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


function editOrder(id: number): void {
  const order = orders.find(o => o.id === id);
  if (!order) return;

  const newName = prompt("Edit order name", order.name);
  if (!newName) return;

  const newQty = prompt("Edit quantity", order.quantity.toString());
  if (!newQty || isNaN(Number(newQty))) return;

  orders = orders.map(o =>
    o.id === id
      ? { ...o, name: newName, quantity: Number(newQty) }
      : o
  );

  saveOrders();
  renderOrders();
}


function deleteOrder(id: number): void {
  orders = orders.filter((o) => o.id !== id);
  saveOrders();
  renderOrders();
}

function renderOrders(): void {
  orderList.innerHTML = "";

  orders.forEach(order => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>
        ${order.name} <strong>(Qty: ${order.quantity})</strong>
      </span>
      <div>
        <button onclick="editOrder(${order.id})">Edit </button>
        <button onclick="deleteOrder(${order.id})">Delete</button>
      </div>
    `;
    orderList.appendChild(li);
  });
}


function saveOrders(): void {
  localStorage.setItem("orders", JSON.stringify(orders));
}

function loadOrders(): void {
  const storedOrders = localStorage.getItem("orders");
  orders = storedOrders ? JSON.parse(storedOrders) : [];
  renderOrders();
}

if (localStorage.getItem("user")) {
  showOrderSection();
}
