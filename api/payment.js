// SDM Pi Market - 5 Hackathon Payments - TESTNET ONLY
const Pi = require('@pi-network/pi-backend');
const pi = new Pi(process.env.PI_API_KEY, { sandbox: true }); // sandbox: true = Testnet

async function payAll5() {
  const friends = [
    { username: "Karo5052", to_address: "GA6QYZNWCIIA5SBS2IR26WNSNS2N2JLOFQNBKFC7577BH66BR2CPOKAP" },
    { username: "JIME1987", to_address: "GATY2XDHCZXHEXSN6D5UMR3UHW5OEG3U3WLJMM6OAEB6QUEJ2M26H2WY" },
    { username: "Saudia50", to_address: "GAV62WQIISMKFIABMWHW3RWM5YMT7T6SMTCITKAJGG4NP5YMZOWC2O3O" },
    { username: "jbrl1992", to_address: "GAXUQAUUOM6UW7FMKFNO3E4PJN53C73XJDJGLCYKEI7IJHVRS664E3V3" },
    { username: "Rabiu1991", to_address: "GDX7O7ODOIP2AQRJSEUX4WWNTTRTU6IO72H5TK62NLVK2KZCPTA6ENGK" }
  ];

  for (let i = 0; i < friends.length; i++) {
    const f = friends[i];
    try {
      const payment = await pi.createPayment({
        amount: 0.1,
        memo: "SDM Pi Market - Test Order " + (i+1),
        metadata: { order: "SDM Test " + (i+1), product: "Rice 5kg" },
        uid: f.username,
        to_address: f.to_address
      });
      console.log("✅ Paid to @" + f.username + " - ID: " + payment.identifier);
    } catch (e) {
      console.log("❌ Failed @" + f.username + " - " + e.message);
    }
  }
  console.log("DONE - 5 Payments Sent!");
}

payAll5();
