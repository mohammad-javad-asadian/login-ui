"use strict"
const $ = document

const txtUserName = $.querySelector("#txtUserName") //element  txtUserName
const txtPasswordUser = $.querySelector("#txtPasswordUser") //element  txtPasswordUser
const iconShowPassword = $.querySelector("#iconShowPassword") //element  iconShowPassword
const btnNext = $.querySelector('#btnNext') // btnNext

const errorUserName = $.querySelector('#errorUserName') // element errorUserName
const errorUserPassword = $.querySelector('#errorUserPassword') // element errorUserPassword
let even = false

iconShowPassword.addEventListener('click', () => {
    if (even) {
        even = false
        iconShowPassword.style.opacity = 1
        txtPasswordUser.type = "password"
    } else {
        even = true
        iconShowPassword.style.opacity = 0.5
        txtPasswordUser.type = "text"
    }
})

btnNext.addEventListener('click', () => {
    txtUserName.value == 'admin' && txtPasswordUser.value == '123' ? btnNext.setAttribute('href', '../page/home.html') : alert('اطلاعات خواسته شده را وارد کنید.')
})
txtUserName.addEventListener('keyup', (el) => {
    el.target.value == 'admin' ? errorUserName.innerHTML = 'نام کاربری معتبر است' : errorUserName.innerHTML = "نام کاربری نامعتبر است"
    errorUserName.innerHTML == "نام کاربری معتبر است" ? errorUserName.className = "text-[12px] text-green-500 font-light" : errorUserName.className = "text-[12px] text-red-500 font-light"
})
txtPasswordUser.addEventListener('keyup', (el) => {
    el.target.value == '123' ? errorUserPassword.innerHTML = 'رمز عبور معتبر است' : errorUserPassword.innerHTML = "رمز عبور نامعتبر است"
    errorUserPassword.innerHTML == "رمز عبور معتبر است" ? errorUserPassword.className = "text-[12px] text-green-500 font-light" : errorUserPassword.className = "text-[12px] text-red-500 font-light"
})