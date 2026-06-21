import {
signInWithPopup
}
from
"https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

import {
auth,
provider
}
from "./firebase-config.js";

window.googleLogin=()=>{

signInWithPopup(auth,provider)

.then(result=>{

const user=result.user;

localStorage.setItem(
"user",
JSON.stringify(user)
);

window.location.href=
"dashboard.html";

});

};