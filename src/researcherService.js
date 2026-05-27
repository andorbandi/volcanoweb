/*
* File: researcherService.js
* Author: Szép Andor
* Copyright: 2026, Szép Andor
* Group: Szoft IN
* Date: 2026-05-27
* Github: https://github.com/andorbandi/
* Licenc: MIT
*/

const url = 'http://localhost:8000/api/researchers/';

async function getResearchers() {
    const response = await fetch(url);
    const result = await response.json();
    return result.data;
}

export { getResearchers };