import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { RouterLink } from '@angular/router';

@Component({

  selector: 'app-register',

  standalone: true,

  imports: [FormsModule, RouterLink],

  templateUrl: './register.html'

})

export class Register {

  name = '';

  email = '';

  password = '';





  register(){

    const user = {

      name: this.name,

      email: this.email,

      password: this.password

    };





    localStorage.setItem(
      'user',
      JSON.stringify(user)
    );





    alert("Registration Successful");

  }

}