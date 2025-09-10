import React from 'react'

function getShortDescription(html, maxlength = 100) {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html ;
    const text = tempDiv.innerText || tempDiv.innerHTML || "";

    return text.length > maxlength ? text.slice(0,100) + "..." : text;
}

export default getShortDescription