import dgram from 'dgram';

const client = dgram.createSocket('udp4');
const proxyIp = '192.168.1.2';
const proxyPort = 5555;

client.on('message', (msg) => {
    console.log(`Received time: ${msg.toString()}`);
});

setInterval(() => {
    client.send('TIME_REQUEST', proxyPort, proxyIp);
    console.log('Time request sent');
}, 3000);
