import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import{MatIconModule}from '@angular/material/icon'
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { CommonModule } from "@angular/common";
import{MatDividerModule} from "@angular/material/divider"

let matArr = [
    MatButtonModule,
    MatCardModule,
    MatIconModule, 
    MatSnackBarModule,
    MatDialogModule,
    MatCheckboxModule,
    MatDividerModule

]

@NgModule({
    declarations : [],
    imports : [CommonModule,...matArr],
    exports : [...matArr],

})


export class MatMaterial{

}