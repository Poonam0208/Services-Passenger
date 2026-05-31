import { Injectable } from '@angular/core';
import { IPassenger, IRes } from '../models/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

  passengerArr : Array<IPassenger> =[
    {
      id : 1,
      fullname : 'Stephen',
      checkedIn : true,
      checkInDate : 1490742000000,
      childern : null
    },
    {
      id : 2,
      fullname : 'Rose',
      checkedIn : false,
      checkInDate : null,
      childern : [
        {name: 'Ted', age: 12},
        {name : 'Chole', age : 7}
      ]
    },
     {
      id : 3,
      fullname : 'James',
      checkedIn : true,
      checkInDate : 14912026000000,
      childern : null
    },
     {
      id : 4,
      fullname : 'Loise',
      checkedIn : true,
      checkInDate : 1488412800000,
      childern : [{name : 'jessica', age : 1}]
    },
     {
      id : 5,
      fullname : 'Tina',
      checkedIn : false,
      checkInDate : null,
      childern : null
    }
  ]

  constructor() { }

  //fetchPassenger
  fetchPassengers() : Observable<IPassenger[]>{
         return of(this.passengerArr)
  }


  //updatePassenger

  UpdatePassenger(updatedObj :IPassenger): Observable<IRes<IPassenger>>{
    let Get_INDEX = this.passengerArr.findIndex(p => p.id === updatedObj.id)
    this.passengerArr[Get_INDEX] = updatedObj;

    return of({
      msg : `The Passenger With id ${updatedObj.id} is Updated successfully !!!`,
      data : updatedObj
      
    })

  }

  //RemovePassenger

  RemovePassenger(id : number): Observable<IRes<IPassenger>>{
    let GET_INDEX = this.passengerArr.findIndex(p => p.id === id)
    let RemovePass = this.passengerArr.splice(GET_INDEX,1)
    
    return of({
      msg : `The Passenger with Id ${RemovePass[0].id} is Removed Successfully !!!`,
      data : RemovePass[0]
    })

  }
}
