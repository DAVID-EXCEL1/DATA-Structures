/* =========================
Step 1: Get the page elements
   ========================= */
const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const list = document.getElementById("itemList");
const clearBtn = document.getElementById("clearBtn");
const countBox = document.getElementById("itemCount");

/* =========================
Step 2: Create a storage name
   ========================= */
const STORAGE_KEY = "miniMartItems"; //------------------ We now know

/* =========================
Step 3: Create an empty list to hold items
   ========================= */
let items = [];

/* =========================
Step 4: Load saved items from browser storage
   ========================= */
function loadItems() {
    const savedItems = localStorage.getItem(STORAGE_KEY);
// localstorage.setItem("miniMartItems", items)
// localstorage.get("miniMartItems") // get the items from local storage
    if (savedItems) {
        items = JSON.parse(savedItems); // we now know
    } else {
        items = [];
    }

    showItems(); // We dont know yetttttttttttttttttttttttttttttttt
}

/* =========================
   Step 5: Save the items back to storage
   ========================= */
function saveItems() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    updateCount(); // We dont know yetttttttttttttttttttttttttttttttt
}


/* =========================
   Step 6: Show the items on the page
   ========================= */
function showItems() {
    list.innerHTML = "";

    if (items.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty";
        emptyMessage.textContent = "No items yet. Type one and press add.";
        list.appendChild(emptyMessage);
        updateCount();
        return;
    }

    items.forEach((item, index) => {
        const li = document.createElement("li");
        li.className = "list-item";

        const textWrap = document.createElement("div");
        textWrap.className = "item-text";

        if (item.done) {
            textWrap.classList.add("done");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.done;
        checkbox.dataset.index = index;

        const span = document.createElement("span");
        span.textContent = item.name;

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-btn";
        removeBtn.textContent = "Remove";
        removeBtn.dataset.index = index;

        textWrap.appendChild(checkbox);
        textWrap.appendChild(span);
        li.appendChild(textWrap);
        li.appendChild(removeBtn);
        list.appendChild(li);
    });

    updateCount();
}

/* =========================
   Step 7: Update the item count display
   ========================= */
function updateCount() {
    const total = items.length;
    countBox.innerHTML = `${total} item${total === 1 ? "" : "s"}`;
}

/* =========================
   Step 8: Add a new item when the form is submitted
   ========================= */
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const newItemName = input.value.trim();

    if (newItemName) {
        items.push({ name: newItemName, done: false });
        saveItems();
        showItems();
        input.value = "";
        input.focus();
    }
});

/* =========================
   Step 9: Remove an item or mark it as done
   ========================= */
list.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-btn")) {
        const index = Number(event.target.dataset.index);
        items.splice(index, 1);
        saveItems();
        showItems();
    }
});

list.addEventListener("change", function (event) {
    if (event.target.type === "checkbox") {
        const index = Number(event.target.dataset.index);
        items[index].done = event.target.checked;
        saveItems();
        showItems();
    }
});

/* =========================
   Step 10: Clear every item from the list
   ========================= */
clearBtn.addEventListener("click", function () {
    items = [];
    saveItems();
    showItems();
});

/* =========================
   Step 11: Start the app when the page opens
   ========================= */
loadItems();
