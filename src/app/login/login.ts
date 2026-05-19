import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './login.html'

})

export class Login {

  email = '';

  password = '';





  constructor(private router: Router){}





  login(){

    const user:any = JSON.parse(
      localStorage.getItem('user') || '{}'
    );





    if(

      user.email === this.email &&

      user.password === this.password

    ){

      alert("Login Successful");

      this.router.navigate(['/profile']);

    }

    else{

      alert("Invalid Credentials");

    }

  }

}