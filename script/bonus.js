document.getElementById('btn-get-bonus').addEventListener('click',function(){
    const couponInput = getValueFromInput('coupon');
    const currentBalance  = balance();
    const newBalance = currentBalance + 5000;
    if(couponInput == "moynul5000"){
        alert('Bonus Added successfull');
        setBalance(newBalance);
         const history = document.getElementById('history-container');
        const newHistory = document.createElement('div');
        newHistory.innerHTML = `
       <div class="bg-base-100 flex justify-between p-4 rounded-xl items-center">
                <div class="flex gap-2 items-center">
                    <div>
                        <img src="./assets/opt-1.png" alt="">
                    </div>
                    <div>
                        <p>Get bonus :<span class ="font-bold">$${5000}</span> use ${couponInput}</p>
                        <p class="text-neutral/50 text-[14px]">${new Date()}</p>
                    </div>
                </div>
                <div>
                    <img src="./assets/dot.png" alt="">
                </div>
            </div>
        `
        history.append(newHistory);
    }else{
        alert('Invalid coupon');
        return;
    }
})