import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GlobalConstant } from '../constant/Global.constant';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const localdata = localStorage.getItem(GlobalConstant.LOCAL_KEY_LOGIN);
  if(localdata !=null){
    return true;
  }
  else{
    router.navigate(['/login']);
    return false;
  }
};
