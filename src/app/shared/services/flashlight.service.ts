import { Injectable } from '@angular/core';
import { Flashlight } from '@ionic-native/flashlight/ngx';

@Injectable({
  providedIn: 'root'
})
export class FlashlightService {
  constructor(private flashlight: Flashlight) {}

  toggleFlashlight(on: boolean) {
    if (on) {
      this.flashlight.switchOn();
    } else {
      this.flashlight.switchOff();
    }
  }
}
