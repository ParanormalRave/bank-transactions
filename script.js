const exitbutton = document.querySelector('.exitbutton');
const popupcontainer = document.querySelector('#popupcontainer');
const entername = document.querySelector('#entername');
const acctnameinput = document.querySelector('#acctnameinput');
const errorinput = document.querySelector('small');
const username = document.querySelector('#username');
const acctbalance = document.querySelector('#acctbalance');
const deposit = document.querySelector('#deposit');
const withdraw = document.querySelector('#withdraw');
const depositbtn = document.querySelector('#depositbtn');
const withdrawbtn = document.querySelector('#withdrawbtn');
const errordeposit = document.querySelector('#errordeposit');
const errorwithdraw = document.querySelector('#errorwithdraw');
const history = document.querySelector('.history');
const chevron = document.querySelector('.showhistory');
const acctnum = document.querySelectorAll('.acctnum');
const showaccnum = document.querySelector('#showaccnum');
const acctnum8 = document.querySelector('#acctnum8');
const acctnum9 = document.querySelector('#acctnum9');
const acctnum10 = document.querySelector('#acctnum10');
const all = document.querySelector('#all');
const withdrawshow = document.querySelector('#withdrawshow');
const depositshow = document.querySelector('#depositshow');
const icon = document.querySelector('.fa-solid fa-eye');


//for audio
let erroraudio = new Audio('erroraudio.mp3');
let moneyaudio = new Audio('moneyentered.mp3');
let withdrawaudio = new Audio('moneywithdraw.mp3');

const acctnumarray = [];
showaccnum.addEventListener('click', ()=>{
    // showaccnum.classList.toggle('active');
    // showaccnum.setAttribute("data-lucide", );
    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash")
    acctbalance.classList.toggle('blur');
})


function trans(main, deposit){
   return main + deposit + '.00';
}

function trans2 (main, withdraw){
    const tran =  main - withdraw + '.00';
    if(tran < 0){
        alert('Insufficient Fund');
        return acctbalance.textContent;
    }else{
        return tran;
    }
}

entername.addEventListener('click', ()=>{
    if (acctnameinput.value === '' || acctnameinput.value === ' ' || acctnameinput.value === '  ' || acctnameinput.value === '   ')  {
        popupcontainer.style.display = 'flex';
        errorinput.textContent = '*Please Enter Your Name';
        acctnameinput.value = ''
        erroraudio.play();
    } else {
        popupcontainer.style.display = 'none'
        username.append(acctnameinput.value);
        acctnum.forEach(num =>{
            const nums = Math.floor(Math.random() * 9) + 1;
            num.append(nums);
            acctnumarray.push(nums);
            console.log(acctnumarray);
        })
    }
})


exitbutton.addEventListener('click', ()=>{
    if (acctnameinput.value === '') {
        popupcontainer.style.display = 'flex';
        errorinput.textContent = '*Please Enter Your Name';
        erroraudio.play();
    }
})

const transactionhistory = {
    withdrawtrans : [],
    deposittrans : []
}

depositbtn.addEventListener('click', ()=>{
    if(deposit.value === ''){
        errordeposit.textContent = '*Please enter the amount you wish to deposit';
        erroraudio.play();
    }else{
        let y = parseFloat(acctbalance.textContent.toString());
        let x = parseFloat(deposit.value.toString());
        acctbalance.textContent = trans(x, y);

        const date = new Date();
        const cleandate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}  ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        const depositdiv = document.createElement('div');
        depositdiv.classList.add('historyrecords');
        const depositdetail = `Credit: 60XXXXX${acctnum8.textContent}${acctnum9.textContent}${acctnum10.textContent}; 
        A deposit of $${x} on ${cleandate} ; Total Balance: $${acctbalance.textContent}`;
        transactionhistory.withdrawtrans = depositdetail;
        depositdiv.append(transactionhistory.withdrawtrans);
        history.append(depositdiv);
        moneyaudio.play();
        deposit.value = '';
        all.addEventListener('click', ()=>{
            depositdiv.classList.remove('visible')
            all.classList.toggle('historyactive');
        })
        withdrawshow.addEventListener('click', ()=>{
            depositdiv.classList.toggle('visible');
            withdrawshow.classList.toggle('historyactive');
        })
    }
})


withdrawbtn.addEventListener('click', ()=>{
    if (withdraw.value === '') {
        errorwithdraw.textContent = 'Please enter the amount you wish to withdraw';
        erroraudio.play();
    } else {
        let z = withdraw.value
        z = parseFloat(z.toString());
        let t = acctbalance.textContent
        t = parseFloat(t.toString());
        acctbalance.textContent = trans2(t, z);
        const date = new Date();
        const cleandate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}     ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
        if(acctbalance.textContent === 'Insufficient Fund'){
             const withdrawdiv = document.createElement('div');
            withdrawdiv.classList.add('historyrecords')
            let withdrawdetail = `Unsuccessful Transaction;Insufficient Fund at ${cleandate}`;
            transactionhistory.withdrawtrans = withdrawdetail;
            withdrawdiv.append(transactionhistory.withdrawtrans)
            history.append(withdrawdiv)
            withdraw.value = '';
        }else{
            const withdrawdiv = document.createElement('div');
            withdrawdiv.classList.add('historyrecords');
            const withdrawdetail = `Debit: 60XXXXX${acctnum8.textContent}${acctnum9.textContent}${acctnum10.textContent};
            A withdraw of $${z} at ${cleandate}; Total Balance: $${acctbalance.textContent}`;
            transactionhistory.withdrawtrans = withdrawdetail;
            withdrawdiv.append(transactionhistory.withdrawtrans)
            history.append(withdrawdiv)
            withdrawaudio.play();
            withdraw.value = '';
            all.addEventListener('click', ()=>{
                withdrawdiv.classList.remove('visible');
                all.classList.toggle('historyactive');
            })
            depositshow.addEventListener('click', ()=>{
                depositshow.classList.toggle('historyactive');
                withdrawdiv.classList.toggle('visible');
            })
        }
    }
})


chevron.addEventListener('click', () =>{
    history.classList.toggle('visible');
    chevron.textContent === '>'? chevron.classList.toggle('chevron') : chevron.classList.toggle('chevron') 
})

