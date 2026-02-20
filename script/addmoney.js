document.getElementById('btn-add-money').addEventListener('click', function () {
    const bank = getValueFromInput('add-money-bank');
    if (bank == 'Select Bank') {
        alert('Please Select A Bank');
        return;
    }
    const bankAccount = getValueFromInput('add-money-number');
    if (bankAccount.length !== 11) {
        alert('Invalid Account number');
        return;
    }
    const addMoneyAmount = getValueFromInput('add-money-amount');
    const currentBalance = balance();
    const newBalance = currentBalance + Number(addMoneyAmount);

    const addMoneyPin = getValueFromInput('add-money-pin');
    if (addMoneyPin === '4447') {
        alert(`add money successfull
        from ${bank} at ${new Date()}`);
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
                        <p>Add Money :<span class ="font-bold">$${addMoneyAmount}</span> from ${bank}</p>
                        <p class="text-neutral/50 text-[14px]">${new Date()}</p>
                    </div>
                </div>
                <div>
                    <img src="./assets/dot.png" alt="">
                </div>
            </div>
        `
        history.append(newHistory);
    } else {
        alert('Invalid Pin')
        return;
    }
})