document.getElementById('btn-cashout').addEventListener('click', function () {
    const agentNumber = getValueFromInput('agent-number')
    if (agentNumber.length !== 11) {
        alert('Invalid number');
    }
    const cashoutAmount = getValueFromInput('cashout-amount');
    const currentBalance = balance();
    const newBalance = currentBalance - Number(cashoutAmount);
    if (newBalance < 0) {
        alert('Invalid Amount')
        return
    }
    console.log("new balance", newBalance);
    const cashoutPin = getValueFromInput('cashout-pin');
    if (cashoutPin === '4447') {
        alert(`Cashout Successful to ${agentNumber}`);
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
                        <p>Cashout :<span class ="font-bold">$${cashoutAmount}</span> to ${agentNumber}</p>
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
        alert('Invalid pin')
    }
})