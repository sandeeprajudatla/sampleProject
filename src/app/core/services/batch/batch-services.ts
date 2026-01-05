import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BatchModel } from '../../modal/classes/batch.modal';
import { Observable } from 'rxjs';
import { IAPIResponse } from '../../modal/interfaces/common.model';
import { environment } from '../../../../environments/environment';
import { ApiMethodConstant } from '../../constant/Global.constant';

@Injectable({
  providedIn: 'root',
})
export class BatchServices {
  

   http = inject(HttpClient);

   createNewBatch(obj:BatchModel):Observable<IAPIResponse>{ 
    debugger;
    return this.http.post<IAPIResponse>(environment.Api_URL + ApiMethodConstant.BATCH, obj);
  }

  getAllBatches():Observable<IAPIResponse>{
    return this.http.get<IAPIResponse>(environment.Api_URL + ApiMethodConstant.BATCH);
  }
}
