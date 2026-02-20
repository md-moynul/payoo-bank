function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}
function balance() {
    const balance = document.getElementById('balance').innerText;
    console.log('Current balance ', Number(balance));
    return Number(balance);
}
function setBalance(value) {
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = value;
}
function hidden(id) {
    document.getElementById(id).classList.add('hidden');
}
function showOly(id) {
    hidden('add-money');
    hidden('cashout');
    hidden('Transaction');
    hidden('transfer');
    hidden('get-bonus');
    hidden('pay-bill');
    const selected = document.getElementById(id);
    selected.classList.remove('hidden')
}
function removeColor(id){
    document.getElementById(id).classList.remove('bg-info/50','text-info-content')
}
function setColor(id){
    removeColor('addMoneyBtn');
    removeColor('cashoutBtn');
    removeColor('transferBtn');
    removeColor('bonusBtn');
    removeColor('billBtn');
    removeColor('transactionBtn');
    document.getElementById(id).classList.add('bg-info/50','text-info-content');
}
document.getElementById('addMoneyBtn').addEventListener('click',function(){
    setColor('addMoneyBtn');
})
document.getElementById('cashoutBtn').addEventListener('click',function(){
    setColor('cashoutBtn');
})
document.getElementById('transferBtn').addEventListener('click',function(){
    setColor('transferBtn');
})
document.getElementById('bonusBtn').addEventListener('click',function(){
    setColor('bonusBtn');
})
document.getElementById('billBtn').addEventListener('click',function(){
    setColor('billBtn');
})
document.getElementById('transactionBtn').addEventListener('click',function(){
    setColor('transactionBtn')
})
