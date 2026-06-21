const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){
document.body.classList.add("light");
}

if(themeToggle){

```
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        localStorage.setItem("theme","light");
        themeToggle.innerHTML = "☀️";
    }
    else{
        localStorage.setItem("theme","dark");
        themeToggle.innerHTML = "🌙";
    }

});
```

}
