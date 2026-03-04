function large (num){
    let max_number=num[0]
    for (let i=1 ; i< num.length ;i++){
        if (num[i]> max_number){
            max_number=num[i]
    }   
    }
    console.log(max_number);
    

}
let Number=[1, 3, 7, 2, 4]
large(Number)