import { Component, OnInit } from '@angular/core';
import { ModalController, NavController } from '@ionic/angular';
import { ActionButtonsModalComponent } from '../action-buttons-modal/action-buttons-modal.component';
import { ApiService } from '../shared/services/api.service';
import { CommonService } from '../shared/services/common.service';

@Component({
  selector: 'app-all-monitor-list',
  templateUrl: './all-monitor-list.page.html',
  styleUrls: ['./all-monitor-list.page.scss'],
})
export class AllMonitorListPage implements OnInit {

  filteredActivities: any;
  hideInput = true;
  activities: Array<{ icon: string, title: string, status: string, subtitle: string, unit: string, percentage: number }>;
  activities1: any[] = [];
  userDet: any;
  userID: any;
  companyId: any;
  siteId: any;

  constructor(
    private navctrl: NavController,
    private modalController: ModalController,
    private api: ApiService,
    private common: CommonService
  ) {
    this.activities = [
      { icon: 'person', title: 'Drinking Water', status: '3/5', subtitle: 'Everyday Glasses', unit: 'Glasses', percentage: 60 },
      { icon: 'medkit', title: 'Taking Medicine', status: '1/3', subtitle: 'Daily Pills', unit: 'Glasses', percentage: 33 },
      { icon: 'pulse', title: 'Exercise', status: '4/7', subtitle: 'Weekly Workouts', unit: 'Glasses', percentage: 57 },
      { icon: 'person', title: 'Meditation', status: '2/5', subtitle: 'Weekly Sessions', unit: 'Glasses', percentage: 40 },
      { icon: 'medkit', title: 'Doctor Visit', status: '1/1', subtitle: 'Monthly Checkup', unit: 'Glasses', percentage: 100 },
      { icon: 'pulse', title: 'Jogging', status: '3/5', subtitle: 'Daily Runs', unit: 'Glasses', percentage: 60 },
      { icon: 'person', title: 'Reading', status: '2/3', subtitle: 'Books per Month', unit: 'Glasses', percentage: 67 },
      { icon: 'medkit', title: 'Healthy Eating', status: '4/5', subtitle: 'Meals per Day', unit: 'Glasses', percentage: 80 },
      { icon: 'pulse', title: 'Yoga', status: '2/4', subtitle: 'Weekly Sessions', unit: 'Glasses', percentage: 50 },
      { icon: 'person', title: 'Sleep', status: '7/7', subtitle: 'Hours per Night', unit: 'Glasses', percentage: 100 },
      { icon: 'medkit', title: 'Therapy', status: '2/2', subtitle: 'Monthly Sessions', unit: 'Glasses', percentage: 100 },
      { icon: 'pulse', title: 'Cycling', status: '1/3', subtitle: 'Weekly Rides', unit: 'Glasses', percentage: 33 }
    ];

  }



  async ngOnInit(): Promise<void> {
    this.common.getAuthData().subscribe(data => {
      console.log('userInfo =', data);
      this.userDet = data
    });
    this.userID = localStorage.getItem('userID');
    this.companyId = localStorage.getItem('companyId');
    this.siteId = localStorage.getItem('siteId');
    const userId =localStorage.getItem('userID');
    const companyId = localStorage.getItem('companyId');
    const siteId =localStorage.getItem('siteId');
const loading = await this.common.loading();
loading.present();
    this.api.get(`Loaction/UserLogDetails?userId=${userId}&CompanyId=${companyId}&SiteId=${siteId}`).subscribe((resp: any) => {
      if (resp.status) {
        loading.dismiss();

        let counter = 0
        resp.userInf
        this.activities1 = resp.userInf


        this.filteredActivities = [...this.activities1];

        console.log('response', resp.userInf);
      }
    });
    const logId = 20240730051010
    loading.dismiss();

  }

  getBarColor(percentage: number): string {
    if (percentage >= 75) {
      return 'green';
    } else if (percentage >= 50) {
      return 'yellow';
    } else {
      return 'red';
    }
  }

  getBarColor1(percentage: number): string {
    return '#e0e0e0';
  }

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


  navigateTo(page: string, log_id: any) {
    // localStorage.setItem('active_log_id', log_id)
    this.navctrl.navigateForward(`/${page}`, {
      queryParams: { log_id }
    });
      }




  async openModal() {
    const modal = await this.modalController.create({
      component: ActionButtonsModalComponent,
      cssClass: 'custom-modal'
    });

    modal.onDidDismiss().then((detail: any) => {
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


  filterActivities(event: any) {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredActivities = this.activities1.filter(activity =>
      activity.siteName.toLowerCase().includes(searchTerm)
      // ||
      // activity.status.toLowerCase().includes(searchTerm) ||
      // activity.subtitle.toLowerCase().includes(searchTerm)
    );
    if (searchTerm == '') {
      this.hideInput = true;
    }

  }
  hideInputIcon() {

    this.hideInput = true;
  }

  getPolePercentage(denominator: any, numerator: any) {

    const percentage = (numerator / denominator) * 100;
    const result = percentage ? percentage : 0
    return result;

  }


}
