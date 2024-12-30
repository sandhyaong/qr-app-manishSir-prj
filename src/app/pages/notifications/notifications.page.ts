import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.page.html',
  styleUrls: ['./notifications.page.scss'],
})
export class NotificationsPage implements OnInit {
  selectedLanguage: any;
  notifications:any;
notifications1=[
  {
  title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
  image:'../../../assets/images/pradeep-eshwar.jpg',
  time:'1 hr ago'
  },
  {
    title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
    image:'../../../assets/images/pradeep-eshwar.jpg',
    time:'1 hr ago'
    }, {
      title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
      image:'../../../assets/images/pradeep-eshwar.jpg',
      time:'1 hr ago'
      }, {
        title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
        image:'../../../assets/images/pradeep-eshwar.jpg',
        time:'1 hr ago'
        }, {
          title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
          image:'../../../assets/images/pradeep-eshwar.jpg',
          time:'1 hr ago'
          }, {
            title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
            image:'../../../assets/images/pradeep-eshwar.jpg',
            time:'1 hr ago'
            }, {
              title:'ಬಿಗ್‌ ಬಾಸ್‌ ಮನೆಯಿಂದ ಒಂದೇ ದಿನಕ್ಕೆ ಹೊರಬಂದ ಪ್ರದೀಪ್‌ ಈಶ್ವರ್‌..!',
              image:'../../../assets/images/pradeep-eshwar.jpg',
              time:'1 hr ago'
              },
]
  constructor(private api: ApiService,private navCtrl:NavController) { }

  ngOnInit() {
    // this.selectedLanguage=localStorage.getItem('selectedLanguage');
    // this.getnotificationList();
  }
  goBack(){
    this.navCtrl.navigateRoot('/dashboard');

  }
getnotificationList(){
  this.api.getmethod1('post/getNotifationList').subscribe(resp => {
    if (resp.status) {
      this.notifications = resp.data;
     
    }
  });
}

  handleRefresh(event:any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);

  }



  navigateTo(page:any){
    this.navCtrl.navigateRoot(`/${page}`);
  }

}
