const alpha = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
    'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'
]
let index = 0;
let msg = "Pm ol ohk hufaopun jvumpkluaphs av zhf, ol dyval pa pu jpwoly, aoha pz, if zv johunpun aol vykly vm aol slaalyz vm aol hswohila, aoha uva h dvyk jvbsk il thkl vba.";
let decrypt = "";
msg = msg.toLowerCase();
for (i = 0; i < msg.length; i++) {
    for (j = 0; j < alpha.length; j++) {
        if (alpha[j] == msg[i]) {
            if ((j - 7) < 0) {
                index = j - 7 + 26;
            } else {
                index = j - 7;
            }
            decrypt += alpha[index]


        }
    }
}
console.log(decrypt)