import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'kannadaConversion'
})
export class KannadaConversionPipe implements PipeTransform {
  private kannadaMap: { [key: string]: string } = {
    'news': 'ಸುದ್ದಿ',
    'weather': 'ಹವಾಮಾನ',
    'travel news':'ಪ್ರವಾಸ',
    'health':'ಆರೋಗ್ಯ',
    'national news':'ರಾಷ್ಟ್ರೀಯ ಸುದ್ದಿ',
    'ladies-corner':'ಮಹಿಳಾ-ವಿಭಾಗ',
    'water-power':'ಜಲಶಕ್ತಿ',
    'jobs':'ಉದ್ಯೋಗ',
    'human-stories':'ಮಾನವ-ಕಥೆಗಳು',
    'cinema':'ಸಿನೆಮಾ',
    'nation and state':'ರಾಷ್ಟ್ರ ಮತ್ತು ರಾಜ್ಯ',
    'sports':'ಕ್ರೀಡೆ',
    'education':'ಶಿಕ್ಷಣ',
    'crime':'ಅಪರಾಧ',
    'agriculture':'ಕೃಷಿ',
    // Add more mappings as needed
  };

  transform(value: string): string {
    // Check if the English word exists in the map
    if (this.kannadaMap[value.toLowerCase()]) {
      return this.kannadaMap[value.toLowerCase()];
    } else {
      // If not found in the map, return the original value
      return value;
    }
  }
}