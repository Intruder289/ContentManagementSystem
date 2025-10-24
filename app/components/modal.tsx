import { useState } from "react";

export default function Modal( { isOpen, setIsOpen }: any ) {  
  return (
    <>
      {isOpen && (
        // Modal Backdrop
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          {/* Modal Content */}
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-md p-6 transform transition-all duration-300 scale-100 ease-out">
            {/* Header */}
            <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">
              Document is saved ✅
            </h2>

            {/* Body */}
            <p className="text-gray-600 mb-6">
              Successfully saved or updated the document. You can now close this
              window.
            </p>

            {/* Footer/Action */}
            <div className="flex justify-end">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition duration-150 ease-in-out"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
