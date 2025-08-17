// password Generator


class passwordGen{
    constructor(){
       
        this.pass = ""
    }

    generatePassword(len){
        let upperCase ="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        let lowerCase = "abcdefghijklmnopqrstuvwxyz";
        let numbers = "0123456789";
        let spec = "!@#$%^&*();:,.";
        this.pass = "";
        if(len< 3){
            console.log("Your password must contain atleast 3 characters")
        }
        else{
            let i =0;
            while(i<len){
                this.pass += upperCase[Math.floor(Math.random() * upperCase.length)]
                this.pass += lowerCase[Math.floor(Math.random() * lowerCase.length)]
                this.pass += numbers[Math.floor(Math.random() * numbers.length)]
                this.pass += spec[Math.floor(Math.random() * spec.length)]
                i +=4;
            }
            this.pass = this.pass.substr(0,len);
            return this.pass

        }
    }

}

let e = new passwordGen()

function generate(){
let len = document.getElementById("len").value;
let password = e.generatePassword(len);
document.getElementById("output").innerText = password;
console.log(password)
}



