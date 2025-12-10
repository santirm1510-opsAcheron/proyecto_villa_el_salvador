var map = L.map('map', {
center: [-12.212224805847402, -76.93766510147968],
zoom: 18,
minZoom: 5,
maxZoom: 20,

});

var basemapOSM = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; <ahref="http://osm.org/copyright"> OpenStreetMap</a> contributor'
});
basemapOSM.addTo(map);
