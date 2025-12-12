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
const depositdrop = document.querySelector('#depositdrop');
const depositdiv = document.querySelector('#depositdiv');
const transferdrop = document.querySelector('.transferdrop');
const transferdiv = document.querySelector('#transferdiv')
const withdrawdrop = document.querySelector('.withdrawdrop');
const withdrawdiv = document.querySelector('#withdrawdiv')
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
const icon = document.querySelector('fa-eye');
const show = document.querySelector('#show');
const hide = document.querySelector('#hideacc');
const transferamount = document.querySelector("#transferamount");
const recieveraccnum = document.querySelector("#recieveraccnum");
const transfer = document.querySelector("#transfer");
const errortransfer = document.querySelector("#errortransfer");
const errortranseracc = document.querySelector('#errortransferacc');



//for audio
let erroraudio = new Audio('erroraudio.mp3');
let moneyaudio = new Audio('moneyentered.mp3');
let withdrawaudio = new Audio('moneywithdraw.mp3');

const acctnumarray = [];
    showaccnum.addEventListener('click', ()=>{
    acctbalance.classList.toggle('blur');
    show.classList.toggle('hide')
    hide.classList.toggle('cover');
})


function trans(main, deposit){
   return main + deposit + '.00';
}

function trans2 (main, withdraw){
    const tran =  main - withdraw + '.00';
    if(withdraw > main){
        return "Insufficient Fund";
    }else{
        return tran;
    }
}

function trans3 (main, transfer){
    if( transfer > main){
        return "Insufficient Fund";
    }else{
        return main - transfer + '.00'
    }

}

entername.addEventListener('click', ()=>{
    if (acctnameinput.value === '' || acctnameinput.value === ' ' || acctnameinput.value === '  ' || acctnameinput.value === '   ')  {
        popupcontainer.style.display = 'flex';
        errorinput.textContent = '*Please Enter Your Name';
        acctnameinput.value = ''
        erroraudio.play();
    } else {
        popupcontainer.style.display = 'none';
        username.append(acctnameinput.value);
        username.textContent = username.textContent.toUpperCase();
        acctnum.forEach(num =>{
            const nums = Math.floor(Math.random() * 9) + 1;
            num.append(nums);
            localStorage.setItem('acctnumstorage', num.textContent);
            acctnumarray.push(localStorage.getItem('acctnumstorage'));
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
    deposittrans : [],
    transfertrans : []
}

depositdrop.addEventListener('click', ()=>{
    depositdiv.classList.toggle('divdropdown');
})

transferdrop.addEventListener('click', ()=>{
    transferdiv.classList.toggle('divdropdown');
})

withdrawdrop.addEventListener('click', ()=>{
    withdrawdiv.classList.toggle('divdropdown');
})

depositbtn.addEventListener('click', ()=>{
    if(deposit.value === ''){
        errordeposit.textContent = '*Please enter the amount you wish to deposit';
        erroraudio.play();
    }else{
        let y = parseFloat(acctbalance.textContent.toString());
        let x = parseFloat(deposit.value.toString());
        acctbalance.textContent = trans(x, y);

        const date = new Date();
        const currrentdate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}  ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        const depositdiv = document.createElement('div');
        depositdiv.classList.add('historyrecords');
        const depositdetail = `Credit: 60XXXXX${acctnum8.textContent}${acctnum9.textContent}${acctnum10.textContent}; 
        A deposit of $${x} on ${currrentdate} ; Total Balance: $${acctbalance.textContent}`;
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


transfer.addEventListener('click', ()=> {
    if(transferamount.value === "" ){
        errortransfer.textContent = 'Please enter Your amount';
        erroraudio.play();
    }
    if(recieveraccnum.value === ""){
        errortranseracc.textContent = "Please enter the acccount number of the receiver";
        erroraudio.play();
    }else{
        let m = parseFloat(acctbalance.textContent.toString());
        let t = parseFloat(transferamount.value.toString());

        const date = new Date();
        const currentdate = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}  ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        if (trans3(m,t) === 'Insufficient Fund') {
            const transferdiv = document.createElement('div');
            transferdiv.classList.add('historyrecords');
            const transferdetail = `Unsuccessful Transaction; Insufficient Funds at ${currentdate}`;
            transactionhistory.transfertrans = transferdetail;
            transferdiv.append(transactionhistory.transfertrans);
            history.append(transferdiv);
            recieveraccnum.value = "";
            transferamount.value = "";
        } else {
            const transferdiv = document.createElement('div');
            transferdiv.classList.add('historyrecords');
            const transferdetail = `Debit: 60XXXXX${acctnum8.textContent}${acctnum9.textContent}${acctnum10.textContent};
            A transfer of $${t} on ${currentdate} to ${recieveraccnum.value} ; Total Balance: $${trans3(m,t)}`;
            transactionhistory.transfertrans = transferdetail;
            transferdiv.append(transactionhistory.transfertrans);
            history.append(transferdiv)
            recieveraccnum.value = "";
            transferamount.value = "";
        }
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
        const date = new Date();
        const currrentdate = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}     ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
        if(trans2(t,z) === 'Insufficient Fund'){
            const withdrawdiv = document.createElement('div');
            withdrawdiv.classList.add('historyrecords')
            let withdrawdetail = `Unsuccessful Transaction; Insufficient Fund at ${currrentdate}`;
            transactionhistory.withdrawtrans = withdrawdetail;
            withdrawdiv.append(transactionhistory.withdrawtrans);
            history.append(withdrawdiv);
            withdraw.value = '';
        }else{
            const withdrawdiv = document.createElement('div');
            withdrawdiv.classList.add('historyrecords');
            const withdrawdetail = `Debit: 60XXXXX${acctnum8.textContent}${acctnum9.textContent}${acctnum10.textContent};
            A withdraw of $${z} at ${currrentdate}; Total Balance: $${trans2(t,z)}`;
            transactionhistory.withdrawtrans = withdrawdetail;
            withdrawdiv.append(transactionhistory.withdrawtrans)
            history.append(withdrawdiv)
            acctbalance.textContent = trans2(t, z);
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

