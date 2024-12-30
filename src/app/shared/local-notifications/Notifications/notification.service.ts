import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private endTime: Date = new Date(new Date().getTime() + 3600000);
  constructor() { }

  async scheduleNotification(message: string, timer: number) {
    let remainingTime=100000000;
    const notificationId = 100;
    const interval = setInterval(async () => {
      remainingTime--;
      if (remainingTime < 0) {
        clearInterval(interval);
        return;
      }
      
    }, 1000);
    localStorage.setItem('openedtrackerId',String(notificationId));

    await LocalNotifications.schedule({
      notifications: [
       {
        title: "Tracker is on now!",
        body: '',//`${message} - Timer: ${remainingTime}s`,
        id: notificationId,
        schedule: { at: new Date(Date.now() +3000) }, // Schedule to trigger in the future
        attachments: [],
        actionTypeId: "",
        extra: {timer: this.endTime.getTime()}
      }
      ]
    });



    // this.startNotificationTimer(notificationId, timer);
}

// Method to start a timer to update the notification
// async startNotificationTimer(notificationId: number, initialTime: number) {
//   let remainingTime = initialTime;
  
//   const interval = setInterval(async () => {
//     remainingTime--;
//     if (remainingTime < 0) {
//       clearInterval(interval);
//       return;
//     }
    
    
//   }, 1000);
// }

// Method to clear the notification
async clearNotification(notificationId: number) {

  await LocalNotifications.cancel({ notifications: [{ id: notificationId }] });
}



}






// src/app/notification.service.ts// src/app/notification.service.ts
// import { Injectable } from '@angular/core';
// import { LocalNotifications } from '@capacitor/local-notifications';
// import { interval } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class NotificationService {
//   private endTime: Date  = new Date(new Date().getTime() + 90 * 60000);;
//   private notificationId: number = 1;

//   constructor() {}

//   async requestPermissions() {
//     await LocalNotifications.requestPermissions();
//   }

//   async scheduleNotification(durationMinutes: number ,title:any) {
//     this.endTime = new Date(new Date().getTime() + durationMinutes * 60000);

//     await LocalNotifications.schedule({
//       notifications: [
//         {
//           title: title,
//           body: `Tracking time closes in ${durationMinutes} minutes`,
//           id: this.notificationId,
//           schedule: { at: this.endTime },
//           extra: { timer: this.endTime.getTime() }
//         }
//       ]
//     });

//     this.startCountdown();
//   }

//   private startCountdown() {
//     if (this.endTime === null) {
//       console.error('End time is not set.');
//       return;
//     }

//     interval(1000).subscribe(() => {
//       const now = new Date().getTime();
//       const distance = this.endTime.getTime() - now;

//       if (distance < 0) {
//         // If the countdown is finished
//         LocalNotifications.schedule({
//           notifications: [
//             {
//               title: 'Offer Closed!',
//               body: 'The offer has ended.',
//               id: this.notificationId + 1,
//               schedule: { at: new Date(new Date().getTime() + 1000) } // Immediate notification
//             }
//           ]
//         });

//         this.endTime = new Date(); // Reset the end time
//         return;
//       }

//       const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//       const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
//       const seconds = Math.floor((distance % (1000 * 60)) / 1000);

//       LocalNotifications.schedule({
//         notifications: [
//           {
//             title: 'Limited Time Offer!',
//             body: `Offer closes in ${hours}h ${minutes}m ${seconds}s`,
//             id: this.notificationId,
//             schedule: { at: this.endTime }, // Reschedule notification to keep it updated
//             extra: { timer: this.endTime.getTime() }
//           }
//         ]
//       });
//     });
//   }
// }
