import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { IPassenger } from 'src/app/models/passenger';
import { PassengerService } from 'src/app/services/passenger.service';
import { SnackBarServices } from 'src/app/services/snackBar.services';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss']
})
export class PassengerCardComponent implements OnInit {

  @ViewChild('fullname') fullname !: ElementRef
  @Input() passObj !: IPassenger
  isInEditMode : boolean = false
  @Output() emitCheckinFlag : EventEmitter<boolean> = new EventEmitter<boolean>()

  constructor(
    private _passServices : PassengerService,
    private  _snackbar : SnackBarServices
  ) { }

  ngOnInit(): void {
  }


  onUpdate(){
    // this.isInEditMode = false
    this.passObj.fullname = this.fullname.nativeElement.value
    console.log(this.passObj)
    this._passServices.UpdatePassenger(this.passObj)
       .subscribe({
        next: res =>{
          console.log(res)
          this.isInEditMode = false
          this._snackbar.OpenSnackBar(res.msg)
        },
        error : err =>{
          console.log(err)
        }
       })
  }

  onRemove(){
    this._passServices.RemovePassenger(this.passObj.id)
     .subscribe({
      next : res=>{
        this._snackbar.OpenSnackBar(res.msg)
        if(this.passObj.checkedIn){
            this.emitCheckinFlag.emit(true)
        }
      },
      error: err =>{
        this._snackbar.OpenSnackBar(err.msg)
      }
     })
  }
}
