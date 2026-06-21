const user = JSON.parse(localStorage.getItem("user"));

if(user){

```
const username = document.getElementById("username");

if(username){
    username.innerText = user.displayName;
}
```

}
else{

```
// Redirect if not logged in

window.location.href = "login.html";
```

}
