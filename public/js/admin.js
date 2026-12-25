import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {collection, addDoc, onSnapshot, doc, updateDoc, deleteDoc, getDoc} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let editingId = null;
let lastSnapshot = null;

onAuthStateChanged(auth, async (user) => {
  if (!user) return window.location.href = "/";

  try {
    const userDoc = await getDoc(doc(db, "users", user.uid));
    const role = userDoc.exists() ? userDoc.data().role : null;

    if (role !== "admin") {
      document.getElementById("no-access").classList.remove("hidden");
      return;
    }

    document.getElementById("panel").classList.remove("hidden");
    loadOrders();
  } catch (error) {
    console.error(error);
    document.getElementById("no-access").classList.remove("hidden");
  }
});

function loadOrders() {
  const tbody = document.getElementById("orders-body");

  onSnapshot(collection(db, "orders"), (snapshot) => {
    lastSnapshot = snapshot;
    tbody.innerHTML = "";

    snapshot.forEach((docSnap) => {
      const d = docSnap.data();
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td class="px-4 py-2 border-t">${d.address}</td>
        <td class="px-4 py-2 border-t">${d.items}</td>
        <td class="px-4 py-2 border-t">${d.amount}</td>
        <td class="px-4 py-2 border-t">${d.status}</td>
        <td class="px-4 py-2 border-t text-right whitespace-nowrap">
          <button data-edit="${docSnap.id}"
                  class="border rounded-lg px-3 py-1 text-xs mr-2 hover:bg-bg">
            Изменить
          </button>
          <button data-delete="${docSnap.id}"
                  class="border border-danger text-danger rounded-lg px-3 py-1 text-xs hover:bg-danger hover:text-white">
            Удалить
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.edit));
    });
    tbody.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", () => removeOrder(btn.dataset.delete));
    });
  });
}

document.getElementById("add-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await addDoc(collection(db, "orders"), {
      address: document.getElementById("address").value,
      items: document.getElementById("items").value,
      amount: Number(document.getElementById("amount").value),
      status: document.getElementById("status").value
    });
    e.target.reset();
  } catch (error) {
    console.error(error);
  }
});

function openModal(id) {
  const found = lastSnapshot?.docs.find((d) => d.id === id);
  if (!found) return;
  const docData = found.data();

  editingId = id;
  document.getElementById("edit-address").value = docData.address;
  document.getElementById("edit-items").value = docData.items;
  document.getElementById("edit-amount").value = docData.amount;
  document.getElementById("edit-status").value = docData.status;
  document.getElementById("modal").classList.remove("hidden");
}

document.getElementById("save-btn").addEventListener("click", async () => {
  try {
    await updateDoc(doc(db, "orders", editingId), {
      address: document.getElementById("edit-address").value,
      items: document.getElementById("edit-items").value,
      amount: Number(document.getElementById("edit-amount").value),
      status: document.getElementById("edit-status").value
    });
    closeModal();
  } catch (error) {
    console.error(error);
  }
});

document.getElementById("cancel-btn").addEventListener("click", closeModal);

function closeModal() {
  editingId = null;
  document.getElementById("modal").classList.add("hidden");
}

async function removeOrder(id) {
  try {
    await deleteDoc(doc(db, "orders", id));
  } catch (error) {
    console.error(error);
  }
}

document.getElementById("logout-btn").addEventListener("click", async () => {
  try {
    await signOut(auth);
    window.location.href = "/";
  } catch (error) {
    console.error(error);
  }
});