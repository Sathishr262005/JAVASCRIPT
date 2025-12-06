function generate(){
    let char = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
     let otp = ""
     for(let i=0; i<4; i++){
        otp += char[Math.floor(Math.random()*char.length)]
    }

        let input = document.getElementById("output")
        
        input.value = otp;

        input.type = "password"

        document.getElementById("Show").innerText ="Show"
    }

     function Show(){
        let input = document.getElementById("output")

        let btn = document.getElementById("Show")

            if(input.type === "password")
            {
                input.type="text"
               
            }
            else{
                input.type ="password"
              
            }
}