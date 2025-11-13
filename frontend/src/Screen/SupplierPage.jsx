import { useState,useEffect } from "react";

export function SupplierPage(){
    const [Suppliers,setSuppliers]=useState([])
    return(
        <>
        <div>
            <h1>
                Inventory Suppliers
            </h1>
            <table>
                <thead>
                    <tr>
                        <th>
                             Id
                        </th>
                        <th>
                             name
                        </th>
                         <th>
                            email
                        </th>
                        <th>
                           phone
                        </th>
                         <th>
                           Address
                        </th>
                        <th>
                           Items
                        </th>
                        
                         

                    </tr>
                </thead>
                <tbody>
                    {Suppliers.map((s)=>(
                        <tr key={s.id}>
                            <td>{s.id}</td>
                             <td>{s.name}</td>
                            <td>{s.email}</td>
                             <td>{s.phone}</td>
                              <td>{s.address}</td>
                              <td>
                                {s.items && s.items.length>0 ?s.items.map((i)=>i.name).join(", "):"-"}
                            </td>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
        
        </>
    )
}