
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { toast } from "react-toastify";
import axios from 'axios';

export default function EnquiryList({data, getAllEnquiry, Swal, setFormData}) {
  
  let delRow = (delId) => {
    Swal.fire({
      title: "Do you want to Delete?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:8000/api/website/enquiry/delete/${delId}`)
          .then((res) => {
            toast.success("Enquiry Deleted Sucessfully");
            getAllEnquiry();
          })
        } else if (result.isDenied) {
            Swal.fire("Not delete", "", "info");
          }
      });
    }

  let editRow = (editId) =>{
    axios(`http://localhost:8000/api/website/enquiry/single/${editId}`)
    .then((res) => {
      let data = res.data;
      setFormData(data.enquiry);
    }) 
  }
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Sr No.</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Emai</TableHeadCell>
            <TableHeadCell>Phone</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>
            <TableHeadCell>
              <span>Delete</span>
            </TableHeadCell>
            <TableHeadCell>
              <span>Edit</span>
            </TableHeadCell>
          </TableRow>
        </TableHead>

        
        <TableBody className="divide-y">
          {
              data.length >= 1 ? 
              data.map((item, index) => {
                return (
                  <TableRow key={index}className="bg-white dark:border-gray-700 dark:bg-gray-800">
                   <TableCell>{index+1}</TableCell>
                   <TableCell>{item.name}</TableCell>
                   <TableCell>{item.email}</TableCell>
                   <TableCell>{item.phone}</TableCell>
                   <TableCell>{item.message}</TableCell>
                   <TableCell>
                    <button onClick={() => delRow(item._id)} className="bg-red-500 text-white px-4 py-2 rounded-md">Delete</button>
                    </TableCell>
                   <TableCell>
                    <button onClick={() => editRow(item._id)} className="bg-blue-500 text-white px-4 py-2 rounded-md">Edit</button>
                   </TableCell>
                  </TableRow>
                )
              })
              :
              <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell colSpan={7} className="text-center"> No Data Found </ TableCell>
              </TableRow>
          }
        </TableBody>
      </Table>
    </div>
  );
}
