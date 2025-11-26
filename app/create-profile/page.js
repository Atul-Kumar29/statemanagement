"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import profileStore from "../data-store/profiles-store";

export default function CreateProfilePage() {
    const router = useRouter();
    const {addProfile} = profileStore();
    const [email,setemail] = useState("");
    const [name,setname] = useState("");
    const [phone,setphone] = useState("");
    const [place,setplace] = useState("");
           return (
           <div>
            <div>Create profile </div>
            <div>
                <input type="text" 
                placeholder="Email" 
                value={email} 
                onChange={(e)=>setemail(e.target.value)}
                 />  
                   
                <input type="text" 
                placeholder="Name" 
                value={name} 
                onChange={(e)=>setname(e.target.value)} 
                />
                <input type="text"
                 placeholder="Phone" 
                 value={phone} 
                 onChange={(e)=>setphone(e.target.value)} 
                 />
                <input type="text"
                 placeholder="Place" 
                 value={place} 
                 onChange={(e)=>setplace(e.target.value)} 
                 />
                <button onClick={(e)=>
                {
                    console.log(email);
                    console.log(name);
                    console.log(phone);
                    console.log(place);
                    addProfile({
                        email:email,
                        name:name,
                        phone:phone,
                        place:place
                    })
                    router.push('/view-profile');
                
                }}
                
                >Create profile </button>
            </div>
             </div>
)}