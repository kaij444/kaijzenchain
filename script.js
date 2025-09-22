async function connectWallet() {
  if (window.ethereum) {
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      document.getElementById('walletAddress').innerText = "Connected: " + accounts[0];
    } catch (err) {
      console.error(err);
      document.getElementById('status').innerText = "Connection failed!";
    }
  } else {
    alert("Please install MetaMask!");
  }
}

document.getElementById('connectBtn').addEventListener('click', connectWallet);
const transactionsContainer = document.getElementById('transactionsContainer');

function addTransaction(tx) {
  const div = document.createElement('div');
  div.className = 'transaction-card';
  div.innerHTML = `
    <p><strong>To:</strong> ${tx.to}</p>
    <p><strong>Amount:</strong> ${tx.amount} ZTC</p>
    <p><strong>Tx Hash:</strong> ${tx.hash}</p>
  `;
  transactionsContainer.prepend(div); // لإظهار الأحدث أولًا
}

// مثال عند إرسال المعاملة
async function sendTransaction() {
  const recipient = document.getElementById('recipient').value;
  const amount = document.getElementById('amount').value;
  
  if (!window.ethereum) {
    alert('Please install MetaMask!');
    return;
  }
  
  const web3 = new Web3(window.ethereum);
  const accounts = await web3.eth.getAccounts();
  
  try {
    const txHash = await web3.eth.sendTransaction({
      from: accounts[0],
      to: recipient,
      value: web3.utils.toWei(amount, 'ether') // 1 unit = 1 ZTC
    });
    
    // إضافة المعاملة إلى القائمة
    addTransaction({
      to: recipient,
      amount: amount,
      hash: txHash.transactionHash || txHash.transactionHash // حسب Web3
    });

    document.getElementById('status').innerText = 'Transaction sent!';
  } catch (err) {
    console.error(err);
    document.getElementById('status').innerText = 'Transaction failed!';
  }
}

document.getElementById('sendBtn').addEventListener('click', sendTransaction);
