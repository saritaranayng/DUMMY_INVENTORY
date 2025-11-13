import { useState,useEffect } from "react";

export function CategoryPage(){
    const [Category,setCategory]=useState([])
    return(
        <>
        <div>
            <h1>
                Inventory Categories
            </h1>
            <table>
                <thead>
                    <tr>
                        <th>
                            Category Id
                        </th>
                         <th>
                            Category name
                        </th>
                         <th>
                            Category Description
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {Category.map((cat)=>(
                        <tr key={cat.id}>
                            <td>{cat.id}</td>
                             <td>{cat.name}</td>
                              <td>{cat.desription}</td>
                        </tr>

                    ))}
                </tbody>
            </table>
        </div>
        
        </>
    )
}