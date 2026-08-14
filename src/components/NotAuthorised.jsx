import React from 'react'

const NotAuthorised = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justfy-center p-6">
      <div className="text-center">
        <h1 className="text-9xl font-extrabold text-red-7700 leading-none">403</h1>
        <div className="w-16 h-1 bg-red-500 mx-auto my-4 rounded-full"></div>
        <h2 className="text-2xl font-bold text-black-800 mb-2">Not Authorised</h2>
        <p className="text-gray-500 mb-8">You are not authorised</p>

        <div className="flex items-center justify-center gap-3">
          <button onClick={() => Navigate(-1)} className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-200 transition text-sm"> back</button>
          <button onClick={() => Navigate("/")} className="px-5 py-2 border border-black-300 text-black-600 hover:bg-green-200 transition text-sm rounded-lg">Go Home</button>
        </div>
      </div>
    </div>
  )
}

export default NotAuthorised