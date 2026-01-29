
function addComplaint() {
  const type = document.getElementById("type").value;
  const desc = document.getElementById("desc").value;

  if (desc === "") {
    alert("Please enter description");
    return;
  }

  const list = document.getElementById("complaintList");
  const li = document.createElement("li");

 li.innerHTML = '<strong>${type}</strong><br>${desc}<br>Status: Open';

  list.appendChild(li);

  document.getElementById("desc").value = "";
}