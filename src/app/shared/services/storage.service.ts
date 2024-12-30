// src/app/services/storage.service.ts

import { Injectable } from '@angular/core';
import { Storage } from '@capacitor/storage';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private USER_INF_KEY = 'allCurrentPols';
  private scannedDetails = 'scanDetails';

  // Save the data
  async setCurrentLog(data: any) {
    await Storage.set({
      key: this.USER_INF_KEY,
      value: JSON.stringify(data),
    });
    console.log(data);
  }

  // Get the data
  async getCurrentLog(): Promise<any[]> {
    const result = await Storage.get({ key: this.USER_INF_KEY });
    return result.value ? JSON.parse(result.value) : [];
  }

  // Update the data (e.g., adding a new location)
  async updateCurrentLog(newData: any) {
    // const existingData = await this.getCurrentLog();
    // existingData.push(newData);
    await this.setCurrentLog(newData);
  }

  // Clear the data (e.g., on logout)
  async clearCurrentLog() {
    await Storage.remove({ key: this.USER_INF_KEY });
  }






  async setscanDetails(data: any) {
    await Storage.set(
    data,
    );
    console.log(data);
  }

  // Get the data
  async getscanDetails(): Promise<any> {
    const result = await Storage.get({ key: this.scannedDetails });
    return result.value ? JSON.parse(result.value) : null;
  }


  // Clear the data (e.g., on logout)
  async clearscanDetails() {
    await Storage.remove({ key: this.scannedDetails });
  }


}
