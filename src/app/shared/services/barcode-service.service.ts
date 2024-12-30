// import { Injectable, NgZone } from '@angular/core';
// import {
//   Barcode,
//   BarcodeFormat,
//   BarcodeScanner,
//   GoogleBarcodeScannerModuleInstallProgressEvent,
//   LensFacing,
// } from '@capacitor-mlkit/barcode-scanning';
// import { NavController } from '@ionic/angular';
// import { StorageService } from '../services/storage.service';

// @Injectable({
//   providedIn: 'root',
// })
// export class BarcodeScannerService {
//   public readonly barcodeFormat = BarcodeFormat;
//   public readonly lensFacing = LensFacing;

//   public isSupported = false;
//   public isPermissionGranted = false;
//   private scannedData: string | null = null;

//   constructor(private readonly ngZone: NgZone, private navCtrl: NavController, private storage: StorageService) {}

//   public async initBarcodeScanner(): Promise<void> {
//     this.isSupported = (await BarcodeScanner.isSupported()).supported;
//     this.isPermissionGranted = (await BarcodeScanner.checkPermissions()).camera === 'granted';

//     if (this.isSupported) {
//       await BarcodeScanner.removeAllListeners();
//       BarcodeScanner.addListener('googleBarcodeScannerModuleInstallProgress', (event: GoogleBarcodeScannerModuleInstallProgressEvent) => {
//         this.ngZone.run(() => {
//           console.log('googleBarcodeScannerModuleInstallProgress', event);
//         });
//       });
//     }
//   }

//   public async scanBarcode(): Promise<void> {
//     try {
//       if (!this.isSupported) {
//         alert('Barcode scanning is not supported on this device.');
//         console.error('Barcode scanning is not supported on this device.');
//         return;
//       }

//       const { available } = await BarcodeScanner.isGoogleBarcodeScannerModuleAvailable();
//       if (!available) {
//         await BarcodeScanner.installGoogleBarcodeScannerModule();
//       }

//       document.querySelector('body')?.classList.add('barcode-scanner-active');

//       const result = await BarcodeScanner.scan();
//       if (result.barcodes.length > 0) {
//         this.scannedData = result.barcodes[0].displayValue;
//         this.storage.setscanDetails(this.scannedData);
//         alert('Scanned Barcode: ' + this.scannedData);
//         console.log('Scanned Barcode:', this.scannedData);
//         this.navCtrl.navigateForward('verification');
//       } else {
//         console.log('No barcode found');
//       }

//       document.querySelector('body')?.classList.remove('barcode-scanner-active');
//     } catch (error) {
//       console.error('Error scanning barcode:', error);
//     }
//   }

//   public getScannedData(): string | null {
//     return this.scannedData;
//   }

//   public async openSettings(): Promise<void> {
//     await BarcodeScanner.openSettings();
//   }

//   public async installGoogleBarcodeScannerModule(): Promise<void> {
//     await BarcodeScanner.installGoogleBarcodeScannerModule();
//   }

//   public async requestPermissions(): Promise<void> {
//     await BarcodeScanner.requestPermissions();
//   }
// }




























import { Injectable, NgZone } from '@angular/core';
import {
  Barcode,
  BarcodeFormat,
  BarcodeScanner,
  GoogleBarcodeScannerModuleInstallProgressEvent,
  LensFacing,
} from '@capacitor-mlkit/barcode-scanning';
import { NavController } from '@ionic/angular';
import { StorageService } from '../services/storage.service';

@Injectable({
  providedIn: 'root',
})
export class BarcodeScannerService {
  public readonly barcodeFormat = BarcodeFormat;
  public readonly lensFacing = LensFacing;

  public isSupported = false;
  public isPermissionGranted = false;
  private scannedData: string | null = null;

  constructor(private readonly ngZone: NgZone, private navCtrl: NavController, private storage: StorageService) {}

  public async initBarcodeScanner(): Promise<void> {
    this.isSupported = (await BarcodeScanner.isSupported()).supported;
    this.isPermissionGranted = (await BarcodeScanner.checkPermissions()).camera === 'granted';

    if (this.isSupported) {
      await BarcodeScanner.removeAllListeners();
      BarcodeScanner.addListener('googleBarcodeScannerModuleInstallProgress', (event: GoogleBarcodeScannerModuleInstallProgressEvent) => {
        this.ngZone.run(() => {
          console.log('googleBarcodeScannerModuleInstallProgress', event);
        });
      });
    }
  }

  public async scanBarcode(): Promise<void> {
    try {
      // Check if scanning is supported
      if (!this.isSupported) {
        alert('Barcode scanning is not supported on this device.');
        console.error('Barcode scanning is not supported on this device.');
        return;
      }

      // Request permissions
      await this.requestPermissions();

      // Install Google Barcode Scanner Module if not available
      const { available } = await BarcodeScanner.isGoogleBarcodeScannerModuleAvailable();
      if (!available) {
        await this.installGoogleBarcodeScannerModule();
      }

      // Open settings if permissions are not granted
      if (!this.isPermissionGranted) {
        await this.openSettings();
      }

      // Start scanning
      document.querySelector('body')?.classList.add('barcode-scanner-active');

      const result = await BarcodeScanner.scan();
      if (result.barcodes.length > 0) {
        this.scannedData = result.barcodes[0].displayValue;
        this.storage.setscanDetails(this.scannedData);
       // alert('Scanned Barcode: ' + this.scannedData);
        console.log('Scanned Barcode:', this.scannedData);
        const [location_id, location_name, latitude, longitude] = this.scannedData.split('_');
       
        localStorage.setItem('location_id',location_id);
        localStorage.setItem('location_name',location_name);
        this.navCtrl.navigateForward('verification');
      } else {
        console.log('No barcode found');
      }

      document.querySelector('body')?.classList.remove('barcode-scanner-active');
    } catch (error) {
      console.error('Error scanning barcode:', error);
    }
  }

  private async openSettings(): Promise<void> {
    await BarcodeScanner.openSettings();
  }

  private async installGoogleBarcodeScannerModule(): Promise<void> {
    await BarcodeScanner.installGoogleBarcodeScannerModule();
  }

  private async requestPermissions(): Promise<void> {
    const permissions = await BarcodeScanner.requestPermissions();
    this.isPermissionGranted = permissions.camera === 'granted';
  }

  public getScannedData(): string | null {
    return this.scannedData;
  }
}
