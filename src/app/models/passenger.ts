


export interface IPassenger {
    id: number;
    fullname: string;
    checkedIn: boolean;
    checkInDate: null | number;
    childern: null | IPassChild[]
}

export interface IPassChild{
    name : string; 
    age: number
}

export interface IRes<T> {
  msg: string;
  data: T;
}