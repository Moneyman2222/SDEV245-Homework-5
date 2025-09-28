//9.

// url = input("Enter URL: ")
// response = requests.get(url)
// print(response.text)

// The code lacks input validation and error handling, which could lead into several vulnerabilites.

const requests = require('requests');

function isURLSafe(inputURL){
    try {
        const url = new URL(inputURL);
        const host = url.hostname.toLowerCase();

        return['http:','https:'].includes(url.protocol) && 
        !['localhost','127.0.0.1', '0.0.0.0','169.254.169.254'].includes(host) && 
        !host.match(/^(10\.|172\.(1[6-9]|2[0-9]|3[01])\.|192\.168\.)/);
    } catch {
        return false;
    }
}

const userUrl = input("Enter URL: ");

if (!isURLSafe(userUrl)) {
    console.log("Error: Invalid or unsafe URL");
} else {
    try {
        const response = requests.get(userUrl, {timeout: 10000, maxRedirects: 3});
        console.log("Status", response.status_code);
    } catch {
        console.log("Request failed");
    }
}