document.addEventListener('DOMContentLoaded',function(){
    const loginForm= document.getElementById('loginForm');
    const emailInput= document.getElementById('email');
    const passwordInput= document.getElementById('password');
    const confirmPasswordInput= document.getElementById('confirmPassword');
    const emailError= document.getElementById('emailError');
    const passwordError= document.getElementById('passwordError');
    const confirmPasswordError= document.getElementById('confirmPasswordError');
    const showHideButton=document.getElementById('show-hide');

    loginForm.addEventListener('submit', function(event){
        event.preventDefault();
        // Agregar metodo que valide el formualrio
        validateform();
    })
    emailInput.addEventListener('blur',function(){
        // Agregar metodo que valide el email
        validateemail()

    })
    emailInput.addEventListener('change', function(){
        // agregar metodo que limpie el error
        clearError(emailError)
    })
    passwordInput.addEventListener('change', function(){
        // agregar metodo que limpie el error
        clearError(passwordError)
    })
    confirmPasswordInput.addEventListener('change', function(){
        // agregar metodo que limpie el error
        clearError(confirmPasswordError)
    })

    showHideButton.addEventListener('click',function(){
        if(passwordInput.type=='password'){
            passwordInput.type='text'
            confirmPasswordInput.type='text'
        }else{
            passwordInput.type='password'
            confirmPasswordInput.type='password'
        }
    })

    function validateform(){
        const isValidEmail=validateemail()
        const isValidPassword=validatePassword()
        const passwordMatch=validatePasswordMatch()

        if(isValidEmail && isValidPassword && passwordMatch){
            saveToLocalStorage()
            alert('Has ingresado con exito')
        }
    }
    function validateemail(){
        const emailRegex= /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        const emailValue= emailInput.value.trim() //el trim elimina espacios vacios al comienzo y final del input
        if(!emailRegex.test(emailValue)){
            // mostrar error
            showError(emailError,'Ingresa un email valido')
            return false
        }
        return true
    }
    function validatePassword(){
        const passwordValue=passwordInput.value.trim()
        if(passwordValue.length < 6){
            // mostrar error
            showError(passwordError,'Ingresa una contraseña de al menos 6 caracteres')
            return false
        }
        return true
    }
    function validatePasswordMatch(){
        const passwordValue=passwordInput.value.trim();
        const confirmPasswordValue=confirmPasswordInput.value.trim();
        if(passwordValue != confirmPasswordValue){
            // mpostrar error
            showError(confirmPasswordError,'Las contrasenas no coinciden')
            return false;
        }
        return true;
    }
    function showError(errorElement,message){
        errorElement.innerHTML =message
        errorElement.style.display='block';
    }
    function clearError(errorElement,){
        errorElement.innerHTML ='';
        errorElement.style.display='none';
    }

    function saveToLocalStorage () {
        const emailValue = emailInput.value.trim();
        localStorage.setItem('email',emailValue)
        const body=bodyBuilderJSON()
        console.log(body)
        // hacer un json
    }

    function bodyBuilderJSON(){
        return{
            "email":emailInput.value,
            "password":passwordInput.value
        }
    }

})