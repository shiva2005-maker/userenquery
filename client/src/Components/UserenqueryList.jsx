import axios from 'axios'
import React from 'react'

const UserenqueryList = ({ setUserenquery, userenquerylist, getdata }) => {

    let deleteHandler = (id) => {
        axios.delete(`http://localhost:5000/userenquirey/deleteuser/${id}`)
            .then((res) => {
                getdata();
            }).catch((err) => {
                console.log(err)
            })
    }

    let editHandler = (id) => {
        axios.get(`http://localhost:5000/userenquirey/edituser/${id}`)
            .then((res) => {
                setUserenquery(res.data)
            }).catch((err) => {
                console.log(err)
            })
    }

    return (
        <>
            <div className=' '>
                <div className="p-4">
                    <table className="table-auto w-full border-collapse border border-gray-300">
                        <thead>
                            <tr className="bg-gray-900 rounded-lg text-orange-500">
                                <th className="border border-gray-300 px-4 py-2">sl.no</th>
                                <th className="border border-gray-300 px-4 py-2">name</th>
                                <th className="border border-gray-300 px-4 py-2">email</th>
                                <th className="border border-gray-300 px-4 py-2">phone</th>
                                <th className="border border-gray-300 px-4 py-2">message</th>
                                <th className="border border-gray-300 px-4 py-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {userenquerylist.map((userenquery, idx) => {
                                return (
                                    <tr key={userenquery._id} className="hover:bg-gray-100">
                                        <td className="border border-gray-300 px-4 py-2 text-center">{idx + 1}</td>
                                        <td className="border border-gray-300 px-4 py-2">{userenquery.name}</td>
                                        <td className="border border-gray-300 px-4 py-2">{userenquery.email}</td>
                                        <td className="border border-gray-300 px-4 py-2">{userenquery.phone}</td>
                                        <td className="border border-gray-300 px-4 py-2">{userenquery.message}</td>
                                        <td className="border border-gray-300 px-4 py-2 text-center">
                                            <button
                                                onClick={() => { deleteHandler(userenquery._id) }}
                                                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 mr-2">
                                                Delete
                                            </button>
                                            <button
                                                className="bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600">
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default UserenqueryList
