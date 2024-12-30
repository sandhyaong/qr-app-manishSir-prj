// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import { Buffer } from 'buffer';
// import { APPCONSTANTS } from 'src/environments/appconstants';

// declare const require: any;
// const AWS = require('aws-sdk');
// /* AWS.config({
//     accessKeyId: APPCONSTANTS.S3_ACCESS_KEY,
//     secretAccessKey: APPCONSTANTS.S3_SECRET_KEY,
// }); */

// @Injectable({
//     providedIn: 'root'
// })
// export class UploadService {
//     constructor() { }

//     uploadFile(file: any, folder: any): Observable<any> {
//         const bucket = new AWS.S3({
//             region: APPCONSTANTS.S3_REGION,
//             endpoint: APPCONSTANTS.S3_ENDPOINT,
//             accessKeyId: APPCONSTANTS.S3_ACCESS_KEY,
//             secretAccessKey: APPCONSTANTS.S3_SECRET_KEY,
//         });
//         const buff = Buffer.from(file.dataUrl.replace(/^data:image\/\w+;base64,/, ""), 'base64');
//         const params = {
//             Bucket: `${APPCONSTANTS.S3_BUCKET}/${folder}`,
//             Key: file.filename,
//             Body: buff,
//             ACL: 'public-read',
//             ContentType: file.type
//         };

//         return new Observable(observer => {
//             bucket.putObject(params, (err: any, data: any) => {
//                 if (err) {
//                     console.log(err);
//                     console.log('Error uploading data: ', data);
//                     return false;
//                 } else {
//                     console.log(data);
//                     observer.next(data);
//                     observer.complete();
//                     console.log('successfully uploaded the image!');
//                     return true;
//                 }
//             });
//         });
//     }

//     /* deleteFile(file: any, folder: any) {
//         const bucket = new S3({
//             accessKeyId: APPCONSTANTS.S3_ACCESS_KEY,
//             secretAccessKey: APPCONSTANTS.S3_SECRET_KEY,
//             region: APPCONSTANTS.S3_REGION
//         });
//         const params = {
//             Bucket: `${APPCONSTANTS.S3_BUCKET}/${folder}`,
//             Key: file
//         };
//         return new Observable(observer => {
//             bucket.deleteObject(params, (err: any, data: any) => {
//                 if (err) {
//                     console.log(err);
//                     observer.next(err);
//                     observer.complete();
//                 }
//                 else {
//                     console.log('Successfully deleted myBucket/myKey');
//                     observer.next(data);
//                     observer.complete();
//                 }
//             });
//         });
//     }


//     getFile(file: any, folder: any) {
//         const s3 = new S3({
//             accessKeyId: APPCONSTANTS.S3_ACCESS_KEY,
//             secretAccessKey: APPCONSTANTS.S3_SECRET_KEY,
//             region: APPCONSTANTS.S3_REGION
//         });
//         const params = {
//             Bucket: `${APPCONSTANTS.S3_BUCKET}/${folder}`,
//             Key: file
//         };

//         return new Observable(observer => {
//             s3.getObject(params, (err: any, data: any) => {
//                 if (err) {
//                     console.log(err);
//                     observer.next(err);
//                     observer.complete();
//                 } else {
//                     observer.next(data);
//                     observer.complete();
//                 }
//             });
//         });
//     } */
// }




import { Injectable } from '@angular/core';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { finalize } from 'rxjs/operators';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ImageUploadService {
  constructor(private storage: AngularFireStorage) {}

  // uploadImage(imageURI: string): Promise<string> {
  //   return new Promise((resolve, reject) => {
  //     const filePath = `images/${Date.now()}_image.png`;
  //     const imageRef = this.storage.ref(filePath);
  
  //     this.encodeImageUri(imageURI, (image64) => {
  //       imageRef.putString(image64, 'data_url')
  //         .then(snapshot => {
  //           snapshot.ref.getDownloadURL().then(url => {
  //             resolve(url);
  //           });
  //         })
  //         .catch(err => {
  //           reject(err);
  //         });
  //     });
  //   });
  // }
  
  // encodeImageUri(imageUri: string, callback: (image64: string) => void): void {
  //   let c = document.createElement('canvas');
  //   let ctx = c.getContext('2d');
  //   let img = new Image();
  //   img.onload = function () {
  //     c.width = img.width;
  //     c.height = img.height;
  //     ctx?.drawImage(img, 0, 0);
  //     const dataURL = c.toDataURL('image/png');
  //     callback(dataURL);
  //   };
  //   img.src = imageUri;
  // }

  // uploadImage(blob: Blob): Observable<string> {
  //   const filePath = `images/${new Date().getTime()}.${blob.type.split('/')[1]}`;
  //   const fileRef = this.storage.ref(filePath);
  //   const task = fileRef.put(blob);
  // console.log(fileRef.getDownloadURL());
  //   return from(task.then(() => fileRef.getDownloadURL()));
  // }
  
  async uploadImage(blob: Blob): Promise<string> {
    const filePath = `images/${new Date().getTime()}.${blob.type.split('/')[1]}`;
    const fileRef = this.storage.ref(filePath);
    await fileRef.put(blob).then(); // Wait for the upload to complete
    return fileRef.getDownloadURL().toPromise(); // Convert Observable to Promise
  }

}
