async function api(url, options = {}) {
  const response = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
function addCell(row, value) { const cell=document.createElement("td"); cell.textContent=value ?? ""; row.appendChild(cell); return cell; }

// Room management
const roomForm=document.getElementById("roomForm"), roomList=document.getElementById("roomList"), roomMessage=document.getElementById("roomMessage");
let rooms=[];
async function loadRooms(){try{rooms=await api("/api/rooms");roomList.innerHTML="";for(const room of rooms){const row=document.createElement("tr");[room.roomNumber,room.roomType,room.pricePerNight,room.capacity,(room.amenities||[]).join(", "),room.status].forEach(v=>addCell(row,v));const actions=addCell(row,"");const edit=document.createElement("button");edit.textContent="Edit";edit.onclick=()=>editRoom(room);const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>deleteItem("/api/rooms/"+room._id,loadRooms,roomMessage);actions.append(edit,del);roomList.appendChild(row);}roomMessage.textContent="";}catch(e){roomMessage.textContent=e.message;}}
function editRoom(room){document.getElementById("roomId").value=room._id;for(const key of ["roomNumber","roomType","pricePerNight","capacity","status"])document.getElementById(key).value=room[key];document.getElementById("amenities").value=(room.amenities||[]).join(", ");document.getElementById("cancelRoomEdit").hidden=false;}
roomForm.onsubmit=async e=>{e.preventDefault();const id=document.getElementById("roomId").value;const body={roomNumber:roomNumber.value,roomType:roomType.value,pricePerNight:Number(pricePerNight.value),capacity:Number(capacity.value),amenities:amenities.value.split(",").map(x=>x.trim()).filter(Boolean),status:status.value};try{await api(id?`/api/rooms/${id}`:"/api/rooms",{method:id?"PUT":"POST",body:JSON.stringify(body)});roomForm.reset();document.getElementById("roomId").value="";document.getElementById("cancelRoomEdit").hidden=true;roomMessage.textContent="Room saved.";await loadRooms();}catch(err){roomMessage.textContent=err.message;}};
document.getElementById("cancelRoomEdit").onclick=()=>{roomForm.reset();document.getElementById("roomId").value="";document.getElementById("cancelRoomEdit").hidden=true;};
document.getElementById("refreshRooms").onclick=loadRooms;

// Customer management
const customerForm=document.getElementById("customerForm"), customerList=document.getElementById("customerList"), customerMessage=document.getElementById("customerMessage");
let customers=[];
async function loadCustomers(){try{customers=await api("/api/customers");customerList.innerHTML="";for(const customer of customers){const row=document.createElement("tr");[customer.customerName,customer.email,customer.phone,customer.address,customer.idProofType,new Date(customer.createdAt).toLocaleDateString()].forEach(v=>addCell(row,v));const actions=addCell(row,"");const edit=document.createElement("button");edit.textContent="Edit";edit.onclick=()=>editCustomer(customer);const del=document.createElement("button");del.textContent="Delete";del.onclick=()=>deleteItem("/api/customers/"+customer._id,loadCustomers,customerMessage);actions.append(edit,del);customerList.appendChild(row);}customerMessage.textContent="";}catch(e){customerMessage.textContent=e.message;}}
function editCustomer(customer){document.getElementById("customerId").value=customer._id;for(const key of ["customerName","email","phone","address","idProofType"])document.getElementById(key).value=customer[key];document.getElementById("cancelCustomerEdit").hidden=false;}
customerForm.onsubmit=async e=>{e.preventDefault();const id=document.getElementById("customerId").value;const body={customerName:customerName.value,email:email.value,phone:phone.value,address:address.value,idProofType:idProofType.value};try{await api(id?`/api/customers/${id}`:"/api/customers",{method:id?"PUT":"POST",body:JSON.stringify(body)});customerForm.reset();document.getElementById("customerId").value="";document.getElementById("cancelCustomerEdit").hidden=true;customerMessage.textContent="Customer saved.";await loadCustomers();}catch(err){customerMessage.textContent=err.message;}};
document.getElementById("cancelCustomerEdit").onclick=()=>{customerForm.reset();document.getElementById("customerId").value="";document.getElementById("cancelCustomerEdit").hidden=true;};
document.getElementById("refreshCustomers").onclick=loadCustomers;

async function deleteItem(url, reload, output){if(!confirm("Delete this record?"))return;try{await api(url,{method:"DELETE"});output.textContent="Record deleted.";await reload();}catch(e){output.textContent=e.message;}}
loadRooms();loadCustomers();
