document.getElementById('btn-transfer').addEventListener('click', function () {
    const transferNumber = getValueFromInput('transfer-number');
    if (transferNumber.length !== 11) {
        alert('Invalid number');
        return;
    }
    const transferAmount = getValueFromInput('transfer-amount');
    const currentBalance = balance();
    const newBalance = currentBalance - transferAmount;
    if (newBalance < 0) {
        alert('Invalid Amount')
        return
    }
    const pin = getValueFromInput('transfer-pin');
    if (pin === '4447') {
        alert(`Transfer Successfull to ${transferNumber}`);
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
                        <p>Cashout :<span class ="font-bold">$${transferAmount}</span> to  ${transferNumber}</p>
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
        alert('Invalid pin');
        return;
    }
})