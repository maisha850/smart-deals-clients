
import { useLoaderData } from 'react-router';
import { AuthContext } from './Context/AuthContext';
import { use, useEffect, useRef, useState } from 'react';
import Swal from 'sweetalert2';


const ProductDetails = () => {
const {user} = use(AuthContext)
const {_id : productId} = useLoaderData()
const [bids , setBids]= useState([])

const bidsRef = useRef(null)
useEffect(()=>{
    fetch(`http://localhost:3000/products/bids/${productId}`)
    .then(res=>res.json())
    .then(data=>{
        console.log('bids for this product ' ,data)
        setBids(data)
    })
},[productId])

const handleModal=()=>{
    bidsRef.current.showModal()
}
const handleBidSubmit=(e)=>{
    e.preventDefault()
    const name = e.target.name.value
    const email = e.target.email.value
    const bid = e.target.bid.value
    console.log(productId , name , email , bid)

    const newBid = {
            product: productId,
            buyer_name: name,
            buyer_email: email,
            buyer_image: user?.photoURL,
            bid_price: bid,
            status: 'pending'
        }
        fetch('http://localhost:3000/bids', {
method: 'POST',
headers:{
       'content-type': 'application/json'
},
body: JSON.stringify(newBid)
        })
        .then(res=>res.json())
        .then(data=> {
            if(data.insertedId){
bidsRef.current.close()
newBid._id = data.insertedId;
const newBids = [...bids, newBid]
newBids.sort((a,b)=>b.bid_price - a.bid_price)
setBids(newBids)

            }
            Swal.fire({
  position: "top-center",
  icon: "success",
  title: "Your bid has been placed",
  showConfirmButton: false,
  timer: 1500
});
            console.log('after bids', data)
        })

}

    return (
        <div>
           {/*product info  */}
<div>

</div>

<div>
<button onClick={handleModal} className='btn btn-primary'>I want to this products</button>
{/* Open the modal using document.getElementById('ID').showModal() method */}

<dialog ref={bidsRef} id="my_modal_5" className="modal modal-bottom sm:modal-middle">
  <div className="modal-box">
    <h3 className="font-bold text-lg">Give seller your offer price</h3>
    <p className="py-4">Press ESC key or click the button below to close</p>
     <form onSubmit={handleBidSubmit}>
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" className="input" name='name' readOnly defaultValue={user?.displayName} />
          <label className="label">Email</label>
          <input type="email" name='email' className="input" readOnly defaultValue={user?.email} />
      <label className="label">Bids</label>
          <input type="text" name='bid' className="input" placeholder='your bid amount' />
      
          <button className="btn btn-primary mt-4">Place your bids</button>
        </fieldset>
     </form>
    <div className="modal-action">
      <form method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn">Cancel</button>
      </form>
    </div>
  </div>
</dialog>
</div>
{/* Bids */}
<div>
    <h3 className='text-3xl font-bold'>Bids for this products: <span className='text-primary'>({bids.length})</span></h3>
    {/* Table */}

    <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>
        Sl NO
        </th>
        <th>Buyer Name</th>
        <th>Buyer Email</th>
        <th>Bid Price </th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {/* row 1 */}
     {bids.map((bid , index)=> <tr>
        <th>
         {index + 1}
        </th>
        <td>
          <div className="flex items-center gap-3">
            <div className="avatar">
              <div className="mask mask-squircle h-12 w-12">
                <img
                  src="https://adoption.microsoft.com/wp-content/uploads/2022/05/business-user-icon.png"
                  alt="Avatar Tailwind CSS Component" />
              </div>
            </div>
            <div>
              <div className="font-bold">{bid.buyer_name}</div>
              <div className="text-sm opacity-50">United States</div>
            </div>
          </div>
        </td>
        <td>
         {bid.buyer_email}
        </td>
        <td>{bid.bid_price}</td>
        <th>
          <button className="btn btn-ghost btn-xs">details</button>
        </th>
      </tr>)}
 
      
    </tbody>

   
  </table>
</div>
</div>
        </div>
    );
};

export default ProductDetails;