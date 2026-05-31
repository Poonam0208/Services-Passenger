import { Component, OnInit } from '@angular/core';
import { IPassenger } from 'src/app/models/passenger';
import { PassengerService } from 'src/app/services/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {

  passArr !: IPassenger[]
  checkInArr !:IPassenger[]

  constructor(
    private _passService : PassengerService
  ) { }

  ngOnInit(): void {
    this.getPassengers()
    this.getcheckInCount()
  }

  getPassengers(){
    this._passService.fetchPassengers()
       .subscribe({
        next : data =>{
          this.passArr = data
        },
        error : err =>{
          console.log(err)
        }
       })

  }

  getcheckInCount(){
   this.checkInArr =  this.passArr.filter(p =>{
      return p.checkedIn
    })
  }
  
  getremoveFlag(flag : boolean){
      this.getcheckInCount()
  }
}
