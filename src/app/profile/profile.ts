import { Component } from '@angular/core';

@Component({

  selector: 'app-profile',

  standalone: true,

  templateUrl: './profile.html'

})

export class Profile {

  user:any = JSON.parse(

    localStorage.getItem('user') || '{}'

  );

}