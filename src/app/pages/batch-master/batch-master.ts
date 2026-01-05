import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BatchModel } from '../../core/modal/classes/batch.modal';
import { BatchServices } from '../../core/services/batch/batch-services';
import { IAPIResponse } from '../../core/modal/interfaces/common.model';
import { environment } from '../../../environments/environment';
import { ApiMethodConstant } from '../../core/constant/Global.constant';
import { Observable, Subscription } from 'rxjs';
import { DatePipe, NgClass } from '@angular/common';
import { subscriptionLogsToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Component({
  selector: 'app-batch-master',
  imports: [FormsModule,NgClass,DatePipe],
  templateUrl: './batch-master.html',
  styleUrl:'./batc-master.css'
})
export class BatchMaster implements OnInit, OnDestroy {
  newBatchObj : BatchModel = new BatchModel();
batchsrv = inject(BatchServices);
batchList = signal<BatchModel []>([]);
  http: any;


subscription : Subscription = new Subscription();

  ngOnInit(): void {
    this.loadBatches();
  }

  loadBatches(){
   this.subscription = this.batchsrv.getAllBatches().subscribe({
      next:(result:IAPIResponse)=>{
        this.batchList.set(result.data);
      }
    })
  }
  onSaveBatch(){
    debugger;
     this.batchsrv.createNewBatch(this.newBatchObj).subscribe({
      next:(result:IAPIResponse)=>{
         if(result.result){
           alert("Batch created successfully");
           this.loadBatches();
            // this.newBatchObj = new BatchModel();
         }
         else{
             alert(result.message);
         }
      },
      error:(error)=>{
        alert("Api error" + error.error.message);
      }
     })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
 
}
