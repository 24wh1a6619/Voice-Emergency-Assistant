let map;

navigator.geolocation.getCurrentPosition(

(position)=>{

const location={

lat:position.coords.latitude,
lng:position.coords.longitude

};

map=new google.maps.Map(
document.getElementById("map"),
{
zoom:14,
center:location
}
);

new google.maps.Marker({
position:location,
map:map
});

}

);