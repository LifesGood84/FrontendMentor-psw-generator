import './scss/style.scss'

const slider = document.querySelector('.generator__slider');
const pswLength = document.querySelector('.generator__length-value');
const checkboxes = document.querySelectorAll('.generator__checkbox');
const generateBtn = document.querySelector('.generator__button');
const pswDom = document.querySelector('.generator__password');
const cpyBtnDom = document.querySelector('.generator__copy-btn');
const strengthName = document.querySelector('.generator__strength-name');
const strengthIcons = document.querySelector('.generator__icons');

let password = '';
let includeUppercase = false;
let includeLowercase = false;
let includeNumbers = false;
let includeSymbolds = false

const uppercaseLetters = 'abcdefghijklmnopqrstuvwxyz'.toUpperCase();
const lowercaseLetters = 'abcdefghijklmnopqrstuvwxyz';
const numbers = '0123456789';
const symbols = '~!@#$%^&*()-_=+{}[]:;",./<>?\'\\';

// SLIDER COLORS
slider.addEventListener('input', () => {
    // show slider color in green
    slider.style.setProperty('--value', slider.value)

    // show slider value
    pswLength.innerHTML = slider.value;
})


// DATA TYPE SELECTION --> true or false
checkboxes.forEach((checkbox) => {
    checkbox.addEventListener('click', () => {

            if (checkbox.name === 'first') {
                includeUppercase = checkbox.checked;
            }
            if (checkbox.name == 'second') {
                includeLowercase = checkbox.checked;
            }
            if (checkbox.name == 'third') {
                includeNumbers = checkbox.checked;
            }
            if (checkbox.name == 'fourth') {
                includeSymbolds = checkbox.checked;
            }
    })
})

function generatePsw(){
    
    let allowedChars = ''
    let upperCaseInPassword = ''
    let lowerCaseInPassword = ''
    let numberInPassword = '';
    let symbolInPassword = '';


    // 1 create a string for password
    if(includeUppercase) allowedChars += uppercaseLetters;
    if(includeLowercase) allowedChars += lowercaseLetters;
    if(includeNumbers) allowedChars += numbers;
    if(includeSymbolds) allowedChars += symbols;

    // 2. check if allowedChars string for password is created
    if (allowedChars.length === 0) {
        console.log('no data to create a password')
        return;
    }

    do {
        // reset password each time when building again
        password = '';

        // 3. build a password
        for (let i=0; i < pswLength.innerHTML; i++) {
            const charIndex = Math.floor(Math.random() * allowedChars.length);
            password += allowedChars[charIndex];
        }
    
        // 4. check what sort of data password holds --> true or false
        upperCaseInPassword = [...password].some(char => uppercaseLetters.includes(char));
        lowerCaseInPassword = [...password].some(char => lowercaseLetters.includes(char));
        numberInPassword = [...password].some(char => numbers.includes(char));
        symbolInPassword = [...password].some(char => symbols.includes(char));
    } while (
        // 5. repeat until password matches user criteria
        upperCaseInPassword !== includeUppercase ||
        lowerCaseInPassword !== includeLowercase ||
        numberInPassword !== includeNumbers ||
        symbolInPassword !== includeSymbolds
    )

    pswDom.innerHTML = password
    pswDom.style.color = 'var(--c-grey-200)';
    console.log(password)
}

// GENERATE PSW ON BUTTON CLICK
generateBtn.addEventListener('click', (e) => {
    e.preventDefault();
    generatePsw();
    rankPsw();    
})


// COPY PASSWORD
cpyBtnDom.addEventListener('click', (e) => {
    e.preventDefault();

    // CNTRL + C
    navigator.clipboard.writeText(pswDom.innerHTML)
        .then(() => {
            console.log("Copied to clipboard")

            cpyBtnDom.classList.add('show-before');

            setTimeout(() => {
                cpyBtnDom.classList.remove('show-before')
            }, 3000);            
        })
        .catch(err => {
            console.error("failed to copy: ", err);
        })

})

function rankPsw() {

    let charTypes = 0;
    let pswStrength = '';

    if(includeUppercase) charTypes += 1;
    if(includeLowercase) charTypes += 1;
    if(includeNumbers) charTypes += 1;
    if(includeSymbolds) charTypes += 1;

    console.log(charTypes);
    console.log(password.length)
    
    switch(true) {

        case(charTypes === 1):
            if(password.length < 8) pswStrength = "VERY WEAK";
            else if(password.length >= 8 && password.length < 11) pswStrength = "WEAK";
            else if(password.length >= 11 && password.length < 14) pswStrength = "MEDIUM";
            else pswStrength = "STRONG";
            console.log(pswStrength);
            break;
        case(charTypes === 2):
            if(password.length < 7) pswStrength = "VERY WEAK";
            else if(password.length >= 7 && password.length < 10) pswStrength = "WEAK";
            else if(password.length >= 10 && password.length < 13) pswStrength = "MEDIUM";
            else pswStrength = "STRONG";
            console.log(pswStrength);
            break;
        case(charTypes === 3):
            if(password.length < 6) pswStrength = "VERY WEAK";
            else if(password.length >= 6 && password.length < 9) pswStrength = "WEAK";
            else if(password.length >= 9 && password.length < 12) pswStrength = "MEDIUM";
            else pswStrength = "STRONG";
            console.log(pswStrength);
            break;
        case(charTypes === 4):
            if(password.length < 5) pswStrength = "VERY WEAK";
            else if(password.length >= 5 && password.length < 8) pswStrength = "WEAK";
            else if(password.length >= 8 && password.length < 11) pswStrength = "MEDIUM";
            else pswStrength = "STRONG";
            console.log(pswStrength);
            break;        
    }

    strengthName.innerHTML = pswStrength;
    
    switch(true) {
        case(pswStrength === 'VERY WEAK'):
            strengthIcons.innerHTML = 
            `
            <span class="generator__icon generator__icon-red"></span>
            <span class="generator__icon"></span>
            <span class="generator__icon"></span>
            <span class="generator__icon"></span>
            `
            break;
        case(pswStrength === 'WEAK'):
            strengthIcons.innerHTML = 
            `
            <span class="generator__icon generator__icon-red"></span>
            <span class="generator__icon generator__icon-red"></span>
            <span class="generator__icon"></span>
            <span class="generator__icon"></span>
            `
            break;
        case(pswStrength === 'MEDIUM'):
            strengthIcons.innerHTML = 
            `
            <span class="generator__icon generator__icon-yellow"></span>
            <span class="generator__icon generator__icon-yellow"></span>
            <span class="generator__icon generator__icon-yellow"></span>
            <span class="generator__icon"></span>
            `
            break;
        case(pswStrength === 'STRONG'):
            strengthIcons.innerHTML = 
            `
            <span class="generator__icon generator__icon-green"></span>
            <span class="generator__icon generator__icon-green"></span>
            <span class="generator__icon generator__icon-green"></span>
            <span class="generator__icon generator__icon-green"></span>
            `
            break;
    }

}


