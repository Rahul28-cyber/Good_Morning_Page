import React, { useState } from 'react'
import "./style.css"

const Index = () => {

    const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        

    const[name,changeName] = useState("");
    const[number,changeNumber] = useState("");
    const[email,changeEmail] = useState("");

    function handlename(e){
        
        let value = e.target.value;
        if (value.length <= 25 && (value === "" || /^[A-Za-z][A-Za-z0-9\s]*$/.test(value))){
            changeName(value)
        }
    }

    function handlecontact(e) {
        const value = e.target.value;

        if (/^\d*$/.test(value) && value.length <= 10) {
            changeNumber(value);
        }
}

    function handlemail(e){
        changeEmail(e.target.value);
    }

    async function handlesubmit(e) {
        e.preventDefault();

        let flag = false;
        if(!name){
            document.querySelector(".spanname").classList.remove("hidden");
            flag = true;
        }
        else{
            document.querySelector(".spanname").classList.add("hidden");
        }

        if(!number || number.length != 10){
            document.querySelector(".spannumber").classList.remove("hidden");
            flag = true;
        }
        else{
            document.querySelector(".spannumber").classList.add("hidden");
        }

        if(!email || !emailregex.test(email)){
            document.querySelector(".spanemail").classList.remove("hidden");
            flag = true;
        }
        else{
            document.querySelector(".spanemail").classList.add("hidden");
        }

        if(flag) return;

        try {
            const response = await fetch("http://localhost:5000/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name,
                    phone: number,
                    email: email,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                console.log("Data submitted successfully!");
                changeName("");
                changeNumber("");
                changeEmail("");
            } else {
                alert(data.message || "Submission failed");
            }
        } catch (error) {
            console.error(error);
            console.log("Server error");
        }
    }


  return (
    <>
        <div className="main">
            <div className="container">
                <div className="message">
                    <img src='../../good-morning.png'></img>
                </div>
                <div className="form">
                    <form onSubmit={handlesubmit}>
                        <label className='name' htmlFor="name">Name</label>
                        <input onChange={handlename} type="text" name='name' value={name}/>
                        <span className='spanname hidden'>Invalid Name</span>
                        <label className='contact' htmlFor="contact">Contact No.</label>
                        <input onChange={handlecontact} type="tel" name='contact' value={number} />
                        <span className='spannumber hidden'>Invalid Contact Number</span>
                        <label className='email' htmlFor="email">E-mail</label>
                        <input onChange={handlemail} type="email" name='email' value={email} />
                        <span className='spanemail hidden'>Invalid Email</span>
                        <button type="submit" onClick={handlesubmit}>Submit</button>
                    </form>
                </div>
            </div>
        </div>
    
    
    </>
  )
}

export default Index