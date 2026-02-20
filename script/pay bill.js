document.getElementById('btn-pay-bill').addEventListener('click', function () {
    const selectedBill = getValueFromInput('select-bill');
    if (selectedBill == 'Select bill') {
        alert('Please select a Bill');
        return;
    }
    const billerAccount = getValueFromInput('biller-account');
    if (billerAccount.length !== 11) {
        alert('Invalid Biller Account number');
        return;
    }
    const payAmount = getValueFromInput('pay-bill-amount');
    const currentBalance = balance();
    const newBalance = currentBalance - Number(payAmount);
    if (newBalance < 0) {
        alert('Invalid Amount');
        return;
    }
    const pin = getValueFromInput('pay-bill-pin');
    if (pin === '4447') {
        alert(`${selectedBill} payment successfull.Amount :${payAmount}`);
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
                        <p>Pay Bill :<span class ="font-bold">$${payAmount}</span> to ${selectedBill}</p>
                        <p class="text-neutral/50 text-[14px]">${new Date()}</p>
                    </div>
                </div>
                <div>
                    <img src="./assets/dot.png" alt="">
                </div>
            </div>
        `
        history.append(newHistory);
    }
})