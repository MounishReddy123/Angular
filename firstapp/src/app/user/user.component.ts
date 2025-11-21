import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { delay, filter, from, interval, map, mergeMap, Observable, of, switchMap, take } from 'rxjs';


@Component({
  selector: 'app-user',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {


titele:String="mounish reddy";
 imagepath="assets/images/JDS_4097-1.jpg";
 item:String="";
 username:String="";
  isdisabled:boolean=true;

 list=[1,2,3,4,5,6];    
     
    items:String[]= ['Apple', 'Banana', 'Orange'];
   toggleDiscable(){
 this.isdisabled=!this.isdisabled;


interval(500).pipe(
  take(3),
  switchMap(x => of(`Switched ${x}`).pipe(delay(1000)))
).subscribe(console.log);

  }


    
    

}
