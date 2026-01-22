


let userSearch = "New tumake music video Bangla";
let contents = [
    "Ami tomay valobashi new music video",
    "Tumake chai full new video song",
    "Lolilop ft. Neha Kakkar hindi song",
    "Jamuna Tv news"
]
userSearch = userSearch.toLowerCase();
userSearch = userSearch.split(" ");
let similarity = 0;
// console.log(userSearch)
for (i = 0; i < contents.length; i++) {
    similarity = 0
    let elemnents = contents[i].split(" ");
    for (j = 0; j < elemnents.length; j++) {

        elemnents[j] = elemnents[j].toLowerCase();
        for (k = 0; k < userSearch.length; k++) {
            if (elemnents[j] == userSearch[k]) {
                similarity += 1
            }

        }

    }
    if (similarity > 2) {
        console.log(contents[i])
    }
}



