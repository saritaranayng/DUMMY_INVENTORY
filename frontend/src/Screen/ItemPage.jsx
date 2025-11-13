import { useState,useEffect } from "react";

export function ItemPage(){
    const [Items,setItems]=useState([])
    return(
        <>
        <div>
            <h1>
                Inventory Items
            </h1>
            <table>
                <thead>
                    <tr>
                        <th>
                            Item Id
                        </th>
                        <th>
                            Item Code
                        </th>
                         <th>
                            Item name
                        </th>
                        <th>
                            Item Category
                        </th>
                         <th>
                            Item Description
                        </th>
                         <th>
                            Item Quantity
                        </th>
                         <th>
                            Item Price
                        </th>
                         <th>
                            Item Suppliers
                        </th>


                    </tr>
                </thead>
                <tbody>
                    {Items.map((item)=>(
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.code}</td>
                             <td>{item.name}</td>
                             <td>{item.category?.name || "-"}</td>
                             <td>{item.desription}</td>
                              <td>{item.quantity}</td>
                              <td>{item.price}</td>
                              <td>
                                {item.supplier && item.supplier.length>0 ?Items.supplier.map((s)=>s.name).join(", "):"-"}
                            </td>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
        
        </>
    )
}