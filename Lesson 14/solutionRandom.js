
function majority(list) {


    let m = list.length;
    let candidate = 0;
    let count = 0;
    for (i = 0; i < m; i++) {
        if (count == 0) {
            candidate = list[i];
        }
        if (candidate == list[i]) {
            count += 1;
        } else {
            count -= 1;
        }
    }
    return console.log(candidate);

}


let list = [2, 1, 1, 1, 1, 2, 2];
majority(list)
