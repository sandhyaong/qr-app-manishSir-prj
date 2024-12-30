import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { CustomHttpService } from '../custom-http.service';
import { CommonService } from 'src/app/shared/services/common.service';
import { CustomNavService } from '../services/custom-nav.service';
import { AlertController, LoadingController, NavController, PopoverController, ToastController } from '@ionic/angular';
// import { TranslateHttpLoader } from '@ngx-translate/http-loader';

@Component({
  selector: 'app-choose-language',
  templateUrl: './choose-language.page.html',
  styleUrls: ['./choose-language.page.scss'],
})
export class ChooseLanguagePage implements OnInit {
  selectedLanguage: any;
  SelectedDistrict: any;
language=false;
districts=false;
languagelist:any;
districtList:any;
  constructor(

    private readonly navCtrl: NavController,

    public commonService:CommonService,
    private customNav:CustomNavService,
    private readonly common: CommonService,
    private popoverController: PopoverController, 
    private loader: LoadingController,
    private toast: ToastController,   
    private loadingCtrl: LoadingController,
    private alertController: AlertController,
    private api: ApiService,

  )



   { }

  ngOnInit() {


    this.getLanguageList();
    this.getCityList();
      this.selectedLanguage=localStorage.getItem('selectedLanguage');
      
      

  }
  updateLanguage( language:any){

    localStorage.setItem('selectedLanguage',language.id);
    this.selectedLanguage=language.language
    this.navCtrl.navigateForward('/dashboard');

  }
  updateDistrict( District:any){

    localStorage.setItem('SelectedDistrict',District.id);
    localStorage.setItem('SelectedDistrictName',District.city_name);

    this.navCtrl.navigateForward('/dashboard');
   
  }
getCityList(){
  this.api.getmethod1('post//get/city').subscribe(resp => {
      if (resp.status) {
        this.districtList = resp.data;
      }
    });
  }
  getLanguageList(){
    this.api.getmethod1('post//get/languages').subscribe(resp => {
        if (resp.status) {
          this.languagelist = resp.data;
        }
      });
    }
    getchanges(){
      
    }


    handleRefresh(event:any) {
      setTimeout(() => {
        // Any calls to load data go here
        this.ngOnInit();
        event.target.complete();
      }, 5000);
  
    }
  }
