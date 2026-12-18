const form = document.getElementById("roomForm");
const roomList = document.getElementById("roomList");
const message = document.getElementById("message");
let rooms = [];

async function api(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}

async function loadRooms() {
  try {
    rooms = await api("/api/rooms");
    roomList.innerHTML = "";
    for (const room of rooms) {
      const row = document.createElement("tr");
      const values = [room.roomNumber, room.roomType, room.pricePerNight, room.capacity,
        (room.amenities || []).join(", "), room.status];
      for (const value of values) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      }
      const actions = document.createElement("td");
      const edit = document.createElement("button");
      edit.textContent = "Edit";
      edit.onclick = () => editRoom(room);
      const remove = document.createElement("button");
      remove.textContent = "Delete";
      remove.onclick = () => deleteRoom(room._id);
      actions.append(edit, remove);
      row.appendChild(actions);
      roomList.appendChild(row);
    }
    message.textContent = "";
  } catch (error) {
    message.textContent = error.message;
  }
}

form.onsubmit = async event => {
  event.preventDefault();
  const id = document.getElementById("roomId").value;
  const room = {
    roomNumber: document.getElementById("roomNumber").value,
    roomType: document.getElementById("roomType").value,
    pricePerNight: Number(document.getElementById("pricePerNight").value),
    capacity: Number(document.getElementById("capacity").value),
    amenities: document.getElementById("amenities").value.split(",").map(x => x.trim()).filter(Boolean),
    status: document.getElementById("status").value
  };
  try {
    await api(id ? `/api/rooms/${id}` : "/api/rooms", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(room)
    });
    form.reset();
    document.getElementById("roomId").value = "";
    document.getElementById("cancelEdit").hidden = true;
    message.textContent = "Room saved.";
    await loadRooms();
  } catch (error) {
    message.textContent = error.message;
  }
};

function editRoom(room) {
  document.getElementById("roomId").value = room._id;
  document.getElementById("roomNumber").value = room.roomNumber;
  document.getElementById("roomType").value = room.roomType;
  document.getElementById("pricePerNight").value = room.pricePerNight;
  document.getElementById("capacity").value = room.capacity;
  document.getElementById("amenities").value = (room.amenities || []).join(", ");
  document.getElementById("status").value = room.status;
  document.getElementById("cancelEdit").hidden = false;
}

async function deleteRoom(id) {
  if (!confirm("Delete this room?")) return;
  try {
    await api(`/api/rooms/${id}`, { method: "DELETE" });
    message.textContent = "Room deleted.";
    await loadRooms();
  } catch (error) {
    message.textContent = error.message;
  }
}

document.getElementById("refresh").onclick = loadRooms;
document.getElementById("cancelEdit").onclick = () => {
  form.reset();
  document.getElementById("roomId").value = "";
  document.getElementById("cancelEdit").hidden = true;
};
loadRooms();
