import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { GlobalConstant } from '../../core/constant/Global.constant';
import { Dashboard } from '../dashboard/dashboard';
import { BatchMaster } from '../batch-master/batch-master';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet],
  templateUrl: './layout.html',
  styleUrl : './layout.css'
})
export class Layout {
  isSideNavOpen = true;
   loggedUserData:any ;
 router = inject(Router)
   constructor(){
    const localdata = localStorage.getItem(GlobalConstant.LOCAL_KEY_LOGIN);
    if(localdata != null ){
      this.loggedUserData = JSON.parse(localdata);
    }
   }
    toggleSideNav() {
    this.isSideNavOpen = !this.isSideNavOpen;
  }
   onLogof(){
    localStorage.removeItem(GlobalConstant.LOCAL_KEY_LOGIN);
    this.router.navigate(['/login']);
   }
}
