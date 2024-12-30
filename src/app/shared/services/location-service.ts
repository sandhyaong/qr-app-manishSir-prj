import { Injectable } from '@angular/core';
import { Geolocation, Position } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  constructor() {}

    async checkLocationEnabled(): Promise<boolean> {
      try {
        const position = await Geolocation.getCurrentPosition();
        alert(position);

        return !!position;
      } catch (error) {
        console.error('Error getting location', error);
        return false;
      }
    }
  
    async requestLocationPermission(): Promise<boolean> {
      try {
        const permission = await navigator.permissions.query({ name: 'geolocation' });
        alert(permission.state);

        if (permission.state === 'granted') {
          return true;
        } else {
          const requestPermission = await Geolocation.requestPermissions();
          return requestPermission.location === 'granted';
        }
      } catch (error) {
        console.error('Error requesting location permission', error);
        return false;
      }
    } 

    async getCurrentPosition(): Promise<Position | null> {
      try {
        const position = await Geolocation.getCurrentPosition();
        return position;
      } catch (error) {
        console.error('Error getting current position', error);
        return null;
      }
    }
  }    