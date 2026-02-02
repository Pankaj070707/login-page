    const uname = document.querySelector('.uname');
    const pass = document.querySelector('.pass');
    const popUp = document.querySelector('.pop-up');
    const popUpMsg = document.querySelector('.pop-up-msg');

        // user details --
    let user = {
      name: '',
      lastName: '',
      email: '',
      phone: '',
      cpass: '',
      apass: ''
    }

    user.name = document.querySelector('.fname');
    user.lastName = document.querySelector('.lname');
    user.email = document.querySelector('.email');
    user.phone = document.querySelector('.phone');
    user.cpass = document.querySelector('.cpass');
    user.apass = document.querySelector('.apass');

    function login() {
      if(uname.value == 'Admin' && pass.value === '1234'){
        popUp.style.animation = 'pop-up-animation 1s ease';
        popUp.style.transform = 'translateY(0px)'
        popUpMsg.innerText = 'You Logged in...'
      } else{
        popUp.style.animation = 'pop-up-animation 1s ease';
        popUp.style.transform = 'translateY(0px)'
        popUpMsg.innerText = 'Invalid Id or Password'
      }
      console.log(`${uname.value}, ${pass.value}`);
      uname.value = '';
      pass.value = '';
    }

    function popButton() {
      popUp.style.animation = 'pop-up-animation-end 1s ease';
      popUp.style.transform = 'translateY(-100px)';
    }

    function signUp() {
     document.querySelector('.container').style.visibility = 'hidden';
     document.querySelector(".container2").style.visibility = 'visible';
     document.querySelector('.container').style.opacity = '0';
     document.querySelector(".container2").style.opacity = '1';
     
    }

    function signUp2() {
      if(user.name.value === '' || user.lastName.value === '' || user.email.value === '' 
        || user.phone.value === '' || user.cpass.value === '' || user.apass.value === ''
      ) {
        popUp.style.animation = 'pop-up-animation 1s ease';
        popUp.style.transform = 'translateY(0)';
        popUpMsg.innerText = 'You cant leave field empty!';
        passCheck()
      } else if (user.name.value !== '' && user.lastName.value !== '' && user.email.value !== '' 
        && user.phone.value !== '' && user.cpass.value !== '' && user.apass.value !== ''
      ) {
        document.querySelector('.container').style.visibility = 'visible';
        document.querySelector(".container2").style.visibility = 'hidden';
        document.querySelector('.container').style.opacity = '1';
        document.querySelector(".container2").style.opacity = '0';
        popUp.style.animation = 'pop-up-animation 1s ease';
        popUp.style.transform = 'translateY(0)';
        popUpMsg.innerText = 'Sign up Successful!';
        console.log(user)
        user.name.value = '';
        user.apass.value = '';
        user.cpass.value = '';
        user.email.value = '';
        user.phone.value = '';
        user.lastName.value = '';
        passCheck()
      }
    }

    const box = document.querySelector('.all-input');
    const p = document.createElement('p');
    p.className = 'pass-check'
    p.innerText = 'Password should be same!'
    function passCheck() {
      const cpass = document.querySelector('.cpass');
      const apass = document.querySelector('.apass');

      if (cpass.value !== apass.value) {
        if (!box.contains(p)) {
           box.insertBefore(p, box.lastElementChild);
        }
      } else {
        p.remove()
      }
    }
