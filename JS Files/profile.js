const user=
JSON.parse(localStorage.getItem("user"));

document.getElementById(
"name"
).innerText=user.displayName;

document.getElementById(
"email"
).innerText=user.email;

document.getElementById(
"avatar"
).src=user.photoURL;