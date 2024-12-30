import { Component, OnInit } from '@angular/core';
import { ModalController, NavComponentWithProps, NavController } from '@ionic/angular';
import { ActionButtonsModalComponent } from '../action-buttons-modal/action-buttons-modal.component';
import { ApiService } from '../shared/services/api.service';
import { CommonService } from '../shared/services/common.service';
import { StorageService } from '../shared/services/storage.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements OnInit {
  percentage = 90;
  percentage1 = 30;
  percentage2 = 50;
  notificationCount: number = 5; // Example notification count
  page = true;

  activities: Array<{ icon: string, title: string, status: string, subtitle: string, unit: string, percentage: number }>;
  tracker: any;
  activities1: any[] = [];
  currentlogs: any;
  userID: any | null;
  companyId: any;
  siteId: any;

  constructor(
    private navctrl: NavController,
    private modalController: ModalController,
    private api: ApiService,
    private common: CommonService,
    private storageService: StorageService

  ) {
    this.activities = [
      // { icon: 'medkit', title: 'Cycling', status: '4/7', subtitle: 'Weekly Rides',unit:'Glasses', percentage: 58 },
      { icon: 'pulse', title: 'Yoga', status: '2/4', subtitle: 'Weekly Sessions', unit: 'Glasses', percentage: 50 },
      { icon: 'person', title: 'Sleep', status: '7/7', subtitle: 'Hours per Night', unit: 'Glasses', percentage: 100 },
      { icon: 'medkit', title: 'Cycling', status: '1/3', subtitle: 'Weekly Rides', unit: 'Glasses', percentage: 33 }
    ];


  }
  current_month = new Date().getMonth();
  current_year = new Date().getFullYear();
  today = new Date().getDate();
  day_index = this.today - 1;
  days: any;
  async ngOnInit() {
    this.tracker = localStorage.getItem('Is_Tracker_On') ? localStorage.getItem('Is_Tracker_On') : '';
    if (this.tracker == 'Started') {
      await this.navctrl.navigateRoot('details');
    }
    this.days = this.getDaysInMonth(this.current_month, this.current_year);
    this.days.forEach((element: any) => {
      let day = new Date(element).getDate();
      element.active = { is_active: day == this.today };
    });
  
    setTimeout(() => {
      const target = document.getElementById(`item-${this.day_index}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 3000);
    this.userID = localStorage.getItem('userID');
    this.companyId = localStorage.getItem('companyId');
    this.siteId = localStorage.getItem('siteId');
    const userId =localStorage.getItem('userID');
    const companyId = localStorage.getItem('companyId');
    const siteId =localStorage.getItem('siteId');
    if(this.userID == null || this.companyId == null ||  this.siteId == null){
      this.navctrl.navigateForward('sign-in');
      return;
    }

    try {
      const loading = await this.common.loading();
     loading.present();
      const userInfoResp = await this.api.get(`User/GetUserInfo?userId=${userId}&CompanyId=${companyId}&SiteId=${siteId}`).toPromise();
      if (userInfoResp.status) {
        this.common.setAuthData(userInfoResp.userInf[0]);
        loading.dismiss();

      }
      loading.present();
      const userLogDetailsResp = await this.api.get(`Loaction/UserLogDetails?userId=${userId}&CompanyId=${companyId}&SiteId=${siteId}`).toPromise();
      if (userLogDetailsResp.status) {
        let counter = 0;
        userLogDetailsResp.userInf.forEach((entry: any) => {
          if (counter < 3) {
            this.activities1.push(entry);
          }
          counter++;
        });
        console.log('response', userLogDetailsResp.userInf);
        const loading = await this.common.loading();
        loading.dismiss();
      }
  
      //  const logId = 20240730051010;
      // const userLogInfoResp = await this.api.get(`Loaction/UserLogInfo?userId=${userId}&CompanyId=${companyId}&SiteId=${siteId}&Log_Id=${logId}`).toPromise();
      // if (userLogInfoResp.status) {
      //   console.log('response particular log', userLogInfoResp.userInf[0]);
      // }
  
      await this.gettodaysLogs();
    } catch (error) {
      console.error('Error occurred:', error);
    }
  }
  
  async  gettodaysLogs(){

    // const loading = await this.common.loading();
    // loading.present();
    // let  total_poll=1;
    //  this.api.post('Loaction/Loc_details',{CompanyId:this.companyId,SiteId:this.siteId}).subscribe(async (resp:any)=>{
    //     if(resp.status){
    //       loading.dismiss();
    //              this.common.notification('new Log Started Successfully');     
    //             this.currentlogs= await resp.userInf.map((element: any) => {
    //               total_poll=element.totalPoll;
    //               return { ...element, is_visited: false };
    //             });
  
    //             localStorage.setItem('total_pole',String(total_poll));
    //             localStorage.setItem('visited_pole',String(total_poll));
    //             await this.storageService.setCurrentLog(this.currentlogs);
    //             const data111=await this.storageService.getCurrentLog();
    //             console.log('todays logs ',data111);
  
    //     }
    //   });
    //   loading.dismiss();
     
  
    }
  



  getDaysInMonth(month: any, year: any,) {
    var date = new Date(year, month, 1);
    var days = [];
    while (date.getMonth() === month) {
      days.push(new Date(date));
      date.setDate(date.getDate() + 1);
    }
    return days;
  }


  changeDate(date: any, index: any) {
    let activedate = this.days.find((item: any) => item == date);
    let oldactivedate = this.days.find((item: any) => item.active.is_active == true);
    activedate.active.is_active = true;
    oldactivedate.active.is_active = false;

    const target = document.getElementById(`item-${index}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }


  }
  navigateTo(page: string, logid: any) {
    this.page = false;
    this.navctrl.navigateForward(`/${page}`, {
      queryParams: { log_id : logid }
    });
  }

  goToNotifications() {
    this.navctrl.navigateForward('notifications');

  }

  getBarColor(percentage: any) {
    if (percentage <= 33) {
      return 'red';
    } else if (percentage <= 66) {
      return 'yellow';
    } else {
      return 'green';
    }
  }

  getBarColor1(percentage: any) {
    if (percentage < 33) {
      return ' rgba(245, 221, 181, 0.9)';
    } else if (percentage < 66) {
      return 'rgb(243 246 163 / 90%)';
    } else {
      return 'rgb(163 181 246 / 90%)';
    }
  }



  gotoAllList() {
    this.navctrl.navigateForward('/all-monitor-list')
  }

  menu() {
    this.navctrl.navigateForward("/menu1");
  }


  // getBarColor(percentage: number): string {
  //   if (percentage >= 75) {
  //     return 'green';
  //   } else if (percentage >= 50) {
  //     return 'yellow';
  //   } else {
  //     return 'red';
  //   }
  // }

  // getBarColor1(percentage: number): string {
  //   return '#e0e0e0';
  // }

  getIconBackgroundColor(icon: string): string {
    switch (icon) {
      case 'person':
        return 'rgba(15, 63, 235, 0.9)';
      case 'medkit':
        return '#16c816';
      case 'pulse':
        return 'rgba(255, 0, 0, 0.9)'; // Red for pulse icon
      default:
        return 'rgba(0, 0, 0, 0.1)'; // Default color if no match found
    }
  }



  async openModal() {
    const modal = await this.modalController.create({
      component: ActionButtonsModalComponent,
      cssClass: 'custom-modal'
    });

    modal.onDidDismiss().then((detail) => {
      if (detail !== null && detail.data) {
        this.handleButtonClick(detail.data);
      }
    });

    return await modal.present();
  }

  handleButtonClick(buttonName: string) {
    console.log('Button clicked:', buttonName);
    // Handle the button click here
  }

  getPolePercentage(denominator: any, numerator: any) {

    const percentage = (numerator / denominator) * 100;
    const result = percentage ? percentage : 0
    return result;

  }


  
  handleRefresh(event:any) {
    setTimeout(() => {
      // Any calls to load data go here
      this.ngOnInit();
      event.target.complete();
    }, 5000);

  }

}
