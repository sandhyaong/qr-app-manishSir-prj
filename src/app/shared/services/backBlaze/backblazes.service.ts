import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { APPCONSTANTS } from 'src/environments/appconstants';
import { Buffer } from 'buffer';

declare const require: any;
const AWS = require('aws-sdk');

@Injectable({
  providedIn: 'root',
})
export class BackblazesService {
  constructor() {}
  uploadFile(file: any, folder: any): Observable<any> {
    const bucket = new AWS.S3({
      region: APPCONSTANTS.S3_REGION,
      endpoint: APPCONSTANTS.S3_ENDPOINT,
      accessKeyId: APPCONSTANTS.S3_ACCESS_KEY,
      secretAccessKey: APPCONSTANTS.S3_SECRET_KEY,
    });
    // const buff = Buffer.from(
    //   file.dataUrl.replace(/^data:image\/\w+;base64,/, ''),
    //   'base64'
    // );

    const params = {
     Bucket: `${APPCONSTANTS.S3_BUCKET}/${folder}`,
     Key: file.lastModified + '_' + file.name,
     Body: file,
     ACL: 'public-read',
     ContentType: file.type,
   };

    return new Observable((observer) => {
      bucket.putObject(params, (err: any, data: any) => {
        if (err) {
          console.log(err);
          console.log('Error uploading data: ', data);
          return false;
        } else {
          console.log(data);
          observer.next(data);
          observer.complete();
          console.log('successfully uploaded the image!' + data);
          return true;
        }
      });
    });
  }
}
