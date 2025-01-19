"use client"
import React from 'react';
import {redirect} from "next/navigation";

export function SearchFormReset(): React.ReactElement {
    const reset = () => {
        // Select the form element by ID or class
        const Form = document.querySelector(".search-form") as HTMLFormElement;
        if (Form) {
            Form.reset()
            redirect("/"); // Reset the form fields
        } else {
            console.error('Form with the ID "search-form" not found.');
        }
    };


    return (
        <>
            {/* Example of a form button that could be reset */}

            <button type="reset" onClick={reset} className={'search-btn text-white'}>X</button>



        </>
    );
}
