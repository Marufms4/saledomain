
async function testEmail() {
  const payload = {
    name: 'Sheikh Al-Maktoum Real Estate',
    email: 'investment@gulfcapital.ae',
    phone: '+971 4 300 0000',
    company: 'GCC Sovereign Assets',
    offerAmount: '45000',
    currency: 'USD',
    message: 'We are interested in acquiring gulfproperty.media for our new media portal.'
  };

  try {
    const res = await fetch('http://localhost:3001/api/send-offer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    console.log('Result:', data);
  } catch (e) {
    console.error('Test Error:', e);
  }
}

testEmail();
