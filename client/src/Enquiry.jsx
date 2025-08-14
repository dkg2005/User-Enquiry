import React from "react";
import { Button, Checkbox, Label, TextInput, Textarea, Table } from "flowbite-react";
import EnquiryList from "./Enquiry/EnquiryList";
import axios from 'axios';
import { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import { useEffect } from "react";
import Swal from 'sweetalert2/dist/sweetalert2.js'


export default function Enquiry() {

    let [enquiryList, setEnquiryList] = useState([]);

    let [formData, setFormData] = useState({
        name:'',
        email:'',
        phone:'',
        message:'',
        _id:''
    })


    let saveEnquiry = (e) => {
        e.preventDefault();

         if(formData._id){
            //update logic
            axios.put(`http://localhost:8000/api/website/enquiry/update/${formData._id}`, formData)
            .then((res) =>{
                toast.success("Enquiry Updated Successfully");
                getAllEnquiry();
                setFormData({
                    name:'',
                    email:'',
                    phone:'',
                    message:'',
                    _id:''
                })
            })
            getAllEnquiry()
         }
        else{
            //insert logic
            axios.post(`http://localhost:8000/api/website/enquiry/insert`, formData)
            .then((res) => {
                console.log(res.data);
                toast.success("Enquiry Saves Successfully");
                getAllEnquiry();
                setFormData({
                    name:'',
                    email:'',
                    phone:'',
                    message:''
                })
            })
            .catch((err) => {
                // Show backend error message in toast
                if (err.response && err.response.data && err.response.data.message) {
                    toast.error(err.response.data.message);
                } else {
                    toast.error("Unknown error occurred");
                }
            })
        }

        
    }

    let getValue = (e) =>{
        let inputData = e.target.name;
        let inputValue = e.target.value;
        let oldData = {...formData};
        oldData[inputData] = inputValue;
        setFormData(oldData);
    }

    let getAllEnquiry = () => {
        axios.get(`http://localhost:8000/api/website/enquiry/view`)
        .then((res) => {
            return res.data;
        })
        .then((finalData) => {
            if(finalData.status){
                setEnquiryList(finalData.data);
            }
        })
    }

    useEffect(()=>{
        getAllEnquiry();
    },[])

    return (
        <div>
            <ToastContainer />
            <h1 className="text-[40px] text-center py-6 text-bold" >User Enquiry</h1>
            
            <div className="grid grid-cols-[30%_auto] gap-10">

                <div className="bg-gray-200 p-4">
                    <h2 className="text-[20px] font-bold">Enquiry Form</h2>
                    <form action="" onSubmit={saveEnquiry}>
                        <div className="py-3">
                            <Label htmlFor="name">Your Name</Label>
                            <TextInput type="text" value={formData.name} onChange={getValue} name="name" placeholder="Enter your Name" required />
                        </div>
                         <div className="py-3">
                            <Label htmlFor="email">Your Email</Label>
                            <TextInput type="email" value={formData.email} onChange={getValue} name="email" placeholder="Enter your Email" required />
                        </div>
                         <div className="py-3">
                            <Label htmlFor="phone">Your phone</Label>
                            <TextInput type="text" value={formData.phone} onChange={getValue} name="phone" placeholder="Enter your Phone" required />
                        </div>
                         <div className="py-3">
                            <Label htmlFor="message">Your Messsage</Label>
                            <Textarea  placeholder="Messsage..." value={formData.message} onChange={getValue} name="message" required rows={4} />
                        </div>
                        <div className="py-3">
                           <Button type="submit" className="w-[100%]">
                            {formData._id ? 'Update' : 'Save'}
                            </Button>
                        </div>

                    </form>

                </div>

                <div className="bg-gray-200 p-4 b-4">
                    <h2 className="text-[20px] font-bold">Enquiry List</h2>
                    <EnquiryList data={enquiryList} getAllEnquiry={getAllEnquiry} Swal={Swal} setFormData={setFormData}/>
                </div>

            </div>

        </div>
    )
}