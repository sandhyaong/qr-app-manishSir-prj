// import { Component, OnInit } from '@angular/core';
 
// declare const L: any;
 
// @Component({
//   selector: 'app-view-map',
//   templateUrl: './view-map.page.html',
//   styleUrls: ['./view-map.page.scss'],
// })
// export class ViewMapPage implements OnInit {
//   title = 'locationApp';
//   mymap: any;
//   marker: any;
//   line: any;
 
//   constructor() { }
 
//   ngOnInit() {
//     if (!navigator.geolocation) {
//       console.log("Location is not supported");
//       return;
//     }
 
//     navigator.geolocation.getCurrentPosition((position) => {
//       const coords = position.coords;
//       console.log(`lat: ${position.coords.latitude}, lon: ${position.coords.longitude}`);
//       this.initMap(coords.latitude, coords.longitude);
//     }, (error) => {
//       console.error(error);
//     });
 
//     this.watchPosition();
//   }
 
//   initMap(lat: number, lon: number) {
//     this.mymap = L.map('map').setView([lat, lon], 13);
//     L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       maxZoom: 19,
//       attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//     }).addTo(this.mymap);
 
//     this.marker = L.marker([lat, lon]).addTo(this.mymap);
//     this.marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();
//     this.line = L.polyline([]).addTo(this.mymap);
 
//     this.updatePolyline({ lat: lat, lon: lon });
//   }
 
//   updatePolyline(position: any) {
//     const lat = parseFloat(position.lat);
//     const lon = parseFloat(position.lon);
//     const point = { lat: lat, lng: lon };
 
//     if (this.marker) {
//       this.marker.setLatLng(point);
//     } else {
//       this.marker = L.marker(point).addTo(this.mymap);
//     }
 
//     this.line.addLatLng(point);
//   }
 
//   watchPosition() {
//     const id = navigator.geolocation.watchPosition((position) => {
//       console.log(`lat: ${position.coords.latitude}, lon: ${position.coords.longitude}`);
//       this.updatePolyline({
//         lat: position.coords.latitude,
//         lon: position.coords.longitude
//       });
//     }, (err) => {
//       console.error(err);
//     }, {
//       enableHighAccuracy: true,
//       timeout: 5000,
//     });
//   }
// }
 
 
// testing purpose draw line
import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ApiService } from '../shared/services/api.service';
declare const L: any;
 
@Component({
  selector: 'app-view-map2',
  templateUrl: './view-map2.page.html',
  styleUrls: ['./view-map2.page.scss'],
})
export class ViewMap2Page implements OnInit {
  title = 'locationApp';
  mymap: any;
  marker: any;
  line: any;
  pols : any;

  constructor(
 
    private navctrl: NavController,
    private api : ApiService
  ) { }
 
  ngOnInit() {
    if (!navigator.geolocation) {
      console.log("Location is not supported");
      return;
    }
 
    navigator.geolocation.getCurrentPosition((position) => {
      const coords = position.coords;
      console.log(`lat: ${position.coords.latitude}, lon: ${position.coords.longitude}`);
      this.initMap();
    }, (error) => {
      console.error(error);
    });
 
    // this.getLocations();
  }
 
//   initMap(lat: number, lon: number) {
 
   
 
//     const companyId = Number(localStorage.getItem('companyId'));
//     const siteId = Number(localStorage.getItem('siteId'));
//     this.api.post('Loaction/Loc_details',{siteId:siteId,companyId:companyId}).subscribe((resp: any) => {
//       if (resp.status) {
//         this.pols=resp.userInf
//         console.log('response perticular log', resp);
//       }
//     });
   
//     this.mymap = L.map('map').setView([lat, lon], 13);
//     L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       maxZoom: 19,
//       attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//     }).addTo(this.mymap);
 
//     this.marker = L.marker([lat, lon]).addTo(this.mymap);
//     this.marker.bindPopup("<b>You are here!</b>").openPopup();
//     this.line = L.polyline([lat,lon])
 
//     // Fixed location for Mysore Palace
//     for(let i = 0;  i < this.pols.length; i++ ){
// let  name  =  L.marker([this.pols[i].latitude, this.pols[i].longitude]).addTo(this.mymap);
// name.bindPopup(`<b>${this.pols[i].locationName}</b>`).openPopup();
// this.line = L.polyline([lat,lon], );
 
 
//     }
//     // const mysorePalaceCoords = { lat: 12.3051, lon: 76.6551 };
//     // const mysorePalaceMarker = L.marker([mysorePalaceCoords.lat, mysorePalaceCoords.lon]).addTo(this.mymap);
//     // const mandya = L.marker(['12.523731','  76.894684']).addTo(this.mymap);
//     // const ramnagar = L.marker(['12.715035','  77.281296']).addTo(this.mymap);
 
//     // mysorePalaceMarker.bindPopup("<b>Mysore Palace</b>").openPopup();
//     // mandya.bindPopup("<b>Mandya</b>").openPopup();
//     // ramnagar.bindPopup("<b>Rama Nagara</b>").openPopup();
 
 
//     // Draw polyline between current location and Mysore Palace
//     // this.line = L.polyline([
//     //   [lat, lon],
//     //   ['12.715035','  77.281296'],
//     //   ['12.523731','  76.894684'],
//     //   [mysorePalaceCoords.lat, mysorePalaceCoords.lon],
 
//     // ], { color: 'red' }).addTo(this.mymap);
 
//     let polylinePoints = this.pols.map(point => [point.latitude, point.longitude]);
// polylinePoints.unshift([lat, lon]); // Add current location at the start
// // polylinePoints.push([mysorePalaceCoords.lat, mysorePalaceCoords.lon]); // Add Mysore Palace at the end
 
// this.line = L.polyline(polylinePoints, { color: 'blue' }).addTo(this.mymap);
// console.log(this.line)
//   }
 
initMap() {
  const companyId = localStorage.getItem('companyId');
  const siteId = localStorage.getItem('siteId');
  const postdata = {
    siteId: siteId,
    companyId: companyId
  } as {
    siteId: string | null;
    companyId: string | null;
    N_Log_id?: string | null;
  };
  
  if (localStorage.getItem('details_od_logid')) {
    console.log("nlogid there",localStorage.getItem('details_od_logid') )
    postdata.N_Log_id = localStorage.getItem('details_od_logid');
  }
// Make sure the rest of the logic runs after the API call completes
this.api.post('Loaction/Loc_details', postdata).subscribe((resp: any) => {
  if (resp.status) {
    this.pols = resp.userInf;
    console.log('Response:', resp);
 
      // Initialize the map with the first location in the pols array
      const firstLocation = resp.userInf[resp.userInf.length-1]; // Get the first location
      this.mymap = L.map('map').setView([firstLocation.latitude, firstLocation.longitude], 13);
 
      // Add the tile layer
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(this.mymap);
 
      // Define custom icon for the location marker
      const locationIcon = L.icon({
        iconUrl: 'assets/location-icon.png', // Path to your custom location icon image
        iconSize: [32, 32], // Size of the icon
        iconAnchor: [16, 32], // Anchor point of the icon (centered at the bottom)
        popupAnchor: [0, -32] // Where the popup should open relative to the icon
      });
 
      // Add markers for each location
      for (let i = 0; i < resp.userInf.length; i++) {
        if(resp.userInf[i].isVisited){
          const lat = parseFloat(resp.userInf[i].latitude);
          const lon = parseFloat(resp.userInf[i].longitude);
          // Add marker with custom icon and bind popup with the location name
          let marker = L.marker([lat, lon], { icon: locationIcon }).addTo(this.mymap);
          marker.bindPopup(`<b>${resp.userInf[i].locationName}${resp.userInf[i].visitedtime}</b> `).openPopup(); // Bind popup and open by default
        }
      }
 
      // Add polyline connecting all points in pols
      let polylinePoints = resp.userInf.map((point:any) => {
        if(point.isVisited){
         return [parseFloat(point.latitude), parseFloat(point.longitude)]
        }
      }
        );
      this.line = L.polyline(polylinePoints, {
        color: 'blue',       // Line color
        weight: 5,           // Line thickness
        opacity: 0.7,        // Line transparency
        dashArray: '5, 10'   // Dashed line pattern
      }).addTo(this.mymap);
     
      console.log('Polyline:', this.line);
    } else {
      console.error('API call failed:', resp.message);
    }
  }, (error) => {
    console.error('API error:', error);
  });
}
 
 
 
 
  navigateTo(page: string) {
    this.navctrl.navigateForward(`/${page}`);
  }
getLocations()
{
  const companyId = localStorage.getItem('companyId');
  const siteId = localStorage.getItem('siteId');
 
  const userId = localStorage.getItem('userID');

   const details = localStorage.getItem('details_od_logid') ? localStorage.getItem('details_od_logid') : '';
  // Make sure the rest of the logic runs after the API call completes
  this.api.get(`Loaction/UserLogInfo?userId=${userId}&companyId=${companyId}&siteId=${siteId}&Log_Id=${details}`).subscribe(async (resp: any) => {
    if (resp.status) {
      this.pols=resp.userInf
      console.log('response perticular log', resp);
    }
  });
}
}
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
// import { Component, OnInit } from '@angular/core';
 
// declare const L: any;
 
// @Component({
//   selector: 'app-view-map',
//   templateUrl: './view-map.page.html',
//   styleUrls: ['./view-map.page.scss'],
// })
// export class ViewMapPage implements OnInit {
//   title = 'locationApp';
//   mymap: any;
//   marker: any;
//   line: any;
//   positions: any[] = []; // Array to store positions
//   totalDistance: number = 0;
 
//   constructor() { }
 
//   ngOnInit() {
//     if (!navigator.geolocation) {
//       console.log("Location is not supported");
//       return;
//     }
 
//     navigator.geolocation.getCurrentPosition((position) => {
//       const coords = position.coords;
//       console.log(`lat: ${coords.latitude}, lon: ${coords.longitude}`);
//       this.initMap(coords.latitude, coords.longitude);
//     }, (error) => {
//       console.error(error);
//     });
 
//     this.watchPosition();
//   }
 
//   initMap(lat: number, lon: number) {
//     this.mymap = L.map('map').setView([lat, lon], 13);
//     L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//       maxZoom: 19,
//       attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//     }).addTo(this.mymap);
 
//     this.marker = L.marker([lat, lon]).addTo(this.mymap);
//     this.marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();
//     this.line = L.polyline([]).addTo(this.mymap);
 
//     this.positions.push([lat, lon]); // Store initial position
//   }
 
//   updatePolyline(position: any) {
//     const lat = parseFloat(position.lat);
//     const lon = parseFloat(position.lon);
//     const point = { lat: lat, lng: lon };
 
//     this.positions.push([lat, lon]); // Store new position
 
//     if (this.positions.length > 1) {
//       this.totalDistance += this.calculateDistance(
//         this.positions[this.positions.length - 2],
//         this.positions[this.positions.length - 1]
//       );
//     }
 
//     if (this.marker) {
//       this.marker.setLatLng(point);
//     } else {
//       this.marker = L.marker(point).addTo(this.mymap);
//     }
 
//     this.line.addLatLng(point);
//   }
 
//   watchPosition() {
//     const id = navigator.geolocation.watchPosition((position) => {
//       console.log(`lat: ${position.coords.latitude}, lon: ${position.coords.longitude}`);
//       this.updatePolyline({
//         lat: position.coords.latitude,
//         lon: position.coords.longitude
//       });
//     }, (err) => {
//       console.error(err);
//     }, {
//       enableHighAccuracy: true,
//       timeout: 5000,
//     });
//   }
 
//   calculateDistance(start: any, end: any): number {
//     const lat1 = start[0];
//     const lon1 = start[1];
//     const lat2 = end[0];
//     const lon2 = end[1];
 
//     const R = 6371; // Radius of the Earth in km
//     const dLat = this.deg2rad(lat2 - lat1);
//     const dLon = this.deg2rad(lon2 - lon1);
//     const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//       Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
//       Math.sin(dLon / 2) * Math.sin(dLon / 2);
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     const distance = R * c; // Distance in km
 
//     return distance;
//   }
 
//   deg2rad(deg: number): number {
//     return deg * (Math.PI / 180);
//   }
 
//   displayTotalDistance() {
//     alert(`Total distance walked: ${this.totalDistance.toFixed(2)} km`);
//   }
 
//   displayPath() {
//     // Clear existing polyline
//     if (this.line) {
//       this.mymap.removeLayer(this.line);
//     }
 
//     // Draw new polyline with stored positions
//     this.line = L.polyline(this.positions, { color: 'blue' }).addTo(this.mymap);
//   }
// }