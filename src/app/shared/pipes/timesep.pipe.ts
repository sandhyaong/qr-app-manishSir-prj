import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
  name: 'timesep'
})
export class TimesepPipe implements PipeTransform {

  transform(value: any): unknown {
    let reminder: any = Number(value || 0) % 60;
    const quotient = Math.floor((value || 0) / 60);
    const journeyDay = Math.floor(quotient / 24);
    let hr: any = quotient % 24;
    reminder = reminder.toString().length > 1 ? reminder : '0' + reminder;
    hr = hr.toString().length > 1 ? hr : '0' + hr;
    return `${hr}:${reminder}`;
  }
}
