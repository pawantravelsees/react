import React from 'react'
import { useEffect } from 'react';
function hotel() {
    useEffect(() => {
        document.title = 'Tripodeal | Hotel';
    }, [])
    return (
        <>
            <h1>Hotel</h1>
        </>
    )
}

export default hotel